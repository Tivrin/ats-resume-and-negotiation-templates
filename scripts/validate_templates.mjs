#!/usr/bin/env node
/**
 * CI Validator for Tivrin/ats-resume-and-negotiation-templates
 * Checks:
 *  1. Every resume track has valid resume.md, resume.tex, and resume.txt
 *  2. LaTeX files include \documentclass, \pdfgentounicode=1, balanced braces & document env
 *  3. All internal Markdown links resolve to real files
 *  4. Core external Tivrin tool links return HTTP 200/301/302
 *  5. Zero tracking query strings (?utm_) or broken placeholders
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const EXPECTED_TRACKS = [
  "software-ai-engineering",
  "finance-audit-accounting",
  "product-data-analytics",
  "management-consulting",
  "core-engineering",
  "fresher-campus-graduate",
];

const CORE_URLS = [
  "https://tivrin.com/tools/jd-match",
  "https://tivrin.com/tools/offer-compare",
  "https://tivrin.com/tools/resume-score",
  "https://tivrin.com/tools/salary-calculator",
  "https://tivrin.com/go/github",
];

const errors = [];

async function walk(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".git") || entry.name === "node_modules") continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

function checkLatex(rel, content) {
  if (!content.includes("\\documentclass")) errors.push(`${rel}: missing \\documentclass`);
  if (!content.includes("\\pdfgentounicode=1")) errors.push(`${rel}: missing \\pdfgentounicode=1 for ATS text layer`);
  if (!content.includes("\\begin{document}") || !content.includes("\\end{document}")) {
    errors.push(`${rel}: missing document environment`);
  }
  let depth = 0;
  for (let i = 0; i < content.length; i++) {
    if (content[i] === "\\") { i++; continue; }
    if (content[i] === "{") depth++;
    else if (content[i] === "}") depth--;
    if (depth < 0) {
      errors.push(`${rel}: unmatched closing brace '}' at index ${i}`);
      break;
    }
  }
  if (depth !== 0) errors.push(`${rel}: unbalanced braces (final depth=${depth})`);
}

async function main() {
  // 1. Validate tracks
  for (const track of EXPECTED_TRACKS) {
    for (const ext of ["resume.md", "resume.tex", "resume.txt"]) {
      const rel = path.join("templates", track, ext);
      const full = path.join(ROOT, rel);
      try {
        const content = await fs.readFile(full, "utf8");
        if (content.trim().length < 400) errors.push(`${rel}: content unexpectedly short (${content.length} chars)`);
        for (const req of ["Summary", "Experience", "Education", "Skills"]) {
          if (!new RegExp(req, "i").test(content)) errors.push(`${rel}: missing required section '${req}'`);
        }
        if (ext === "resume.tex") checkLatex(rel, content);
      } catch {
        errors.push(`${rel}: missing file`);
      }
    }
  }

  // 2. Scan all markdown & text files for broken local links & policy compliance
  const files = await walk(ROOT);
  const mdFiles = files.filter((f) => f.endsWith(".md"));
  for (const file of files) {
    if (!/\.(md|tex|txt)$/.test(file)) continue;
    const rel = path.relative(ROOT, file);
    const content = await fs.readFile(file, "utf8");
    if (/\?utm_|&utm_/i.test(content)) errors.push(`${rel}: contains UTM tracking parameters`);
    if (/lorem ipsum|TODO:/i.test(content)) errors.push(`${rel}: contains unfinished placeholder`);
    if (/free\s+for\s+job\s*seekers/i.test(content)) errors.push(`${rel}: forbidden phrasing detected`);
  }

  for (const md of mdFiles) {
    const rel = path.relative(ROOT, md);
    const dir = path.dirname(md);
    const content = await fs.readFile(md, "utf8");
    for (const m of content.matchAll(/\[[^\]]+\]\(([^)\s#]+)(?:#[^)]+)?\)/g)) {
      const href = m[1];
      if (/^(https?:|mailto:)/i.test(href)) continue;
      const target = path.resolve(dir, href);
      try {
        await fs.access(target);
      } catch {
        errors.push(`${rel}: broken internal link -> ${href}`);
      }
    }
  }

  // 3. Live check core Tivrin endpoints
  for (const url of CORE_URLS) {
    try {
      const res = await fetch(url, {
        method: "GET",
        redirect: "manual",
        headers: { "User-Agent": "TivrinTemplatesCI/1.0 (+https://github.com/Tivrin/ats-resume-and-negotiation-templates)" },
        signal: AbortSignal.timeout(15000),
      });
      if (![200, 301, 302, 307, 308].includes(res.status)) {
        errors.push(`Live URL check failed for ${url}: HTTP ${res.status}`);
      } else {
        console.log(`  [OK ${res.status}] ${url}`);
      }
    } catch (e) {
      errors.push(`Live URL check error for ${url}: ${e.message}`);
    }
  }

  if (errors.length) {
    console.error("Validation FAILED:");
    for (const e of errors) console.error("  -", e);
    process.exit(1);
  }
  console.log(`PASS: ${EXPECTED_TRACKS.length} tracks x 3 formats (${EXPECTED_TRACKS.length * 3} templates), ${mdFiles.length} markdown files, and ${CORE_URLS.length} live endpoints verified clean!`);
}

main();
