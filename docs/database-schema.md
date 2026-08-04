# Core Database Schema

## Identity

- profiles
- organizations
- organization_memberships

## Property

- properties
- units
- tenants
- leases
- lease_tenants

## Vendors

- vendors

## Maintenance

- maintenance_requests
- maintenance_attachments
- maintenance_assignments
- maintenance_events

## Documents

- documents
- document_chunks
- document_extractions

## Ingestion

### ingestion_sources
Tracks origin:
- upload
- camera
- email
- CSV
- statement PDF
- tenant link
- future SMS
- future voice

### ingestion_jobs
Tracks:
- source
- status
- processor
- attempts
- started_at
- completed_at
- error

### extracted_records
Stores:
- record type
- extracted payload
- confidence
- provenance
- suggested matches
- review status
- approved record id

### entity_matches
Stores candidate matches to:
- property
- unit
- tenant
- lease
- vendor
- maintenance request

### review_items
Stores:
- extracted record
- priority
- assigned reviewer
- status
- decision
- decision notes

### source_attachments
Stores source file relationships.

## Finance

- financial_entries
- rent_periods
- transaction_candidates

## AI and communication

- ai_conversations
- ai_messages
- notifications
- secure_links

## Governance

- audit_logs

All organization-owned tables require `organization_id`.

Track provenance and confidence for all AI-derived data.
