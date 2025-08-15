# anjez Backend

This is the backend API for the anjez task management website.

## Features

- Node.js + Express REST API
- MongoDB with Mongoose
- User authentication (JWT, bcryptjs)
- CRUD for tasks (add, edit, delete, list)
- Auth routes: register, login, logout
- Task routes: protected by JWT
- Environment variables in `.env`

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file with your MongoDB URI and JWT secret:
   ```env
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

## Folder Structure

- `models/` - User and Task schemas
- `routes/` - Auth and Task routes
- `server.js` - Main Express app

## Notes

- All task routes require a valid JWT token in the `Authorization` header.
- Make sure MongoDB is running locally or use a cloud URI.

---

For frontend setup and usage, see the main project README.
