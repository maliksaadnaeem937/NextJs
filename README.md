# Dev Connect

![blog preview](preview.png)

The post editor shows live character and word counts. Preview the draft, return to editing, or save directly. If the request fails, the current draft remains in the editor until you navigate away or reload. The screenshot shows a sample post in a component test.


A social media application built with **Next.js 15**, **React Query**, **MongoDB**, and **JWT authentication**. This app includes account signup with email verification, protected user sessions, profile management, post creation, likes, comments, and user search.

## Key Features

- User registration with email OTP verification
- Login / logout with access and refresh tokens stored in HTTP-only cookies
- Protected profile and feed routes using JWT auth
- Create, edit, delete posts
- Like and unlike posts
- Comment on posts with create / update / delete support
- Search verified users by name, bio, and tech stack
- Upload profile image to Cloudinary
- View other users' profiles and posts
- Pagination support for feeds, posts, and comments

## Tech Stack

- Next.js 15 (App Router)
- React
- Tailwind CSS
- React Query
- Axios
- MongoDB / Mongoose
- JSON Web Tokens (JWT)
- Nodemailer for email verification
- Cloudinary for profile image uploads
- bcryptjs for password hashing

## Project Structure

- `src/app/`
  - Top-level pages and API routes
  - `home`, `login`, `profile`, `users/[id]`, `verify-otp`
- `src/app/api/auth/`
  - `register`, `login`, `logout`, `refresh`, `verify`, `resend-code`
- `src/app/api/protected/`
  - `posts`, `posts/[id]`, `comments/[postId]`, `like-post`, `profile`, `profileImage`, `search-users`, `get-my-posts`, `user-profile/[id]`
- `components/`
  - Reusable UI components for post lists, profile pages, forms, buttons, and more
- `models/`
  - Mongoose schemas for `User`, `Post`, and `Comment`
- `lib/`
  - `mongodb.js` for DB connection
  - `auth.js` for server-side token checks
  - `mailer.js` for sending verification emails
  - `cloudinary.js` for image uploads
  - `getCookie.js` for cookie serialization helpers

## Environment Variables

Create a `.env` file in the project root with the following values:

```env
MONGODB_URI=your-mongodb-connection-string
DbName=your-database-name
JWT_ACCESS_SECRET=your-access-token-secret
JWT_REFRESH_SECRET=your-refresh-token-secret
ACCESS_TOKEN_EXPIRE=15m
REFRESH_TOKEN_EXPIRE=7d
ACCESS_TOKEN_MAX_AGE=900
REFRESH_TOKEN_MAX_AGE=604800
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
```

> Note: `EMAIL_PASS` should be a Gmail App Password if using Gmail.

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

Then open the local URL shown in the terminal.

## Build

```bash
npm run build
```

## Notes

- The root route (`src/app/page.js`) redirects authenticated users to `/profile`.
- `src/lib/auth.js` exposes `anyValidToken()` for server-side route protection.
- `src/app/api/auth/refresh/route.js` issues new access tokens using the refresh cookie.
- Protected API routes require a valid `accessToken` cookie.
- User search only returns verified accounts.

## Development Tips

- Use the `@components/*`, `@models/*`, and `@lib/*` aliases defined in `jsconfig.json`
- Tailwind CSS is configured via `tailwind.config.js` and `postcss.config.mjs`
- The app relies on secure cookie handling for auth, so test in a supported browser environment.

### Local verification

The browser uses the same origin at /api by default. Set NEXT_PUBLIC_API_URL only for a separate API, including its /api suffix. Use a dedicated MongoDB database and set LOCAL_SMTP_PORT to the port of a local SMTP inbox on 127.0.0.1 for signup tests. Set EMAIL_USER for the sender address. Leave LOCAL_SMTP_PORT unset for Gmail delivery.
