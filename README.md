# Posts App

A React application built with Vite that fetches and displays posts from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API. Built as a React skills assessment.

## Features

- **Posts list** — fetches all posts from `/posts` and displays them as cards (title + body).
- **Post details** — clicking a post navigates to `/post/:id`, fetching that specific post plus its comments (from `/comments?postId={id}`).
- **Client-side search** — filters the posts list by title as you type, no extra API calls.
- **Add a new post** — a form (title + body) that `POST`s to `/posts`.
- **Loading & error states** — every data fetch has its own loading indicator and error message.
- **Responsive design** — works on both desktop and mobile, RTL layout for Hebrew content.

## Tech stack

- React (functional components + hooks: `useState`, `useEffect`, `useMemo`)
- React Router for navigation (`/`, `/post/:id`, `/add-post`)
- Axios for HTTP requests
- Vite as the build tool
- Plain CSS

## Project structure

```
src/
├── api/
│   └── posts.js              # All JSONPlaceholder API calls
├── components/
│   ├── Navbar.jsx
│   ├── PostCard.jsx
│   ├── SearchBar.jsx
│   ├── Loading.jsx
│   └── ErrorMessage.jsx
├── pages/
│   ├── HomePage.jsx           # Fetches posts, renders cards + search
│   ├── PostDetailsPage.jsx    # Fetches one post + its comments
│   └── NewPostPage.jsx        # Add post form
├── App.jsx
└── main.jsx
```

Each page fetches its own data with `useState`/`useEffect` — there's no shared global state, so every page can be read on its own.

## Running locally

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

Other scripts:
- `npm run build` — production build
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint

## Notes

- JSONPlaceholder is a fake API — it doesn't actually persist new posts. Submitting the form sends a real `POST` request and gets a response back (with a success message shown), but the new post won't appear in the list or be fetchable afterward, since the API only simulates the creation.
