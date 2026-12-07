/**
 * Render GLOSSARY.md to a PDF any reader can open.
 *
 * Markdown is plain text: opened in a default viewer the asterisks, pipes and hashes
 * show up as literal punctuation and the tables collapse into noise. This turns it into
 * a typeset document.
 *
 * Two steps, because each tool does the part it is good at. Pandoc parses the Markdown -
 * worth using rather than hand-rolling, since tables and nested emphasis are where a
 * naive converter quietly gets it wrong. Chromium then prints the result, which is the
 * only PDF engine installed here and gives real control over page breaks and type.
 *
 * Usage: npm run glossary:pdf
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { chromium } from 'playwright';

const SOURCE = process.argv[2] ?? 'GLOSSARY.md';
const OUT = process.argv[3] ?? 'GLOSSARY.pdf';
/*
 * Pass "landscape" for a document built around a wide table. Six columns on portrait A4
 * leaves each one about 25mm wide, which wraps nearly every cell to four or five lines
 * and is readable only in the sense that nothing is cut off.
 */
const FLAGS = process.argv.slice(4);
const LANDSCAPE = FLAGS.includes('landscape');
/* "compact" tightens type and padding, for a table that has to fit one page. */
const COMPACT = FLAGS.includes('compact');
const BODY_PT = COMPACT ? 8.8 : 10.5;
const TABLE_PT = COMPACT ? 8.2 : 9.5;
const CELL_PAD = COMPACT ? '3pt 5pt' : '4pt 7pt';
const MARGIN = COMPACT ? 11 : 15;

const body = execFileSync('pandoc', [SOURCE, '-f', 'gfm', '-t', 'html5'], {
  encoding: 'utf8',
  maxBuffer: 1 << 24,
});

/*
 * The running footer names the document, taken from its own first heading rather than
 * hard-coded - this script renders whatever Markdown it is pointed at, and a footer
 * reading "Glossary" on the action plan is the kind of small wrongness nobody fixes.
 */
const heading = readFileSync(SOURCE, 'utf8').match(/^#\s+(.+)$/m);
const docTitle = heading ? heading[1].trim() : 'Document';

/*
 * Printed, not screened. Dark backgrounds waste ink and read badly on paper, so this is
 * a light document whatever the app looks like; the one piece of colour is the accent on
 * headings, which is the app's own blue darkened enough to pass contrast on white.
 */
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${docTitle}</title>
<style>
  @page { size: A4 ${LANDSCAPE ? 'landscape' : 'portrait'}; margin: ${MARGIN}mm ${MARGIN}mm ${MARGIN + 2}mm; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body {
    margin: 0;
    font: ${BODY_PT}pt/${COMPACT ? 1.4 : 1.55} "Helvetica Neue", Helvetica, Arial, sans-serif;
    color: #15181d;
  }
  h1 {
    font-size: ${COMPACT ? 17 : 25}pt; margin: 0 0 2pt; letter-spacing: -0.01em;
    color: #0b0e13;
  }
  h1 + p { color: #4a5159; font-size: 10pt; margin-top: 0; }
  h2 {
    font-size: 13.5pt; margin: 20pt 0 7pt; padding-bottom: 3pt;
    color: #1f5fa8; border-bottom: 0.6pt solid #c9d3df;
    /* A heading alone at the foot of a page is the classic print fault. */
    break-after: avoid; break-inside: avoid;
  }
  /* Each definition is one paragraph and should never be split across a page. */
  p { margin: 0 0 ${COMPACT ? 5 : 7}pt; break-inside: avoid; orphans: 3; widows: 3; }
  strong { color: #0b0e13; }
  ul { margin: 0 0 8pt; padding-left: 16pt; }
  li { margin-bottom: 3pt; break-inside: avoid; }
  hr { border: 0; border-top: 0.6pt solid #dde3ea; margin: 16pt 0; }
  blockquote {
    margin: 7pt 0 9pt; padding: 6pt 10pt;
    border-left: 2.5pt solid #1f5fa8; background: #f2f6fa;
    color: #2d343c; break-inside: avoid;
  }
  blockquote p:last-child { margin-bottom: 0; }
  code {
    font-family: "SF Mono", Menlo, Consolas, monospace; font-size: 9.2pt;
    background: #eef2f6; padding: 0.5pt 3pt; border-radius: 2pt;
  }
  /*
   * Long tables flow across pages; individual rows do not split.
   *
   * Keeping a whole table together looks tidier until a table is taller than a page:
   * it then gets pushed to a fresh page, overflows it anyway, and leaves the page
   * before it nearly empty. Breaking between rows and repeating the header is what
   * print actually wants.
   */
  table {
    border-collapse: collapse; width: 100%; margin: 8pt 0 10pt;
    font-size: ${TABLE_PT}pt; break-inside: auto;
  }
  thead { display: table-header-group; }
  tr { break-inside: avoid; }
  th, td { border: 0.6pt solid #c9d3df; padding: ${CELL_PAD}; text-align: left; vertical-align: top; }
  th { background: #eef2f6; color: #0b0e13; }
</style></head><body>
${body}
</body></html>`;

const tmp = `${OUT}.tmp.html`;
writeFileSync(tmp, html);

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium',
  args: ['--no-proxy-server'],
});
const page = await browser.newPage();
await page.goto(`file://${process.cwd()}/${tmp}`, { waitUntil: 'load' });
await page.pdf({
  path: OUT,
  format: 'A4',
  landscape: LANDSCAPE,
  printBackground: true,
  margin: {
    top: `${MARGIN}mm`, bottom: `${MARGIN + 2}mm`,
    left: `${MARGIN}mm`, right: `${MARGIN}mm`,
  },
  displayHeaderFooter: true,
  headerTemplate: '<div></div>',
  footerTemplate:
    '<div style="width:100%;font:8pt Helvetica,Arial,sans-serif;color:#8a929b;' +
    `padding:0 ${MARGIN}mm;display:flex;justify-content:space-between;">` +
    '' +
    `<span>Wind Tunnel Simulator — ${docTitle}</span>` +
    '<span class="pageNumber"></span></div>',
});
await browser.close();
unlinkSync(tmp);

const bytes = readFileSync(OUT).length;
console.log(`${OUT} — ${(bytes / 1024).toFixed(0)} kB`);
