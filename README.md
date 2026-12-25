# BloodScore

Human-supervised emergency blood allocation decision-support application.

BloodScore must not independently authorize transfusion or blood issue. Clinical release decisions remain with authorized professionals.

## Setup

1. Copy `.env.example` to `.env.local`.
2. Set the public Supabase URL and publishable key locally.
3. Run `npm ci`.
4. Run `npm test`, `npm run lint`, and `npm run build`.
5. Start with `npm run dev`.

See [docs/deployment.md](docs/deployment.md) and [docs/security.md](docs/security.md).
