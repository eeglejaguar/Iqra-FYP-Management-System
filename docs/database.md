# Database

PostgreSQL 16, managed with [Prisma](https://www.prisma.io/). The source of truth is
[`backend/prisma/schema.prisma`](../backend/prisma/schema.prisma); every change becomes a
versioned SQL file in [`backend/prisma/migrations/`](../backend/prisma/migrations/).

## Entity–relationship diagram

```mermaid
erDiagram
    users ||--o| student_profiles : "has (if STUDENT)"
    users ||--o| supervisor_profiles : "has (if SUPERVISOR)"
    users ||--o{ supervisor_profiles : "reviews (ADMIN)"
    users ||--o{ proposals : "submits (STUDENT)"
    users ||--o{ proposals : "reviews (SUPERVISOR)"

    users {
        int id PK
        varchar full_name
        varchar email UK
        text password_hash "bcrypt"
        enum role "ADMIN | SUPERVISOR | STUDENT"
        enum status "PENDING | APPROVED | REJECTED"
        varchar phone
        text avatar_path
        timestamp created_at
        timestamp updated_at
    }
    student_profiles {
        int id PK
        int user_id FK, UK
        varchar roll_number UK
        varchar program
        int semester
    }
    supervisor_profiles {
        int id PK
        int user_id FK, UK
        varchar employee_id UK
        varchar designation
        varchar department
        varchar expertise
        int max_groups
        int reviewed_by_id FK
        timestamp reviewed_at
        text rejection_reason
    }
    proposals {
        int id PK
        varchar title
        varchar domain
        text abstract
        text document_path
        text document_name
        enum status "PENDING | APPROVED | REVISION_REQUIRED | REJECTED"
        text feedback
        int student_id FK
        int supervisor_id FK
        timestamp reviewed_at
        timestamp created_at
        timestamp updated_at
    }
```

## Rules the data follows

| Rule | Where it is enforced |
|---|---|
| Email, roll number and employee ID are unique | Unique indexes in the database |
| Passwords are stored only as bcrypt hashes | `auth.service.js` |
| Students are `APPROVED` on registration; supervisors start `PENDING` | `auth.service.js` |
| Only `APPROVED` accounts can log in or call the API | `auth.service.js`, `middlewares/auth.js` |
| A student can have only one `PENDING` or `APPROVED` proposal at a time | `proposals.service.js` |
| A proposal can only go to an approved supervisor | `proposals.service.js` |
| Only the assigned supervisor (or admin) can review a proposal, and only once | `proposals.service.js` |
| Deleting a user removes their profile; a supervisor with proposals can't be deleted | Foreign keys (`CASCADE` / `RESTRICT`) |

## Common tasks

```bash
# after editing schema.prisma — creates and applies a new migration
npm --prefix backend run db:migrate -- --name add_groups_table

# browse and edit data in a web UI
npm --prefix backend run db:studio

# open a SQL shell inside the container
podman exec -it iqra-fyp-db psql -U iqra_fyp -d iqra_fyp
```
