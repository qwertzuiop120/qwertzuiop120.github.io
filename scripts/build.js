'use strict';
// Fetches subscription URLs + collects vless links, merges, dedupes, writes sub/<SUB_NAME> (base64).
const fs = require('fs');
const path = require('path');

const SOURCES = (process.env.SOURCES || '').split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith('#'));
const SUB_NAME = (process.env.SUB_NAME || '').trim();
const TITLE = (process.env.TITLE || '').trim();

if (!SUB_NAME || !/^[A-Za-z0-9_-]{8,}$/.test(SUB_NAME)) {
  console.error('Set the SUB_NAME secret to a random string (8+ letters/digits), e.g. 3f9a1c7e5b2d4a60');
  process.exit(1);
}
if (!SOURCES.length) { console.error('Set the SOURCES secret (vless links and/or subscription URLs, one per line).'); process.exit(1); }

function decode(t) {
  t = t.trim();
  if (/vless:\/\//i.test(t)) return t;
  try {
    const c = t.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
    return Buffer.from(c, 'base64').toString('utf8');
  } catch { return t; }
}
const vlessLines = (t) => t.split(/\r?\n/).map((x) => x.trim()).filter((x) => /^vless:\/\//i.test(x));

(async () => {
  const set = new Set();
  let failed = 0;
  for (const s of SOURCES) {
    if (/^vless:\/\//i.test(s)) { set.add(s); continue; }
    if (!/^https?:\/\//i.test(s)) { console.warn('Skipping unrecognised source line'); failed++; continue; }
    try {
      const r = await fetch(s, { headers: { 'user-agent': 'v2rayN/6.0' }, signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const found = vlessLines(decode(await r.text()));
      console.log('Fetched a subscription: ' + found.length + ' vless link(s)');
      found.forEach((x) => set.add(x));
    } catch (e) { failed++; console.warn('Subscription failed: ' + e.message); }
  }
  const links = [...set];
  if (!links.length) { console.error('No links collected; keeping the previous file.'); process.exit(1); }
  const body = (TITLE ? '#profile-title: ' + TITLE + '\n' : '') + links.join('\n');
  fs.mkdirSync('sub', { recursive: true });
  fs.writeFileSync(path.join('sub', SUB_NAME), Buffer.from(body).toString('base64'));
  console.log('Wrote sub/<SUB_NAME> with ' + links.length + ' link(s)' + (failed ? ', ' + failed + ' source(s) failed' : ''));
})();
