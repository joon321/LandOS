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

## Finance
- financial_entries
- rent_periods

## AI and communication
- ai_conversations
- ai_messages
- notifications
- secure_links

## Governance
- audit_logs

All organization-owned tables require `organization_id`.

Important indexes:
- organization_id
- property_id
- unit_id
- lease_id
- tenant_id
- maintenance status and urgency
- rent due date and status
- document processing status
- audit created_at
- vector index for document embeddings
