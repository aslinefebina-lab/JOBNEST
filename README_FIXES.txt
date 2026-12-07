JOBNEST update
==============

Important fixes:
- PHP auth now reads Authorization from standard server variables and Apache request headers.
- Added an Apache .htaccess rule to preserve the Authorization header.
- Application endpoint validates job ID, deadline, candidate profile, PDF resume, cover note length and duplicate submissions.
- Genuine database errors are no longer incorrectly reported as duplicate applications.
- Job detail page has improved layout, clear role/session feedback, loading state, deadline handling, and a direct candidate profile/resume link.

Setup:
1. Extract this ZIP.
2. Copy the included JOBNEST/job-api folder over C:\xampp\htdocs\job-api (allow overwrite).
3. Open the included JOBNEST/job-client folder in VS Code.
4. Run npm.cmd install (if not already installed), then npm.cmd run dev.
5. Keep Apache and MySQL running.
6. Sign in again after updating, then upload a PDF resume at /profile before applying.

Database is unchanged; do not import database.sql again if your existing database already has the tables and data.
