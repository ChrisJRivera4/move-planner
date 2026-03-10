# 🚚 Chris & Kacey's Move Planner — Deployment Guide

Follow these steps in order. Total time: ~15-20 minutes.

---

## STEP 1: Set Up Firebase (Free Database)

1. Go to **https://console.firebase.google.com**
2. Click **"Create a project"** (or "Add project")
3. Name it something like `move-planner` → click Continue
4. Turn OFF Google Analytics (you don't need it) → click Create Project
5. Once created, click **"Web"** (the `</>` icon) to add a web app
6. Name it `move-planner` → click **Register app**
7. You'll see a code block with `firebaseConfig`. **Copy these values** — you'll need them in Step 3:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`
8. Click Continue to console

### Enable Firestore Database

9. In the left sidebar, click **"Build"** → **"Firestore Database"**
10. Click **"Create database"**
11. Select **"Start in test mode"** (this lets both you and Kacey read/write without login)
12. Pick the server location closest to you (us-central1 is fine for Texas)
13. Click **Enable**

> ⚠️ **Test mode** allows anyone with your URL to read/write data for 30 days.
> This is fine for your move — it's a personal app. After the move, you can
> delete the project or add security rules.

---

## STEP 2: Push Code to GitHub

Open your terminal and navigate to wherever you unzipped the project folder:

```bash
cd move-planner

# Initialize git repo
git init
git add .
git commit -m "Initial move planner"

# Create a new repo on GitHub (do this on github.com first)
# Then connect and push:
git remote add origin https://github.com/YOUR_USERNAME/move-planner.git
git branch -M main
git push -u origin main
```

If you prefer, you can also create the repo on github.com first and upload the files through the web interface.

---

## STEP 3: Deploy on Vercel (Free Hosting)

1. Go to **https://vercel.com** and sign up / log in with your GitHub account
2. Click **"Add New..."** → **"Project"**
3. Find and import your `move-planner` repo from GitHub
4. Before clicking Deploy, expand **"Environment Variables"** and add each of these (using the values from Step 1):

   | Name | Value |
   |------|-------|
   | `VITE_FIREBASE_API_KEY` | your-api-key |
   | `VITE_FIREBASE_AUTH_DOMAIN` | your-project.firebaseapp.com |
   | `VITE_FIREBASE_PROJECT_ID` | your-project-id |
   | `VITE_FIREBASE_STORAGE_BUCKET` | your-project.appspot.com |
   | `VITE_FIREBASE_MESSAGING_SENDER_ID` | your-sender-id |
   | `VITE_FIREBASE_APP_ID` | your-app-id |

5. Click **Deploy**
6. Wait ~1 minute. Vercel will give you a URL like `move-planner-abc123.vercel.app`

**That's it. You're live.** 🎉

---

## STEP 4: Share With Kacey

Send Kacey the Vercel URL. She opens it in any browser — phone, laptop, whatever.
Everything syncs in real time. When she checks off a box, you see it update instantly.

### Optional: Custom Domain

In Vercel project settings → Domains, you can add a nicer URL or even set up a free subdomain.

---

## Running Locally (for development)

If you want to test changes before deploying:

```bash
cd move-planner
npm install

# Create a .env file with your Firebase config
cp .env.example .env
# Edit .env with your actual Firebase values

npm run dev
```

Opens at `http://localhost:5173`. Changes auto-refresh.

---

## Updating the App

After making changes to the code:

```bash
git add .
git commit -m "description of change"
git push
```

Vercel automatically redeploys when you push to GitHub. Takes about 30 seconds.

---

## Troubleshooting

**"Firebase: No Firebase App" error**
→ Double-check your environment variables in Vercel. Make sure there are no extra spaces.

**Data not syncing between devices**
→ Make sure both devices are using the same URL. Check Firestore in Firebase Console to verify data is being written.

**Blank page after deploy**
→ Check the Vercel deployment logs (Vercel dashboard → your project → Deployments → click latest → Logs).

**Want to start fresh / reset all data**
→ Go to Firebase Console → Firestore → delete the collections (packingItems, furniture, moveTasks). The app will recreate default move tasks on next load.
