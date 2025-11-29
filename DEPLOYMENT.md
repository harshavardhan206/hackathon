# Deployment Guide for SMART INVESTMENTS

## Quick Deployment Steps

### 1. Push to GitHub

```bash
# Create a new repository on GitHub (https://github.com/new)
# Then run these commands:

git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy Frontend to Vercel

1. Go to [Vercel](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click "Deploy"

### 3. Deploy Backend to Render

1. Go to [Render](https://render.com)
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name**: smart-investments-api
   - **Root Directory**: `server`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
6. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Your secret key
   - `PORT`: 5000
7. Click "Create Web Service"

### 4. Update Frontend API URLs

After backend deployment, update the API URLs in your frontend:

In all dashboard files, replace:
```javascript
fetch('http://localhost:5000/api/...')
```

With:
```javascript
fetch('https://your-render-app.onrender.com/api/...')
```

Then commit and push changes:
```bash
git add .
git commit -m "Update API URLs for production"
git push
```

Vercel will automatically redeploy.

## Alternative: Deploy Both to Render

You can also deploy both frontend and backend to Render:

1. **Backend**: Follow steps above
2. **Frontend**: Create a new Static Site on Render
   - Build Command: `npm run build`
   - Publish Directory: `dist`

## Environment Variables Needed

### Backend (.env in server directory)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your_secret_key_here
PORT=5000
```

## Post-Deployment

1. Test all features on the deployed site
2. Share your deployment link!

**Frontend URL**: `https://your-app.vercel.app`
**Backend URL**: `https://your-api.onrender.com`
