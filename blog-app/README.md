# MERN Blog Application

A beginner-friendly full-stack blog app built with React, Express, MongoDB, Mongoose, JWT authentication, role-based dashboards, image uploads, and plain CSS.

## Project Structure

```text
blog-app/
+-- backend/
|   +-- config/
|   +-- controllers/
|   +-- middleware/
|   +-- models/
|   +-- routes/
|   +-- uploads/
|   +-- .env
|   +-- .env.example
|   +-- package.json
|   +-- server.js
+-- frontend/
    +-- src/
    |   +-- API/
    |   +-- Components/
    |   +-- Pages/
    |   |   +-- Admin/
    |   |   +-- User/
    |   +-- styles/
    |   +-- App.js
    |   +-- main.js
    +-- index.html
    +-- package.json
```

## Installation

Open two terminals.

Backend:

```bash
cd blog-app/backend
npm install
npm run dev
```

Frontend:

```bash
cd blog-app/frontend
npm install
npm run dev
```

## Environment Variables

Create or update `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blog-app
JWT_SECRET=use_a_long_random_secret_here
CLIENT_URL=http://localhost:5173
```

## Admin User

The backend creates or updates one admin account from `backend/.env` when the server starts:

```env
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=admin123
```

Use those credentials on the admin login page.

Then log in at:

```text
http://localhost:5173/admin/login
```

## Main Features

- JWT authentication
- User and admin roles
- User dashboard and admin dashboard
- Create, read, update, delete blogs
- Optional image upload with multer
- Search blogs by title
- Search users by name or email
- Category management
- Protected frontend routes
- MVC backend structure
- Plain CSS responsive UI
