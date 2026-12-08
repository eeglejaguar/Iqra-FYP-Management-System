# Iqra University — FYP Management System

A web portal for managing Final Year Projects in the Computer Science department:
student and supervisor registration, FYP office approvals, proposal submission and review.

| Part | Tech |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, Ant Design, Recharts |
| Backend | Node.js 22, Express 5, Zod validation, JWT auth, Multer uploads |
| Database | PostgreSQL 16 via Prisma ORM (versioned migrations) |

## Project structure

```
.
├── frontend/                 Next.js web app (port 3000)
│   └── src/
│       ├── app/              routes — each folder with page.jsx is a URL
│       ├── views/fyp/        one screen per file
│       ├── components/       shared UI (login, register, tables, charts...)
│       ├── lib/api.js        the only place that talks to the backend
│       └── utils/auth.js     session (JWT) in localStorage
│
├── backend/                  REST API (port 4000)
│   ├── prisma/
│   │   ├── schema.prisma     database tables
│   │   ├── migrations/       generated SQL, committed to git
│   │   └── seed.js           admin + CS supervisors + demo accounts
│   ├── src/
│   │   ├── server.js         starts the HTTP server
│   │   ├── app.js            Express setup (security, CORS, logging, routes)
│   │   ├── routes.js         mounts every module under /api/v1
│   │   ├── config/           env validation, Prisma client
│   │   ├── middlewares/      auth, validation, uploads, errors
│   │   ├── utils/            ApiError, JWT, response serializers
│   │   └── modules/          one folder per feature
│   │       ├── auth/         register, login, me
│   │       ├── supervisors/  list, admin approve/reject
│   │       └── proposals/    submit, list, review
│   └── uploads/              uploaded files (not committed)
│
├── docs/database.md          ER diagram and data rules
└── compose.yaml              local PostgreSQL container
```

Each backend module has the same four files, so new features follow one pattern:
`*.routes.js` (URLs and permissions) → `*.schemas.js` (input validation) →
`*.controller.js` (HTTP in/out) → `*.service.js` (business logic and database).

## Getting started (Fedora)

You need Node.js 20+ and either Podman (built into Fedora) or a local PostgreSQL.

**1. Configure.** Copy each example file and fill in the values:

```bash
cp .env.example .env
```
```bash
cp backend/.env.example backend/.env
```
```bash
cp frontend/.env.example frontend/.env.local
```

Use the same database password in `.env` (`POSTGRES_PASSWORD`) and in `backend/.env` (inside `DATABASE_URL`),
and set a long random `JWT_SECRET` and a `SEED_PASSWORD` in `backend/.env`.

**2. Start PostgreSQL.** With compose (`sudo dnf install podman-compose` first if needed):

```bash
podman compose up -d
```

Or without compose:

```bash
set -a; . ./.env; set +a; podman run -d --name iqra-fyp-db --restart unless-stopped -e POSTGRES_DB -e POSTGRES_USER -e POSTGRES_PASSWORD -p 5432:5432 -v iqra_fyp_pgdata:/var/lib/postgresql/data docker.io/library/postgres:16-alpine
```

After a reboot, start it again with `podman start iqra-fyp-db`.

**3. Install, create tables, add seed data.**

```bash
npm run install:all
```
```bash
npm run db:migrate
```
```bash
npm run db:seed
```

**4. Run** (two terminals):

```bash
npm run dev:backend
```
```bash
npm run dev:frontend
```

Open http://localhost:3000. The API health check is http://localhost:4000/health.

### Seeded accounts

All seeded accounts use the `SEED_PASSWORD` from `backend/.env`.

| Role | Email |
|---|---|
| Admin (FYP office) | fyp.office@iqra.edu.pk |
| Supervisor | e.g. syed.rizwan@iqra.edu.pk (all 9 CS supervisors, `firstname.lastname@iqra.edu.pk`) |
| Supervisor awaiting approval | demo.supervisor@iqra.edu.pk |
| Student | demo.student@iqra.edu.pk |

Or register new students and supervisors at http://localhost:3000/register.

## API (v1)

Base URL `http://localhost:4000/api/v1`. Responses are `{ success, message?, data }`;
errors are `{ success: false, message, details? }`. Send `Authorization: Bearer <token>` except on public routes.

| Method | Path | Who | Purpose |
|---|---|---|---|
| POST | `/auth/register/student` | public | Student sign-up (multipart, optional `avatar`) |
| POST | `/auth/register/supervisor` | public | Supervisor sign-up, starts `PENDING` |
| POST | `/auth/login` | public | `{ email, password, role }` → `{ token, user }` |
| GET | `/auth/me` | any | Current user's profile |
| GET | `/supervisors` | any | Approved supervisors (for dropdowns) |
| GET | `/supervisors/registrations?status=` | admin | Supervisor registrations |
| PATCH | `/supervisors/:id/approve` | admin | Approve a supervisor |
| PATCH | `/supervisors/:id/reject` | admin | Reject with `{ reason }` |
| POST | `/proposals` | student | Submit (multipart, optional `document`: PDF/Word/ZIP) |
| GET | `/proposals` | any | Student: own · Supervisor: assigned · Admin: all |
| PATCH | `/proposals/:id/review` | supervisor, admin | `{ status, feedback? }` |

## Progress against supervisor's checklist (02/12/2026)

| # | Item | Status |
|---|---|---|
| 1 | Student registration + login form, connected to DB | ✅ `/register` (Student) and `/login`, stored in PostgreSQL |
| 2 | Supervisor registration + login form | ✅ `/register` (Supervisor); login only after approval |
| 3 | Admin portal for supervisor profile approval | ✅ `/supervisor-approvals` (approve / reject with reason) |
| 4 | Proposal submission form | ✅ `/proposals/submit` with document upload; supervisors review at `/proposals` |

Other screens (sessions, groups, milestones, meetings, evaluations, results, messages)
still show demo data from `frontend/src/mock/fyp.js` and will be connected module by module.

## Known limits / next steps

- Uploaded files are served publicly by their random filename; move to authenticated downloads before production.
- No password reset or email verification yet ("Forgot Password?" is not wired).
- `frontend/src/views/*.jsx` (top level, not `fyp/`) are leftover screens from the original template and are not routed.
