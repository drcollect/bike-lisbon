// tools/recipe_md.mjs: writes RECIPE.md from public/recipe/index.html, so that both always say the same.
import puppeteer from 'puppeteer-core'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const b = await puppeteer.launch({ executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true }), p = await b.newPage(); await p.goto(pathToFileURL('public/recipe/index.html').href);
const md = await p.evaluate(() => {
  const inl = (n) => [...n.childNodes].map((c) => (c.nodeType === 3 ? c.data.replace(/\s+/g, ' ') : c.tagName === 'A' ? `[${c.textContent}](${c.href})` : c.tagName === 'BR' ? ' · ' : inl(c))).join('').trim(), out = [];
  const walk = (e) => { const t = e.tagName;
    if (/^(SCRIPT|STYLE|NAV|BUTTON|IMG)$/.test(t)) return; if (/^H[1-3]$/.test(t)) return out.push('#'.repeat(+t[1]) + ' ' + inl(e)); if (t === 'P') return out.push(inl(e)); if (t === 'PRE') return out.push('```text\n' + e.textContent.trim() + '\n```');
    if (t === 'UL' || t === 'OL') return out.push([...e.children].map((l, i) => (t === 'OL' ? `${i + 1}. ` : '- ') + inl(l)).join('\n'));
    if (t === 'TABLE') { const r = [...e.rows].map((w) => '| ' + [...w.cells].map((c) => inl(c)).join(' | ') + ' |'); r.splice(1, 0, '|' + ' --- |'.repeat(e.rows[0].cells.length)); return out.push(r.join('\n')); }
    if (e.classList.contains('day')) return out.push([...e.children].map((r) => `- **${r.children[0].textContent}** ${inl(r.children[1])}`).join('\n')); if (e.classList.contains('num')) return out.push([...e.children].map((d) => `- **${d.firstChild.textContent}** ${d.lastChild.data.trim()}`).join('\n'));
    for (const c of e.children) walk(c); };
  walk(document.body); return out.join('\n\n') + '\n'; });
fs.writeFileSync('RECIPE.md', md); console.log('RECIPE.md', md.length); await b.close(); process.exit(0);
