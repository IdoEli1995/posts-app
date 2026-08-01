# Posts App

A React application built with Vite that fetches and displays posts from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API. Built as a React skills assessment.

## Features

- **Posts list** — fetches all posts from `/posts` and displays them as cards (title + body).
- **Post details** — clicking a post navigates to `/post/:id`, showing the full post content plus its comments (fetched from `/comments?postId={id}`).
- **Client-side search** — filters the posts list by title as you type, no extra API calls.
- **Add a new post** — a form (title + body) that `POST`s to `/posts` and immediately shows the new post at the top of the list.
- **Loading & error states** — every data fetch has its own loading indicator and error message.
- **Responsive design** — works on both desktop and mobile, RTL layout for Hebrew content.

## Tech stack

- React (functional components + hooks: `useState`, `useEffect`, `useMemo`, Context API)
- React Router for navigation (`/`, `/post/:id`, `/add-post`)
- Axios for HTTP requests
- Vite as the build tool
- Plain CSS

## Project structure

```
src/
├── api/
│   └── posts.js              # All JSONPlaceholder API calls
├── context/
│   ├── PostsContextDefinition.js  # Context object + usePosts hook
│   └── PostsContext.jsx           # PostsProvider (fetches posts, holds state)
├── components/
│   ├── Navbar.jsx
│   ├── PostCard.jsx
│   ├── SearchBar.jsx
│   ├── Loading.jsx
│   └── ErrorMessage.jsx
├── pages/
│   ├── HomePage.jsx           # Posts list + search
│   ├── PostDetailsPage.jsx    # Post details + comments
│   └── NewPostPage.jsx        # Add post form
├── App.jsx
└── main.jsx
```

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

- JSONPlaceholder is a fake API — it doesn't actually persist new posts. When you add a post, it's sent via `POST` and then kept in the app's local state (React Context) so it stays visible in the list for the current session.
- The posts list is fetched once and shared across pages via Context, so the details page doesn't need to re-fetch the post itself — only its comments.
