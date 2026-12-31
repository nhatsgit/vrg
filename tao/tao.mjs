// Dựng toàn bộ web thành trang tĩnh vào thư mục ra/. Dữ liệu: API (biến API) hoặc tệp du-lieu/noi_dung.json khi API chưa có.
import fs from 'node:fs'; import path from 'node:path';
import * as K from './khuon.mjs';
const G = path.resolve(import.meta.dirname ?? path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..'), RA = path.join(G, 'ra');
const cau = JSON.parse(fs.readFileSync(path.join(G, 'cau-hinh.json'), 'utf8'));
const GOC = (process.env.GOC ?? cau.goc).replace(/\/$/, ''), API = (process.env.API ?? cau.api ?? '').replace(/\/$/, ''), TEP = GOC + '/tep', KHO = path.resolve(G, process.env.TEP_KHO || 'tep-nho'), WEB = (process.env.WEB ?? cau.web).replace(/\/$/, '');
const doc = (f) => fs.readFileSync(path.join(G, f), 'utf8');

async function noiDung() {
  if (API) {
    try { const r = await fetch(API + '/api/noi-dung', { signal: AbortSignal.timeout(60000) }); if (!r.ok) throw new Error('mã ' + r.status); const d = await r.json(); if (!d.bai?.length) throw new Error('API trả về không có bài'); return d; }
    catch (e) { if (process.env.BAT_BUOC_API) throw e; console.warn('Không đọc được API, dùng tệp trong repo:', e.message); }
  }
  return JSON.parse(doc('du-lieu/noi_dung.json'));
}
const D = await noiDung(); const dang = (b) => b.trang_thai === 'dang' && (b.ngay || '') <= new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 19);
for (const k of ['bai', 'san_pham']) D[k] = D[k].filter(dang);
// Địa chỉ ngoài đã chết hoặc đã dời (cau-hinh.json → doi_lien_ket): đổi lúc dựng, bài gốc trong kho giữ nguyên
const doiLk = (s) => Object.entries(cau.doi_lien_ket || {}).reduce((t, [a, b]) => t.replaceAll(a, b), String(s || '').trim());
for (const b of [...D.bai, ...D.san_pham]) { b.noi_dung = doiLk(b.noi_dung); if (!b.anh && /\.pdf$/i.test(b.tep || '')) b.anh = cau.anh_tai_lieu; if (b.lien_ket) b.lien_ket = b.lien_ket.map((k) => ({ ten: (k.ten || '').trim(), url: doiLk(k.url) })).filter((k) => k.url).map((k) => ({ ...k, ten: k.ten || (k.url.split('/').filter(Boolean).pop() || k.url) })); }
D.bai.sort((a, b) => (a.ngay < b.ngay ? 1 : -1)); D.san_pham.sort((a, b) => (a.thu_tu ?? 99) - (b.thu_tu ?? 99));
fs.rmSync(RA, { recursive: true, force: true }); fs.mkdirSync(RA, { recursive: true });
const bien = (s) => s.replaceAll('{{TS}}', GOC + '/tai-san').replaceAll('{{TEP}}', TEP).replaceAll('{{GOC}}', GOC);
const trong = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const dsUrl = []; const CSS = Date.now().toString(36);

// Gạch chân mục menu đang mở: trang trong cùng nhánh danh mục, sản phẩm cũng tính
const NHANH = [[/^\/(en\/)?(product|product-category)\//, /product-category\//], [/^\/category\/cong-bo-thong-tin\/|^\/en\/category\/announcements\//, /cong-bo-thong-tin|announcements/], [/^\/category\/truyen-thong\/|^\/en\/category\/news-2\//, /truyen-thong|news-2/]];
const menu = (h, duong) => { const n = NHANH.find(([a]) => a.test(duong)); return h.replace(/(<li id="menu-item-\d+" class="menu-item)([^>]*><a href=")([^"]*)"/g, (x, a, b, u) => (u === GOC + duong || (n && u.startsWith(GOC + '/') && n[1].test(u)) ? `${a} current-menu-item${b}${u}"` : x)); };
function ghi(duong, { l, tieu_de, mo_ta, anh, lop = '', cap = {}, than, loai = 'website', an_: khongIndex }) {
  const c = K.CHU[l], tua = tieu_de ? `${tieu_de} - ${c.ten}` : c.ten, mt = K.an(trong(mo_ta).slice(0, 160)), u = WEB + duong, a = anh ? bien('{{TEP}}/') + anh : bien('{{TS}}') + '/img/logo.png';
  const nn = ['vi', 'en'].map((x) => `<li class="wpml-ls-slot-shortcode_actions wpml-ls-item wpml-ls-item-${x}${x === l ? ' wpml-ls-current-language' : ''} wpml-ls-item-legacy-list-horizontal"><a href="${GOC}${cap[x] || K.CHU[x].goc}" class="wpml-ls-link"><span class="wpml-ls-native" lang="${x}">${x === 'vi' ? 'VN' : 'EN'}</span></a></li>`).join('');
  const html = `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${K.an(tua)}</title>${mt ? `<meta name="description" content="${mt}">` : ''}
${khongIndex || cau.an_google ? '<meta name="robots" content="noindex">' : ''}<link rel="canonical" href="${u}">${['vi', 'en'].filter((x) => cap[x]).map((x) => `<link rel="alternate" hreflang="${x}" href="${WEB}${cap[x]}">`).join('')}
<meta property="og:type" content="${loai}"><meta property="og:title" content="${K.an(tua)}"><meta property="og:description" content="${mt}"><meta property="og:url" content="${u}"><meta property="og:image" content="${K.an(a)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${GOC}/tai-san/img/logo.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:ital,wght@0,700;1,700&amp;family=Afacad:ital,wght@0,400..700;1,400..700&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="${GOC}/tai-san/styles/wp.css"><link rel="stylesheet" href="${GOC}/tai-san/styles/core.min.css"><link rel="stylesheet" href="${GOC}/tai-san/styles/main.min.css"><link rel="stylesheet" href="${GOC}/tai-san/styles/them.css?v=${CSS}">
<script>window.VRG=${JSON.stringify({ goc: GOC, api: API, tep: TEP, tep_api: API + '/tep', l })}</script></head>
<body class="${lop}">${menu(bien(doc(`mau/dau_${l}.html`)), duong).replace('{{NGON_NGU}}', `<div class="wpml-ls-statics-shortcode_actions wpml-ls wpml-ls-legacy-list-horizontal"><ul>${nn}</ul></div>`)}<main>${bien(than)}</main>${bien(doc(`mau/cuoi_${l}.html`))}
<script src="${GOC}/tai-san/scripts/core.min.js"></script><script src="${GOC}/tai-san/scripts/main.min.js"></script><script src="${GOC}/tai-san/scripts/custom.js"></script><script src="${GOC}/tai-san/scripts/vrg.js?v=${CSS}"></script></body></html>`;
  const f = path.join(RA, duong.endsWith('/') ? duong + 'index.html' : duong); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html);
  if (!khongIndex) dsUrl.push([u, '']);
}
const capDich = (ds) => { const m = {}; for (const x of ds) if (x.nhom) (m[x.nhom] ??= {})[x.lang] = x.duong_dan; return (x) => (x.nhom ? m[x.nhom] : { [x.lang]: x.duong_dan }); };
const capBai = capDich(D.bai), capSp = capDich(D.san_pham), capDm = capDich(D.danh_muc), capNsp = capDich(D.nhom_sp);
const dmTheo = new Map(D.danh_muc.map((d) => [d.id, d])), tkTheo = new Map(D.tu_khoa.map((t) => [t.id, t]));
const gocCua = (d) => { while (d.cha && dmTheo.get(d.cha)) d = dmTheo.get(d.cha); return d; };
const chuoi = (d) => { const o = []; for (let x = d; x; x = dmTheo.get(x.cha)) o.unshift(x); return o; };
const chia = (ds, n) => { const o = []; for (let i = 0; i < ds.length || !i; i += n) o.push(ds.slice(i, i + n)); return o; };

for (const l of ['vi', 'en']) {
  const c = K.CHU[l], dau = [[c.trang_chu, c.goc]], bai = D.bai.filter((b) => b.lang === l), sp = D.san_pham.filter((b) => b.lang === l);
  const tin = D.danh_muc.find((d) => d.lang === l && d.slug === (l === 'vi' ? 'tin-tuc' : 'news'));
  ghi(c.goc, { l, tieu_de: c.trang_chu, mo_ta: cau.mo_ta[l], lop: 'home page', cap: { vi: '/', en: '/en/' }, anh: D.banner[l]?.[0]?.anh,
    than: doc(`mau/trang_chu_${l}.html`).replace('{{BANNER}}', () => (D.banner[l] || []).map((s) => K.slideBanner(s, c)).join('\n')).replace('{{TIN}}', () => bai.filter((b) => b.danh_muc.includes(tin?.id)).slice(0, 6).map(K.slideTin).join('\n')) });
  for (const [ten, t] of Object.entries(cau.trang)) ghi(t[l].duong_dan, { l, tieu_de: t[l].ten, lop: 'page', cap: { vi: t.vi.duong_dan, en: t.en.duong_dan }, than: doc(`mau/${ten}_${l}.html`) });
  for (const b of bai) {
    const d = b.danh_muc.map((i) => dmTheo.get(i)).filter((x) => x && !/^uncategorized/.test(x.slug)), sau = d.sort((x, y) => chuoi(y).length - chuoi(x).length)[0];
    ghi(b.duong_dan, { l, tieu_de: b.tieu_de, mo_ta: b.tom_tat || b.noi_dung, anh: b.anh, lop: 'single single-post', loai: 'article', cap: capBai(b), than: K.bai({ b, c, dau: [...dau, ...(sau ? chuoi(sau).map((x) => [x.ten, x.duong_dan]) : []), [b.tieu_de]],
      lq: bai.filter((x) => x.id !== b.id && x.danh_muc.some((i) => b.danh_muc.includes(i))).slice(0, 9), tk: b.tu_khoa.map((i) => tkTheo.get(i)).filter(Boolean) }) });
  }
  for (const d of D.danh_muc.filter((x) => x.lang === l && !/^uncategorized/.test(x.slug))) {
    const nhanh = new Set([d.id]); for (let i = 0; i < 3; i++) D.danh_muc.forEach((x) => nhanh.has(x.cha) && nhanh.add(x.id));
    const goc = gocCua(d), con = D.danh_muc.filter((x) => x.cha === goc.id).sort((x, y) => x.ten.localeCompare(y.ten, l)), tr = chia(bai.filter((b) => b.danh_muc.some((i) => nhanh.has(i))), d.kieu === 'report' ? 12 : 7);
    tr.forEach((ds, i) => ghi(i ? `${d.duong_dan}page/${i + 1}/` : d.duong_dan, { l, tieu_de: d.ten + (i ? ` (${i + 1})` : ''), lop: 'archive category', anh: d.banner, cap: capDm(d), than: K.danhMuc({ d, goc, con, ds, so: i + 1, tong: tr.length, c, dau: [...dau, ...chuoi(d).slice(0, -1).map((x) => [x.ten, x.duong_dan]), [d.ten]] }) }));
  }
  for (const t of D.tu_khoa.filter((x) => x.lang === l)) { const tr = chia(bai.filter((b) => b.tu_khoa.includes(t.id)), 6); if (!tr[0].length) continue; tr.forEach((ds, i) => ghi(i ? `${t.duong_dan}page/${i + 1}/` : t.duong_dan, { l, tieu_de: t.ten, lop: 'archive tag', than: K.the({ t, ds, so: i + 1, tong: tr.length, c, dau: [...dau, [t.ten]] }) })); }
  const nsp = D.nhom_sp.filter((x) => x.lang === l);
  for (const d of nsp) ghi(d.duong_dan, { l, tieu_de: d.ten, lop: 'archive tax-product-category', anh: d.banner, cap: capNsp(d), than: K.nhomSanPham({ d, con: nsp, ds: sp.filter((x) => x.nhom_sp === d.id), c, dau: [...dau, [d.ten]] }) });
  for (const b of sp) ghi(b.duong_dan, { l, tieu_de: b.tieu_de, mo_ta: b.tom_tat || b.noi_dung, anh: b.anh, lop: 'single single-product', cap: capSp(b), than: K.sanPham({ b, c, dau: [...dau, [b.tieu_de]], khac: sp.filter((x) => x.id !== b.id && x.nhom_sp === b.nhom_sp).slice(0, 8), form: doc(`mau/form_sp_${l}.html`) }) });
  ghi(l === 'vi' ? '/tim-kiem/' : '/en/search/', { l, tieu_de: c.tim, lop: 'search', cap: { vi: '/tim-kiem/', en: '/en/search/' }, than: K.timKiem(c), an_: true });
  fs.writeFileSync(path.join(RA, `tim_${l}.json`), JSON.stringify([...bai, ...sp].map((b) => ({ t: b.tieu_de, u: b.duong_dan, a: b.anh, n: K.ngay(b.ngay), s: trong(b.noi_dung).slice(0, 3000) }))));
}
ghi('/404.html', { l: 'vi', tieu_de: K.CHU.vi.khong_thay, than: K.khongThay(K.CHU.vi), an_: true });
// Ảnh, PDF, video: chép vào web tĩnh. Đã tải lần trước thì lấy ở tep-nho, chưa có thì lấy từ máy chủ.
const canTep = new Set(); const quet = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) quet(f); else if (/\.(html|json)$/.test(e.name)) for (const [, a] of fs.readFileSync(f, 'utf8').matchAll(new RegExp(TEP + '/(\\d{4}/\\d\\d/[^\\s"\'\\\\,)&<]+)', 'g'))) canTep.add(decodeURIComponent(a)); } }; quet(RA);
for (const b of [...D.bai, ...D.san_pham]) if (b.anh) canTep.add(b.anh);
{ const ds = [...canTep]; let i = 0, moi = 0; const thieu = []; await Promise.all(Array.from({ length: 8 }, async () => { while (i < ds.length) { const f = ds[i++], k = path.join(KHO, f), o = path.join(RA, 'tep', f); if (!fs.existsSync(k)) { try { if (!API) throw 0; const r = await fetch(API + '/tep/' + f.split('/').map(encodeURIComponent).join('/')); if (!r.ok) throw 0; const b = Buffer.from(await r.arrayBuffer()); fs.mkdirSync(path.dirname(k), { recursive: true }); fs.writeFileSync(k, b); moi++; } catch { thieu.push(f); continue; } } fs.mkdirSync(path.dirname(o), { recursive: true }); fs.copyFileSync(k, o); } })); console.log('Tệp:', ds.length, 'tải mới', moi, 'thiếu', thieu.length, thieu.slice(0, 5)); if (thieu.length > 20 && process.env.BAT_BUOC_API) throw new Error('Thiếu quá nhiều tệp, dừng để không đăng web mất ảnh'); }
const chuyen = (tu, den) => { const f = path.join(RA, tu, 'index.html'); if (fs.existsSync(f)) return; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, `<!DOCTYPE html><meta charset="utf-8"><title>…</title><link rel="canonical" href="${/^https:/.test(den) ? den : WEB + den}"><meta http-equiv="refresh" content="0;url=${/^https:/.test(den) ? den : GOC + den}">`); };
for (const [a, b] of Object.entries(cau.chuyen_huong)) chuyen(a, b);
fs.cpSync(path.join(G, 'tai-san'), path.join(RA, 'tai-san'), { recursive: true }); fs.cpSync(path.join(G, 'quan-tri'), path.join(RA, 'quan-tri'), { recursive: true });
fs.writeFileSync(path.join(RA, 'quan-tri', 'cau-hinh.js'), `window.VRG=${JSON.stringify({ goc: GOC, api: API, tep: API + '/tep' })}`);
fs.writeFileSync(path.join(RA, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${dsUrl.map(([u]) => `<url><loc>${K.an(u)}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync(path.join(RA, 'robots.txt'), cau.an_google ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nDisallow: ${GOC}/quan-tri/\nSitemap: ${WEB}/sitemap.xml\n`);
fs.writeFileSync(path.join(RA, 'phien.json'), JSON.stringify({ phien: D.phien || '' })); fs.writeFileSync(path.join(RA, '.nojekyll'), '');
console.log('Đã dựng', dsUrl.length, 'trang từ', D.bai.length, 'bài,', D.san_pham.length, 'sản phẩm');
