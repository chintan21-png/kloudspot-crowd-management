# Crowd Management Dashboard

A React + TypeScript analytics dashboard for monitoring site-level crowd occupancy, footfall, dwell time, demographic breakdowns, and visitor entry/exit records.

## Features

- **Authentication & Route Protection**
  - Email/password login (`/login`) and user onboarding (`/signup`) using Formik + Yup validation
  - JWT persistence with automatic `Authorization: Bearer <token>` header injection and `401` session expiration handling
  - Protected dashboard routes (`/overview`, `/crowd-entries`) and public-only auth routes
- **Multi-Site Switching**
  - Header site selector powered by `GET /api/sites` and `GET /api/sites/{id}`
  - Persists selected site across pages and sessions
- **Overview Dashboard (`/overview`)**
  - Summary KPI cards: **Live Occupancy**, **Today's Footfall**, and **Avg Dwell Time** with day-over-day comparison trends
  - **Overall Occupancy** time-series area chart with a `LIVE` indicator for today's range
  - **Demographics** donut chart (`Males` vs `Females`) and hourly **Demographics Analysis** trend chart
  - Date picker and manual refresh controls
- **Crowd Entries (`/crowd-entries`)**
  - Paginated visitor entry/exit table showing visitor name, zone, sex/gender, entry time, exit time (or `Active` status), and dwell duration
  - Date filter, rows-per-page selector (`10`, `25`, `50`), and page navigation controls

## Tech Stack

- **Framework:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4, Lucide Icons
- **Data Fetching & State:** TanStack React Query, Axios, React Context
- **Routing:** React Router v7
- **Forms & Validation:** Formik, Yup
- **Charts:** Recharts

## Project Structure

```text
src/
├── api/                 # Axios client, interceptors, and API endpoint functions
├── assets/              # Static images and SVG assets
├── components/          # Shared UI, brand, and layout components (SiteSelector, Button, etc.)
├── config/              # Environment configuration (env.ts)
├── context/             # AuthContext and SiteContext providers
├── features/
│   ├── auth/            # Login/Signup forms, validation schemas, auth mutations
│   ├── crowd-entries/   # Entry-exit table, pagination controls, query hook
│   └── overview/        # KPI cards, Recharts visualizations, overview query hook
├── hooks/               # Custom hooks (useAuth, useSite)
├── layouts/             # Authenticated dashboard shell (sidebar + header)
├── pages/               # Top-level route pages
├── routes/              # ProtectedRoute and PublicOnlyRoute guards
├── types/               # TypeScript interfaces for auth, sites, and analytics
└── utils/               # Date/time formatting, JWT decoding, API error parsing
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd crowd-management
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `.env` if needed:
   ```env
   VITE_API_BASE_URL=https://hiring-dev.internal.kloudspot.com
   VITE_SITE_ID=avenue-mall
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build locally |

## API Endpoints Integrated

- **Auth:** `POST /api/auth/login`, `POST /api/user/create`
- **Sites:** `GET /api/sites`, `GET /api/sites/{id}`
- **Analytics:**
  - `POST /api/analytics/dwell`
  - `POST /api/analytics/footfall`
  - `POST /api/analytics/occupancy`
  - `POST /api/analytics/demographics`
  - `POST /api/analytics/entry-exit`
