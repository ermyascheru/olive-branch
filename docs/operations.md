# Operations and release checklist

The maintainer owns deployment, availability checks, database access and recovery. Record the named on-call contact, approved retention period, backup destination, acceptable data loss and downtime before collecting real inquiries. Use separate credentials and databases for development, staging and production.

## Before changing production

- Verify contact and privacy text. Use synthetic visitors for staging. Require successful Verify checks on the intended commit. Confirm the deployment is authorized and record the last known good frontend and server versions.
- If switching from INQUIRY_FILE, pause submissions and securely export the old NDJSON **before any restart or redeploy**. A temporary file may already be lost. Never add it to Git. Set DATABASE_URL in backend/.env for a private staging database. Run npm run migrate, then `npm run import -- /private/inquiries.ndjson` to validate. Review invalid rows privately. Run again with --apply to insert. Reusing identical lines preserves IDs and original dates. Compare counts and dates before cutover. Do not reformat the file between retries.
- Test the migration twice in staging. Run it with a migration role before starting the app. The runtime role only needs database connection, schema usage, SELECT and INSERT on inquiries. Use a restricted, separate staff role for answering and deleting records.
- Verify HTTPS and database TLS, site and API health, keyboard navigation, mobile menu, direct refresh on /work, and one dummy contact submission. Confirm one record with the expected ID after retry and restart. Remove test records privately. If checks fail, stop rollout. Revert Vercel and Render to the recorded compatible versions. Do not roll back to temporary file storage with submissions enabled. Leave the additive table intact. Reconcile writes before any database switch.

## Monitoring and retention

Set GitHub Actions repository variables SITE_URL and API_URL to public HTTPS origins and subscribe the on-call owner to failed workflow notifications. Availability runs hourly when both are present. Run manually once and exercise an alert in staging. Configure provider alerts for database capacity, sustained 5xx responses and elevated latency. Check status and latency logs without request bodies. Keep log retention short. Review failed jobs weekly, dependencies and restore results monthly and permissions quarterly.

Record only what is needed to reply. Never log form contents. Verify deletion requests privately, remove records by ID using a parameterized statement and track deletions to reapply after restores. Review closed records monthly under the approved policy. Ensure expired backups follow that policy.

## Backup and recovery

Enable managed encrypted daily backups and point-in-time recovery where available. Confirm retention and region with the owner. For a second copy schedule `bash ops/backup.sh` daily on a trusted runner with PostgreSQL client tools matching the server, PGHOST, PGPORT, PGDATABASE, PGUSER, verified TLS and a protected password file. Set BACKUP_DIR to private encrypted off-host storage. Restrict read access, rotate old backups, monitor failed jobs and never upload real backups to public Actions artifacts.

Every month create an isolated empty database named olive_restore_YYYYMMDD. Set PGDATABASE to that name and verify the host independently. Run `bash ops/restore.sh /private/path/file.dump`. Compare row counts, latest timestamp and a sample of IDs with the backup record. Check health and a synthetic submission against the restored environment. Record elapsed time and gaps. During an outage freeze writes, restore in isolation, reconcile later submissions and obtain authorization before changing production DATABASE_URL. Keep the prior database available until acceptance. The CI recovery exercise uses synthetic rows only.
