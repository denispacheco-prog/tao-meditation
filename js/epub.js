// Extracts the 81 chapters from the user's own EPUB of the Ursula K. Le Guin
// version into { n, stanzas: [[line, ...], ...] }.
// Layout of that edition: the table of contents (toc.ncx) points each chapter
// ("5 - Useful emptiness") to a file, sometimes with an anchor; there the
// chapter title is an <h3>, each stanza a <p> with <br> between lines, and
// Le Guin's own commentary follows after an <hr> (class MsoQuote): left out.

import { readZip } from './zip.js';

const dirOf = path => path.includes('/') ? path.slice(0, path.lastIndexOf('/') + 1) : '';

export async function importEpub(file) {
  const zip = await readZip(await file.arrayBuffer());
  const ncxName = zip.names.find(n => /\.ncx$/i.test(n));
  if (!ncxName) throw new Error('No table of contents found. Is this the Le Guin EPUB?');

  const parser = new DOMParser();
  const ncx = parser.parseFromString(await zip.text(ncxName), 'application/xml');
  const files = new Map();                                   // chapter -> file
  for (const point of ncx.querySelectorAll('navPoint')) {
    const label = point.querySelector('navLabel text')?.textContent.trim() || '';
    const m = label.match(/^(\d{1,2})\s*[-–—]/);
    const src = point.querySelector('content')?.getAttribute('src');
    if (!m || !src || files.has(+m[1])) continue;
    files.set(+m[1], dirOf(ncxName) + decodeURIComponent(src.split('#')[0]));
  }

  const chapters = [];
  for (let n = 1; n <= 81; n++) {
    const name = files.get(n);
    if (!name || !zip.names.includes(name)) continue;
    const doc = parser.parseFromString(await zip.text(name), 'text/html');
    const stanzas = readChapter(doc, n);
    if (stanzas.length) chapters.push({ n, stanzas });
  }

  if (chapters.length < 81) {
    throw new Error(`Found ${chapters.length} chapters (expected 81). Is this the Le Guin EPUB?`);
  }
  return chapters;
}

// The stanzas between the chapter's heading and the commentary (or the next heading).
function readChapter(doc, n) {
  const nodes = [...doc.body.querySelectorAll('h1, h2, h3, hr, p')];
  const title = new RegExp(`^${n}\\s*[-–—]`);
  const start = nodes.findIndex(el => /^H\d$/.test(el.tagName) && title.test(el.textContent.trim()));
  if (start < 0) return [];
  const stanzas = [];
  for (const el of nodes.slice(start + 1)) {
    if (el.tagName !== 'P') break;                           // hr or the next heading
    if (el.closest('[class*="MsoQuote"]')) break;            // the commentary
    const lines = linesOf(el);
    if (lines.length) stanzas.push(lines);
  }
  return stanzas;
}

function linesOf(p) {
  const copy = p.cloneNode(true);
  copy.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
  return copy.textContent.split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
}
