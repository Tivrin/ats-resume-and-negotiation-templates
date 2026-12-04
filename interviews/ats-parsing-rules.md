# ATS Parsing Rules & Compatibility Guide (2026)

How modern applicant tracking systems (**Workday, Greenhouse, Lever, Ashby, SmartRecruiters, iCIMS, SuccessFactors, and Taleo**) actually extract and rank resume fields — and how every template in this repository passes them cleanly.

## Verified Technical Rules

1. **Single-Column Layout Only:** Multi-column tables, text boxes, and floating sidebars frequently scramble reading order during PDF text extraction, causing skills and dates to attach to the wrong employer.
2. **Standard Section Headings:** Use unmistakable headings — `Summary`, `Experience`, `Education`, `Skills`, `Projects`, `Certifications`. Avoid creative synonyms like *"My Journey"* or *"Toolbox"*.
3. **Selectable Text Layer (PDF or DOCX):** Always compile LaTeX with `\pdfgentounicode=1` (included in all `.tex` templates here) and verify you can press `Cmd+A / Ctrl+A` and copy clean text from your exported PDF.
4. **Consistent Date Format:** Use `MMM YYYY -- MMM YYYY` (e.g., `Jan 2024 -- Present`) right-aligned on the employer/role line so automated tenure calculators sum experience accurately.
5. **Zero Graphics for Core Data:** Never encode contact info, skill proficiency bars, or logos inside icons/images — parsers skip image nodes completely.
6. **Keyword Mirroring in Context:** Include exact role keywords (both full term and acronym on first mention, e.g., *Retrieval-Augmented Generation (RAG)* or *International Financial Reporting Standards (IFRS)*) inside bullet points backed by outcomes, not stuffed into invisible text.
7. **Clean Filename:** `Firstname_Lastname_Role_Resume.pdf` (no spaces or special characters).

## Quick Verification Workflow

1. Copy your resume text and target job description into [**Tivrin AI JD Match**](https://tivrin.com/tools/jd-match) to surface missing high-signal keywords.
2. Score overall readability, impact verbs, and ATS structure at [**Tivrin ATS Resume Score**](https://tivrin.com/tools/resume-score).
3. Autofill Workday, Greenhouse, Lever, Ashby, and company career portals in 1 click using the [**AI Job Copilot by Tivrin**](https://chromewebstore.google.com/detail/ai-job-copilot-by-tivrin/lgbahmiopiikenffpkiddgokmfojeljo).
