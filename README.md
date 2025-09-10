
# Village Enquiry - Backend

## Quick Start
1. `cp .env.example .env` and set values.
2. `npm install`
3. `npm run dev`

## Roles
- user: can join village, post queries, comment, react.
- head: can create village, generate invite link, same as user.
- admin: full access to admin endpoints.

## Key Endpoints
- POST /api/auth/register { name, email, password, role? }
- POST /api/auth/login { email, password }
- POST /api/villages (head) { name, population, location }
- POST /api/villages/:id/invite (head)
- POST /api/villages/join/:code
- GET  /api/queries/village/:villageId
- POST /api/queries { title, description, villageId }
- POST /api/queries/:id/comment { text }
- POST /api/queries/:id/react { type: "like"|"dislike" }
