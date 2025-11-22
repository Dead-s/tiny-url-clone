# Quick Start Guide

Get TinyLink running locally in under 5 minutes.

## Prerequisites

- Node.js 18+ installed
- npm installed
- Supabase account (free tier works)

## Step 1: Clone and Install

```bash
git clone <your-repo-url>
cd tinylink
npm install
```

## Step 2: Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_URL=http://localhost:3001
PORT=3001
```

**Where to find Supabase credentials:**
1. Go to [supabase.com](https://supabase.com)
2. Select your project
3. Click "Settings" → "API"
4. Copy "Project URL" and "anon public" key

## Step 3: Database Setup

The database migration is already applied to your Supabase instance if you're using the provided database. If you need to set up a new Supabase project:

1. Go to Supabase SQL Editor
2. Run the migration from the assignment setup

## Step 4: Run Development Servers

**Terminal 1 - Backend:**
```bash
npm run dev:server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## Step 5: Open the App

Open your browser and navigate to:
```
http://localhost:5173
```

The backend API runs on:
```
http://localhost:3001
```

## You're Ready!

Try these actions:
1. ✅ Create a new short link
2. ✅ Copy and test the short URL
3. ✅ View statistics for a link
4. ✅ Delete a link

## Common Issues

### Port Already in Use
If port 3001 or 5173 is taken:
```bash
# Change PORT in .env for backend
PORT=3002

# Vite will auto-select a free port for frontend
```

### CORS Errors
Make sure `VITE_API_URL` in `.env` matches your backend URL exactly.

### Database Connection Errors
- Verify Supabase credentials are correct
- Check that your IP is allowed in Supabase settings
- Ensure the `links` table exists in your database

## Production Build

To build for production:
```bash
npm run build
```

This creates:
- `dist/` - Frontend static files
- `dist/server/` - Compiled backend

## Next Steps

- See [README.md](README.md) for full documentation
- See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment guides
- See [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) for technical overview

## Testing the API

### Health Check
```bash
curl http://localhost:3001/healthz
```

### Create a Link
```bash
curl -X POST http://localhost:3001/api/links \
  -H "Content-Type: application/json" \
  -d '{"target_url": "https://example.com", "code": "test123"}'
```

### Get All Links
```bash
curl http://localhost:3001/api/links
```

### Test Redirect
```bash
curl -I http://localhost:3001/test123
```

## Support

For issues:
1. Check the console for error messages
2. Verify environment variables are set correctly
3. Ensure all dependencies installed: `npm install`
4. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
