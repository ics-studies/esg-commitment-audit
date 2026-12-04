<p align="center">
  <img src="./assets/social-preview.png" alt="ESG Commitment Audit">
</p>

# ESG Commitment Audit

**Trace every sustainability promise back to its source.**

[![M8ven Score](https://m8ven.ai/badge/mcp/ics-studies/esg-commitment-audit)](https://m8ven.ai/mcp/ics-studies/esg-commitment-audit?s=readme)

ESG Commitment Audit converts long ESG and climate reports into a source-linked
evidence matrix. It identifies what an organization promised, locates the
supporting text and tests whether the commitment can be observed, assigned and
revised.

[Website](https://ics-studies.org/en/) ·
[English manual](./docs/manual-en.pdf) ·
[Customer guide](./docs/customer-guide.md) ·
[Product plan](https://icsstudies.gumroad.com/l/esg-commitment-audit)

**Product type:** hosted audit service and Codex/Claude MCP plugin.

## What it extracts

- commitment text and category;
- target year, baseline, unit and organizational boundary;
- owner or oversight body;
- measurement, reporting and assurance references;
- remedies and corrective-action language;
- review, revision, withdrawal and exit routes; and
- page, paragraph or table evidence.

## Review structure

The product applies the ICS Commitments, Reversibility and Verifiability
structure:

- **Observability:** can a reader identify the target, baseline, scope, date,
  method and verification route?
- **Enforceability:** is responsibility assigned, and is there a reporting,
  governance, assurance or remedy mechanism?
- **Reversibility:** does the commitment explain how it can be reviewed,
  revised, withdrawn or replaced?

Missing evidence remains missing. The product does not infer a baseline, owner
or remedy that the source does not contain.

Release 0.7.0 aligns the ESG plugin with the shared MCP runtime and keeps the
product, price and ESG evidence boundary unchanged. The runtime adds direct
HTML/HTM ingestion, report-suite section
responsibility inference, reconstructed target/progress tables across HTML,
DOCX and PDF, cross-document reference filtering and stable cross-section
deduplication.

## Shared MIT-Arbiter module

MIT-Arbiter is a shared governance module, not a separate product or AI Audit
mode. The ESG product context is **ESG evidence collection and assurance
preparation**. It evaluates governance records and does not prove intent or
operational safety.

The module can review authority and delegation for evidence collectors,
collaboration protocols for cross-section extraction, handoff provenance,
responsibility for assurance conclusions and human control events. It does not
verify the underlying sustainability performance or replace assurance.

## Quick start

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install "git+https://github.com/ics-studies/ics-portfolio.git"
esg-commitment-audit audit examples\strong_commitment.txt
```

For the hosted Codex plugin:

```powershell
codex plugin marketplace add ics-studies/esg-commitment-audit --ref main
codex plugin add esg-commitment-audit@ics-studies-esg-audit
$env:ICS_AUDIT_API_KEY = "<ESG API key>"
```

Example prompt:

```text
Use $esg-commitment-audit to extract this report's climate commitments and show
missing baseline, ownership, remedy, assurance or revision evidence with page
citations.
```

## Useful for

- sustainability and climate-reporting teams;
- independent ESG consultancies;
- procurement and supplier-risk teams;
- pre-assurance and internal-audit teams;
- investors and lenders preparing evidence-based questions; and
- researchers comparing commitment structures.

## Product boundary

The product does not verify emissions, determine scientific sufficiency, certify
a reporting framework, decide greenwashing or replace assurance, legal,
investment or tax advice.

Scanned PDFs without a text layer require OCR elsewhere. Complex tables and
paraphrased commitments may require human review. Current rule coverage is
stronger for Chinese and English than for other languages.

## Licence

Reference code and published rules are licensed under Apache License 2.0.
Published methods and specifications may use CC BY-SA 4.0 where marked.
Customer documents, reports, hosted processing, calibration material and
certification remain separately controlled.

Copyright 2026 Xue Zhi Xin (ICS-TEC).
