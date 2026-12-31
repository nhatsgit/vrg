// Xem thử trên máy: node tao/xem.mjs → http://localhost:4173/vrg/
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const RA = path.resolve(process.argv[1], '../../ra'), G = JSON.parse(fs.readFileSync(path.resolve(RA, '../cau-hinh.json'))).goc, C = +(process.env.PORT || 4173);
const K = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2', xml: 'text/xml', pdf: 'application/pdf', mp4: 'video/mp4', webp: 'image/webp' };
http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (!p.startsWith(G + '/')) { r.writeHead(302, { location: G + '/' }); return r.end(); }
  let f = path.join(RA, p.slice(G.length)); if (!f.startsWith(RA)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  const co = fs.existsSync(f); if (!co) f = path.join(RA, '404.html');
  r.writeHead(co ? 200 : 404, { 'content-type': K[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(C, () => console.log('http://localhost:' + C + G + '/'));
