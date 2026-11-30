# English Saathi - Setup & Deployment Guide 🚀
*आपला इंग्रजी मित्र | आपका अंग्रेजी साथी*

This guide walks you step-by-step through setting up **Firebase** (Authentication, Firestore, Storage, and Admin SDK), Google Gemini API, running tests locally, and deploying to Vercel.

---

## 📋 Manual Setup Checklist (Firebase)

### Step 1: Create a Firebase Project & Register Web App
1. Go to the [Firebase Console](https://console.firebase.google.com/) and sign in with your Google account.
2. Click **"Add project"** (or **"Create a project"**):
   - Project name: `english-saathi` (or any name you choose)
   - Google Analytics: Optional (can leave enabled or disabled)
   - Click **"Create project"** and wait ~20 seconds for initialization.
3. In the project overview page, click the **Web icon `</>`** to add a Web App:
   - App nickname: `English Saathi Web`
   - Leave "Firebase Hosting" unchecked for now (we use Vercel for Next.js App Router)
   - Click **"Register app"**.
4. Firebase will display your `firebaseConfig` object:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "your-app.firebaseapp.com",
     projectId: "your-app",
     storageBucket: "your-app.firebasestorage.app",
     messagingSenderId: "123456789...",
     appId: "1:123456789:web:abcdef..."
   };
   ```
5. Copy these values into your `.env.local`:
   - `NEXT_PUBLIC_FIREBASE_API_KEY` = `apiKey`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` = `authDomain`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID` = `projectId`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` = `storageBucket`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` = `messagingSenderId`
   - `NEXT_PUBLIC_FIREBASE_APP_ID` = `appId`

---

### Step 2: Enable Firebase Authentication
1. In the left navigation menu, click **Build** ➔ **Authentication**.
2. Click **"Get started"**.
3. Under the **Sign-in method** tab:
   - Click **Email/Password**:
     - Toggle **Enable** to ON.
     - (Optional) Toggle **Email link (passwordless sign-in)** to ON if you wish to use magic links.
     - Click **Save**.
   - Click **Add new provider** ➔ select **Google**:
     - Toggle **Enable** to ON.
     - Choose your project support email from the dropdown.
     - Click **Save**.
4. Under the **Settings** tab ➔ **Authorized domains**:
   - Verify `localhost` is listed.
   - When deploying to Vercel later, add your custom domain or `*.vercel.app`.

---

### Step 3: Create Cloud Firestore Database & Deploy Security Rules
1. In the left navigation menu, click **Build** ➔ **Firestore Database**.
2. Click **"Create database"**:
   - Location: Select `asia-south1 (Mumbai)` or the region closest to your users.
   - Security rules: Choose **"Start in production mode"**.
   - Click **"Create"**.
3. In the Firestore tab, click the **Rules** tab at the top:
   - Copy the contents of [`firestore.rules`](file:///c:/Users/jakho/OneDrive/Desktop/PROJECTS/ENGLISH%20SAATHI/firestore.rules) from this project.
   - Paste it into the Firebase Rules editor and click **"Publish"**.
   - This enforces strict user ownership: users can only read and write their own documents (`profiles/{uid}`, `user_stats/{uid}`, `user_progress/{id}`, `user_dictionary/{id}`).

---

### Step 4: Create Firebase Storage Bucket & Deploy Rules
1. In the left navigation menu, click **Build** ➔ **Storage**.
2. Click **"Get started"**:
   - Choose **"Start in production mode"**.
   - Cloud Storage location: Select `asia-south1` (or your default region).
   - Click **"Done"**.
3. Click the **Rules** tab at the top:
   - Copy the contents of [`storage.rules`](file:///c:/Users/jakho/OneDrive/Desktop/PROJECTS/ENGLISH%20SAATHI/storage.rules) from this project.
   - Paste it into the Rules editor and click **"Publish"**.
   - This secures user avatars (2MB image limit), speech recordings (10MB audio limit), and sets lesson audio to public read.

---

### Step 5: Generate Firebase Admin SDK Service Account Key
To allow privileged server-side XP awards and server operations:
1. In the Firebase Console, click the **Gear icon (Project settings)** in the top left menu.
2. Select the **"Service accounts"** tab.
3. Click the blue button: **"Generate new private key"**, then confirm **"Generate key"**.
4. A JSON file will download to your computer. Open it in a text editor to copy:
   - `project_id` ➔ `FIREBASE_PROJECT_ID` in `.env.local`
   - `client_email` ➔ `FIREBASE_CLIENT_EMAIL` in `.env.local`
   - `private_key` ➔ `FIREBASE_PRIVATE_KEY` in `.env.local` *(keep the quotes and `\n` characters intact)*.

---

### Step 6: Get a Google Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Sign in with your Google account.
3. Click **"Create API key"**.
4. Select or create a project.
5. Copy the generated key and paste into `.env.local`:
   ```bash
   GEMINI_API_KEY="AIzaSy..."
   GEMINI_MODEL="gemini-2.5-flash"
   ```
*(Note: If left empty, the app runs gracefully in simulated **DEMO MODE** without crashing).*

---

### Step 7: Verify `.env.local`
Your `.env.local` should look like this:
```bash
# Firebase Client (Safe for browser)
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSy..."
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-app.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-app"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-app.firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="123456789..."
NEXT_PUBLIC_FIREBASE_APP_ID="1:123456789:web:abcdef..."

# Firebase Admin SDK (Server-only)
FIREBASE_PROJECT_ID="your-app"
FIREBASE_CLIENT_EMAIL="firebase-adminsdk-xxxxx@your-app.iam.gserviceaccount.com"
FIREBASE_PRIVATE_KEY="<paste_your_private_key_from_service_account_json>"

# Google Gemini AI (Server-only)
GEMINI_API_KEY="AIzaSy..."
GEMINI_MODEL="gemini-2.5-flash"

# App URL & Rates
NEXT_PUBLIC_APP_URL="http://localhost:3001"
RATE_LIMIT_REQUESTS_PER_MINUTE="30"
RATE_LIMIT_MAX_MESSAGE_LENGTH="500"
RATE_LIMIT_MAX_TOKENS="800"
```

---

### Step 8: Run Locally and Test
```bash
# Install dependencies (if not already installed)
npm install

# Run automated tests
npm test

# Run secret leak security check
npm run audit:secrets

# Start development server
npm run dev
```
Open **[http://localhost:3001](http://localhost:3001)** in your browser!

---

### Step 9: Deploy to Vercel
1. Push your repository to GitHub or GitLab.
2. Go to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import the `english-saathi` repository.
4. In the **Environment Variables** section, copy and paste all the keys from your `.env.local`.
   - Update `NEXT_PUBLIC_APP_URL` to your production domain (e.g. `https://english-saathi.vercel.app`).
5. Click **"Deploy"**.
6. Once deployed, copy your Vercel URL and add it to **Firebase Console ➔ Authentication ➔ Settings ➔ Authorized domains**.

---

### Step 10: Testing on Mom's Android Phone 📱
Follow these simple steps to test on a real phone:
1. Open Chrome on the Android phone.
2. Navigate to your app link (`http://<your-laptop-ip>:3001` or your Vercel production URL).
3. **Install as PWA**:
   - Tap the three dots menu (⋮) in Chrome ➔ tap **"Add to Home screen"** (or tap the "Install App" banner at the bottom).
   - An "English Saathi" icon with the orange star logo will appear on the phone's home screen.
4. **Microphone & Voice Test**:
   - Open the app from the home screen.
   - Choose language: **मराठी (Marathi)** or **हिंदी (Hindi)**.
   - Tap **"सुरू करा (Start Learning)"** ➔ select Lesson 1 (Good Morning).
   - Tap the blue Speaker icon 🔊 to test Audio Output (listen to English & native translation).
   - Tap the Speed toggle (1.0x / 0.8x) to hear slow pronunciation.
   - Go to **AI Tutor** (बोलण्याचा सराव) ➔ tap the microphone button 🎙️.
   - Grant microphone permission when prompted by Android.
   - Speak: *"Good morning, how are you?"*
   - Verify speech is transcribed into the box and the tutor answers in encouraging Marathi/Hindi.
