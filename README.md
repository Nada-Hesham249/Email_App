# Email_App

**Email_App** is a small Express backend that manages `users` and `members` and provides email-related services.

**Quick Start**
- Install deps: `npm install`
- Start: `npm start` or `node src/index.js`
- Dev (auto-reload): install `nodemon` and run `npx nodemon src/index.js`

**API Base**: `http://localhost:3000/api`

**Main Endpoints**
- Members: `GET/POST /members`, `GET/PUT/DELETE /members/:id`
- Users: `GET/POST /users`, `GET/PUT/DELETE /users/:id`

**Notes**
- Send JSON with `Content-Type: application/json`.
- Validation uses `joi`; install dependencies before running.
- Database client (`prisma` / `src/config/DB.js`) is expected — ensure DB is configured if you wire persistence.

