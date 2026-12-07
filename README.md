# Together

An asynchronous photo strip for long-distance couples. The creator signs in with Clerk, picks a template, takes four photos, and shares a private invite. Their partner can view each pose and complete the strip without an account.

## Stack

- Frontend: React with JSX, React Router, and Clerk React.
- API: Express with JavaScript, route/controller/service/repository layers, Clerk verification, Zod validation, and REST endpoints under `/api/v1`.
- Data: Supabase PostgreSQL through Drizzle ORM. Private photos are stored in Supabase Storage.

## Setup

1. Create a Clerk application and a Supabase project.
2. Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env`, then fill in the keys and database URLs. For a local machine on IPv4, copy the **Session pooler** connection string into `DATABASE_URL`. `DIRECT_URL` is optional: Drizzle uses `DATABASE_URL` if it is empty. For migrations, you can set `DIRECT_URL` to the **Direct connection** if your network supports IPv6; otherwise leave it empty or use the Session pooler URL there too. Replace the password placeholder in each URL with your database password.
3. Run `backend/supabase-setup.sql` in the Supabase SQL editor to create the private photo bucket.
4. Run the Drizzle migration and start both apps:

```sh
cd backend
npm install
npm run db:migrate
npm run dev
```

```sh
cd frontend
npm install
npm run dev
```

The frontend development server proxies `/api` to the Express API set by `API_PROXY_TARGET`. Set `VITE_API_URL` to the public API base URL in production. The Supabase bucket name must match `SUPABASE_PHOTOS_BUCKET`. The creator needs Clerk sign-in to save a strip; the invite link lets their partner complete it without sign-in.

## API

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/strips` | Clerk session | Create a strip and upload creator photos |
| `GET` | `/api/v1/strips/:id` | Creator session or invite token | Read strip with short-lived signed photo URLs |
| `POST` | `/api/v1/strips/:id/photos` | Invite token | Upload partner photos and complete strip |
| `POST` | `/api/v1/strips/:id/invites` | Creator session | Rotate an invite token |
| `DELETE` | `/api/v1/strips/:id` | Creator session | Delete strip and photos |

Partner requests send the invite token in `x-invite-token`. The API stores only its SHA-256 hash. The Supabase secret key stays on the server.

Run `cd backend && npm test` for request validation tests, `npm run db:generate` to create a new Drizzle migration after schema changes, and `npm run db:migrate` to apply pending migrations.

## Current limits

The API denies access to strips after seven days. Run `cd backend && npm run db:cleanup` from a daily scheduler to delete expired database rows and Storage objects. Deployment and end-to-end verification need actual Clerk and Supabase credentials.
