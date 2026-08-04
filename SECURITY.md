# Security

## Organization isolation

Every customer-owned record belongs to an organization. Supabase RLS must enforce organization access.

## Secrets

Never expose OpenAI, Twilio, Stripe, email-provider, signing, or Supabase service-role secrets to clients.

## AI and ingestion safety

- AI never writes directly to canonical records.
- Extracted data enters a staging or review state.
- Preserve source provenance.
- Store confidence scores.
- Require confirmation when confidence is below threshold or when the action is consequential.
- Make pre-confirmation changes reversible.
- Audit extraction, matching, approval, rejection, and edits.
- Scan uploaded files for malware.
- Restrict file types and sizes.
- Protect against prompt injection in uploaded documents.

## Secure tenant links

- Signed token
- Scoped to one maintenance request
- 24-hour expiration
- Revocable
- HTTPS
- Rate limited
- Upload limits
- Malware scanning
- No unrelated data exposure

## Retention

- Documents and AI conversations: no automatic deletion while subscribed, subject to customer deletion, account deletion, legal requirements, security requirements, and backup policy
- Future phone recordings: 90-day default
- Audit records: retained according to legal and security requirements
