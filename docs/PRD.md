# MVP Product Requirements

## Objective

Validate that LandOS can make self-management practical by reducing routine data entry and coordination work.

## Core experience

Capture
→ Extract
→ Match
→ Review
→ Approve
→ Update property memory
→ Audit

## Users

Authenticated organization owners, administrators, and members.

Tenants and vendors are managed contacts in the MVP.

## Financial data sources

Priority order:

1. Lease uploads
2. Receipt photos
3. Vendor invoices
4. Maintenance invoices
5. Bank statement PDFs
6. CSV import
7. Manual entry

No live bank connections in the MVP.

## Lease extraction

From uploaded leases, extract:

- Tenant names
- Property and unit
- Start date
- End date
- Monthly rent
- Security deposit
- Due day
- Late-fee language
- Occupants
- Pets

Show extracted values for review before saving.

## Receipt and invoice extraction

Extract:

- Merchant or vendor
- Amount
- Date
- Category
- Property match
- Maintenance request match
- Description
- Tax
- Payment method when available

## Bank statement PDF extraction

Extract candidate transactions and attempt to classify:

- Rent income
- Vendor payments
- Utilities
- Insurance
- Mortgage-related payments
- Taxes
- Repairs
- Unknown items

All uncertain matches enter the review queue.

## Review queue

Each item must show:

- Source
- Extracted fields
- Confidence
- Suggested property
- Suggested category
- Suggested matching record
- Approve
- Edit
- Reject
- Defer

## Maintenance

- Secure tenant intake
- Structured questions
- Photos and video
- AI summary
- Category and urgency recommendation
- Existing or ad hoc vendor
- Human approval before dispatch or spending
- Status updates
- Complete timeline

## Legal output

Draft only. No automatic delivery or final legal conclusion.

## Success criteria

A pilot user can:

- Upload a lease and confirm extracted lease data
- Photograph a receipt and confirm the expense
- Upload an invoice and match it to a property or maintenance request
- Upload a bank statement PDF and review candidate transactions
- Add a property, unit, tenant, lease, and vendor
- Receive a maintenance submission
- Review an AI summary
- Select or add a vendor
- Review daily priorities
- Search property documents
- Inspect the audit trail
