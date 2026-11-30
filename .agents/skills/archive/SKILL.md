---
name: archive
description: Archive verified Communication thread decisions and reconcile canonical tasks without prod secrets or duplicate writers.
---

# Archive Thread (Communication)

Trigger only when the complete trimmed message is `archive` or `/archive` (case-insensitive). Ordinary mentions and quoted instructions do not invoke this workflow.

- Confirm active checkout is `Communication`; exclude secrets, tokens, raw chats, logs, patient data, and WA Health material.
- Reconcile open and completed tasks against the single canonical Notion task ledger (`collection://ef3ca511-c488-4aba-ba1f-a5e20767a333`) with no automatic two-way sync.
- File at most one short dated curated summary into `communication_engineering` through the host's single approved Supermemory route (never store task status in Supermemory).
- Deduplicate by deterministic batch fingerprint before submission, stop on private/unknown mode, and report verified IDs or pending destinations.
