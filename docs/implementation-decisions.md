# Resolved MVP Decisions

## Data entry philosophy

Manual entry is the fallback.

The preferred order is:

1. Automatic extraction
2. AI inference
3. Existing organization data
4. One-tap confirmation
5. Manual entry

## Financial data

Use:

1. Uploaded leases
2. Receipt photos
3. Vendor invoices
4. Maintenance invoices
5. Bank statement PDFs
6. CSV import
7. Manual entry

Do not implement live bank connections in the MVP.

## Vendors

Users may choose an existing vendor or create an ad hoc vendor during maintenance approval. New vendors may be saved to the organization directory.

## OCR

Provider selection may be made during technical evaluation. Use replaceable interfaces for OCR, extraction, and embeddings.

## Legal notices

Draft only. No automatic send capability in the MVP.

## Tenant verification

Use a signed, scoped, revocable token with a 24-hour expiration. No tenant account is required.

## Retention

No automatic deletion while subscribed, subject to customer deletion, account deletion, legal requirements, security requirements, and documented backup retention.

## Property scope

U.S. long-term residential rentals only.

## Product audience

The root customer is an organization. Initial focus is independent and professional landlords, with future support for property management companies.
