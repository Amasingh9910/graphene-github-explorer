# GitHub Explorer

A full-stack web app that lets you search any GitHub username and explore their public profile and repositories. Built as part of the Studio Graphene Full Stack Developer assessment.

I chose **Exercise 3 (GitHub Repo Explorer)** because I wanted to work on something that felt closer to real production problems — proxying a third-party API, handling rate limits, and thinking about server-side caching. The other two exercises were more straightforward CRUD apps, and I felt I'd learn more and show more by picking this one even though it was harder to get right.

---

## Live Demo

- **Frontend:** https://graphene-github-explorer.vercel.app
- **Backend:** https://graphene-github-explorer.onrender.com

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Backend | Node.js + Express | Lightweight, fast to set up, good fit for a proxy/API layer |
| Frontend | React (Vite) | Vite's dev speed is noticeably faster than CRA; hooks make state clean |
| Styling | Tailwind CSS | Utility-first means I can iterate on layout quickly without writing separate CSS files |
| Charts | Recharts | Composable React components, good docs, minimal boilerplate |
| Storage | In-memory Map (server) + localStorage (client) | No database needed for a cache with a 60s TTL; localStorage handles recent searches without a backend |
| Testing | Jest + Supertest | Standard Node.js testing stack; Supertest lets me hit real routes without mocking Express |

---

## How to Run Locally

You need Node.js installed. Clone the repo, then run two terminals.

### Terminal 1 — Backend

```bash
cd server
npm install
cp .env.example .env
# open .env and add your GITHUB_TOKEN (optional but recommended for higher rate limits)
npm run dev
```

Server starts at `http://localhost:3001`.

### Terminal 2 — Frontend

```bash
cd client
npm install
npm run dev
```

Frontend starts at `http://localhost:5173`. It proxies `/api` requests to the backend automatically via Vite's dev proxy, so no CORS setup needed locally.

---

## API Documentation

All routes are prefixed with `/api`.

### `GET /health`
Returns server status.
```json
{ "status": "ok", "timestamp": "2024-01-01T00:00:00.000Z" }
```

---

### `GET /api/user/:username`
Fetches a GitHub user's public profile. Cached for 60 seconds.

**Response (200):**
```json
{
  "login": "torvalds",
  "name": "Linus Torvalds",
  "avatar_url": "https://...",
  "bio": "...",
  "location": "Portland, OR",
  "blog": "https://...",
  "company": "Linux Foundation",
  "followers": 236000,
  "following": 0,
  "public_repos": 8,
  "html_url": "https://github.com/torvalds"
}
```

**Error (404):**
```json
{ "error": "GitHub user not found" }
```

**Error (429):**
```json
{ "error": "GitHub API rate limit exceeded. Please wait a moment and try again." }
```

---

### `GET /api/user/:username/repos?page=1&sort=updated`
Fetches a user's public repositories. Cached per (username, page, sort) for 60 seconds.

**Query params:**
- `page` — page number (default: 1, 30 repos per page)
- `sort` — `updated` | `stars` | `full_name` (default: `updated`)

**Response (200):**
```json
{
  "repos": [ { "id": 1, "name": "linux", "description": "...", "stargazers_count": 180000, "language": "C", "updated_at": "...", "default_branch": "master", "open_issues_count": 433 } ],
  "page": 1,
  "hasMore": true
}
```

---

## Project Structure

```
.
├── client/                  React frontend (Vite)
│   ├── src/
│   │   ├── components/      UI components (SearchBar, UserProfile, RepoList, etc.)
│   │   ├── hooks/           useGitHubSearch (data fetching + state), useDebounce
│   │   ├── App.jsx          Root component, recent-searches state
│   │   └── index.css        Tailwind directives
│   ├── vite.config.js       Dev proxy config (/api → localhost:3001)
│   └── tailwind.config.js
│
├── server/                  Express backend
│   ├── routes/
│   │   └── github.js        /api/user/:username and /api/user/:username/repos
│   ├── __tests__/           Jest tests for cache and routes
│   ├── cache.js             In-memory Map cache with 60s TTL
│   ├── index.js             App entry point, CORS, error handler
│   └── .env.example         Environment variable template
│
├── .gitignore
└── README.md
```

---

## Why proxy through the backend?

Two reasons I thought about when designing this:

1. **Token security** — GitHub personal access tokens should never be exposed in the browser bundle. Attaching them server-side in the `Authorization` header keeps them out of the client entirely.
2. **Caching** — By centralising all GitHub requests through our server, we can cache responses and avoid hammering GitHub's API, especially useful in a shared environment or if the app gets real traffic.

The in-memory cache uses a simple `Map` with timestamps. When a key is hit, we compare the stored timestamp to `Date.now()`. If more than 60 seconds have passed, we discard the entry and fetch fresh. It's not persistent across server restarts but is perfectly fine for this use case.

---

## About the Development Process

I used Claude (Anthropic's AI) as an assistant while building this project. The assignment explicitly allows AI tools, and I want to be transparent about it.

What Claude helped with: scaffolding boilerplate, writing Tailwind class combinations, and structuring the Express error-handling middleware.

What I worked through myself: deciding to build Exercise 3 over the other two, choosing the proxy architecture and understanding *why* it matters (token security + caching), designing the component breakdown (separating the data-fetching hook from the display components), deciding on Vite over CRA for development speed, and understanding every piece of code that ended up in the final repo.

I can walk through any file in a technical discussion — that was my personal bar for what I was willing to submit.

---

## Next Steps

Given more time, I would:

- **Persist the cache** to Redis or a JSON file so it survives server restarts
- **Add a search-as-you-type** experience with proper debouncing wired to the API (currently debounce only affects the input, not the fetch)
- **Add a repo language breakdown per-page**, not just the first 30 repos loaded
- **Improve mobile layout** — the two-column grid collapses correctly but the profile card could use better spacing on small screens
- **Add rate limit headers** to the API response so the frontend can show exactly how many requests remain
- **Write more tests** — specifically for the sort behaviour and the load-more pagination flow
