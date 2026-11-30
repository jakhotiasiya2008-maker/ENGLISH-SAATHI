import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { env } from "@/lib/env";
import { GoogleGenerativeAI } from "@google/generative-ai";

const requestSchema = z.object({
  targetSentence: z.string().min(1),
  userSentence: z.string().min(1).max(300),
  nativePrompt: z.string().optional(),
  acceptedAlternatives: z.array(z.string()).default([]),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parseResult = requestSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parseResult.error.format() },
        { status: 400 }
      );
    }

    const { targetSentence, userSentence, nativePrompt, acceptedAlternatives } =
      parseResult.data;

    const normalizedUser = userSentence.trim().toLowerCase().replace(/[.,!?;:]/g, "");
    const normalizedTarget = targetSentence.trim().toLowerCase().replace(/[.,!?;:]/g, "");
    const normalizedAlternatives = acceptedAlternatives.map((alt) =>
      alt.trim().toLowerCase().replace(/[.,!?;:]/g, "")
    );

    // Rule-based exact / alternative match check
    const isDirectMatch =
      normalizedUser === normalizedTarget ||
      normalizedAlternatives.includes(normalizedUser);

    if (isDirectMatch) {
      return NextResponse.json({
        isCorrect: true,
        method: "rule_match",
        feedback: "Perfect! Your sentence is grammatically exact.",
      });
    }

    // If Gemini API Key is configured, perform semantic equivalence check
    if (env.geminiApiKey) {
      try {
        const genAI = new GoogleGenerativeAI(env.geminiApiKey);
        const model = genAI.getGenerativeModel({
          model: env.geminiModel,
          generationConfig: { maxOutputTokens: 150, temperature: 0.1 },
        });

        const prompt = `You are a warm, bilingual English teacher for Indian learners.
A student was trying to translate or construct the English sentence: "${targetSentence}" (meaning: "${nativePrompt || ""}").
The student wrote: "${userSentence}".

Is the student's sentence grammatically correct and naturally conveying the same meaning in English?
Reply ONLY with a JSON object in this format:
{"isCorrect": true/false, "explanation": "Brief 1-sentence encouraging feedback in English with simple words."}`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const cleanedJson = text.replace(/```json/g, "").replace(/```/g, "").trim();
        const parsed = JSON.parse(cleanedJson);

        return NextResponse.json({
          isCorrect: Boolean(parsed.isCorrect),
          method: "gemini_ai",
          feedback: parsed.explanation || (parsed.isCorrect ? "Great sentence!" : "Not quite right, check your words."),
        });
      } catch (aiErr) {
        console.warn("Gemini builder check fallback to rule-matching:", aiErr);
      }
    }

    // Default rule check failure
    return NextResponse.json({
      isCorrect: false,
      method: "rule_match",
      feedback: `Almost there! Expected: "${targetSentence}"`,
    });
  } catch (error) {
    console.error("Sentence builder check error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
