# 🔍 GitHub User Search

> Find the people behind the code.

GitHub User Search is a React application for discovering GitHub profiles and exploring their repositories. Search by username, save profiles in your browser, and visualize repository sizes.

**Live demo:** [GitHub User Search](https://github-search-j7o5w4x4e-ladakoichevas-projects.vercel.app/#/)

## Features

- **User search.** Look up a GitHub account by its exact username.
- **Saved profiles.** Keep searched users in browser storage, sort them by login, and remove them from the list.
- **Profile details.** View an account's avatar, bio, location, followers, following, company, and blog when available.
- **Repository charts.** Compare repository sizes using bar or doughnut charts and choose which repositories to display.
- **Responsive interface.** Browse on desktop or mobile with loading and error feedback.

## How it works

```text
Username → GitHub user API → Saved profile → User details and repository chart
                              (localStorage)  (GitHub repositories API)
```

The app runs entirely in the browser. Saved profiles are stored in `localStorage` on that device; profile details and repository data are fetched from GitHub when a profile is opened.

## Tech stack

| Area | Tools |
|---|---|
| Client | React 19, JavaScript, Vite |
| Styling | Tailwind CSS 4, Material UI |
| Routing | React Router with hash-based routes |
| Charts | Chart.js, react-chartjs-2 |
| Data | GitHub REST API, browser localStorage |

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### 1. Install dependencies

```sh
git clone https://github.com/ladakoicheva/GITHUB_SEARCH.git
cd GITHUB_SEARCH
npm install
```

### 2. Configure GitHub access

The application sends `VITE_TOKEN` as the GitHub `Authorization` header. If authentication is required, create a local `.env` file containing the complete header value:

```dotenv
VITE_TOKEN="Bearer YOUR_GITHUB_TOKEN"
```

> **Security:** Vite exposes `VITE_` variables in client-side code. Do not put a private or sensitive token in a public deployment. The `.env` file is ignored by Git, but that does not make a token secret once the app is built or served.

### 3. Start the app

```sh
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## GitHub API

The browser sends these requests directly to `https://api.github.com`:

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/users/{username}` | Retrieve profile details |
| `GET` | `/users/{username}/repos` | Retrieve repositories for the chart |

GitHub's [rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) and access rules apply.

## Testing and build

```sh
npm run lint     # Run ESLint
npm run build    # Build for production
npm run preview  # Preview the production build
```

There is currently no automated test script. ESLint reports existing issues in the application code.

## Project structure

```text
.
├── public/                 # Static assets
├── src/
│   ├── api.js              # GitHub requests and error helper
│   ├── App.jsx             # Routes
│   ├── components/
│   │   ├── Chart/          # Repository charts and settings
│   │   ├── GitHub/         # Search and user cards
│   │   ├── Header/         # Navigation
│   │   ├── HomePage/       # Landing page
│   │   └── СurrentUser/    # Profile details
│   └── index.css           # Tailwind setup and global styles
├── package.json
└── vite.config.js
```

## Known limitations

- Search requires an exact username; it is not a full-text GitHub user search.
- The repository request uses GitHub's default pagination and does not fetch additional pages.
- Saved profiles are local to the current browser and device.
- API availability and rate limits depend on GitHub.
