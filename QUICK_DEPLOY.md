# 🚀 Quick Deployment Guide

## Your GitHub Repository
✅ **Successfully pushed to**: https://github.com/harshavardhan206/hackathon

---

## Deploy to Vercel (Frontend) - 5 Minutes

### Step 1: Go to Vercel
👉 **Click here**: https://vercel.com/new

### Step 2: Sign In
- Click "Continue with GitHub"
- Authorize Vercel to access your repositories

### Step 3: Import Your Project
- Find and select: **harshavardhan206/hackathon**
- Click "Import"

### Step 4: Configure Project
Leave everything as default, Vercel will auto-detect Vite:
- **Framework Preset**: Vite ✅ (auto-detected)
- **Root Directory**: `./`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### Step 5: Deploy
- Click **"Deploy"** button
- Wait 2-3 minutes for build to complete
- You'll get a URL like: `https://hackathon-xyz.vercel.app`

---

## ⚠️ Important: Backend Setup

Your app needs a backend server. You have 2 options:

### Option A: Use MongoDB Atlas (Recommended for Demo)
For now, your frontend will work for the UI/presentation, but API calls will fail until you deploy the backend.

### Option B: Deploy Backend to Render (Full Functionality)
1. Go to https://render.com
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Select your repository
5. Configure:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
6. Add environment variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: any-secret-key-123
   - `PORT`: 5000
7. Click "Create Web Service"

---

## 📝 After Backend Deployment

Update API URLs in your code:
1. Find all instances of `http://localhost:5000`
2. Replace with your Render URL: `https://your-app.onrender.com`
3. Commit and push changes
4. Vercel will auto-redeploy

---

## 🎯 Quick Demo Link (Frontend Only)
After Vercel deployment, you'll have a live link to show your UI and design!

**Note**: For full functionality (login, data), you'll need to deploy the backend too.
