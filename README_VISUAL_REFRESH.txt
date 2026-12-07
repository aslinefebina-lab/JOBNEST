JOBNEST - VISUAL REFRESH

This package includes the complete React frontend and PHP API.
The refresh improves the shared visual system (navigation, cards, forms, detail pages,
spacing, colours, shadows and responsive styles) and adds a homepage feature section.
Existing API endpoints, database schema, authentication, candidate profile/resume upload,
job search, applications, company dashboard and admin dashboard have been retained.

WINDOWS SETUP
1. Copy JOBNEST/job-api into C:\xampp\htdocs\job-api (replace the old folder).
2. Start Apache and MySQL in XAMPP. Keep your existing job_portal_db database.
3. Open JOBNEST/job-client in VS Code.
4. In its terminal run:
   npm.cmd install
   npm.cmd run dev
5. Open the localhost URL shown by Vite.
6. To create the production build, stop the dev server with Ctrl+C and run:
   npm.cmd run build

NOTE: The source package was updated in this environment, but a local XAMPP integration test
was not possible here. Verify login, resume upload and job application in your own XAMPP setup.
