# SAGE legal and launch review — draft only

Prepared 2026-12-12. These pages are not final legal documents or authorization to launch. They were drafted against the current source and two requested workflows:

- https://github.com/THHamiltonSmith/legal-docs/blob/main/SKILL.md and its references/document-sections.md (product intake, provider inventory, explicit assumptions, placeholders, review)
- https://github.com/anthropics/claude-for-legal (privacy impact, product-launch review, evidence and attorney approval gates)

Official release requirements to verify:
- https://developer.apple.com/app-store/review/guidelines/ (privacy policy, account creation/deletion)
- https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/
- https://support.google.com/googleplay/android-developer/answer/10144311
- https://support.google.com/googleplay/android-developer/answer/13327111 (external deletion resource)

## Owner decisions required
- Legal operator's full name/entity and address, authority to publish, governing law, operating regions, age eligibility.
- Verified support/privacy/legal email address(es), complaints and data-rights response procedures.
- Actual Supabase project, processing region, enabled sign-in providers, SMTP provider, Vercel settings/logging and analytics, provider contracts and retention schedules.
- Confirm business model (free), absence/presence of real billing, ads, analytics, voice processing, and any additional integrations.
- Review terms and policy with qualified counsel. Decide version, effective date, acceptance/notice workflow; do not remove draft markers until approved.
- Verify cloud account deletion in-app and through a publicly accessible website path. Verify native Apple token revocation, backend deletion, backup and log retention, and local data controls. Never imply that clearing local data deletes cloud records.
- Complete App Store privacy details, Google Play Data safety declaration, public support/privacy/deletion URLs, age/content rating, and accessibility statement only after testing.
- Ensure policies reflect future voice search, feedback collection, reviews, caregiver access, notifications and other actual data flows; conduct feature-specific privacy assessment before enabling any additional collection.
- Keep deployment protection on preview until owner approves public distribution.

## Evidence and open gaps
Mobile source includes optional Apple/Google account flow, Supabase progress RPC, secure storage and delete_my_account SQL. The configuration is blank; real service tests remain required. Website source has optional email OTP, local-only progress, and an account-deletion UI using the shared authenticated migration. The website account-deletion path still requires live Supabase verification. Do not describe either as production verified. Neither linked legal repository is installed/executed as a plugin here; their published checklists and review approach informed these drafts. No legal operator, email or jurisdiction was invented. Draft pages must be replaced with reviewed versions before public launch.
