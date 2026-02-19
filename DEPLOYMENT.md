# Deployment Guide: Netflix-Style Movie App

## Vercel (Frontend)

1. Push your code to GitHub.

2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.

3. Click **Add New** → **Project** and import your repository.

4. Configure:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Add Environment Variables:
   - `VITE_API_URL`: Your backend API URL (e.g. `https://your-app.onrender.com/api`)
   - `VITE_OMDB_API_KEY`: Your OMDb API key

6. Deploy.

## Render (Backend)

1. Push your code to GitHub.

2. Go to [render.com](https://render.com) and sign in with GitHub.

3. Click **New** → **Web Service** and connect your repository.

4. Configure:
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

5. Add Environment Variables:
   - `PORT`: `5000` (Render sets this automatically, optional)
   - `JWT_SECRET`: A strong random secret (e.g. generate with `openssl rand -base64 32`)
   - `FRONTEND_URL`: Your Vercel frontend URL (e.g. `https://your-app.vercel.app`)

6. Deploy.

## Post-Deployment

1. Update `VITE_API_URL` in Vercel to point to your Render backend URL.

2. Update `FRONTEND_URL` in Render to your Vercel URL if you use CORS restrictions.

3. For production, use a database (e.g. MongoDB, PostgreSQL) instead of in-memory storage for users.
