# Iqra FYP System (Next.js)

A Next.js (App Router) copy of the Central Key React/Vite app.

## Run

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

Demo logins (defined in `src/components/login/Login.jsx`):

| Role | Email | Password |
|---|---|---|
| Admin (FYP office) | admin@gmail.com | admin123 |
| Supervisor | supervisor@gmail.com | supervisor123 |
| Student | student@gmail.com | student123 |

## Screens by role

- **Admin:** Academic Sessions, Departments, Users, Roles, Projects, FYP Groups, Proposals, Submissions, Evaluations, Messages
- **Supervisor:** Projects, FYP Groups, Proposals (approve/reject), Submissions (approve/revise), Evaluations (grade), Meetings, Messages
- **Student:** My Project, Submit Proposal, Milestones, Submit Deliverable, Results, Meetings, Messages

All demo data lives in `src/mock/fyp.js`. Replace it with API calls when the backend is ready.

## Where things are

- `src/app/` — routes. Each folder with a `page.jsx` is a URL.
  - `login/page.jsx` — public login page
  - `(main)/layout.jsx` — sidebar + top bar + login check for every page inside `(main)`
  - `(main)/<route>/page.jsx` — one file per screen; the `allowedRoles` there controls who can open it
  - `not-found.jsx` — unknown URLs redirect to `/login`
- `src/views/fyp/` — the FYP screens (one file per page)
- `src/components/fyp/FypUi.jsx` — shared form builder, status badge, progress bar and file upload
- `src/views/` (top level) — the old banking screens from Central Key; no longer routed, safe to delete
- `src/components/`, `src/globals/`, `src/layouts/`, `src/utils/`, `src/assets/` — same as the original

## Adding a page

1. Create the screen in `src/views/fyp/MyPage.jsx` (start the file with `"use client";`).
2. Create `src/app/(main)/my-page/page.jsx` that renders it (copy an existing one).
3. Add a menu entry in `src/globals/config/menuConfig.jsx` with `path: "/my-page"`.
