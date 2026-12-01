// app/precache.json 생성 — 서비스 워커가 미리 받을 앱 파일 목록·버전(내용 해시)과 CDN 라이브러리 목록
// 사용: node scripts/build-pwa.mjs  (배포 워크플로가 매번 실행)
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';
const root = 'app'; const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else files.push(relative(root, p).split('\\').join('/')); } };
walk(root);
const list = files.filter(f => f !== 'precache.json' && f !== 'sw.js' && !f.endsWith('.map')).sort();
const h = createHash('sha256'); for (const f of list) h.update(f).update(readFileSync(join(root, f)));
const html = readFileSync(join(root, 'index.html'), 'utf8'); const cdn = new Set();
const im = html.match(/<script type="importmap">([\s\S]*?)<\/script>/); if (im) for (const [k, u] of Object.entries(JSON.parse(im[1]).imports)) if (!k.endsWith('/')) cdn.add(u);
for (const f of list.filter(f => f.endsWith('.js'))) for (const m of readFileSync(join(root, f), 'utf8').matchAll(/https:\/\/(?:cdn\.jsdelivr\.net\/npm|cdnjs\.cloudflare\.com\/ajax\/libs)\/[^'"`\s)]+\.(?:js|mjs|wasm)/g)) cdn.add(m[0]);
const out = { version: h.digest('hex').slice(0, 12), built: new Date().toISOString(), files: ['./', ...list].map(f => f === './' ? '' : f).filter((f, i) => i === 0 || f), cdn: [...cdn].sort() };
out.files[0] = 'index.html'; out.files = [...new Set(out.files)];
writeFileSync(join(root, 'precache.json'), JSON.stringify(out, null, 1));
console.log(`precache ${out.version}: 앱 파일 ${out.files.length}개, CDN ${out.cdn.length}개`);
