# PrepPath

PrepPath is a full-stack PTE Academic / IELTS-style English practice platform. It helps learners practice reading, listening, writing, and speaking skills, submit answers, receive automated scoring/feedback, and track progress over time.

## Overview

This repository contains two applications:

- `backend/` — Express + TypeScript REST API (MongoDB, JWT auth, Gemini-powered evaluation, Cloudinary audio storage)
- `web-frontend/` — Next.js 16 web app (App Router, React 19, Tailwind CSS 4, Zustand)

## Features

- **Authentication** — Register, login, refresh-token flow, logout, protected routes
- **Skill practice** — Dedicated practice flows for:
  - Reading: Multiple choice, Re-order paragraphs
  - Listening: Write from dictation
  - Writing: Essay submission
  - Speaking: Read aloud (audio upload)
- **Automated scoring & feedback** — Objective checks for structured answers and AI-assisted evaluation for writing/speaking (Gemini)
- **Audio handling** — Speaking answers uploaded and stored via Cloudinary
- **Progress tracking** — Dashboard summary, skill performance, trends, weak-skill insights, and recommendations
- **Attempt history** — Review past attempts with scores, answers, and feedback
- **Profile management** — Authenticated user profile endpoints
- **Modern UI** — Responsive landing page + dashboard experience with theme support

## Tech Stack

### Frontend (`web-frontend`)
- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Zustand (client auth state)
- Axios (API client with auth/refresh interceptors)
- React Hook Form + Zod
- Recharts (progress visualizations)
- Radix/Base UI + Lucide icons

### Backend (`backend`)
- Node.js + Express 5 + TypeScript
- MongoDB + Mongoose
- JWT authentication (`jsonwebtoken`) + bcrypt password hashing
- Zod request validation
- Multer (audio uploads)
- Cloudinary (media storage)
- Google Gemini (`@google/genai`) for AI scoring/feedback
- Helmet + CORS

## Project Structure

```text
EnglishTest_app/
├── backend/
│   ├── src/
│   │   ├── config/         # env, db, cloudinary, gemini config
│   │   ├── controllers/    # request handlers
│   │   ├── middleware/     # auth, validation, error handling
│   │   ├── models/         # Mongoose models (User, Question, Attempt, RefreshToken)
│   │   ├── routes/         # API route definitions
│   │   ├── services/       # business logic (auth, attempts, scoring, AI, progress)
│   │   ├── seed/           # database seed script
│   │   ├── utils/          # helpers (JWT, async handler, errors, upload)
│   │   ├── app.ts          # Express app setup
│   │   └── server.ts       # server bootstrap
│   ├── .env.example
│   └── package.json
├── web-frontend/
│   ├── app/                # Next.js routes (landing, auth, dashboard pages)
│   ├── components/         # shared UI/layout/landing components
│   ├── features/           # feature modules (auth, practice, progress, history, profile)
│   ├── services/           # API service layer
│   ├── store/              # Zustand stores
│   ├── types/              # shared frontend types
│   ├── constants/          # route/constants
│   ├── .env.example
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20+ (recommended)
- npm
- MongoDB database (local or Atlas)
- Cloudinary account (for speaking audio uploads)
- Gemini API key (for AI-based writing/speaking evaluation)

### 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd EnglishTest_app

cd backend
npm install

cd ../web-frontend
npm install
```

### 2. Configure environment variables

Create environment files from the provided examples.

**Backend** (`backend/.env`):

```env
NODE_ENV=development
PORT=5000
MONGODB_URI="your_mongodb_connection_string"
CLIENT_URL=http://localhost:3000

JWT_SECRET="your_jwt_secret"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_SECRET="your_jwt_refresh_secret"
JWT_REFRESH_EXPIRES_IN="7d"

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.0-flash
```

**Frontend** (`web-frontend/.env`):

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

> Note: Keep real secrets out of version control.

### 3. (Optional) Seed questions

From `backend/`:

```bash
npm run seed
```

### 4. Run the apps

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend (in a separate terminal):

```bash
cd web-frontend
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health check: http://localhost:5000/api/health

## Available Scripts

### Backend (`backend/package.json`)

| Command | Description |
|---|---|
| `npm run dev` | Start API in watch mode (`tsx watch`) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run start` | Run compiled server (`node dist/server.js`) |
| `npm run seed` | Seed question data |

### Frontend (`web-frontend/package.json`)

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## API Overview

Base URL: `/api/v1`

### Auth
- `POST /auth/register` — Create account
- `POST /auth/login` — Login and receive tokens
- `POST /auth/refresh` — Refresh access token
- `POST /auth/logout` — Logout / invalidate refresh token

### Users
- `GET /users/me` — Get current user profile (protected)
- `PATCH /users/me` — Update current user profile (protected)

### Questions
- `GET /questions` — List questions (protected, supports filters)
- `GET /questions/:id` — Get question by ID (protected)

### Attempts
- `POST /attempts` — Submit a text/choice answer (protected)
- `POST /attempts/audio` — Submit speaking audio answer (protected)
- `GET /attempts` — Get attempt history (protected)
- `GET /attempts/:id` — Get attempt details (protected)

### Progress
- `GET /progress/summary` — Overall/skill performance summary (protected)
- `GET /progress/trend` — Performance trend data (protected)
- `GET /progress/recommendation` — Recommended next practice (protected)

## Data Model (Core)

- **Question** — skill, type, prompt/content, options, hidden answer key
- **Attempt** — user answer/audio, score, status, feedback, timestamps
- **User** — account/profile data
- **RefreshToken** — refresh-token persistence for auth sessions

Supported skills: `reading`, `listening`, `writing`, `speaking`  
Supported question types: `MCQ_SINGLE`, `REORDER_PARAGRAPHS`, `WRITE_FROM_DICTATION`, `ESSAY`, `READ_ALOUD`

## Notes

- The frontend includes an Axios interceptor that automatically refreshes access tokens on `401` responses (except auth endpoints).
- Speaking submissions are rate-limited by a speaking-limit check before audio processing.
- AI scoring depends on valid Gemini configuration; non-AI question types are scored deterministically.

## License

ISC (backend package metadata). Add a root LICENSE file if you plan to distribute this project publicly.
