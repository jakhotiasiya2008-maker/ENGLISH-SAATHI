import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "@/lib/env";
import { checkRateLimit } from "@/lib/security/rate-limiter";
import { SCENARIOS } from "@/lib/curriculum/data";

const chatRequestSchema = z.object({
  message: z.string().min(1).max(env.rateLimitMaxMsgLen),
  scenarioId: z.string().optional(),
  conversationHistory: z
    .array(
      z.object({
        role: z.enum(["user", "assistant", "model"]),
        content: z.string().max(800),
      })
    )
    .max(10)
    .default([]),
  explanationLanguage: z.enum(["marathi", "hindi", "english"]).default("marathi"),
  learnerLevel: z.enum(["beginner", "elementary", "intermediate"]).default("beginner"),
});

// Robust Simulated Dialogue fallback for Demo Mode and transient network/quota outages
const SIMULATED_RESPONSES: Record<
  string,
  { reply: string; translation_mr: string; translation_hi: string; tip: string }
> = {
  scen_01: {
    reply: "Hello brother! Fresh onions are forty rupees a kilo today. How many kilos do you need?",
    translation_mr: "नमस्कार भाऊ! आज ताजे कांदे चाळीस रुपये किलो आहेत. किती किलो हवेत?",
    translation_hi: "नमस्ते भाई! आज ताजे प्याज चालीस रुपये किलो हैं। कितने किलो चाहिए?",
    tip: "Say: 'Please give me two kilos, and some fresh coriander too.'",
  },
  scen_02: {
    reply: "Yes, I can take you to the station. It will be seventy rupees on the meter.",
    translation_mr: "होय, मी स्टेशनला नेऊ शकतो. मीटरनुसार सत्तर रुपये होतील.",
    translation_hi: "हाँ, मैं स्टेशन ले जा सकता हूँ। मीटर से सत्तर रुपये होंगे।",
    tip: "Say: 'Please put on the meter and let's go.'",
  },
  scen_03: {
    reply: "Good morning! Please sit down. Tell me what trouble or pain you are feeling today.",
    translation_mr: "सुप्रभात! कृपया बसा. आज तुम्हाला काय त्रास किंवा दुखणे जाणवत आहे ते सांगा.",
    translation_hi: "शुभ प्रभात! बैठिए। बताइए आज आपको क्या तकलीफ़ या दर्द महसूस हो रहा है।",
    tip: "Say: 'Doctor, I have a mild fever and throat pain since yesterday.'",
  },
  scen_04: {
    reply: "Welcome! We have special masala cutting chai and ginger tea. What would you like?",
    translation_mr: "स्वागत आहे! आमच्याकडे खास मसाला कटिंग चहा आणि आल्याचा चहा आहे. तुम्हाला काय आवडेल?",
    translation_hi: "स्वागत है! हमारे पास खास मसाला कटिंग चाय और अदरक वाली चाय है। आप क्या लेंगे?",
    tip: "Say: 'One cutting masala chai with less sugar, please.'",
  },
  scen_05: {
    reply: "The bank is straight ahead, just opposite the Hanuman temple on your right.",
    translation_mr: "बँक अगदी समोरच आहे, उजव्या बाजूला हनुमान मंदिराच्या बरोबर समोर.",
    translation_hi: "बैंक बिल्कुल सामने है, दाहिनी ओर हनुमान मंदिर के ठीक सामने।",
    tip: "Say: 'Thank you, is it within walking distance?'",
  },
  default: {
    reply: "Hello! That was a great sentence. Practice speaking it aloud once more with confidence!",
    translation_mr: "छान! तुमचे वाक्य खूप छान होते. एकदा मोठ्याने बोलून सराव करा!",
    translation_hi: "बहुत बढ़िया! आपका वाक्य अच्छा था। एक बार ज़ोर से बोलकर अभ्यास करें!",
    tip: "Keep practicing daily for 10 minutes!",
  },
};

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting Check
    const ip = req.headers.get("x-forwarded-for") || "anonymous_ip";
    const rateCheck = checkRateLimit(ip, env.rateLimitRpm);

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: "Rate limit exceeded. Please wait a moment before sending another message.",
          resetMs: rateCheck.resetMs,
        },
        { status: 429 }
      );
    }

    // 2. Input Validation
    const body = await req.json();
    const parse = chatRequestSchema.safeParse(body);

    if (!parse.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: parse.error.format() },
        { status: 400 }
      );
    }

    const {
      message,
      scenarioId,
      conversationHistory,
      explanationLanguage,
      learnerLevel,
    } = parse.data;

    const currentScenario = scenarioId
      ? SCENARIOS.find((s) => s.id === scenarioId)
      : null;

    // Helper to get graceful fallback response
    const getFallbackResponse = (noticeLabel?: string) => {
      const sim = (scenarioId && SIMULATED_RESPONSES[scenarioId]) || SIMULATED_RESPONSES.default;
      const translation =
        explanationLanguage === "hindi" ? sim.translation_hi : sim.translation_mr;

      return {
        reply: sim.reply,
        translation,
        tip: sim.tip,
        isSimulated: true,
        modeLabel: noticeLabel || "Simulated response (Demo Mode)",
      };
    };

    // 3. Check for GEMINI_API_KEY
    if (!env.geminiApiKey) {
      return NextResponse.json(
        getFallbackResponse("Simulated response (Demo Mode - Add GEMINI_API_KEY in .env.local for live AI)")
      );
    }

    // 4. Live Google Gemini API Execution with fallback models
    const candidateModels = [
      env.geminiModel,
      "gemini-3.8-flash",
      "gemini-flash-latest",
      "gemini-2.5-flash-lite",
      "gemini-1.5-flash",
    ].filter(Boolean);

    // Build Server-Side System Prompt
    const systemPrompt = `You are "English Saathi" (इंग्लिश साथी), a warm, encouraging, patient elder companion and spoken English teacher for Indian learners whose native language is ${explanationLanguage.toUpperCase()}.
Learner Level: ${learnerLevel.toUpperCase()}.

${
  currentScenario
    ? `SCENARIO CONTEXT: ${currentScenario.title_en}
Your Role: ${currentScenario.ai_role}
User Role: ${currentScenario.user_role}
Context: ${currentScenario.context_en}`
    : `GENERAL ROLE: A friendly companion helping the student speak simple English in daily life.`
}

IMPORTANT RULES:
1. Speak in simple, clear, real-world English (1 to 3 short sentences maximum).
2. If the user makes a minor grammar error, gently model the correct phrase without shaming or lecturing.
3. Always respond strictly in valid JSON format matching this schema:
{
  "reply": "English spoken response (1-3 sentences)",
  "translation": "Natural translation of your reply into ${explanationLanguage.toUpperCase()}",
  "tip": "A short 1-sentence tip or sample reply the user can say next"
}`;

    // Format chat history
    const contents = [
      {
        role: "user",
        parts: [{ text: systemPrompt }],
      },
      {
        role: "model",
        parts: [
          {
            text: JSON.stringify({
              reply: "Namaste! I am ready to practice English with you.",
              translation: explanationLanguage === "hindi" ? "नमस्ते! मैं आपके साथ अंग्रेजी अभ्यास के लिए तैयार हूँ।" : "नमस्कार! मी तुमच्यासोबत इंग्रजीचा सराव करण्यास तयार आहे.",
              tip: "Speak freely without fear!",
            }),
          },
        ],
      },
      ...conversationHistory.map((msg) => ({
        role: msg.role === "assistant" || msg.role === "model" ? "model" : "user",
        parts: [{ text: msg.content }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const genAI = new GoogleGenerativeAI(env.geminiApiKey);

    for (const modelName of candidateModels) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          generationConfig: {
            maxOutputTokens: env.rateLimitMaxTokens,
            temperature: 0.3,
          },
        });

        const result = await model.generateContent({ contents });
        const responseText = result.response.text();
        const cleanedJson = responseText
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

        try {
          const parsed = JSON.parse(cleanedJson);
          return NextResponse.json({
            reply: parsed.reply || "I heard you clearly! Let's continue.",
            translation: parsed.translation || "",
            tip: parsed.tip || "Keep going!",
            isSimulated: false,
          });
        } catch {
          return NextResponse.json({
            reply: responseText.slice(0, 300),
            translation: "",
            tip: "Practice speaking with clear pronunciation.",
            isSimulated: false,
          });
        }
      } catch (err: any) {
        console.warn(`Model ${modelName} failed:`, err?.message || err);
        // Continue to next candidate model
      }
    }

    // If all candidate models encounter temporary Google outages/quota, fall back gracefully
    return NextResponse.json(
      getFallbackResponse("Simulated response (Temporary Google Gemini API demand spike - please try again in a moment)")
    );
  } catch (error: any) {
    console.error("AI Tutor API Error:", error?.message || error);
    return NextResponse.json(
      {
        error: "Could not generate tutor response. Please try again.",
        details: error?.message,
      },
      { status: 500 }
    );
  }
}
