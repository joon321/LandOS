# Security

## Isolation
Every customer-owned record belongs to an organization. Supabase RLS must enforce organization access.

## Secrets
Never expose OpenAI, Twilio, Stripe, email-provider, signing, or Supabase service-role secrets to clients.

## AI boundary
AI output is advisory until an authenticated and authorized server-side service validates and executes an action.

## Secure tenant links
- Cryptographically secure signed token
- Scoped to one maintenance request
- 24-hour expiration
- Revocable
- HTTPS
- Rate limited
- Upload limits and malware scanning
- No unrelated tenant or property data exposed

## Retention
- Documents and AI conversations: no automatic deletion while subscribed, subject to customer deletion, account deletion, legal requirements, security requirements, and backup policy
- Future phone recordings: 90-day default
- Audit records: retained according to legal and security requirements

## Legal
- AI identifies itself during calls.
- Recording consent is jurisdiction-aware.
- Legal notices remain drafts in the MVP.
- Protected characteristics must never be used for prohibited screening or ranking.
