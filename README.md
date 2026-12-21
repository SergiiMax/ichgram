# ichgram

[![CI](https://github.com/SergiiMax/ichgram/actions/workflows/ci.yml/badge.svg)](https://github.com/SergiiMax/ichgram/actions/workflows/ci.yml)

A mini-Instagram built as the final project of the IT Career Hub fullstack course: share photos, follow people, like and comment, get live notifications and chat in real time.

Live demo: the app ran on AWS EC2 from November to December 2026 (see Deployment and CI/CD). Hosting is currently paused to save cloud costs.

## Features

- **Auth** — sign up, log in, log out, password reset by email; JWT access + refresh tokens in HttpOnly cookies with refresh-token rotation and reuse detection
- **Profiles** — own and other users' profiles, edit profile, avatar upload, followers / following lists
- **Posts** — create, edit and delete posts with an image and caption; drag-and-drop upload, emoji picker
- **Likes and comments** — on posts and on comments, with optimistic UI updates
- **Feed** — posts of the people you follow, infinite scroll
- **Explore** — all posts in random order with a mosaic layout, no duplicates while scrolling
- **Search** — users by username or name with debounce, recent searches
- **Notifications** — likes, comments and new followers, delivered live over WebSocket with an unread badge
- **Chat** — one-to-one messages in real time (Socket.io), message history with infinite scroll, optimistic sending
- **Responsive** — phone, tablet and desktop (300 px – 4K)
- **404 and error pages**

## Improvements over the design

The Figma design covers desktop only and contains a few technical inaccuracies. Changes made on purpose:

- **Mobile and tablet layouts designed from scratch:** bottom navigation bar and full-screen panels and modals on phones, an icon-only sidebar on tablets, chat list and chat window as separate screens on phones
- One font (Roboto) instead of several, a single type scale 12 / 14 / 16 / 20 / 24 px, spacing on a 4 / 8 px grid, all values as Tailwind theme tokens
- Typos fixed («Notificaitons», «2 wek»), consistent content alignment across pages
- Readable form errors under the fields, delete confirmation, screens missing from the design (followers / following, reset password, post page, error page)
- Images stored in AWS S3 and resized to WebP instead of Base64 in the database

## Tech stack

**Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, Redux Toolkit + RTK Query, React Router, React Hook Form + Zod, socket.io-client, Feature-Sliced Design (checked by Steiger)

**Backend:** Node.js 24, Express 5, TypeScript, MongoDB Atlas + Mongoose, Redis, Socket.io, Zod validation, JWT, bcrypt, multer + sharp + AWS S3, Nodemailer, helmet, CORS, rate limiting, pino logging, Swagger (OpenAPI generated from Zod schemas)

**Infrastructure:** Docker + Docker Compose, nginx (static files, reverse proxy, WebSocket, gzip, security headers), AWS EC2, Let's Encrypt HTTPS, GitHub Actions CI/CD, GitHub Container Registry

**Quality:** ESLint, Prettier, Husky + lint-staged, Vitest + Supertest integration tests

## Architecture

```mermaid
flowchart LR
  B["Browser<br/>React SPA"] -- HTTPS --> N["nginx<br/>static + reverse proxy"]
  N -- "/api" --> S["Express API<br/>Node.js"]
  N -- "/socket.io (WebSocket)" --> S
  S --> M[("MongoDB Atlas")]
  S --> R[("Redis<br/>refresh tokens, rate limits")]
  S --> S3[("AWS S3<br/>images")]
  S --> G["Gmail SMTP<br/>password reset"]
  B -- images --> S3
```

- **One entry point:** nginx serves the built React app and proxies `/api` and `/socket.io` to the API, so the browser talks to a single domain and cookies stay first-party
- **Auth:** a short-lived access token (15 min) and a refresh token (7 days) in HttpOnly cookies. Refresh tokens are stored in Redis, rotated on every refresh, and reuse of an old token revokes all sessions
- **Realtime:** Socket.io authenticates with the same cookie. Every user joins a personal room for notifications and chat list updates; an open chat joins the conversation room
- **Images:** uploaded with multer, resized and converted to WebP with sharp, stored in S3 in several sizes, served directly from S3 with `srcset`
- **Data on the client:** RTK Query caches server data, socket events update the cache in place, likes, follows and messages are optimistic with rollback

## Project structure

```
client/                Vite + React app (Feature-Sliced Design)
  src/app/             router, store, layouts, global styles
  src/pages/           route pages
  src/widgets/         feed, post details, chat window, panels, sidebar…
  src/features/        user actions: like, follow, add comment, send message…
  src/entities/        domain data and UI: post, user, comment, message…
  src/shared/          API client, socket, UI kit, helpers, config
server/                Express API
  src/config/          env validation, MongoDB, Redis, S3, mail
  src/routes/          HTTP routes
  src/controllers/     request handlers
  src/services/        business logic
  src/models/          Mongoose models
  src/validators/      Zod schemas
  src/middlewares/     auth, validation, upload, rate limit, errors
  src/socket/          Socket.io auth, rooms and chat handlers
  src/docs/            OpenAPI (Swagger) definition
  tests/               integration tests
.github/workflows/     CI/CD pipeline
scripts/deploy.sh      deploy script run on the server
```

## Getting started

### Prerequisites

- Node.js 24 (see `.nvmrc`) and Docker
- A MongoDB Atlas cluster (transactions need a replica set)
- An AWS S3 bucket with public read access and an IAM user with `PutObject` / `DeleteObject`
- A Gmail account with an app password (for password reset emails)

### Run locally

```bash
git clone https://github.com/SergiiMax/ichgram.git
cd ichgram
npm install                                   # git hooks (Husky)

docker compose -f docker-compose.dev.yml up -d   # Redis for development

cd server
npm install
cp .env.example .env                          # fill in your values
SEED_CONFIRM=yes npm run seed                 # optional: demo data (deletes all data!)
npm run dev                                   # API on http://localhost:3000

cd ../client
npm install
npm run dev                                   # app on http://localhost:5173
```

The Vite dev server proxies `/api` and `/socket.io` to the API, so no extra configuration is needed.

### Environment variables (`server/.env`)

| Variable                                                   | Description                                                               |
| ---------------------------------------------------------- | ------------------------------------------------------------------------- |
| `MONGODB_URI`                                              | MongoDB connection string                                                 |
| `REDIS_URL`                                                | Redis URL, default `redis://localhost:6379`                               |
| `CLIENT_URL`                                               | frontend origin for CORS and email links, default `http://localhost:5173` |
| `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`                  | random strings, at least 32 characters                                    |
| `JWT_ACCESS_TTL_SEC`, `JWT_REFRESH_TTL_SEC`                | token lifetimes, default 900 and 604800                                   |
| `MAIL_USER`, `MAIL_PASS`                                   | Gmail address and 16-character app password                               |
| `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | S3 access                                                                 |
| `S3_BUCKET`, `S3_PUBLIC_URL`                               | bucket name and its public URL                                            |

All variables are validated with Zod on startup: the server exits with a clear message if something is missing or invalid.

## Scripts and quality checks

| Where  | Command                                              | What it does                                 |
| ------ | ---------------------------------------------------- | -------------------------------------------- |
| server | `npm run dev`                                        | API with hot reload                          |
| server | `npm test`                                           | integration tests (in-memory MongoDB, Redis) |
| server | `npm run lint`, `npm run typecheck`, `npm run build` | ESLint, TypeScript, build                    |
| server | `npm run seed`                                       | demo users, posts, likes, comments, chats    |
| client | `npm run dev`, `npm run build`                       | dev server, production build                 |
| client | `npm run lint`, `npm run lint:fsd`                   | ESLint, Feature-Sliced Design rules          |

A pre-commit hook runs Prettier, ESLint, type checks and Steiger on every commit.

## Deployment and CI/CD

On every push to `main`, GitHub Actions (`.github/workflows/ci.yml`):

1. **Checks** the server (lint, type check, tests with a Redis service, build) and the client (lint, Steiger, build) in parallel
2. **Builds Docker images** for the server and the client and pushes them to GitHub Container Registry, tagged `latest` and `sha-<commit>`
3. **Deploys** to an AWS EC2 instance:
   - signs in to AWS with **OIDC** — no AWS keys are stored in GitHub; the IAM role can only add and remove an SSH rule in one security group
   - opens SSH for the runner's IP only, runs `scripts/deploy.sh` on the server (pull images, restart containers, health check) and always closes the port afterwards
   - **currently paused:** the job is skipped unless the repository variable `DEPLOY_ENABLED` is set to `true`

From push to an updated production took about 2–3 minutes.

**Rollback:** re-run the Deploy job of an older workflow run, or on the server run `IMAGE_TAG=sha-<commit> bash scripts/deploy.sh`.

**Compose files:** `docker-compose.dev.yml` — Redis for local development; `docker-compose.yml` — production stack (nginx, API, Redis); `docker-compose.prod.yml` — HTTPS on the server (port 443, certificates).

## Author

Sergii Maksymenko — final project, IT Career Hub, 2026
