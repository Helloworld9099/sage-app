# Enable optional SAGE accounts

The demo stays offline-capable and the Settings entry is hidden until a dedicated Supabase project is explicitly configured. Accounts are web-only for now; practice data stays in browser storage and is not synced or copied into Supabase. No app database tables are required.

1. Create or choose a dedicated SAGE Supabase project. In Authentication, enable email sign-in, email verification, and user signup. Set the site URL to the actual HTTPS SAGE deployment. Keep OTP expiry at or below one hour.
2. In the Magic Link email template, use `{{ .Token }}` rather than `{{ .ConfirmationURL }}` so visitors receive a code they can type. Configure a trusted custom SMTP sender before inviting users outside the Supabase team. Review signup/rate limits and abuse protections before public access.
3. Set `SAGE_SUPABASE_URL` and `SAGE_SUPABASE_PUBLISHABLE_KEY` in the SAGE Vercel project. Do not use a secret or service-role key. Rebuild from the repository; for manually uploaded builds, run the same build with the two public connection values before packaging `dist`.
4. Keep the existing Vercel deployment protection unless the project owner explicitly changes it. While Vercel sign-in is enabled, a SAGE account does not grant access to the preview.
5. Test sign-up with an allowed test inbox, wrong/expired code, verify, refresh, local sign-out and sign back in. Verify guest mode remains available. The bundled SDK handles session storage/refresh. Never treat a browser session as authorization for protected backend data; use server checks and RLS if remote data is added.
