# LandOS Ingestion Engine

## Purpose

The ingestion engine is the core system that turns normal property activity into structured operational memory.

## Supported MVP sources

- Lease PDF
- Receipt photo
- Vendor invoice
- Maintenance invoice
- Bank statement PDF
- CSV file
- Tenant maintenance upload
- General document upload

## Future sources

- Gmail
- Outlook
- Forwarding address
- SMS
- Calendar
- AI phone calls
- Voicemail
- Video inspections
- Accounting platforms
- Bank feeds

## Pipeline

Capture
→ Validate
→ Malware scan
→ Classify
→ OCR or parse
→ Extract structured fields
→ Normalize
→ Match entities
→ Score confidence
→ Review queue
→ Human approval
→ Canonical database
→ Audit log

## Extraction requirements

Every extraction should retain:

- Source file
- Source type
- Page or region reference where practical
- Extracted fields
- Confidence by field
- Processor and model version
- Suggested matches
- Raw extraction result
- Timestamp

## Matching

Attempt to match extracted data to:

- Organization
- Property
- Unit
- Tenant
- Lease
- Vendor
- Maintenance request
- Financial period

Never silently force a low-confidence match.

## Review queue

Review states:

- pending
- approved
- edited
- rejected
- deferred

The reviewer must be able to see the source next to the extracted result.

## Failure handling

- Retry transient failures
- Preserve original uploads
- Show clear processing errors
- Allow manual correction
- Never discard source material because extraction failed

## Security

- Restrict file types
- Restrict file size
- Scan malware
- Treat uploaded content as untrusted
- Defend against prompt injection
- Keep tenant-scoped uploads isolated
- Audit all approvals and edits
