# Architecture

## Applications
- Expo React Native mobile app
- Next.js administration portal
- Next.js tenant secure-upload flow

## Services
- Authentication and authorization
- Property
- Lease
- Maintenance
- Vendor
- Finance
- Document intelligence
- AI orchestration
- Notification
- Audit

## Data
- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage
- Row-level security

## AI action flow
AI model
→ typed tool request
→ authorization
→ validation
→ domain service
→ database
→ audit event
→ tool result

The model never writes directly to the database.

## Provider interfaces
Abstract:
- OCR
- Document extraction
- Embeddings
- AI models
- Email
- SMS
- Push
- Telephony
- Payments
- Analytics
