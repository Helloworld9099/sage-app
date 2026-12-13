# SAGE legal and launch requirements

The website includes a Privacy Policy, Terms of Service, Support and Data and Account Deletion pages. The owner approved removing editorial labels on December 13, 2026. Keep these pages consistent with the service's actual behavior and update them when data handling or account functionality changes.

## Operational requirements

- Record the legal operator's full name and address, operating regions, age policy, and verified support/privacy/legal contact addresses. Add these to the relevant public pages once supplied; do not invent contact details.
- Confirm the Supabase project and processing region, enabled sign-in providers, SMTP provider, host logging and analytics, processing agreements, and retention periods.
- Confirm the actual business model, billing, advertising, analytics, voice processing and other integrations.
- Establish data-rights request handling, complaint handling, terms acceptance and notice procedures appropriate to applicable law.
- Verify account deletion, cloud backup removal, local data controls, provider token revocation, and retention of backups and logs. Use disposable test accounts. Clearing local data does not delete cloud records.
- Complete store privacy and data-safety declarations, public support and deletion URLs, age/content rating, and accessibility checks before distribution.
- Reassess privacy before enabling voice search, feedback collection, caregiver access, reminders, or other new data collection.

## Current implementation

The installed app includes optional Apple/Google sign-in and cloud progress backup when configured. The website includes optional email-code sign-in, local practice progress and an authenticated account-deletion interface. The shared Supabase migration is required for deletion. Production account behavior, provider settings and retention remain unverified. Deployment protection remains unchanged.

## Store guidance

- https://developer.apple.com/app-store/review/guidelines/
- https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/
- https://support.google.com/googleplay/android-developer/answer/10144311
- https://support.google.com/googleplay/android-developer/answer/13327111
