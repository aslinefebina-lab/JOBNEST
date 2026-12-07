# JOBNEST — Job Portal

React + Vite + Tailwind CSS frontend and PHP PDO + MySQL API.

## Setup
1. Start Apache and MySQL in XAMPP.
2. Copy `job-api` into `C:\xampp\htdocs\job-api`.
3. Open phpMyAdmin and import `job-api/database.sql`.
4. In PowerShell, enter `job-client`, run `npm install`, then `npm run dev`.
5. Open http://localhost:5173.

## Demo accounts
All demo passwords: `password`
- Admin: admin@jobnest.test
- Approved company: company@jobnest.test
- Pending company: pending@jobnest.test
- Candidate: candidate@jobnest.test

## Included
Role-aware login/register, company approval, job listing/search/filtering and SQL pagination, job posting/deletion, candidate profile and PDF resume upload, applications and duplicate prevention, application status updates, admin dashboard and management.

## Notes
Resume uploads are stored in `job-api/uploads/resumes` and downloaded through the authenticated API. For production, configure database credentials, HTTPS, stronger validation, CSRF protection, rate limiting and private upload storage.
