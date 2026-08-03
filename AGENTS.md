# LandOS Engineering Instructions

## Product
LandOS is an AI-first residential property operations platform. The MVP serves organizations managing 1–100 U.S. long-term residential rental units.

## Architecture
Use an organization-based model:

Organization
- Memberships
- Properties
- Units
- Tenants
- Leases
- Vendors
- Documents
- Maintenance requests
- Financial entries
- Notifications
- AI conversations
- Audit logs

Do not use `landlord` as the root entity. A user may belong to multiple organizations in the future.

## Stack
- TypeScript
- Expo and React Native
- Next.js
- Supabase
- OpenAI APIs
- Twilio
- Stripe later
- GitHub Actions
- Sentry
- PostHog

## MVP scope
- Organization setup
- Authentication and roles
- Properties, units, tenants, leases
- Vendor directory
- Maintenance intake and approval
- Manual rent status, income, and expenses
- Optional CSV import only if low effort
- Document upload, OCR, parsing, and semantic search
- AI summaries, search, recommendations, and drafts
- Draft-only legal notices
- Push, email, and SMS notifications
- Secure tenant upload links
- Audit history

Do not implement bank feeds, payment collection, accounting integrations, vacation rentals, commercial property, automated legal delivery, autonomous vendor dispatch, or production voice calling in the MVP.

## AI permissions
AI may:
- Search and summarize organization data
- Draft messages and notices
- Categorize maintenance requests
- Recommend urgency and vendors
- Create draft records
- Generate daily priorities

Human confirmation is required before:
- Sending messages
- Dispatching vendors
- Scheduling repairs
- Approving costs
- Changing lease or financial records
- Sending notices

AI must never autonomously:
- Spend money
- Initiate payments
- Waive rent
- Change lease terms
- Approve eviction
- Make final legal or habitability decisions
- Modify audit history

## Engineering rules
- Never expose secrets to clients.
- All consequential actions execute server-side.
- AI never writes directly to the database.
- Validate inputs with Zod.
- Use strict TypeScript and avoid `any`.
- Apply RLS to all organization-owned tables.
- Audit all consequential user and AI-assisted actions.
- Use provider interfaces for OCR, embeddings, notifications, telephony, analytics, and payments.
- Preserve existing documentation.
- Run lint, typecheck, and tests before completion.
