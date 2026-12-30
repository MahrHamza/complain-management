UNIVERSITY OF LAYYAH - STUDENT COMPLAINT MANAGEMENT SYSTEM

VERCEL DEPLOYMENT
1. Upload this folder contents to GitHub (not the enclosing folder).
2. Import the repository into Vercel. Framework Preset: Other; Build Command: npm run vercel-build; Output Directory: leave blank.
3. Add Vercel Environment Variables: MONGODB_URI (your MongoDB Atlas URI) and SESSION_SECRET (a long random secret, 32+ characters).
4. In MongoDB Atlas Network Access, allow connections from Vercel. For initial testing, 0.0.0.0/0 is simplest; use a strong DB password and tighten access later if desired.
5. Deploy and test https://YOUR-DOMAIN/api/health.
6. If ADMIN already exists in this same database, use its existing password. Deployment does not reset existing accounts.
7. If ADMIN is missing, initialize it once from a trusted local terminal after configuring MONGODB_URI and ADMIN_PASSWORD: npm run init-db. Login ID is ADMIN.

LOCAL DEVELOPMENT
1. npm install
2. Copy .env.example to .env and fill in your own values.
3. npm run init-db only if ADMIN does not already exist.
4. npm start; open http://localhost:3000

NOTES
- Original frontend, CSS, images, registration and complaint workflows are retained.
- MongoDB stores users, complaints and sessions, so login survives Vercel serverless invocations.
- Real .env credentials and node_modules are intentionally excluded.
- Existing users and complaints are not deleted or reset.
