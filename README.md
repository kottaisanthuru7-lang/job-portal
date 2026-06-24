# CampusBoard — Job Portal with Search & Filters

A React + Vite job portal built for project brief **#10: "Job Portal with Search & Filters"**.

A placement-cell style portal where students can browse job/internship openings,
filter them by role, location and type, view full details, and save (bookmark)
the ones they're interested in.

## Features

- **Job listings** — 14 sample openings (static data, structured like a real API response; see `src/data/jobs.js`)
- **Filter by role/location** — plus a bonus filter by job type (Full-time / Internship / Part-time) and a free-text search
- **View job details** — click any card to open a full detail modal (responsibilities, requirements, skills, deadline)
- **Save / bookmark jobs** — toggle the corner bookmark on any card; saved jobs persist across refreshes via `localStorage`
- **Demo "Apply"** — a lightweight apply action that marks a job as applied (no backend required)
- Loading skeletons, an empty-results state, and a fully responsive layout

## Tech stack

- React 18
- Vite 5
- [lucide-react](https://lucide.dev/) for icons
- Plain CSS with a small design-token system (no UI framework)

## Project structure

```
job-portal/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── data/
│   │   └── jobs.js          # static job listings
│   ├── utils/
│   │   └── storage.js       # localStorage helpers (saved/applied jobs)
│   └── components/
│       ├── Header.jsx
│       ├── FilterBar.jsx
│       ├── JobList.jsx
│       ├── JobCard.jsx
│       ├── JobDetailsModal.jsx
│       ├── EmptyState.jsx
│       └── LoadingState.jsx
```

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

Build for production with:

```bash
npm run build
npm run preview
```

## Connecting a real API

Right now job data comes from `src/data/jobs.js`. To switch to a live API
(e.g. a jobs API, or your own backend), open `src/App.jsx` and find the
`// ---- FETCH JOBS ----` comment — it tells you exactly what to swap in.

## Pushing this to your own GitHub repository

1. Create a new, empty repository on GitHub (don't initialize it with a README).
2. Open a terminal inside this `job-portal` folder and run:

```bash
git init
git add .
git commit -m "Initial commit: CampusBoard job portal"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

Replace `<your-username>/<your-repo-name>` with your actual GitHub username and
repository name. If you're prompted for a password, use a
[Personal Access Token](https://github.com/settings/tokens) instead of your
GitHub password (GitHub no longer accepts account passwords over HTTPS git).

3. Refresh your GitHub repo page — your code should now be live there.

### Optional: deploy it for free

Once it's on GitHub, you can deploy it instantly with either:

- **Vercel** — [vercel.com/new](https://vercel.com/new), import the repo, framework preset "Vite", deploy.
- **Netlify** — [app.netlify.com](https://app.netlify.com), "Add new site → Import an existing project", build command `npm run build`, publish directory `dist`.
