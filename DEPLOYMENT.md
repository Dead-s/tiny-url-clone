# Deployment Guide

This guide provides step-by-step instructions for deploying TinyLink to various hosting platforms.

## Prerequisites

Before deploying, ensure you have:

1. A Supabase account with a project created
2. Your Supabase credentials:
   - Project URL
   - Anon/Public Key
3. A GitHub account (for most platforms)
4. Your code pushed to a GitHub repository

## Option 1: Deploy to Render (Recommended for Beginners)

Render provides free hosting for both frontend and backend.

### Step 1: Deploy Backend

1. Go to [render.com](https://render.com) and sign up/login
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `tinylink-api`
   - **Environment**: `Node`
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run server`
5. Add environment variables:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon key
6. Click "Create Web Service"
7. Wait for deployment (5-10 minutes)
8. Copy your backend URL (e.g., `https://tinylink-api.onrender.com`)

### Step 2: Deploy Frontend

1. On Render dashboard, click "New +" → "Static Site"
2. Connect the same GitHub repository
3. Configure:
   - **Name**: `tinylink-frontend`
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Add environment variables:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon key
   - `VITE_API_URL`: Your backend URL from Step 1
5. Click "Create Static Site"
6. Wait for deployment
7. Your app is live!

## Option 2: Deploy to Vercel

Vercel is excellent for fullstack applications and offers generous free tier.

### Prerequisites
- Install Vercel CLI: `npm install -g vercel`

### Steps

1. Login to Vercel:
   ```bash
   vercel login
   ```

2. From your project directory:
   ```bash
   vercel
   ```

3. Follow the prompts:
   - Set up and deploy? `Y`
   - Scope: Select your account
   - Link to existing project? `N`
   - Project name: `tinylink`
   - Directory: `./`
   - Override settings? `N`

4. Add environment variables via Vercel dashboard:
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
     - `VITE_API_URL` (your Vercel URL)

5. Redeploy:
   ```bash
   vercel --prod
   ```

## Option 3: Deploy to Railway

Railway offers excellent developer experience with automatic deployments.

### Steps

1. Go to [railway.app](https://railway.app)
2. Sign up/login with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your TinyLink repository
5. Railway will auto-detect Node.js
6. Add environment variables in Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_API_URL` (Railway will provide a public URL)
7. Railway will automatically deploy
8. Access your app via the provided URL

## Option 4: Deploy to Netlify (Frontend) + Backend separately

### Frontend on Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repo
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_API_URL` (your backend URL)
6. Deploy

### Backend Options

Deploy the backend separately to:
- Render (see Option 1)
- Railway (see Option 3)
- Heroku
- AWS Lambda/Elastic Beanstalk

## Supabase Setup

Your Supabase database should already have the migrations applied. If deploying to a new Supabase instance:

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy the migration content from `supabase/migrations/`
4. Run the SQL in the editor

## Environment Variables Summary

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | `https://xxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Supabase public anon key | `eyJhbGc...` |
| `VITE_API_URL` | Backend API URL | `https://api.example.com` |
| `PORT` | Server port (usually auto-set) | `3001` |

## Post-Deployment Checklist

- [ ] Health check works: Visit `https://your-domain.com/healthz`
- [ ] Can create a link from the dashboard
- [ ] Short links redirect correctly
- [ ] Click counts increment
- [ ] Can delete links
- [ ] Stats page displays correctly
- [ ] Mobile responsiveness works

## Common Issues

### CORS Errors
If you get CORS errors, ensure:
1. Backend URL in `VITE_API_URL` is correct
2. CORS is enabled in the Express server (already configured)

### 404 on Refresh
For SPAs, configure your hosting platform to redirect all routes to `index.html`:
- **Vercel**: Already handled by `vercel.json`
- **Netlify**: Add `_redirects` file with `/* /index.html 200`
- **Render**: Configure "Rewrite Rules" in dashboard

### Environment Variables Not Working
- Ensure all variables start with `VITE_` for frontend
- Rebuild after adding environment variables
- Clear cache and redeploy

## Monitoring

After deployment, monitor:
- Response times (< 500ms ideal)
- Error rates (should be near 0%)
- Database performance (Supabase dashboard)
- Uptime (use tools like UptimeRobot)

## Scaling

For high traffic:
1. Upgrade Supabase plan for better database performance
2. Add caching layer (Redis/Cloudflare)
3. Use CDN for static assets
4. Enable database connection pooling
5. Add rate limiting to API endpoints

## Support

For deployment issues:
- Check platform documentation
- Verify all environment variables are set
- Check build logs for errors
- Ensure database migrations are applied
