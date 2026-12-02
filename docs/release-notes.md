# ESG Commitment Audit v0.6.5

## Main-branch hardening

- Added complete MCP interaction annotations for `audit_document` and
  `audit_text`: `readOnlyHint: false`, `destructiveHint: false`,
  `idempotentHint: false`, and `openWorldHint: true`.
- Added a public Node test suite covering the tool list and hosted-audit side
  effects.

Version 0.6.5 adds direct HTML/HTM ingestion, page and paragraph reconstruction,
HTML/DOCX/PDF target-table reconstruction and report-suite section
responsibility inference.

It filters contents pages, running headers, quotations, historical cases,
external laws, NDC/SDG targets, shared governance, reporting indexes and
cross-document references. Cross-section and recurring-target deduplication
now runs until stable.

The five-report gate passes at 35/35 candidates, 100% precision and 0%
duplicate rate. The final unseen Vornado 2020 holdout passes at 100% precision
and 0% duplicate rate.
