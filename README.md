# Netflix-Style Movie Streaming App

A full-stack movie discovery application with JWT authentication and OMDb API integration.

## Tech Stack

- **Frontend**: React (Vite), TailwindCSS, React Router v6, Context API, Axios
- **Backend**: Node.js, Express, bcrypt, JWT
- **API**: OMDb for movie data

## Features

- JWT-based authentication (signup, login, protected routes)
- Movie search via OMDb API
- Netflix-style dark UI with red accents
- Movie cards with poster, title, year, type
- Modal with full movie details (plot, ratings, cast, director)
- Skeleton loaders, toast notifications, 404 page
- Remember user after refresh (localStorage)
- Responsive layout

## Project Structure

```
├── frontend/
│   ├── src/
│   │   ├── components/   Navbar, MovieCard, MovieModal, PrivateRoute
│   │   ├── context/      AuthContext
│   │   ├── pages/        Login, Signup, Dashboard, NotFound
│   │   ├── services/     api.js, authService.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/
│   ├── models/           User.js
│   ├── routes/           auth.js
│   ├── middleware/       authMiddleware.js
│   └── server.js
├── DEPLOYMENT.md
└── README.md
```

## Installation

### Prerequisites

- Node.js 18+
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env: set JWT_SECRET and FRONTEND_URL
npm run dev
```

Backend runs at `http://localhost:5000`.

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env: set VITE_API_URL and VITE_OMDB_API_KEY (optional, defaults work for local dev)
npm run dev
```

Frontend runs at `http://localhost:3000`.

### Environment Variables

**Backend (.env)**
- `PORT` - Server port (default: 5000)
- `JWT_SECRET` - Secret for signing JWTs
- `FRONTEND_URL` - Frontend origin for CORS

**Frontend (.env)**
- `VITE_API_URL` - Backend API URL (default: `/api` for proxy)
- `VITE_OMDB_API_KEY` - OMDb API key

## Usage

1. Sign up with email and password (min 6 chars).
2. Log in to access the dashboard.
3. Search movies in the navbar.
4. Click a movie card to view full details in a modal.
5. Use the profile dropdown to logout.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel (frontend) and Render (backend) instructions.

## Security Notes

- Passwords hashed with bcrypt
- JWT stored in localStorage (consider httpOnly cookies for production)
- CORS configured for frontend origin
- Input validation on auth routes
- OMDb API key: use `VITE_` prefix for client env; consider a backend proxy for production
