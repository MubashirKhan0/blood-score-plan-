# Spec 001: Project Foundation

## Objective
Establish a runnable, typed Next.js foundation with Tailwind, ESLint, environment templates, architecture boundaries, Supabase integration points, and spec governance.

## Acceptance criteria
- The project installs and runs with the documented Node/npm toolchain.
- TypeScript and ESLint configurations are valid.
- Environment variables are documented without secrets.
- Feature-oriented directories and core docs exist.
- Supabase client architecture is documented and no service-role credential is client-exposed.
- The scaffold is not presented as a complete BloodScore implementation.

## Safety constraints
- No clinical release or transfusion decision may be automated.
- Foundation code must not contain default credentials or production secrets.
