# Utkarsh Mishra · Portfolio

Next.js App Router and TypeScript. Use Node.js 20.19+ and npm.

- Install the locked dependencies with `npm ci`.
- Start local development with `npm run dev`.
- Run `npm run lint`, `npm run typecheck` and `npm run build` before pushing.
- Serve the production build with `npm start`.

Check the homepage at `/`, the Notizen case study at `/projects/notizen`,
and the contact page at `/contact`.

## Contact delivery

Copy `.env.example` to `.env.local` and fill in the Resend values before testing email delivery locally. `RESEND_API_KEY` is a server-only variable. Never commit `.env.local` or a real API key.

The contact form uses `POST /api/contact`. Without delivery variables it returns a clear configuration response and the page still provides a direct email link.

For Vercel, add the same variables under Project Settings → Environment Variables for Preview and Production, then redeploy. Keep the sender address verified in Resend before using a custom domain.

The admin foundation is available at `/admin`. Set `ADMIN_PASSWORD` in the environment before using it. The password is never committed, and the login session uses an HTTP-only cookie.

The admin project API uses Supabase. Run `supabase/schema.sql` in the Supabase SQL Editor, including on existing installations. It replaces the earlier anonymous access policies while retaining existing rows. Set `SUPABASE_SECRET_KEY` to a Supabase secret key in the server environment. Keep it separate from the publishable key and out of client code. Sign in again to start a new admin session.

In the dashboard, save a draft or publish a project. Use **Preview** to view a saved record privately and **Edit** to make changes. **Save and unpublish** removes a published project from the public list and its detail page. The public site uses the publishable key and reads published records only.

Supabase clients are available through `lib/supabase-browser.ts` and `lib/supabase-server.ts`. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local` for Supabase features.

## Deployment checklist

1. Import the repository and select the `feature/workflow-ui` branch for a preview deployment.
2. Set the three contact variables in the deployment environment.
3. Run `npm run lint`, `npm run typecheck`, and `npm run build` locally.
4. Test `/`, `/experience`, `/projects/notizen`, `/contact`, and `POST /api/contact` in the preview deployment.
5. Merge the reviewed branch into `master` when the preview is approved.
