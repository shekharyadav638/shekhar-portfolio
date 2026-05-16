# Shekhar Yadav — Portfolio

A personal portfolio site for Shekhar Yadav (Associate Software Developer @ Opensense Labs), built as a pnpm monorepo with two presentations of the same content:

- **Modern UI** (`/`) — animated, single-page portfolio with smooth scrolling, scroll-linked parallax pills, rotating accent words, and a contact form
- **IDE UI** (`/ide`) — a VS Code-style explorer where each "file" renders a section of the resume

A small Express API powers the contact form and is regenerated from an OpenAPI spec via Orval.

## Stack

- **Workspace** — pnpm workspaces, Node.js 24, TypeScript 5.9
- **Frontend** — React 18 + Vite, Tailwind CSS, shadcn/ui, framer-motion, Lenis (smooth scroll), wouter (routing)
- **API** — Express 5, Zod (`zod/v4`), `drizzle-zod`
- **Database** — PostgreSQL via Drizzle ORM
- **Codegen** — Orval generates React Query hooks + Zod schemas from `lib/api-spec/openapi.yaml`
- **Build** — esbuild for the API CJS bundle, Vite for the web app

## Repository layout

```
.
├── artifacts/
│   ├── portfolio/        # React + Vite web app (the actual portfolio)
│   ├── api-server/       # Express API (POST /api/contact)
│   └── mockup-sandbox/   # Component preview server (design only)
├── lib/
│   ├── db/               # Drizzle schema + migrations
│   └── api-spec/         # OpenAPI spec + generated client
├── pnpm-workspace.yaml
└── package.json
```

## Prerequisites

- **Node.js 24+** and **pnpm 10+**
- A **PostgreSQL** database (local or hosted — Neon, Supabase, Railway, etc.)

## Setup

1. **Install dependencies**

   ```bash
   pnpm install
   ```

2. **Configure environment**

   Create a `.env` file at the project root:

   ```env
   DATABASE_URL=postgresql://user:password@host:5432/dbname
   ```

3. **Push the database schema** (development only)

   ```bash
   pnpm --filter @workspace/db run push
   ```

## Run

Each artifact has its own dev workflow. Run any combination in separate terminals:

```bash
# API server  (defaults to port 5000)
pnpm --filter @workspace/api-server run dev

# Portfolio web app
pnpm --filter @workspace/portfolio run dev

# (Optional) component preview sandbox
pnpm --filter @workspace/mockup-sandbox run dev
```

Then open the portfolio in your browser:

- `/` — Modern animated portfolio (default)
- `/ide` — IDE-style portfolio

## Common scripts

```bash
pnpm run typecheck                          # Typecheck every package
pnpm run build                              # Typecheck + build all packages
pnpm --filter @workspace/api-spec run codegen   # Regenerate API hooks + Zod schemas
pnpm --filter @workspace/db run push        # Push schema changes (dev only)
```

## Deployment

The project is set up to deploy on Replit's autoscale deployments, but the artifacts are standard Node/Vite apps and can be deployed anywhere that supports them. Make sure to:

- Set `DATABASE_URL` in your hosting environment
- Run `pnpm install && pnpm run build` as the build step
- Serve the built portfolio (`artifacts/portfolio/dist`) statically and proxy `/api/*` to the API server

## Contact

- **Shekhar Yadav** — Delhi, IN
- LinkedIn: [in/shekharryadav](https://www.linkedin.com/in/shekharryadav/)
