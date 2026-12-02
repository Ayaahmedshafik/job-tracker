# Job Tracker

A full-stack MERN web app to track job applications. Every user creates their own account and sees only their own applications.

## Features

- Register and log in (JWT authentication, passwords hashed with bcrypt, never stored in plain text)
- Add, edit and delete job applications: company, role, link, status, applied date and notes
- Filter applications by status: Applied, Interview, Offer, Rejected
- Per-user data: every account only sees its own applications
- Input validation on the server and clear JSON error messages

## Tech Stack

- **Frontend:** React 18, Vite, plain CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose (local MongoDB or a free MongoDB Atlas cluster)
- **Auth:** JSON Web Tokens (jsonwebtoken) + bcryptjs

## Project Structure

```
job-tracker/
  client/    React + Vite frontend
  server/    Express + Mongoose API
```

## Getting Started

You need Node.js (version 18 or newer) and MongoDB (installed locally, or a free MongoDB Atlas cluster).

### 1. Clone the repository

```bash
git clone https://github.com/Ayaahmedshafik/job-tracker.git
cd job-tracker
```

### 2. Set up the server

```bash
cd server
npm install
```

Copy `.env.example` to a new file called `.env` and fill in your values:

```
PORT=5001
MONGODB_URI=your MongoDB connection string
JWT_SECRET=any random string of at least 16 characters
```

Then start the API:

```bash
npm run dev
```

The API runs at http://localhost:5001

### 3. Set up the client (in a second terminal)

```bash
cd client
npm install
npm run dev
```

The app opens at http://localhost:5173 (Vite forwards `/api` requests to the server automatically).

### 4. Try it

Create an account, then add your first application. Log out and back in: your applications are still there, and no other account can see them.

## API Endpoints

Auth:

- `POST /api/auth/register` with `{ name, email, password }` (password must be 8+ characters)
- `POST /api/auth/login` with `{ email, password }`
- `GET /api/auth/me` returns the logged-in user (needs a token)

Applications (all need an `Authorization: Bearer <token>` header, and only touch the logged-in user's data):

- `GET /api/applications` lists your applications, newest first. Optional filter: `GET /api/applications?status=Interview`
- `POST /api/applications` creates one
- `PATCH /api/applications/:id` updates one
- `DELETE /api/applications/:id` deletes one

## Screenshot

![Job Tracker app](screenshot.png)
