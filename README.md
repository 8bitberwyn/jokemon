# Jokemon

[Add a short project description here.]

## Current setup

- `frontend/` contains a React and TypeScript app scaffolded with Vite, with a Supabase client configured through environment variables.
- `backend/` contains an Express and TypeScript API with a `GET /api/health` endpoint.
- Both apps include `.env.example` templates. Local environment files are ignored by Git.

## Local development

Use Node.js 24 LTS. Copy `frontend/.env.example` to `frontend/.env.local` and `backend/.env.example` to `backend/.env`. Fill in the Supabase values for your project.

From the repository root, install dependencies for all three packages. The root package provides the Supabase client dependency used by the frontend.

```sh
npm ci
npm --prefix frontend ci
npm --prefix backend ci
```

Run each app in a separate terminal from the repository root.

| App | Command | Default URL |
| --- | --- | --- |
| Frontend | `npm --prefix frontend run dev` | `http://localhost:5173` |
| Backend | `npm --prefix backend run dev` | `http://localhost:3000/api/health` |

## Changelog

### Unreleased

- Initialized the React and Vite frontend and the Express backend.
- Added the frontend Supabase client and the backend health endpoint.
- Added environment variable templates for both apps and Git ignore rules for local environment files.
- Documented local setup and startup commands.
