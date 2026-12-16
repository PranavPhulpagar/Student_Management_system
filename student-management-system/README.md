# 🎓 Student Management System

A full-stack web application to manage student records with **JWT authentication** and **role-based access control (ADMIN / USER)**. Built with Spring Boot and React.

🔗 **Live Demo:** _add your Vercel link here_
📘 **API Docs (Swagger):** _add your Render link here_`/swagger-ui.html`

---

## ✨ Features

**Authentication & Security**
- Register / Login with JWT (24-hour expiry)
- Passwords hashed with BCrypt
- Role-based access control enforced on the backend with `@PreAuthorize`, not just hidden in the UI
- Protected routes and admin-only routes on the frontend
- Automatic logout on expired or invalid token (401 handling)
- Configurable CORS, no secrets hardcoded (environment variables)

**Student Management**
- Add, edit, delete students (ADMIN only)
- View and search students (ADMIN and USER)
- Input validation with clean error messages

**User Management (ADMIN only)**
- View all registered users
- Promote or demote users between USER and ADMIN
- Delete users
- An admin cannot change their own role or delete their own account (checked server-side)

**Profile**
- View your own account details
- Change password (requires current password)

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Backend | Java 17, Spring Boot 3.5, Spring Security, JWT (jjwt), Spring Data JPA / Hibernate, Maven |
| Database | MySQL |
| API Docs | springdoc-openapi (Swagger UI) |
| Frontend | React (Vite), React Router, Axios, Bootstrap 5 |
| Deployment | Vercel (frontend), Render (backend, Docker), hosted MySQL |

---

## 🔐 Roles & Permissions

| Action | USER | ADMIN |
|---|:---:|:---:|
| Register / Login | ✅ | ✅ |
| View & search students | ✅ | ✅ |
| Add / edit / delete students | ❌ | ✅ |
| View / manage users and roles | ❌ | ✅ |
| View profile / change own password | ✅ | ✅ |

New registrations are created as `USER`. An existing admin can promote them from the **Users** page.

---

## 📡 API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Create account |
| POST | `/auth/login` | Public | Login, returns JWT + role |
| GET | `/students` | Authenticated | List students |
| GET | `/students/{id}` | Authenticated | Get one student |
| GET | `/students/search` | Authenticated | Search students |
| POST | `/students` | ADMIN | Add student |
| PUT | `/students/{id}` | ADMIN | Update student |
| DELETE | `/students/{id}` | ADMIN | Delete student |
| GET | `/users` | ADMIN | List users |
| PUT | `/users/{id}/role` | ADMIN | Change user role |
| DELETE | `/users/{id}` | ADMIN | Delete user |
| GET | `/profile/me` | Authenticated | Own profile |
| PUT | `/profile/change-password` | Authenticated | Change own password |

Full interactive docs are available at `/swagger-ui.html`.

---

## 📁 Project Structure

```
Student_Management_system/
├── student-management-system/      # Spring Boot backend
│   └── src/main/java/.../
│       ├── controller/             # REST controllers
│       ├── service/                # Business logic
│       ├── repository/             # JPA repositories
│       ├── entity/                 # JPA entities
│       ├── dto/                    # Request/response DTOs
│       ├── security/               # JWT filter, service, roles
│       ├── config/                 # Security + CORS config
│       └── exception/              # Global exception handler
└── student-management-frontend/    # React frontend
    └── src/
        ├── pages/                  # Login, Register, Dashboard, Users, Profile
        ├── components/             # Navbar, StudentTable, StudentForm
        ├── services/               # API calls
        └── api/axios.js            # Axios instance + interceptors
```

---

## 🚀 Run Locally

**Prerequisites:** Java 17, Node.js 18+, MySQL

**1. Database**
```sql
CREATE DATABASE studentmanagement;
```

**2. Backend**
```bash
cd student-management-system
./mvnw spring-boot:run
```
Runs on `http://localhost:8082`. By default it connects to MySQL at `localhost:3306` with user `root` / password `root`. Change this in `src/main/resources/application.properties` or via environment variables.

**3. Frontend**
```bash
cd student-management-frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`.

**4. Create your first admin**

Register an account in the app, then run:
```sql
UPDATE users SET role = 'ADMIN' WHERE username = 'yourusername';
```
Log out and log in again to get admin access.

---

## ☁️ Deployment

Vercel cannot run a Spring Boot server, so the app is deployed as two services.

**Backend → Render** (Root Directory: `student-management-system`, uses the included `Dockerfile`)

| Variable | Purpose |
|---|---|
| `DB_URL` | e.g. `jdbc:mysql://host:3306/dbname` |
| `DB_USERNAME` / `DB_PASSWORD` | Database credentials |
| `JWT_SECRET` | Long random string |
| `CORS_ALLOWED_ORIGINS` | Your Vercel URL |

**Frontend → Vercel** (Root Directory: `student-management-frontend`)

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Your Render backend URL |

`vercel.json` is included so client-side routes work on refresh.

---

## 🔮 Future Improvements

- Refresh tokens and token revocation
- Pagination for the student list
- Unit and integration tests
- Dashboard statistics

---

## 👤 Author

**Pranav Phulpagar**
GitHub: [@PranavPhulpagar](https://github.com/PranavPhulpagar)
