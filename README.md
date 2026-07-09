# Movie Review Platform

Sebuah aplikasi web sederhana yang memungkinkan pengguna untuk melihat daftar film dan memberikan review terhadap film tersebut. Project ini dibuat sebagai tugas mata kuliah dengan menggunakan **Express.js** sebagai Backend dan **React.js (Next.js)** sebagai Frontend.

---

## Features

### Film
- View all movies
- View movie details
- Add new movie
- Edit movie
- Delete movie

### Review
- View movie reviews
- Add review
- Edit review
- Delete review

---

# Tech Stack

## Backend

- Node.js
- Express.js
- PostgreSQL
- pg
- CORS

## Frontend

- Next.js
- React
- Axios
- TanStack React Query
- CSS Module

---

# Project Structure

```
movie-review-platform/

├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    ├── public/
    ├── package.json
    └── ...
```

---

# Database

Create a PostgreSQL database.

Example:

```sql
CREATE DATABASE movie_review;
```

Run the SQL table script that has been provided.

---

# Backend Installation

Move into backend directory.

```bash
cd backend
```

Install dependencies.

```bash
npm install
```

Create **.env**

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=movie_review

PORT=3001
```

Run backend.

```bash
npm start
```

or

```bash
node server.js
```

Backend will run on

```
http://localhost:3001
```

---

# Frontend Installation

Move into frontend directory.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Run development server.

```bash
npm run dev
```

Frontend will run on

```
http://localhost:3000
```

---

# 📌 API Endpoints

## Film

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/films` | Get all movies |
| GET | `/films/:id` | Get movie detail |
| POST | `/films` | Create movie |
| PUT | `/films/:id` | Update movie |
| DELETE | `/films/:id` | Delete movie |

---

## Review

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/reviews` | Get all reviews |
| GET | `/reviews/:id` | Get review detail |
| POST | `/reviews` | Create review |
| PUT | `/reviews/:id` | Update review |
| DELETE | `/reviews/:id` | Delete review |

---

# Running the Project

## 1. Start Backend

```bash
cd backend

npm install

npm start
```

Backend:

```
http://localhost:3001
```

---

## 2. Start Frontend

Open another terminal.

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```
http://localhost:3000
```

---

# Application Pages

- Home
- Movie List
- Movie Detail
- Create Movie
- Edit Movie
- Create Review
- Edit Review

---