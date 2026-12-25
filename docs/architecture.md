# Architecture Baseline

The application uses Next.js App Router, TypeScript, Tailwind CSS, Supabase PostgreSQL/Auth/Realtime, and a feature-oriented structure. Keep UI, validation, authorization, and domain logic separate.

## Foundation boundaries
- `src/app`: routes and route-level composition only.
- `components`: reusable presentation and composed UI.
- `modules`: feature/domain logic.
- `validations`: shared schemas.
- `types`: shared contracts.
- `lib`: external clients and infrastructure adapters.
- `supabase/migrations`: database schema changes.
- `supabase/seed.sql`: approved local/preview seed data.
- `specs`: implementation specifications and executable task plans.

## Security boundaries
Supabase RLS is authoritative for data access; route and server-action authorization is defense-in-depth. Service-role credentials must never reach client code.
