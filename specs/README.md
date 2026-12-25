# Specification-Driven Development

Implementation work is prohibited to begin from an unspecified request. For each feature:

1. Add `specs/<feature>/spec.md` with user stories, acceptance criteria, constraints, and safety requirements.
2. Add `plan.md` covering architecture, data, API/UI boundaries, risks, and verification.
3. Add `tasks.md` with dependency-ordered, independently verifiable tasks.
4. Implement one task slice at a time and run targeted checks.
5. Update or add tests for behavior introduced or changed.

No feature is complete until acceptance criteria are verified and documented.
