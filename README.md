# English Saathi (इंग्लिश साथी) 🇮🇳
### *Learn Spoken English with Confidence Through Marathi & Hindi*

English Saathi is a production-ready, full-stack Progressive Web Application (PWA) specifically engineered for Indian learners, parents, and first-time smartphone users who want to speak English fluently in daily life without fear or embarrassment.

---

## 🌟 Key Features

1. **Bilingual by Design (मराठी, हिंदी, English)**:
   - Complete interface, error messages, and explanations are available in Marathi, Hindi, and English with instant switching.
   - Large touch targets (min 48px), high contrast, and accessible typography tailored for elder learners and parents.

2. **22 Structured Practical Lessons Across 6 Modules**:
   - Module 1: Greetings & Daily Introductions (Lessons 1-4)
   - Module 2: Home & Daily Routine (Lessons 5-8)
   - Module 3: Market & Shopping (Lessons 9-12)
   - Module 4: Travel & Commute (Lessons 13-16)
   - Module 5: Workplace & Practical Life (Lessons 17-20)
   - Module 6: Health & Emergencies (Lessons 21-22)

3. **110+ Vocabulary Flashcards with Audio & Phonetics**:
   - Devanagari phonetics (e.g. "हे-लो", "ब्रेक-फस्ट", "कॉस्ट").
   - Normal (1.0x) and Slow (0.7x) speech synthesis playback.
   - One-tap "Save to Personal Dictionary".

4. **Interactive Sentence Builder Game**:
   - Arranges scattered word blocks into grammatically sound sentences.
   - Server-side semantic equivalence verification using Google Gemini with fallback rule-based matching.

5. **Patient AI Tutor Roleplay (Powered by Google Gemini)**:
   - 10 realistic Indian scenarios: At the Vegetable Market (Bhajiwala), Booking an Auto-Rickshaw, Doctor's Clinic, Local Chai Stall, Asking Street Directions, Railway Ticket Counter, Buying Clothes, Job Interview, Cafe Order, Office Phone Call.
   - Provides spoken English responses, Marathi/Hindi translations, and gentle micro-feedback tips.
   - Runs in clearly labeled **DEMO MODE** if API keys are not supplied.

6. **Voice Layer & Microphone Speech Practice**:
   - Built on a swappable `VoiceProvider` interface (Browser Web Speech API default, ready for Cloud STT/TTS).
   - Strict privacy: Microphone permission only requested upon explicit user tap.
   - Honest word-match feedback instead of fake percentage accuracy scores.
   - 100% functional text-only fallback.

7. **Spaced Repetition (SuperMemo SM-2) Flashcard Review**:
   - Timed daily reviews calculated based on user recall difficulty (Hard, Good, Easy).
   - Prevents memory decay and reinforces vocabulary retention.

8. **Gamified Rewards & Motivation**:
   - Daily Streak tracking calculated in the user's local timezone (`Asia/Kolkata`).
   - Daily Missions with claimable XP rewards.
   - 10 collectible milestone badges (First Step, 3-Day Warrior, 7-Day Champion, Word Collector, Sentence Architect, etc.).
   - Confetti bursts on lesson and builder completions.

9. **Guest / Local-Demo Mode & One-Tap Account Migration**:
   - Users can test all learning features immediately without creating an account.
   - When ready to register, their local guest progress (XP, streak, completed lessons) is automatically transferred to their permanent Firebase account.

10. **Data Privacy & GDPR Rights**:
    - "Download My Data" (JSON export).
    - "Delete My Conversation History" option.
    - Strict Firestore and Storage security rules enforcing user ownership.

---

## 🏗️ Architecture & Technology Stack

```
┌─────────────────────────────────────────────────────────────┐
│                       Browser / PWA                         │
│  Next.js 16 (App Router) + TypeScript + Tailwind CSS       │
│  Web Speech API (TTS & STT via VoiceProvider)               │
│  Local Progress Sync + Service Worker Offline Cache         │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTPS / WSS
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                    Next.js Server API                       │
│  /api/tutor/chat (Gemini AI + Rate Limiting + Demo Fallback)│
│  /api/builder/check (Semantic Matching + Zod Validation)    │
│  /api/learning/award-xp (Firestore Batch + Daily Caps)      │
│  /api/health (Uptime + Configuration status)                │
└──────────────┬──────────────────────────────┬───────────────┘
               │                              │
               ▼                              ▼
┌──────────────────────────────┐ ┌────────────────────────────┐
│      Google Gemini API       │ │          Firebase          │
│  gemini-2.5-flash            │ │  Auth (Email, Google, Link)│
│  Server-side system prompt   │ │  Cloud Firestore + Rules   │
│  Strict token limits         │ │  Storage (Avatars, Audio)  │
└──────────────────────────────┘ └────────────────────────────┘
```

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Lucide React, Canvas Confetti.
- **Backend**: Next.js Server Route Handlers, Zod schema validation, In-memory Sliding Window Rate Limiter.
- **Database & Auth**: Firebase Auth (Email/Password, Google OAuth, Magic Links), Cloud Firestore (`firestore.rules`), Firebase Admin SDK.
- **AI Engine**: Google Gemini API (`@google/generative-ai`), server-side only with transient error handling and demo fallback.
- **Voice**: Browser Web Speech API (`SpeechSynthesis` & `webkitSpeechRecognition`) behind an extensible `VoiceProvider` interface.
- **PWA**: Web App Manifest (`manifest.webmanifest`), custom Service Worker (`public/sw.js`), offline lesson fallback.

---

## 🔐 Credentials & Secrets

The following environment variables are used by the application:

| Variable | Scope | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Client & Server | Firebase Web Client API Key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Client & Server | Firebase Auth Domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Client & Server | Firebase Project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Client & Server | Firebase Cloud Storage Bucket URL |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Client & Server | Firebase Cloud Messaging Sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Client & Server | Firebase Web App ID |
| `FIREBASE_PROJECT_ID` | Server Only | Firebase Admin Project ID |
| `FIREBASE_CLIENT_EMAIL` | Server Only | Firebase Admin Service Account Email |
| `FIREBASE_PRIVATE_KEY` | Server Only | Firebase Admin Service Account Private Key |
| `GEMINI_API_KEY` | Server Only | Google AI Studio API Key (Runs in Demo Mode if blank) |
| `GEMINI_MODEL` | Server Only | Gemini model name (default: `gemini-2.5-flash`) |
| `NEXT_PUBLIC_APP_URL` | Client & Server | App URL (`http://localhost:3001` or production URL) |
| `RATE_LIMIT_REQUESTS_PER_MINUTE` | Server Only | Max AI tutor requests per minute (default: `30`) |
| `RATE_LIMIT_MAX_MESSAGE_LENGTH` | Server Only | Max character limit for user input (default: `500`) |
| `RATE_LIMIT_MAX_TOKENS` | Server Only | Max tokens in AI responses (default: `800`) |

*Security Guard: A built-in CI check (`npm run audit:secrets`) scans all committed files and client bundles to prevent secret leaks.*

---

## 🧪 Testing Results

Run the automated test suites:

```bash
# 1. Run Unit Tests (SM-2, Word Match, Rate Limiting, Safe Env)
npm test

# 2. Run Secret Leak & Security Audit
npm run audit:secrets

# 3. Type-check & Production Build
npm run build
```

### Test Suite Summary:
- **Spaced Repetition (SM-2)**: Verified first review (interval 1), second review (interval 6), failed recall reset (interval 1), and ease factor bounds.
- **Word Match Accuracy**: Verified exact match, casing/punctuation invariance, and missing-word identification.
- **Rate Limiting**: Verified request quota enforcement and reset timing calculation.
- **Secret Scanner**: Verified zero leaked credentials or client-bundled server secrets.
- **Next.js Production Build**: All routes compiled and optimized statically/dynamically with zero TypeScript errors.

---

## 👵 Mother's Phone Testing Checklist (Real Android Device)

1. Open Google Chrome on the phone and visit your deployed URL (e.g. `http://<your-laptop-ip>:3001` or your Vercel production URL).
2. Tap the language selector and choose **मराठी** or **हिंदी**.
3. Tap the Chrome menu (⋮) ➔ **"Install app"** or **"Add to Home screen"**.
4. Launch English Saathi from the home screen icon.
5. Tap **"▶ साथीचा आवाज ऐका"** on the home screen to test speech synthesis.
6. Open **धडे (Lessons)** ➔ **धडा १** ➔ Tap **"ऐका"** and **"हळू ऐका"** on vocabulary cards.
7. Open **वाक्य बनवा (Sentence Builder)** ➔ Tap word chips to assemble a sentence and check.
8. Open **साथी शिक्षक (AI Tutor)** ➔ Choose **"भाजी मंडईत कांदे-बटाटे खरेदी"**.
9. Tap the microphone button, grant audio permission, and speak: *"How much for one kilo?"*
10. Check that the response speaks clearly and displays the Marathi translation!
