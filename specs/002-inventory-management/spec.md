# Spec 002: Inventory Management

## Objective
Allow authorized staff to view and manage blood units with expiry, release, screening and quarantine status.

## Acceptance criteria
- Inventory can be loaded from Supabase when configured.
- Demo/fallback inventory is clearly identified when live data is unavailable.
- Expired, unreleased, unscreened and quarantined units are not represented as available.
- Staff-facing actions require authorized Supabase session/RLS.
- FEFO ordering is used for available unit presentation.
- Sensitive failures are not exposed to users.
