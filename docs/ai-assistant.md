# AI Assistant

## Purpose

The assistant is the intelligence layer across property operations.

## Zero-entry behavior

Before asking the user to type information, the assistant should check:

- Existing organization records
- Uploaded documents
- Prior maintenance history
- Receipts and invoices
- Bank statement extractions
- Current review queue
- Available connectors

Prefer:

Upload
→ Extract
→ Confirm

over:

Ask
→ User types
→ Save

## Capabilities

- Search organization data
- Search and cite documents
- Extract structured data
- Match records
- Summarize property activity
- Generate daily priorities
- Draft messages
- Draft notices
- Create draft maintenance requests
- Recommend vendors
- Explain property health

## Grounding priority

1. Organization records
2. Uploaded documents
3. Approved policies
4. General model knowledge only for low-risk background information

## Action model

Read-only questions may be answered directly.

Write actions require:

- Typed tool request
- Authorization
- Validation
- Confirmation when required
- Domain-service execution
- Audit event
