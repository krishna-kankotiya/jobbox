# Mini Job Board

A full-stack project with Next.js (Frontend) and Express + MongoDB (Backend) featuring role-based access control.

## Setup Instructions

### Backend (Server)
1. `cd server`
2. `npm install`
3. Copy `.env.example` to `.env` (or just use defaults: `mongodb://127.0.0.1:27017/job-board` and `PORT=5000`)
4. Run `npm run dev` to start the backend on port 5000

#### Seed Script
To populate demo users for quick testing:
`cd server`
`npx ts-node seed.ts`

**Demo Users:**
- Recruiter: `recruiter@demo.com` / `password123`
- Candidate: `candidate@demo.com` / `password123`

### Frontend (Client)
1. `cd client`
2. `npm install`
3. Run `npm run dev` to start the frontend on port 3000
4. Open `http://localhost:3000`

## The "One Hard Problem"
The authorization middleware checks both the *role* and the *resource ownership*.
- `requireRole('recruiter')` ensures only recruiters can hit the endpoint.
- `requireJobOwnership` specifically fetches the job from the DB by `req.params.id` and verifies that `job.recruiterId.toString() === req.user._id.toString()`. This completely prevents a recruiter from modifying another recruiter's job, returning a `403 Forbidden`.
