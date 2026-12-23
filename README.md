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

## Private Yahoo inbox on Vercel

The `/inbox` page reads the 30 most recent messages from the Yahoo account through the private `/api/inbox` Vercel Function. The default **Work-focused** view hides messages marked as mailing-list or bulk mail; **All recent** keeps those messages available in case a work email is misclassified. Email bodies are shown as plain text and are not stored by the project.

1. In Yahoo account security settings, enable IMAP access and create an app password. Use that app password, not the normal Yahoo account password.
2. Add these environment variables to the Vercel project (and to `.env.local` when using `vercel dev`):
   - `YAHOO_EMAIL`: `elisraa_co@yahoo.com`.
   - `YAHOO_APP_PASSWORD`: the Yahoo app password.
   - `INBOX_ACCESS_TOKEN`: a strong, private token used to open the dashboard. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
3. Deploy the project to Vercel. Open `/inbox` and enter the access token. The token stays in page memory only; reload the page to lock the inbox again.

Do not put these values in source files, client-side `VITE_*` variables, or commit them to Git. Use `npx vercel dev` for local testing of both the Vite app and the serverless inbox API.
