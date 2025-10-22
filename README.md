# User Management API

Simple Express REST API with JWT authentication, file upload to Cloudinary, and PostgreSQL.

Setup
- Copy `.env.example` to `.env` and fill values.
- Ensure PostgreSQL is running and create the `users` table:

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  avatar_url TEXT,
  updated_at TIMESTAMP
);

Install and run:

```cmd
npm install
npm run start
```

Endpoints
- POST /api/auth/register { username, email, password }
- POST /api/auth/login { email, password } -> returns { token }
- GET /api/users (Authorization: Bearer <token>)
- GET /api/users/:id (protected)
- PUT /api/users/:id (protected, only owner)
- DELETE /api/users/:id (protected, only owner)
- POST /api/users/avatar (form-data file field name: file)

Testing with Postman
- Register a user, then login to get token.
- Use token in Authorization header for protected routes.
