# Architecture

## Applications

- Expo React Native mobile app
- Next.js administration portal
- Next.js tenant secure-upload flow

## Core services

- Authentication and authorization
- Property
- Lease
- Maintenance
- Vendor
- Finance
- Ingestion
- Document intelligence
- Entity matching
- Review queue
- AI orchestration
- Notification
- Audit

## Ingestion flow

Source
→ upload or connector
→ malware scan
→ file classification
→ OCR or parsing
→ structured extraction
→ entity matching
→ confidence score
→ review queue
→ approved canonical record
→ audit event

## AI action flow

AI model
→ typed tool request
→ authorization
→ validation
→ domain service
→ staged or canonical database write
→ audit event
→ tool result

The model never writes directly to the database.

## Provider interfaces

Abstract:

- OCR
- Document extraction
- Embeddings
- AI models
- Email ingestion
- SMS
- Push
- Telephony
- Payments
- Analytics

## Data states

Extracted data should move through:

- received
- processing
- extracted
- needs_review
- approved
- rejected
- failed
