# BloodScore Agent Rules

## Purpose
These rules apply to every human or automated agent modifying this repository.

## Non-negotiable workflow
1. Work feature-by-feature. Do not implement unrelated features in one batch.
2. Before code, read the relevant requirement/spec and create or update:
   - `specs/<feature>/spec.md`
   - `specs/<feature>/plan.md`
   - `specs/<feature>/tasks.md`
3. Start a dedicated branch for each feature: `feature/<feature-name>`.
4. Implement only the scoped feature.
5. Add focused tests for acceptance criteria and safety constraints.
6. Run the smallest relevant test, then lint and build.
7. Commit only after validation.
8. Push the feature branch, open a pull request, obtain/perform required review and merge through GitHub.
9. Only after merge may the next feature begin.
10. Never merge without passing checks or explicit documented exception.

## Safety
- BloodScore is decision support, never an independent clinical authorization.
- Fail closed for component compatibility unless an approved, configurable policy exists.
- Never recommend expired, unreleased, unscreened or quarantined inventory.
- Never expose service-role credentials or secrets to client code.
- Every manual override requires reason and audit data.
- Preserve role-based access and RLS boundaries.
- Do not fabricate medical compatibility rules.

## Code quality
- Prefer existing patterns and shared helpers.
- Keep UI, validation, domain logic and infrastructure boundaries separate.
- TypeScript must remain type-safe; avoid `any` and unjustified casts.
- No secrets in tracked files.
- Use focused tests, not tests that merely restate implementation constants.
- Update directly related docs and specs.

## Validation gate
A feature is complete only when:
- acceptance criteria are met;
- tests are present and pass;
- lint passes;
- build passes;
- migration changes are reviewed where applicable;
- GitHub branch, pull request and merge are complete.

## Git/GitHub
- Do not force-push.
- Do not use destructive reset/checkout operations.
- Never commit `.env`, credentials or production data.
- Commit trailers:
  `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`
