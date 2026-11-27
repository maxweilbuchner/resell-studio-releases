// Builds the website into dist/: the pages in src/ with the latest release's download (from ../appcast.xml, which
// scripts/release.sh in the app's repo updates) and the changelog (from ../CHANGELOG.md, copied there by the same
// script). No dependencies: node build.mjs.
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from 'node:fs';

const here = new URL('.', import.meta.url);
const read = (p) => readFileSync(new URL(p, here), 'utf8');
const RELEASES = 'https://github.com/maxweilbuchner/resell-studio-releases/releases';
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// The newest item comes first in the feed; it carries the installer the button downloads.
const appcast = existsSync(new URL('../appcast.xml', here)) ? read('../appcast.xml') : '';
const item = appcast.match(/<item>[\s\S]*?<\/item>/)?.[0] ?? '';
const version = item.match(/<sparkle:shortVersionString>([^<]+)</)?.[1];
const installer = item.match(/<rs:installer url="([^"]+)"/)?.[1];
const download = installer ?? `${RELEASES}/latest`;
const requirement = version
  ? `Version ${escape(version)}, for macOS 27 on Apple silicon.`
  : 'For macOS 27 on Apple silicon.';

// CHANGELOG.md: "## <version> (<date>)" sections of paragraphs and "- " lists; inline `code` and **bold**.
function changelog(md) {
  const inline = (s) => escape(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  const out = [];
  let list = false, para = [];
  const flush = () => {
    if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; }
    if (list) { out.push('</ul>'); list = false; }
  };
  const lines = md.split('\n');
  const start = lines.findIndex((l) => l.startsWith('## '));
  let skip = false;   // "## Unreleased" is the next release's draft, not published
  for (const line of start < 0 ? [] : lines.slice(start)) {
    if (line.startsWith('## ')) { flush(); skip = /^## unreleased/i.test(line); if (!skip) out.push(`<h2>${inline(line.slice(3))}</h2>`); }
    else if (skip) continue;
    else if (line.startsWith('- ')) { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } if (!list) { out.push('<ul>'); list = true; } out.push(`<li>${inline(line.slice(2))}`); }
    else if (line.startsWith('  ') && list) { out[out.length - 1] += ' ' + inline(line.trim()); }
    else if (line.trim() === '') { flush(); }
    else { if (list) { out.push('</ul>'); list = false; } para.push(line.trim()); }
  }
  flush();
  return out.join('\n');
}
const md = existsSync(new URL('../CHANGELOG.md', here)) ? read('../CHANGELOG.md') : '';
const entries = changelog(md) || '<p>The first release is on its way.</p>';

const dist = new URL('dist/', here);
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const page of ['index.html', 'changelog.html', 'privacy.html', '404.html']) {
  const html = read(`src/${page}`)
    .replace('{{HEAD}}', read('src/partials/head.html').trim())
    .replace('{{NAV}}', read('src/partials/nav.html').trim().replace(`<a href="${page}">`, `<a href="${page}" aria-current="page">`))
    .replace('{{FOOTER}}', read('src/partials/footer.html').trim())
    .replaceAll('{{DOWNLOAD_URL}}', download)
    .replaceAll('{{REQUIREMENT}}', requirement)
    .replaceAll('{{CHANGELOG}}', entries);
  writeFileSync(new URL(page, dist), html);
}
for (const css of ['style.css', 'tokens.css', 'base.css']) cpSync(new URL(`src/${css}`, here), new URL(css, dist));
cpSync(new URL('images/', here), new URL('images/', dist), { recursive: true });
console.log(`site: dist/ built, download ${download}${version ? ` (${version})` : ''}`);
