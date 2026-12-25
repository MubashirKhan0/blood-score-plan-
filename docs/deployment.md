# Deployment Runbook

## Local
1. Copy `.env.example` to `.env.local`.
2. Set only the public Supabase URL/publishable key locally.
3. Run `npm ci`, `npm test`, `npm run lint`, `npm run build`.
4. Run `npm run dev`.

## Supabase
1. A human account owner runs `npx supabase login` in their terminal.
2. Set `SUPABASE_ACCESS_TOKEN` only in the authorized deployment environment.
3. Link the project: `npx supabase link --project-ref <project-ref>`.
4. Review migrations and RLS with an authorized database administrator.
5. Apply migrations using the approved CLI/account workflow.
6. Configure redirect URLs and authentication providers.
7. Verify RLS from non-admin and admin test accounts.

Never put service-role credentials in Git, `.env.example`, Next.js client code or chat.

## Vercel
Set public environment variables in the Vercel project. Configure server-only secrets in Vercel environment settings only. Run preview deployment and smoke tests before production.
