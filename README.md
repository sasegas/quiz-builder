# Quiz Builder - Full-Stack Assessment

A full-stack web application that allows users to create custom quizzes with various types of questions, view all available quizzes on a dashboard, and inspect individual quiz details.

## Tech Stack

**Frontend:**
- React.js / Next.js (App Router)
- TypeScript
- CSS Modules for styling

**Backend:**
- Node.js / NestJS
- TypeScript
- Sequelize ORM
- PostgreSQL

---

## Prerequisites

Make sure you have the following installed on your machine:
- **Node.js** 
- **npm** or **yarn**
- **PostgreSQL**

---

## Environment Configuration

Before running the application, you need to set up your environment variables. **Do not commit your `.env` files.**


### Backend (`/backend/.env`)
Create a `.env` file in the `backend` directory and add your database configuration:
```env
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_db_username
DB_PASSWORD=your_db_password
DB_NAME=quiz_builder_db

### Frontend (`/frontend/.env.local`)
Create a `.env.local` file in the `frontend` directory and add your database configuration:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001