# Offline review candidate

Not a release. The selected admin, cron and donation POST handlers intentionally return 503 without calling dependencies. Existing functionality is preserved in the parent commit. The candidate removes the scheduled poller workflow, replaces CI with manual dependency-free checks and removes the configured Vercel cron while disabling automatic Git deployments. Existing installations and main are unchanged. Other application paths and scripts are not contained by this candidate; do not start the whole application with real credentials or deploy this branch.

Run with Node 22 from repository root: `node --test tests/offline-review.test.mjs`. These checks cover only the nine intentionally disabled routes and deployment configuration. Full application integration, database permissions, payment reconciliation, privacy, dependency security and authentication require independent review before any release.
