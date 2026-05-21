# RafTask

Next.js app for RafTask, based on `../prd.md`.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Better Auth
- PostgreSQL
- Drizzle ORM and drizzle-kit
- lucide-react icons
- dnd-kit dependency ready for kanban drag-and-drop

## Environment

Copy `.env.example` to `.env.local` and update the values:

```bash
DATABASE_URL=postgres://postgres:postgres@localhost:5432/raftask
BETTER_AUTH_SECRET=replace-with-a-32-character-minimum-secret
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Database

Create a PostgreSQL database named `raftask`, then run:

```bash
npm run db:generate
npm run db:migrate
```

The checked-in `db/migrations/0000_fast_goliath.sql` is the generated initial schema baseline. You can regenerate future migrations from `db/schema.ts`.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Backend Routes

- `GET /api/health`
- `/api/auth/[...all]` Better Auth handler
- `/api/clients`
- `/api/projects`
- `/api/tasks`
- `/api/notes`
- `/api/deals`
- `/api/invoices`
- `/api/receipts`
- `/api/income`
- `/api/settings`
- `/api/dashboard`

Payment gateway integration is intentionally not included yet.
