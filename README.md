# Jokemon

Jokemon is a pixel-art, creature-collecting web game inspired by Pokémon and gacha-style progression systems. Players will collect Jokemons by opening Wishballs, build and upgrade their collections, challenge daily bosses, and compete with other players.

The project is built as a full-stack TypeScript application, using React for the frontend, Express for the backend, and Supabase for authentication and database infrastructure.

Jokemon is currently in early development, with the core project infrastructure established and the initial responsive frontend implemented.

## Development Status

**Current sprint: Sprint 0.5 — Frontend Initialisation**

The current development focus is establishing the application's visual identity, navigation, responsive layouts, reusable components, and page structure before integrating backend gameplay systems.

The frontend is currently a working UI prototype. Page designs are preliminary and subject to change as gameplay functionality is implemented.

### Current Features

- React and TypeScript frontend powered by Vite.
- Express and TypeScript backend.
- Supabase client configuration.
- Client-side routing using React Router.
- Tailwind CSS styling.
- Responsive layouts for mobile, tablet, and desktop.
- Shared gameplay layout and reusable navigation components.
- Responsive navigation bar with a collapsible mobile menu.
- Custom pixel-art logo, backgrounds, icons, and game assets.
- Initial Jokemon collection interface with mock data.
- Dynamic routes for individual Jokemons and bosses.
- Guest and Google authentication interface placeholders.
- Docker-based development and application hosting.
- Backend health check endpoint.

## Planned Gameplay Features

### Jokemon Collection

- Discover and collect Jokemons of different elements and rarities.
- Obtain new Jokemons at Level 1.
- Collect duplicate Jokemons as independent instances.
- View individual Jokemon information and progression.
- Upgrade Jokemons using potions.

### Wish System

- Open Wishballs to obtain new Jokemons.
- Probability-based element and rarity selection.
- Equal species selection probability within the selected element and rarity.
- Wishballs and Jokemons of different rarities, including Mystic.

### Boss Challenges

- Challenge bosses using teams of up to six Jokemons.
- Calculate damage based on Jokemon levels and rarity multipliers.
- Prevent Jokemons used in one boss challenge from participating in another boss challenge on the same day.
- Reset daily boss participation at midnight UTC.

### Player Accounts and Social Features

- Guest accounts using Supabase anonymous authentication.
- Google account authentication.
- Persistent player profiles and collections.
- Guest account linking.
- Player search.
- In-game mail.
- Player rankings and competitive progression.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS, CSS |
| Routing | React Router |
| Backend | Node.js, Express, TypeScript |
| Authentication | Supabase Auth (planned integration) |
| Database | Supabase-hosted PostgreSQL (planned integration) |
| Containerisation | Docker, Docker Compose |
| Frontend Container | Nginx |
| Deployment | Vercel (planned frontend and backend deployment) |
| Version Control | Git, GitHub |

## Application Pages

The frontend currently contains nine initial pages.

| Page | Route | Current Implementation |
| --- | --- | --- |
| Home | `/` | Jokemon branding and landing page |
| Login | `/login` | Guest and Google login placeholders |
| Collection | `/collection` | Mock Jokemon collection and asset gallery |
| Jokemon Details | `/collection/:id` | Dynamic Jokemon instance details placeholder |
| Wish | `/wish` | Wishball opening interface placeholder |
| Bosses | `/bosses` | Initial boss listing interface |
| Boss Details | `/bosses/:id` | Boss challenge interface placeholder |
| Profile | `/profile` | Player account interface placeholder |
| Not Found | `*` | Fallback page for undefined routes |

Mail and Player Search are included in the navigation bar but do not yet have dedicated pages.

## Project Structure

```text
jokemon/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── bg/
│   │   │   ├── bosses/
│   │   │   ├── currencies/
│   │   │   │   ├── potions/
│   │   │   │   └── wishballs/
│   │   │   ├── icons/
│   │   │   │   ├── elements/
│   │   │   │   └── ui/
│   │   │   └── jokemon/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── .dockerignore
├── .gitignore
├── .node-version
├── compose.yaml
├── compose.frontend.yaml
├── package.json
└── README.md
```

### Frontend Architecture

The frontend separates page-specific functionality from shared components, layouts, routing, styling, and external service configuration.

- `assets/` — Game sprites, backgrounds, currency assets, and icons.
- `components/` — Reusable UI components, including the navigation bar.
- `layouts/` — Shared page and gameplay layouts.
- `lib/` — External service clients, including Supabase.
- `pages/` — Individual application screens.
- `routes/` — Centralised client-side route definitions.
- `styles/` — Shared application styling.

### Backend Architecture

The backend currently provides the foundation for future gameplay APIs.

Express application configuration is separated from server initialisation, allowing the application to be extended and tested independently of the HTTP server.

Future backend development will introduce authentication middleware, gameplay services, database access, validation, and server-side game logic.

## System Design Principles

Jokemon is being developed with four core system design principles in mind.

| Principle | Objective |
| --- | --- |
| Scalability | Support increasing numbers of players, Jokemons, and gameplay transactions. |
| Reliability | Maintain consistent player data and prevent invalid gameplay operations. |
| Maintainability | Keep components, services, and gameplay systems modular and easy to extend. |
| Performance | Minimise loading times, unnecessary requests, and inefficient database operations. |

Gameplay-critical operations such as Wishball rolls, currency transactions, progression, and boss damage calculations are intended to be validated server-side rather than trusted to the frontend.

## Getting Started

Clone the repository:

```sh
git clone https://github.com/8bitberwyn/jokemon.git
cd jokemon
```

To access the current Sprint 0.5 development version:

```sh
git switch 261128-Sprint0.5-Frontend-Initialisation
```

The application can be run using Docker or a local Node.js development environment.

## Environment Configuration

Both the frontend and backend include environment variable templates.

From the repository root:

```sh
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```

For Windows PowerShell:

```powershell
Copy-Item frontend/.env.example frontend/.env.local
Copy-Item backend/.env.example backend/.env
```

Configure the Supabase project values in the appropriate environment files.

### Frontend

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `VITE_API_URL` | Backend API URL, defaulting to `http://localhost:3000` |

### Backend

Configure the backend environment using `backend/.env.example`.

Keep `FRONTEND_URL=http://localhost:5173` when using the default local frontend address.

### Environment Security

- Never commit local environment files.
- Never expose Supabase secret keys through frontend environment variables.
- Variables prefixed with `VITE_` are embedded into browser-accessible assets at build time.
- Store privileged credentials exclusively on the backend.

## Run with Docker

### Requirements

- Docker Desktop, or Docker Engine with Docker Compose 2.20.0 or later.
- Linux containers when running Docker on Windows.
- A configured Supabase project.

Docker handles Node.js installation, package dependencies, and application builds.

### Start the Application

From the repository root:

```sh
docker compose up --build
```

To start the containers in the background and wait for the API health check:

```sh
docker compose up --build --wait
```

| Service | URL |
| --- | --- |
| Frontend | http://localhost:5173 |
| API health check | http://localhost:3000/api/health |

Both services bind to loopback addresses on the Docker host.

The frontend is compiled using Vite and served through Nginx, with client-side route fallback configured. The backend is compiled using TypeScript and runs as a non-root Node.js user with production dependencies.

Supabase is hosted separately from the Docker Compose stack.

### Docker Commands

```sh
# View container status
docker compose ps

# Follow container logs
docker compose logs -f

# Rebuild and restart
docker compose up --build

# Stop and remove containers
docker compose down
```

Docker serves compiled application builds. Rebuild the containers after modifying source files or frontend environment variables.

For hot reload during active development, use the local development setup.

If a host port is already occupied, update the published port in `compose.frontend.yaml` or `compose.yaml` and adjust the corresponding environment variables.

## Local Development

### Requirements

The repository currently specifies:

- Node.js 26.14.0
- npm 12.2.3

The Node.js version is pinned in `.node-version`.

Check the installed versions:

```sh
node -v
npm -v
```

### Install Dependencies

From the repository root:

```sh
npm ci
npm --prefix frontend ci
npm --prefix backend ci
```

Ensure both environment files have been configured before starting the application.

### Start Both Applications

```sh
npm run dev
```

The root development command uses `concurrently` to run the frontend and backend together.

### Start Applications Individually

| Application | Command | URL |
| --- | --- | --- |
| Frontend | `npm --prefix frontend run dev` | http://localhost:5173 |
| Backend | `npm --prefix backend run dev` | http://localhost:3000 |

If Windows PowerShell blocks `npm.ps1`, use `npm.cmd` instead.

```powershell
npm.cmd run dev
```

### Build the Application

Build both the frontend and backend:

```sh
npm run build
```

Build individual applications:

```sh
npm --prefix frontend run build
npm --prefix backend run build
```

### Lint the Frontend

```sh
npm --prefix frontend run lint
```

### Preview the Frontend Build

```sh
npm --prefix frontend run preview
```

## API Documentation

The backend currently exposes a health check endpoint.

### Health Check

```http
GET /api/health
```

Successful response — HTTP 200:

```json
{
  "status": "ok",
  "message": "Jokemon API is running"
}
```

Additional API endpoints will be introduced as authentication, collection management, Wishball opening, and boss challenges are implemented.

## Development Roadmap

- [x] Initialise frontend and backend applications.
- [x] Configure TypeScript and environment variables.
- [x] Configure Supabase client.
- [x] Containerise frontend and backend.
- [x] Establish client-side routing.
- [x] Introduce Tailwind CSS.
- [x] Create shared layouts and navigation.
- [x] Introduce custom pixel-art game assets.
- [x] Scaffold nine application pages.
- [x] Establish responsive mobile, tablet, and desktop layouts.
- [ ] Finalise frontend designs.
- [ ] Implement Supabase authentication.
- [ ] Design and implement PostgreSQL database schema.
- [ ] Implement player profiles and persistent accounts.
- [ ] Implement Jokemon species and collection systems.
- [ ] Implement Wishball opening and probability logic.
- [ ] Implement potions and Jokemon progression.
- [ ] Implement daily boss challenges.
- [ ] Implement mail and player search.
- [ ] Implement rankings and competitive features.
- [ ] Add automated testing and gameplay validation.
- [ ] Complete production deployment.

## Changelog

### Sprint 0.5 — Frontend Initialisation

*Current development sprint — November–December 2026*

#### Added

- React Router for client-side navigation.
- Centralised application routing through `AppRouter`.
- Tailwind CSS integration.
- Shared `MainLayout` and `PageLayout` components.
- Reusable navigation bar with custom pixel-art icons.
- Nine initial application pages.
- Dynamic routing for Jokemon and boss details.
- Mock Jokemon collection containing Common, Rare, and Mystic Jokemons.
- Temporary asset gallery for reviewing game assets.
- Custom Jokemon sprites.
- Potion and Wishball assets.
- Element and navigation icons.
- Custom game backgrounds and Jokemon logo.
- Initial homepage design.
- Guest and Google login interface placeholders.
- Wishball opening and boss challenge interface placeholders.

#### Improved

- Responsive layouts across all nine frontend pages.
- Mobile navigation with a collapsible menu.
- Tablet navigation with compact icon-based links.
- Desktop navigation with icons and text labels.
- Responsive collection cards and asset grids.
- Flexible spacing, typography, and content widths.
- Keyboard navigation and visible focus indicators.
- Navigation menu accessibility attributes.
- Organisation of frontend assets, components, layouts, and pages.

#### Changed

- Removed the default Vite starter interface and styling.
- Replaced the starter interface with Jokemon-specific branding.
- Updated Node.js and npm configuration.
- Established a shared visual foundation for future gameplay development.

#### Known Limitations

- Frontend designs are preliminary and not finalised.
- Collection data is currently mocked.
- The collection page temporarily displays a development asset gallery.
- Guest and Google authentication buttons are disabled.
- Wishball opening is not yet implemented.
- Boss team selection and damage calculation are not yet implemented.
- Mail and Player Search navigation links do not yet have dedicated routes.
- Player profiles are not connected to persistent account data.
- Gameplay APIs and database integration are not yet implemented.

### Sprint 0 — Project Initialisation and Infrastructure

#### Added

- Initial React, TypeScript, and Vite frontend.
- Initial Express and TypeScript backend.
- Supabase client configuration.
- Backend health check endpoint.
- Frontend and backend environment variable templates.
- Git ignore rules for local credentials and generated files.
- Root-level development and build commands.
- Docker Compose configuration for both applications.
- Multi-stage Docker builds.
- Nginx frontend hosting with client-side route fallback.
- Non-root backend container execution.
- API container health checks.
- Loopback-only published Docker ports.
- Docker build context exclusions for credentials, dependencies, and build output.
- Local development and Docker setup documentation.

## Project Status

Jokemon is under active development. Features, gameplay mechanics, visual designs, and application architecture may change throughout development.

The current version establishes the foundation for a scalable, maintainable, and responsive creature-collecting web game.
