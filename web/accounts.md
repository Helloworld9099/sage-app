# Enable optional SAGE accounts

The demo stays offline-capable and the Settings entry is hidden until a dedicated Supabase project is explicitly configured. Accounts are web-only for now; practice data stays in browser storage and is not synced or copied into Supabase. Apply the shared migration `supabase/migrations/20261210000000_sage_learner_progress.sql` to the dedicated SAGE project before enabling accounts. It provides the authenticated `delete_my_account` RPC and the learner progress schema shared with the app; the web client does not yet use progress sync.

1. Create or choose a dedicated SAGE Supabase project. In Authentication, enable email sign-in, email verification, and user signup. Set the site URL to the actual HTTPS SAGE deployment. Keep OTP expiry at or below one hour.
2. In the Magic Link email template, use `{{ .Token }}` rather than `{{ .ConfirmationURL }}` so visitors receive a code they can type. Configure a trusted custom SMTP sender before inviting users outside the Supabase team. Review signup/rate limits and abuse protections before public access.
3. Set `SAGE_SUPABASE_URL` and `SAGE_SUPABASE_PUBLISHABLE_KEY` in the SAGE Vercel project. Do not use a secret or service-role key. Rebuild from the repository; for manually uploaded builds, run the same build with the two public connection values before packaging `dist`.
4. Keep the existing Vercel deployment protection unless the project owner explicitly changes it. While Vercel sign-in is enabled, a SAGE account does not grant access to the preview.
5. Test sign-up with an allowed test inbox, wrong/expired code, verify, refresh, local sign-out and sign back in. Verify guest mode remains available. The bundled SDK handles session storage/refresh. Never treat a browser session as authorization for protected backend data; use server checks and RLS if remote data is added.

6. Test account deletion using a disposable account: cancel first, simulate a server failure, then confirm deletion and verify the auth identity and cloud learner rows are gone. Confirm that the local practice progress is unchanged. Complete provider revocation and retention checks before launch.

New learners now see the optional email account step within onboarding after their first guided practice. Returning learners can sign in directly from the welcome screen. Guest learning remains available if email or the account service is unavailable. Email and codes are not stored in the learner profile. Web lesson progress is still local; signing in does not restore progress from another device.
