# Supabase Setup

Create a Supabase project before feature implementation.

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
3. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only and never expose it to client code.
4. Add redirect URLs for local authentication flows.
5. Enable required authentication providers.
6. Create schema changes only through `supabase/migrations`.
7. Configure RLS policies before storing protected donor or patient data.

No database or external project credentials are included in this repository.
