<div align="center">

<a href="https://tivrin.com/go/github">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/tivrin/.github/main/profile/assets/tivrin-logo-white-2400.png" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/tivrin/.github/main/profile/assets/tivrin-logo-2400.png" />
    <img alt="Tivrin: AI Job Search & Hiring" src="https://raw.githubusercontent.com/tivrin/.github/main/profile/assets/tivrin-logo-on-ink-2400.png" width="220" />
  </picture>
</a>

# ATS Resume Templates, Salary Negotiation Scripts & Career Playbooks

**Clean, zero-fluff open-source library of ATS-verified Markdown, LaTeX, and Plaintext resume templates, counter-offer negotiation scripts, cold hiring-manager email templates, and STAR interview frameworks.**

<p>
  <a href="https://github.com/Tivrin/ats-resume-and-negotiation-templates/actions/workflows/ci.yml"><img src="https://github.com/Tivrin/ats-resume-and-negotiation-templates/actions/workflows/ci.yml/badge.svg" alt="Template & Link CI" /></a>
  <a href="https://tivrin.com/tools/resume-score"><img src="https://img.shields.io/badge/ATS_Resume_Score-tivrin.com-111111?style=flat-square&logo=googlechrome&logoColor=FACC15" alt="Tivrin ATS Resume Score" /></a>
  <a href="https://tivrin.com/tools/jd-match"><img src="https://img.shields.io/badge/AI_JD_Match-tivrin.com-111111?style=flat-square&logo=safari&logoColor=FACC15" alt="Tivrin AI JD Match" /></a>
  <a href="https://tivrin.com/tools/offer-compare"><img src="https://img.shields.io/badge/Offer_Compare-tivrin.com-111111?style=flat-square&logo=cashapp&logoColor=FACC15" alt="Tivrin Offer Compare" /></a>
  <img src="https://img.shields.io/badge/License-MIT-16a34a?style=flat-square" alt="MIT License" />
</p>

</div>

---

## Why This Library Exists

Every template here is built around one standard: **parse cleanly through Workday, Greenhouse, Lever, Ashby, SmartRecruiters, iCIMS, and Taleo — and read effortlessly for human hiring managers in 10 seconds.**

- **Single-column, selectable text, `\pdfgentounicode=1`** in every LaTeX file (compiles on Overleaf, `pdflatex`, or `xelatex` with zero custom font dependencies).
- **3 formats per career track** (`.md`, `.tex`, `.txt`) so you can version-control your resume in Git, compile print-perfect PDFs, or paste directly into plain-text forms.
- **Battle-tested career playbooks** covering total-comp negotiation, cold hiring-manager outreach, LinkedIn notes, and STAR+Metrics interviews.
- Maintained by [**Tivrin**](https://tivrin.com) (**500,000+ verified direct-employer roles across 34,000+ employers in 28 global markets**, with 1-click autofill across every company's careers site).

---

## 1. ATS-Verified Resume Templates (6 Career Tracks × 3 Formats)

| Career Track | Target Roles | Ready-to-Use Formats |
| :--- | :--- | :--- |
| **Software & AI/ML Engineering** | Staff/Senior SWE, AI/ML Engineer, LLM Systems, Backend & Platform | [Markdown](templates/software-ai-engineering/resume.md) · [LaTeX (.tex)](templates/software-ai-engineering/resume.tex) · [Plaintext (.txt)](templates/software-ai-engineering/resume.txt) |
| **Finance, Audit & Accounting** | FP&A, Corporate Finance, Investment Banking, External/Internal Audit, CPA/ACCA/CFA/CA | [Markdown](templates/finance-audit-accounting/resume.md) · [LaTeX (.tex)](templates/finance-audit-accounting/resume.tex) · [Plaintext (.txt)](templates/finance-audit-accounting/resume.txt) |
| **Product, Data Science & Analytics** | Product Manager, Senior Data Scientist, Analytics Engineer, Growth PM | [Markdown](templates/product-data-analytics/resume.md) · [LaTeX (.tex)](templates/product-data-analytics/resume.tex) · [Plaintext (.txt)](templates/product-data-analytics/resume.txt) |
| **Management & Strategy Consulting** | Strategy Consultant, Engagement Manager, Business Operations, Corporate Strategy | [Markdown](templates/management-consulting/resume.md) · [LaTeX (.tex)](templates/management-consulting/resume.tex) · [Plaintext (.txt)](templates/management-consulting/resume.txt) |
| **Core Engineering (Hardware, Mechanical, Electrical & Embedded)** | Mechanical, Electrical, Embedded Systems, Robotics, Semiconductor & Operations Engineer | [Markdown](templates/core-engineering/resume.md) · [LaTeX (.tex)](templates/core-engineering/resume.tex) · [Plaintext (.txt)](templates/core-engineering/resume.txt) |
| **Fresher, New Graduate & Internship** | New Grad SWE, Data/Business Analyst, Graduate Trainee, Summer/Off-Cycle Intern | [Markdown](templates/fresher-campus-graduate/resume.md) · [LaTeX (.tex)](templates/fresher-campus-graduate/resume.tex) · [Plaintext (.txt)](templates/fresher-campus-graduate/resume.txt) |

### Compile Any `.tex` Template to PDF in 5 Seconds

```bash
# Option A: Local TeX Live / MacTeX
pdflatex templates/software-ai-engineering/resume.tex

# Option B: Overleaf
# Upload any templates/<track>/resume.tex file directly to Overleaf and click Recompile.
```

---

## 2. Salary Negotiation, Outreach & Interview Playbooks

| Playbook | What's Inside | File |
| :--- | :--- | :--- |
| **Counter-Offer Salary Negotiation Scripts** | 7 ready-to-send scripts: market-data base counter, competing offer leverage, sign-on/equity bridge, level recalibration, relocation stipend, internal raise, and graceful decline. | [`negotiation/counter-offer-email-scripts.md`](negotiation/counter-offer-email-scripts.md) |
| **Total Compensation Breakdown Checklist** | Side-by-side rubric covering base, bonus, RSUs/options, vesting, refreshers, taxes, and global relocation across US, UK, EU, UAE/GCC, Singapore & India. | [`negotiation/comp-breakdown-checklist.md`](negotiation/comp-breakdown-checklist.md) |
| **Cold Hiring-Manager & Recruiter Emails** | 6 concise (<130-word) outreach templates: hiring-manager pitch, referral ask, post-application follow-up, post-interview thank-you with proof, past-recruiter ping, and senior intro. | [`outreach/cold-hiring-manager-emails.md`](outreach/cold-hiring-manager-emails.md) |
| **LinkedIn Connection Notes & InMails** | High-signal <300-char connection invites and crisp <90-word InMails for hiring managers, peers, and recruiters. | [`outreach/linkedin-connection-and-inmail.md`](outreach/linkedin-connection-and-inmail.md) |
| **STAR+Metrics Interview Frameworks & 30-60-90 Plan** | 90-second STAR+M blueprint, 12 universal behavioral prompts, hiring-manager question bank, and a 1-page 30-60-90 day plan template. | [`interviews/star-interview-frameworks.md`](interviews/star-interview-frameworks.md) |
| **ATS Parsing Rules (2026 Reference)** | Exact parser rules for Workday, Greenhouse, Lever, Ashby, iCIMS, SmartRecruiters, and Taleo. | [`interviews/ats-parsing-rules.md`](interviews/ats-parsing-rules.md) |

---

## 3. Instant Interactive Career Tools (Zero Fluff)

| Tool | What It Does | Link |
| :--- | :--- | :--- |
| **ATS Resume Score** | Instant ATS readability, formatting, and impact audit on your resume PDF/DOCX. | [tivrin.com/tools/resume-score](https://tivrin.com/tools/resume-score) |
| **AI JD Keyword Match** | Paste any job description + resume to surface missing must-have skills and tailoring tips. | [tivrin.com/tools/jd-match](https://tivrin.com/tools/jd-match) |
| **Offer Comparison Calculator** | Compare total comp, equity vesting, bonus, and net take-home across competing offers. | [tivrin.com/tools/offer-compare](https://tivrin.com/tools/offer-compare) |
| **Salary Benchmarks & Calculator** | Check live employer-stated compensation ranges by role, city, and experience level. | [tivrin.com/tools/salary-calculator](https://tivrin.com/tools/salary-calculator) |
| **1-Click Portal Autofill Extension** | Fill Workday, Greenhouse, Lever, Ashby, and every company's careers site in 1 click. | [tivrin.com/extension](https://tivrin.com/extension) ([Chrome Web Store](https://chromewebstore.google.com/detail/ai-job-copilot-by-tivrin/lgbahmiopiikenffpkiddgokmfojeljo)) |
| **Public Zero-Auth MCP & 2026 Hiring Pulse** | Query live verified jobs in Claude/Cursor/ChatGPT or read live 2026 compensation benchmarks. | [tivrin.com/mcp/public](https://tivrin.com/mcp/public) · [2026 Hiring Pulse](https://tivrin.com/reports/hiring-pulse-2026) |

---

## More Open-Source Career Repos from Tivrin

- [**Direct Employer Career Portals Directory (500+ Live Portals)**](https://github.com/Tivrin/awesome-direct-career-portals)
- [**2026 Global Stated-Salary Benchmarks Dataset (CSV/JSON)**](https://github.com/Tivrin/global-salary-benchmarks-2026)
- [**Tivrin MCP Server (Claude, ChatGPT, Cursor)**](https://github.com/Tivrin/tivrin-mcp-server)
- [**Daily Auto-Updating Job Boards**](https://github.com/Tivrin): [AI/ML Jobs](https://github.com/Tivrin/ai-ml-engineering-jobs-2026) · [Global Remote Jobs](https://github.com/Tivrin/global-remote-jobs-2026) · [Tech Internships](https://github.com/Tivrin/tech-internships-2026) · [UAE & Gulf Jobs](https://github.com/Tivrin/gulf-uae-dubai-jobs-2026) · [Finance & Consulting Jobs](https://github.com/Tivrin/finance-ca-consulting-jobs-2026)

---


## Tivrin Live Tools & Feeds (`500,000+` Verified Roles · `28` Markets)

- **100%-Remote Global Jobs XML Feed (`10,700+` roles):** [`https://tivrin.com/feeds/generic-remote.xml`](https://tivrin.com/feeds/generic-remote.xml)
- **Global Visa Sponsor & Eligibility Checker:** [tivrin.com/tools/visa-checker](https://tivrin.com/tools/visa-checker)
- **MCP Server (`tivrin-mcp-server 1.3.1`, 9 Tools):** [Connector Docs](https://tivrin.com/connector) (`npx -y github:Tivrin/tivrin-mcp-server` or `https://tivrin.com/mcp/public`)

## Contributing & License

Pull requests for additional domain tracks (Healthcare, Legal, Sales/GTM, Cybersecurity, Academic CV) or localized negotiation benchmarks are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Run `node scripts/validate_templates.mjs` before opening a PR.

Released under the [MIT License](LICENSE).

<div align="center">

Built by [**Tivrin**](https://tivrin.com) · [Browse 500,000+ Verified Roles](https://tivrin.com/jobs) · [Browser Extension](https://tivrin.com/extension) · [Download Apps](https://tivrin.com/download) · [2026 Hiring Pulse](https://tivrin.com/reports/hiring-pulse-2026) · [iOS](https://apps.apple.com/in/app/id6831881624) · [Android](https://play.google.com/store/apps/details?id=com.highlisted.app)

</div>
