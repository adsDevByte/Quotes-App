# Quotable — Quotes Listing App

A clean, dark-themed React + Vite quotes gallery built using the [FreeAPI](https://freeapi.app) Quotes API.

---

## Project Info

- **Course**: Web Dev Cohort 2026
- **Assignment**: FreeAPI — Quotes Listing Application
- **Timeline**: 2 May 2026 – 6 May 2026

---

## Features

- **Quote Generator** — Fetches a random quote on demand with a smooth reveal animation
- **Quote Gallery** — Paginated grid of 12 quotes per page, each card with a unique color accent
- **Search** — Filter quotes by keyword or author name
- **Copy to Clipboard** — One-click copy on every quote card and the generator
- **Skeleton Loading** — Shimmer placeholder cards while data loads
- **Pagination** — Smart page navigation with ellipsis for large ranges
- **Fully Responsive** — Works on mobile, tablet, and desktop

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Vanilla CSS | Styling (no Tailwind needed) |
| FreeAPI | Quotes data source |

---

## Project Structure

```
quotes-fresh/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              # App entry point
    ├── App.jsx               # Root component — layout, state, search, pagination
    ├── api.js                # All API calls (getQuotes, getRandomQuote)
    ├── index.css             # Global styles & CSS variables
    └── components/
        ├── Hero.jsx          # Random quote generator banner
        ├── QuoteCard.jsx     # Individual quote card with copy button
        ├── Pagination.jsx    # Page navigation component
        └── Skeleton.jsx      # Shimmer loading placeholders
```

---

## API Endpoints Used

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `https://api.freeapi.app/api/v1/public/quotes` | Fetch paginated quotes (supports `page`, `limit`, `query` params) |
| `GET` | `https://api.freeapi.app/api/v1/public/quotes/quote/random` | Fetch a single random quote |

No authentication required — these are public endpoints.

---

## Getting Started

### Prerequisites
- Node.js v18+
- npm

### Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# App runs at http://localhost:5173
```

### Build for Production

```bash
npm run build
# Output goes to /dist
```

---

## Deployment

### Vercel (Recommended)

1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your repository
4. Framework preset is auto-detected as **Vite**
5. Click **Deploy**

> No environment variables or backend needed. The app calls FreeAPI directly from the browser.

### Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → Import from Git
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy

---

## No CORS Issues

Unlike auth-based APIs, the FreeAPI Quotes endpoint is fully public and does not require cookies or credentials. This means the app works without any proxy setup — both locally and on any hosting platform.

---

## Screenshots

><img width="1221" height="509" alt="Screenshot 2026-05-04 at 2 56 14 PM" src="https://github.com/user-attachments/assets/e47810e6-8ff0-4d58-a5a6-27f2ea289c3d" />

> <img width="1220" height="729" alt="Screenshot 2026-05-04 at 2 56 21 PM" src="https://github.com/user-attachments/assets/8e6cadc0-bed4-4d62-8b1b-13b24fc2b00a" />


---

## License

MIT
