# Jokemon

Jokemon is a React web app with an Express API and a Supabase client.

## Current setup

- `frontend/` contains a React and TypeScript app scaffolded with Vite, with a Supabase client configured through environment variables.
- `backend/` contains an Express and TypeScript API with a `GET /api/health` endpoint.
- Both apps include `.env.example` templates. Local environment files are ignored by Git.

## Run with Docker

Start Docker Desktop, or install Docker Engine with Docker Compose 2.20.0 or later. Use Linux containers on Windows. Docker handles the Node.js installation and package dependencies for both apps.

From the repository root, create the local configuration files if they do not already exist.

```sh
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```

In PowerShell, use `Copy-Item` in place of `cp`. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `frontend/.env.local` to the values from your Supabase project. Set any backend Supabase credentials in `backend/.env`. Keep the Supabase secret key in the backend file. Vite embeds `VITE_*` values in browser assets at build time. Supabase runs separately from this Compose stack.

Build and start both services. Compose automatically reads `frontend/.env.local` for the frontend build and `backend/.env` for the API.

```sh
docker compose up --build
```

| Service | URL |
| --- | --- |
| Frontend | `http://localhost:5173` |
| API health check | `http://localhost:3000/api/health` |

Both ports bind to loopback on the Docker host. The API health check should return HTTP 200 with `"status":"ok"`. Keep `FRONTEND_URL=http://localhost:5173` in `backend/.env` for the default frontend origin. The frontend’s `VITE_API_URL` is a browser-facing URL and defaults to `http://localhost:3000`.

```sh
docker compose ps
docker compose logs -f
docker compose down
```

Use `ps` to check service status, `logs -f` to follow logs, and `down` to stop and remove the containers. The startup command shows service logs in the current terminal. Add `--wait` to start in the background and wait for the API health check. If a host port is already in use, stop the process using it or update the published port in `compose.frontend.yaml` for the frontend or `compose.yaml` for the API, then update the corresponding browser-facing URL in the environment files. The API listens on port `3000` inside its container.

Run the startup command again after changing source files or frontend environment values. Compose serves compiled builds. For hot reload, use the local development commands below.

## Local development

Use Node.js 26.14.0 LTS with npm 12.2.3. The repository pins Node in `.node-version` for compatible version managers. On Windows, reopen the IDE and terminals after a system installation so they pick up the updated PATH. Check the active versions with `node -v` and `npm -v`, and use `where.exe node` and `where.exe npm` to see which installations Windows finds. Copy `frontend/.env.example` to `frontend/.env.local` and `backend/.env.example` to `backend/.env`. Fill in the Supabase values for your project.

From the repository root, install dependencies for all three packages.

```sh
npm ci
npm --prefix frontend ci
npm --prefix backend ci
```

Run `npm run dev` from the repository root to start both apps, or use the individual commands below.

If PowerShell blocks `npm.ps1`, use `npm.cmd run dev`. The same `npm.cmd` launcher works for the other npm commands below.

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
- Added a Docker Compose stack for the frontend and API with an API health check and loopback-only host ports.
- Added multi-stage Docker builds. The frontend builds with Vite and runs in Nginx with client-side route fallback. The backend builds with TypeScript and runs as a non-root Node.js user with production dependencies.
- Added a Docker build context ignore file for local credentials, dependencies, and build output.
