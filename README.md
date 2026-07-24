# Better Auth with Google Social Sign-In

This project is a Next.js app that demonstrates authentication with Better Auth, including email/password sign-in and Google social sign-in. It uses MongoDB as the database and exposes auth routes through a Next.js API handler.

## What is implemented

The auth setup lives in src/lib/auth.ts. It configures:

- Better Auth with a MongoDB adapter
- Email and password authentication
- Google social provider authentication using environment variables

The client-side auth helpers are defined in src/lib/auth-client.ts, and the auth API entry point is wired in src/app/api/auth/[...all]/route.ts.

## Google social sign-in flow

Google login is enabled through the Better Auth social provider configuration:

- The app registers a Google provider in src/lib/auth.ts
- The signup page includes a button that triggers the Google sign-in flow in src/app/auth/signup/page.tsx
- The auth request is handled by Better Auth through the catch-all auth route in src/app/api/auth/[...all]/route.ts

This allows users to authenticate with their Google account and then access protected pages such as the dashboard.

## Features

- Email and password sign up
- Email and password sign in
- Google social sign in
- Protected dashboard page for authenticated users
- Sign out flow
- MongoDB-backed user/session storage

## Auth routes

The main routes in this project are:

- /auth/signin - sign in page
- /auth/signup - sign up page with Google sign-in option
- /dashboard - protected dashboard page
- /api/auth/[...all] - Better Auth API endpoints

## Setup instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Start MongoDB

A Docker Compose file is included to run MongoDB locally:

```bash
docker compose up -d
```

### 3. Configure environment variables

Create a .env.local file in the project root with the following values:

```env
MONGO_URL=mongodb://root:pass@localhost:27017/
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### 4. Configure Google OAuth

1. Go to the Google Cloud Console
2. Create a new project or select an existing one
3. Enable the Google OAuth consent screen
4. Create OAuth credentials for a Web application
5. Add the redirect URI for your Better Auth Google callback
6. Copy the client ID and client secret into your .env.local file

### 5. Run the app

```bash
npm run dev
```

Open http://localhost:3000 to view the app.

## Project structure

- src/lib/auth.ts - Better Auth configuration
- src/lib/auth-client.ts - client-side auth helper
- src/app/auth/signin/page.tsx - sign-in UI
- src/app/auth/signup/page.tsx - sign-up UI and Google button
- src/app/dashboard/page.tsx - protected dashboard page
- src/app/components/logout.tsx - logout button
- src/app/api/auth/[...all]/route.ts - auth API route handler

## Notes

This project is a simple starter example for Better Auth with social login. It is ready for extension with additional providers, protected routes, and custom UI.
