# LandOS Engineering Instructions

## Product context

LandOS is an AI-first residential property operations platform.

The MVP serves organizations managing 1–100 U.S. long-term residential rental units. Initial users are independent landlords and professional landlords. The architecture must also support small property management companies.

## Zero Manual Data Entry Principle

LandOS should continuously build organizational knowledge from normal user activity.

Whenever implementing a workflow, prefer this order:

1. Automatic extraction
2. AI inference
3. Existing organization data
4. One-tap confirmation
5. Manual entry

Manual forms should be the fallback, not the default.

Before adding a form, determine whether the same information can be obtained through:

- OCR
- Document parsing
- Photos
- Receipts
- Invoices
- Email
- SMS
- Voice
- Existing records
- Calendar data
- User confirmation

Every upload, message, document, receipt, invoice, photo, conversation, and future phone call should be treated as a potential source of structured property knowledge.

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
- Ingestion sources
- Ingestion jobs
- Review queue
- Notifications
- AI conversations
- Audit logs

Do not use `landlord` as the root entity.

## Required stack

- TypeScript
- Expo and React Native
- Next.js
- Supabase
- OpenAI APIs
- Twilio
- GitHub Actions
- Sentry
- PostHog
- Vitest
- Playwright
- React Native Testing Library

## MVP scope

- Organization setup
- Authentication and roles
- Properties and units
- Tenants as managed contacts
- Basic leases
- Vendor directory
- Maintenance intake and approval
- Lease extraction
- Receipt and invoice extraction
- Bank statement PDF extraction
- Document upload, OCR, parsing, and semantic search
- AI-generated review queue
- One-tap approval of extracted data
- Optional CSV import
- Manual entry only as a fallback
- AI summaries, search, recommendations, and drafts
- Draft-only legal notices
- Push, email, and SMS notifications
- Secure tenant upload links
- Audit history

Do not implement bank connections, payment collection, accounting integrations, vacation rentals, commercial property, automatic legal delivery, autonomous vendor dispatch, or production voice calling in the MVP.

## AI permissions

AI may:

- Extract structured data
- Match extracted data to properties, units, tenants, leases, vendors, and maintenance requests
- Search and summarize organization data
- Categorize maintenance requests
- Recommend urgency and vendors
- Draft messages and notices
- Create draft records
- Generate daily priorities
- Place uncertain records into a review queue

Human confirmation is required before:

- Sending messages
- Dispatching vendors
- Scheduling repairs
- Approving costs
- Changing lease records
- Confirming financial records when confidence is below the configured threshold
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
- Use typed tool calls through validated services.
- Validate inputs with Zod.
- Use strict TypeScript and avoid `any`.
- Apply RLS to all organization-owned tables.
- Audit consequential user and AI-assisted actions.
- Use provider interfaces for OCR, parsing, embeddings, notifications, telephony, analytics, and payments.
- Track extraction confidence and provenance.
- Preserve original source files.
- Make extracted data reversible until confirmed.
- Run lint, typecheck, and tests before completion.
