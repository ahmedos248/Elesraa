# Elesraa

Bilingual home and hotel furnishings portfolio built with React, Vite, and Tailwind CSS v4.

## Development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

## Private Yahoo inbox dashboard on Vercel

The site navigation shows **Sign in** before authentication and **Company inbox** after the account is verified and allowlisted. Both links open `/inbox`, which provides email/password sign-in and registration. Anyone can register, but only verified addresses listed in `INBOX_ALLOWED_EMAILS` can access inbox data. The protected `/api/inbox` Vercel Function reads the 30 most recent messages from Yahoo; email bodies are returned as plain text and are not stored by the project.

1. Create a Firebase project and web app. In Firebase Authentication, enable **Email/Password** sign-in. Add the deployed site domain to Firebase Authentication's authorized domains.
2. In Yahoo account security settings, enable IMAP access and create an app password. Use that app password, not the normal Yahoo account password.
3. Add these environment variables to the Vercel project (and to `.env.local` when using `vercel dev`):
   - `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, and `VITE_FIREBASE_APP_ID`: the Firebase web app configuration.
   - `FIREBASE_PROJECT_ID`: the Firebase project ID.
   - `FIREBASE_SERVICE_ACCOUNT`: the complete service-account JSON from Firebase project settings. Keep this server-side; never prefix it with `VITE_`.
   - `INBOX_ALLOWED_EMAILS`: comma-separated, verified email addresses allowed to access the inbox. Set this to the approved company account(s).
   - `YAHOO_EMAIL`: `elisraa_co@yahoo.com`.
   - `YAHOO_APP_PASSWORD`: the Yahoo app password.
4. Deploy the project to Vercel. Use **Sign in** to sign in or register. New accounts must verify their email; only allowlisted accounts can open **Company inbox**.

Do not put the Firebase service-account JSON or Yahoo app password in source files, client-side `VITE_*` variables, or Git. Use `npx vercel dev` for local testing of the Vite app and serverless API.
