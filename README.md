# TinyLink - URL Shortener

A full-featured URL shortener application similar to bit.ly, built with React, Express, and Supabase.

## Features

- **Create Short Links**: Convert long URLs into short, shareable links with optional custom codes
- **Click Tracking**: Track total clicks and last clicked time for each link
- **Link Management**: View, search, filter, and delete links from the dashboard
- **Statistics Page**: Detailed analytics for individual links
- **Responsive Design**: Clean, modern UI built with Material-UI that works on all devices
- **Real-time Validation**: Inline form validation with user-friendly error messages
- **Health Check**: System health and uptime monitoring endpoint

## Tech Stack

### Frontend
- React 18 with TypeScript
- Material-UI (MUI) for components
- React Router for navigation
- Vite for build tooling

### Backend
- Node.js with Express 5
- TypeScript
- Zod for validation
- Supabase (PostgreSQL) for data persistence

## Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier works)

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd tinylink
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:
```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_API_URL=http://localhost:3001
PORT=3001
```

4. Build the project:
```bash
npm run build
```

## Running Locally

### Development Mode

Run frontend and backend separately:

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
npm run dev:server
```

The frontend will be available at `http://localhost:5173` and the backend API at `http://localhost:3001`.

### Production Mode

```bash
npm run build
npm run server
```

## Database Schema

The application uses a single `links` table with the following structure:

- `id`: UUID primary key
- `code`: Unique short code (6-8 alphanumeric characters)
- `target_url`: The original long URL
- `total_clicks`: Number of times the link was accessed
- `last_clicked_at`: Timestamp of last click
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

Row Level Security (RLS) is enabled with public access policies for this demo application.

## API Endpoints

### Health Check
- **GET** `/healthz` - Returns comprehensive system health status including:
  - Service uptime and timestamp
  - System details (platform, architecture, Node.js version)
  - Memory usage (total, free, process heap)
  - System load average and hostname
  - Process details (PID, memory usage, CPU usage)

### Links Management
- **POST** `/api/links` - Create a new short link (409 if code exists)
- **GET** `/api/links` - List all links
- **GET** `/api/links/:code` - Get stats for a specific link
- **DELETE** `/api/links/:code` - Delete a link

### Redirect
- **GET** `/:code` - Redirect to target URL (302) and increment click count

## Application Routes

- `/` - Dashboard (list, search, create, delete links)
- `/code/:code` - Statistics page for individual link
- `/:code` - Redirect endpoint

## Deployment

### Recommended Platforms

#### Option 1: Render (Backend) + Vercel (Frontend)
1. Deploy backend to Render
2. Deploy frontend to Vercel
3. Update `VITE_API_URL` to point to Render backend URL

#### Option 2: Vercel (Fullstack)
1. Configure Vercel to build both frontend and backend
2. Use Vercel serverless functions for API routes

#### Option 3: Railway
1. Connect GitHub repository
2. Railway auto-detects Node.js project
3. Add environment variables
4. Deploy

### Environment Variables for Production

Make sure to set these in your hosting platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_API_URL` (your production API URL)
- `PORT` (for backend, usually auto-set by hosting provider)

## Code Structure

```
.
├── server/                 # Backend Express server
│   ├── index.ts           # Main server entry point
│   ├── routes/            # API route handlers
│   ├── middleware/        # Express middleware
│   ├── utils/             # Utilities (DB, validators)
│   └── types/             # TypeScript types
├── src/                   # Frontend React app
│   ├── App.tsx            # Main app component
│   ├── components/        # Reusable components
│   ├── pages/             # Page components
│   ├── services/          # API client
│   └── types/             # TypeScript types
└── supabase/              # Database migrations
```

## Validation Rules

- **URLs**: Must start with `http://` or `https://`
- **Custom Codes**: 6-8 alphanumeric characters `[A-Za-z0-9]{6,8}`
- **Auto-generated Codes**: 6 random alphanumeric characters

## Features Highlights

### Dashboard
- Table view of all short links
- Search/filter by code or URL
- Click to copy short links
- View detailed stats for each link
- Delete links with confirmation
- Empty state with call-to-action

### Create Link Dialog
- URL validation with inline error messages
- Optional custom code input
- Auto-generation of random codes
- Duplicate code detection
- Loading states and error handling

### Stats Page
- Total clicks counter
- Creation date
- Last clicked timestamp
- Copy buttons for code, short URL, and target URL
- Open in new tab functionality
- Responsive card layout

## Testing

The application follows the specification for automated testing:

- Health endpoint returns 200
- Creating links works correctly
- Duplicate codes return 409
- Redirects work and increment click count
- Deletion stops redirects (returns 404)
- All endpoints follow naming conventions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Author

Built as a take-home assignment demonstrating full-stack development skills with React, Express, TypeScript, and Supabase.
