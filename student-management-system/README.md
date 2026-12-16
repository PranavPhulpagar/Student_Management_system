# Student Management System

A full-stack student management system with JWT-based authentication and
role-based access control (ADMIN / USER).

## Tech Stack

**Backend**
- Java 17, Spring Boot
- Spring Security + JWT (jjwt)
- Spring Data JPA / Hibernate
- MySQL
- springdoc-openapi (Swagger UI)
- Maven

**Frontend**
- React (Vite)
- React Router
- Axios
- Bootstrap 5

## Project Structure

```
student-management-system/
├── student-management-system/     # Spring Boot backend
└── student-management-frontend/   # React frontend
```

## What Was Fixed

- **Duplicate table / broken Add & Edit on the admin dashboard** —
  `StudentForm.jsx` was accidentally a copy of `StudentTable.jsx` instead of
  an actual form. Replaced it with a real add/edit modal wired to
  `addStudent` / `updateStudent`.
- **Admin buttons (Edit/Delete/Add Student) missing after login** — the real
  cause: `Login.jsx` tried to read the user's role out of the JWT payload,
  but the JWT only encodes `subject`, `issuedAt`, and `expiration` — no role
  claim. Every login silently fell back to `role = "USER"`. Fixed to read
  `username`/`role` directly from the login response body, which the backend
  already returns correctly.
- Externalized DB credentials, JWT secret, server port, and allowed CORS
  origins to environment variables so the same code runs locally and in
  production without edits.
- Made the frontend's API base URL configurable via `VITE_API_BASE_URL`.

## Running Locally

**Backend**
```
cd student-management-system
# create a local MySQL database named `studentmanagement`
./mvnw spring-boot:run
```
Runs on `http://localhost:8082` by default. Swagger UI:
`http://localhost:8082/swagger-ui.html`.

**Frontend**
```
cd student-management-frontend
npm install
npm run dev
```
Runs on `http://localhost:5173` and talks to `http://localhost:8082` by
default (no `.env` needed locally).

## Deployment

Vercel hosts static/serverless frontends — it does not run a persistent
Spring Boot JVM process. So this project deploys as **two separate services**:

### 1. Backend → Render (or Railway / Fly.io)

1. Push this repo to GitHub.
2. On Render: New → Web Service → point at the repo, root directory
   `student-management-system`. Render will detect the `Dockerfile`
   automatically.
3. Add environment variables:
   - `DB_URL` (e.g. `jdbc:mysql://<host>:3306/<db>` from a hosted MySQL —
     Railway MySQL, Aiven, or PlanetScale all have free tiers)
   - `DB_USERNAME`, `DB_PASSWORD`
   - `JWT_SECRET` — a long random string
   - `CORS_ALLOWED_ORIGINS` — your Vercel frontend URL, added after step 2
     below (e.g. `https://your-app.vercel.app`)
4. Deploy. Note the resulting backend URL, e.g.
   `https://student-management-backend.onrender.com`.

### 2. Frontend → Vercel

1. On Vercel: New Project → import the repo → set **Root Directory** to
   `student-management-frontend`.
2. Framework preset: Vite (auto-detected).
3. Add environment variable:
   - `VITE_API_BASE_URL` = your Render backend URL from above
4. Deploy. `vercel.json` is already included so client-side routes
   (`/dashboard`, `/register`, etc.) resolve correctly on refresh.

### 3. Close the loop

Once the frontend is live, go back to Render and update
`CORS_ALLOWED_ORIGINS` to include the real Vercel URL, then redeploy the
backend.

## User Management (Admin)

Admins can view all accounts, promote/demote roles, and delete accounts
from `/users` in the app (the "👥 Users" nav link). Backed by:
- `GET /users`, `PUT /users/{id}/role`, `DELETE /users/{id}` — all
  `@PreAuthorize("hasRole('ADMIN')")`.
- An admin cannot change their own role or delete their own account
  (enforced server-side, not just hidden in the UI).

## Profile

Every logged-in user can view their own account and change their
password from `/profile` (click your avatar in the navbar). Backed by
`GET /profile/me` and `PUT /profile/change-password`, both requiring the
current password for confirmation.

## Roles

- New registrations are always created as `USER`.
- Promote a user to `ADMIN` directly in the database:
  ```sql
  UPDATE users SET role = 'ADMIN' WHERE username = 'yourusername';
  ```
- `ADMIN` can add, edit, and delete students. `USER` has read/search access
  only. Enforced both in the UI and on the backend via `@PreAuthorize`.
