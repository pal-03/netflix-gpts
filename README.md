# Netflix GPT

A React + Firebase movie browsing app with authentication, TMDB-powered movie sections, and an optional GPT-assisted movie search flow.

## Live App

Deployed URL: `https://netflix-gpts.web.app`

## Features

- Firebase email/password sign up and sign in
- Protected browse page for authenticated users
- Now playing, popular movies, and trailer playback from TMDB
- Multi-language GPT search UI
- Responsive layout built with Tailwind CSS

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from `.env.example`.

3. Start the app:

```bash
npm start
```

4. Build for production:

```bash
npm run build
```

## Environment Variables

```bash
REACT_APP_OPENAI_API_KEY=your_openai_api_key_here
REACT_APP_ENABLE_BROWSER_OPENAI=false
```

`REACT_APP_ENABLE_BROWSER_OPENAI` is `false` by default because exposing an OpenAI key in a browser bundle is not safe for a public deployment. If you want GPT search locally, enable it only for local testing or move the OpenAI request behind a backend/API route.

## Deployment

This repo is configured for Firebase Hosting. Client-side routes are rewritten to `index.html`, so `/browse` and other React Router paths work correctly on refresh.

Deploy command:

```bash
firebase deploy
```
