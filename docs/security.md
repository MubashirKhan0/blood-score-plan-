# Security Verification Checklist

- No secret values in Git history or tracked files.
- Rotate exposed GitHub/Gemini credentials immediately.
- Service-role key exists only in an authorized server/deployment environment.
- RLS enabled on all protected tables.
- Admin role checks use server-authoritative policy and cannot be spoofed client-side.
- Requester/donor/patient records are least-privilege.
- Manual overrides require reason and audit record.
- Inventory is fail closed for expiry/release/screen/quarantine status.
- Component compatibility uses approved configurable clinical policy.
- Logs avoid protected health or donor detail.
- Dependency, lint, test and build gates run in CI.
