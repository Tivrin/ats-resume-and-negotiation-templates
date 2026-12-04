# Contributing to ATS Resume Templates & Negotiation Playbooks

Contributions that make job applications clearer, faster, and more transparent for candidates worldwide are welcome.

## Standards for Resume Templates
1. **Single-column ATS-safe layout** — no multi-column tables, text boxes, or image-only headings.
2. **Complete 3-format set** — provide `resume.md`, `resume.tex` (with `\pdfgentounicode=1`), and `resume.txt`.
3. **Realistic, quantified, global-friendly examples** — zero placeholder filler text, zero personal PII, and clean formatting.
4. **Zero tracking parameters** — use clean canonical URLs only.

## Local Validation

```bash
node scripts/validate_templates.mjs
```

GitHub Actions automatically runs this validator on every pull request.
