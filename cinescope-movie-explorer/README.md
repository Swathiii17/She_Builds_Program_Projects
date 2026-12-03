# CineScope — Movie Explorer

A responsive React movie discovery application powered by The Movie Database (TMDB) API.

## Features

- Browse popular and trending movies
- Search movies by title
- View movie details, genres, release date, runtime, overview and ratings
- Filter movies by genre
- Responsive layout for desktop, tablet and mobile
- Loading indicators and friendly error states
- Reusable React components and React Router navigation

## Tech stack

- React 18 + Vite
- React Router
- Axios
- Lucide React icons
- TMDB API

## Run locally

1. Install Node.js (LTS).
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and add your TMDB API key:

   ```env
   VITE_TMDB_API_KEY=your_api_key
   ```

   Request an API key at https://www.themoviedb.org/settings/api.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository at https://vercel.com/.
3. Add the environment variable `VITE_TMDB_API_KEY` in Project Settings → Environment Variables.
4. Deploy. Vercel detects Vite automatically.

## GitHub

```bash
git init
git add .
git commit -m "Build CineScope movie explorer"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cinescope-movie-explorer.git
git push -u origin main
```

## API key safety

The TMDB key is read from a Vite environment variable, but variables prefixed with `VITE_` are included in browser-side code and can be inspected by visitors. This setup is acceptable for a learning/demo assignment. For a public production service, proxy API requests through a backend and protect credentials there. Never commit your `.env` file.

## Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB. Movie data and images are provided by TMDB.
