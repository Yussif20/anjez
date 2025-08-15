# anjez - Task Management Website

## What Has Been Done

- Project structure created:
  - `backend/` for Node.js, Express, MongoDB API
  - `frontend/` for React user interface (now using Vite)
- Backend setup:
  - Installed Express, Mongoose, CORS, dotenv, bcryptjs, jsonwebtoken
  - Created models for User and Task
  - Created authentication routes (register, login, logout)
  - Created task routes (add, edit, delete, list)
  - Protected all task routes with JWT authentication
  - Configured environment variables in `.env`
- Frontend setup:

  - Deleted old React app, re-initialized frontend using Vite
  - Installed Tailwind CSS and configured with Vite
  - All main pages (Register, Login, Dashboard) created and styled with Tailwind CSS
  - Modern, responsive, and elegant UI ready for use
  - Unified login/register into a single AuthForm with toggle
  - ThemeSwitcher component for dark/light mode (now in JS)
  - Dashboard and AuthForm redesigned for glassmorphism, gradients, and color consistency
  - Loading overlays and spinners now match the app theme
  - Date and time fields use proper input types for better UX
  - Lucide-react icons for all main actions

- Temporary demo mode: If the backend is not deployed, you can log in with username `husain` and password `password`. In this mode, all tasks are saved, edited, and deleted in your browser's local storage (no backend/database required). Remove this workaround after backend deployment for security.

## What Is Left

- Final testing and deployment
- Any additional features or UI improvements as needed

---

If you need help with any step, just ask!
