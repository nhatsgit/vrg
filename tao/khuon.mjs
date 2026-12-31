// Khuôn trang, giữ nguyên lớp CSS và bố cục của web cũ (giao diện canhcamtheme).
export const CHU = {
  vi: { ten: 'CÔNG TY CỔ PHẦN CAO SU', trang_chu: 'Trang chủ', lien_quan: 'Tin tức liên quan', lien_ket: 'Liên kết', tai: 'Tải tài liệu', xem_video: 'Xem video', tu_khoa: 'Từ khóa: ', tim: 'Tìm kiếm',
    ket_qua: 'Kết quả tìm kiếm từ khóa: "', sp_khac: 'Sản phẩm khác', lien_he: 'Liên hệ với chúng tôi', truoc: 'Trang trước', sau: 'Trang kế', khong_thay: 'Không tìm thấy trang', ve_chu: 'Quay về trang chủ', goc: '/' },
  en: { ten: 'VRG CHU SE - KAMPONG THOM', trang_chu: 'Home', lien_quan: 'Other news', lien_ket: 'Links', tai: 'Download', xem_video: 'Watch video', tu_khoa: 'Tags: ', tim: 'Search',
    ket_qua: 'Keyword search results: "', sp_khac: 'Other product', lien_he: 'Contact Us', truoc: 'Previous', sau: 'Next', khong_thay: 'Page not found', ve_chu: 'Back to home', goc: '/en/' },
};
export const an = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const ngay = (s) => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
const url = (d) => '{{GOC}}' + d;
const hinh = (f, alt) => (f ? `<img data-src="{{TEP}}/${an(f)}" class="lozad" alt="${an(alt)}" />` : '');
const video = (v) => (v || '').replace(/^\{\{TEP\}\}/, '{{TEP}}');

export const duongDan = (ds) => `<div class="global-breadcrumb"><div class="container"><nav aria-label="breadcrumbs" class="rank-math-breadcrumb"><p>${ds.map(([t, u]) =>
  (u ? `<a href="${url(u)}">${an(t)}</a>` : `<span class="last">${an(t)}</span>`)).join('<span class="separator"> - </span>')}</p></nav></div></div>`;
export const banner = (f, alt) => (f ? `<section class="page-banner-main relative"><a class="img-ratio pt-[80%] md:ratio:pt-[510_1920]">${hinh(f, alt)}</a></section>` : '');

// Bài loại hình ảnh mở bộ ảnh, loại video mở video, còn lại mở bài
function moBai(b, kieu) {
  if (kieu === 'gallery') return { phu: `<a class="absolute inset-0 z-2" href="{{TEP}}/${an(b.bo_anh?.[0] || b.anh || '')}" data-fancybox="gallery-${b.id}"></a>`, lk: '',
    an_: (b.bo_anh || []).length ? `<div class="hidden">${b.bo_anh.slice(1).map((g) => `<a href="{{TEP}}/${an(g)}" data-fancybox="gallery-${b.id}" data-thumb="{{TEP}}/${an(g)}"></a>`).join('')}</div>` : '' };
  if (kieu === 'video' && b.video) return { phu: `<a class="absolute inset-0 z-2" href="${an(video(b.video))}" data-type="iframe" data-fancybox="video-${b.id}"></a>`, lk: '', an_: '', v: ' has-video' };
  return { phu: '', lk: `href="${url(b.duong_dan)}"`, an_: '' };
}
export function theLon(b, kieu) {
  const m = moBai(b, kieu), t = an(b.tieu_de);
  return `<div class="col-span-full"><div class="bn bn-big grid md:grid-cols-2 xl:gap-10 gap-6 shadow-drop-light bg-white rem:rounded-tr-[64px] rem:rounded-bl-[64px] p-6 xl:p-10 items-center zoom-img group relative${m.v || ''}">${m.phu}
<div class="img"><a ${m.lk} title="${t}" class="img-ratio ratio:pt-[465_640] rem:rounded-tr-[64px] rem:rounded-bl-[64px]">${hinh(b.anh, b.tieu_de)}</a></div>${m.an_}
<div class="content xl:pl-10"><a ${m.lk} title="${t}" class="title block text-32 lg:text-40 font-bold text-neutral-950 transition-all group-hover:text-primary-700"><span class="line-clamp-2">${t}</span></a>
<time class="text-base block text-neutral-500 mt-2">${ngay(b.ngay)}</time><div class="description text-base text-neutral-950 line-clamp-3 mt-4">${an(b.tom_tat)}</div></div></div></div>`;
}
export function theNho(b, kieu) {
  const m = moBai(b, kieu), t = an(b.tieu_de);
  return `<div class="bn bn-small group relative flex flex-col h-full${m.v || ''}">${m.phu}<div class="img"><a ${m.lk} title="${t}" class="img-ratio ratio:pt-[320_440] rem:rounded-tr-[64px] ">${hinh(b.anh, b.tieu_de)}</a></div>${m.an_}
<div class="content p-5 sm:p-6 md:p-8 shadow-drop-light  rem:rounded-bl-[64px] flex-1 flex flex-col"><a ${m.lk} title="${t}" class="title md:text-24px font-bold text-neutral-950 transition-all group-hover:text-primary-700 flex-1"><span class="line-clamp-2">${t}</span></a>
<time class="text-base block text-neutral-500 mt-2">${ngay(b.ngay)}</time></div></div>`;
}
export function theBaoCao(b, c) {
  return `<a class="item bg-neutral-50 rem:rounded-tr-[32px] rem:rounded-bl-[32px] py-6 px-4 md:p-10 flex flex-col group" href="${b.tep ? `{{TEP}}/${an(b.tep)}` : url(b.duong_dan)}" title="${an(b.tieu_de)}"${b.tep ? ' target="_blank" rel="noopener"' : ''}>
<time class="text-neutral-500 block">${ngay(b.ngay)}</time><div class="title block text-xl md:text-24px font-bold text-black mt-1 flex-1 transition-all group-hover:text-primary-700 group-hover:font-bold">${an(b.tieu_de)}</div>${b.tep ? `
<div class="download md:text-lg text-secondary-Grey gap-3 mt-5 flex items-center transition-all group-hover:text-primary-700"><i class="fa-regular fa-file-arrow-down"></i>${c.tai}</div>` : ''}</a>`;
}
const theKhac = (b) => `<div class="bn bn-other group flex gap-5"><div class="img w-full max-w-[calc(110/320*100%)]"><a href="${url(b.duong_dan)}" title="${an(b.tieu_de)}" class="img-ratio ratio:pt-[92_100] rem:rounded-tr-[32px] rem:rounded-bl-[32px]">${hinh(b.anh, b.tieu_de)}</a></div>
<div class="content flex-1 w-full border-t border-t-neutral-200 pt-1"><time class="block text-secondary-Grey">${ngay(b.ngay)}</time><a href="${url(b.duong_dan)}" title="${an(b.tieu_de)}" class="title block mt-1 text-neutral-950 font-bold"><span class="line-clamp-3">${an(b.tieu_de)}</span></a></div></div>`;
const theSanPham = (b) => `<a class="item-product-primary flex flex-col overflow-hidden relative h-full" href="${url(b.duong_dan)}" title="${an(b.tieu_de)}"><div class="product-img z-2 p-6 sm:p-8 lg:rem:py-[34px] lg:px-10"><div class="[&amp;_img]:object-contain img-ratio">${hinh(b.anh, b.tieu_de)}</div></div>
<div class="product-content relative z-2 lg:px-10 sm:px-8 px-6 pb-6 sm:pb-8 xl:pb-10 text-center"><h3 class="text-neutral-950 text-2xl xl:text-24px font-bold hover:text-primary-700 transition-all duration-300">${an(b.tieu_de)}</h3></div></a>`;
const mucCon = (ds, id, lop) => (ds.length ? `<nav class="flex justify-center xl:mt-10 mt-6"><ul class="${lop}">${ds.map((d) => `<li${d.id === id ? ' class="active"' : ''}><a href="${url(d.duong_dan)}">${an(d.ten)}</a></li>`).join('')}</ul></nav>` : '');

export function trangSo(goc, so, tong, c) {
  if (tong < 2) return '';
  const u = (i) => url(i === 1 ? goc : `${goc}page/${i}/`), l = [];
  if (so > 1) l.push(`<li class="btn prev-page"><a href="${u(so - 1)}" title="${c.truoc}">${c.truoc}</a></li>`);
  for (let i = 1; i <= tong; i++) l.push(i === so ? `<li class="active"><a href="javascript:;"> ${i}</a></li>` : `<li><a href="${u(i)}"> ${i}</a></li>`);
  if (so < tong) l.push(`<li class="btn next-page"><a href="${u(so + 1)}" title="${c.sau}">${c.sau}</a></li>`);
  return `<div class="wp-pagination"><ul class="pager">${l.join('')}</ul></div>`;
}
export function danhMuc({ d, goc, con, ds, so, tong, c, dau }) {
  const bc = d.kieu === 'report';
  return `${banner(d.banner, d.ten)}${duongDan(dau)}<section class="news-list section-py"><div class="container"><div class="title-64 text-primary-700 text-center">${an(goc.ten)}</div>${mucCon(con, d.id, 'tabslet-primary')}
<div class="list grid ${bc ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-2 lg:grid-cols-3'} xl:gap-10 gap-6 xl:mt-10 mt-6">${ds.map((b, i) => (bc ? theBaoCao(b, c) : i ? theNho(b, d.kieu) : theLon(b, d.kieu))).join('\n')}</div>${trangSo(d.duong_dan, so, tong, c)}</div></section>`;
}
export const the = ({ t, ds, so, tong, c, dau }) => `${duongDan(dau)}<section class="news-list section-py"><div class="container"><div class="text-32 font-bold text-primary-700">${c.tu_khoa}${an(t.ten)}</div>
<div class="list grid grid-cols-2 lg:grid-cols-3 xl:gap-10 gap-6 xl:mt-10 mt-6">${ds.map((b) => theNho(b)).join('\n')}</div>${trangSo(t.duong_dan, so, tong, c)}</div></section>`;
export const nhomSanPham = ({ d, con, ds, c, dau }) => `${banner(d.banner, d.ten)}${duongDan(dau)}<section class="product-list section-py bg-neutral-50"><div class="container"><div class="title-64 text-primary-700 text-center">${an(d.goc_ten)}</div>${mucCon(con, d.id, 'tabslet-tab tabslet-primary')}
<div class="grid grid-cols-2 lg:grid-cols-3 xl:rem:gap-10 gap-6 xl:mt-10 mt-6">${ds.map(theSanPham).join('\n')}</div></div></section>`;

// Bài chỉ có tệp, video hoặc bộ ảnh (web cũ mở vào là trang trống): bày ngay trong bài. Trong nội dung đã có rồi thì không lặp lại.
export function kemTheo(b, c) {
  const nd = b.noi_dung || '', co = (f) => nd.includes(an(f)) || nd.includes(f), o = [], v = b.video && video(b.video.trim()), yt = v && /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/.exec(v);
  if (yt && !co(yt[1])) o.push(`<div class="kem-video"><iframe src="https://www.youtube.com/embed/${yt[1]}" title="${an(b.tieu_de)}" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`);
  else if (v && !yt && !co(v)) o.push(/\.(mp4|webm)$/i.test(v) ? `<div class="kem-video"><video src="${an(v)}" controls preload="metadata"></video></div>` : `<p><a class="btn-primary btn w-fit" href="${an(v)}" target="_blank" rel="noopener"><span>${c.xem_video}</span></a></p>`);
  const g = b.bo_anh || []; if (g.length) o.push(`<div class="kem-anh">${g.map((f, i) => `<a class="img-ratio ratio:pt-[320_440]" href="{{TEP}}/${an(f)}" data-fancybox="bo-anh-${b.id}">${hinh(f, `${b.tieu_de} (${i + 1})`)}</a>`).join('')}</div>`);
  if (b.tep && !co(b.tep)) o.push(/\.(jpe?g|png|webp|gif)$/i.test(b.tep) ? `<p><img src="{{TEP}}/${an(b.tep)}" alt="${an(b.tieu_de)}" loading="lazy"></p>`
    : `<p class="kem-tep"><a class="btn-primary btn w-fit" href="{{TEP}}/${an(b.tep)}" target="_blank" rel="noopener"><span>${c.tai}</span></a></p>${/\.pdf$/i.test(b.tep) ? `<iframe class="kem-pdf" src="{{TEP}}/${an(b.tep)}" title="${an(b.tieu_de)}" loading="lazy"></iframe>` : ''}`);
  return o.length ? `<div class="kem-theo">${o.join('')}</div>` : '';
}
const NUT = 'w-12 h-12 rounded-full border border-neutral-200 bg-white flex items-center justify-center [&amp;_i]:text-xl text-primary-700 transition-all hover:bg-primary-700 hover:text-white';
export function bai({ b, c, dau, lq, tk }) {
  return `${duongDan(dau)}<section class="news-detail section-py"><div class="container"><div class="grid grid-cols-12 xl:gap-10 gap-6 relative"><div class="col-left col-span-full lg:col-span-9"><div class="article-header">
<div class="share xl:absolute xl:-left-20 xl:h-full"><div class="share-wrapper xl:sticky top-28 flex xl:flex-col gap-3"><a id="facebook-share" class="${NUT}"><i class="fa-brands fa-facebook-f"></i></a><a id="linkedin-share" class="${NUT}"><i class="fa-brands fa-linkedin-in"></i></a><a id="twitter-share" class="${NUT}"><i class="fa-brands fa-twitter"></i></a></div></div>
<h1 class="title font-bold text-black text-40">${an(b.tieu_de)}</h1><div class="infos flex items-center gap-5 after:w-full after:flex-1 after:h-[1px] after:bg-primary-700 mt-5"><time class="text-neutral-500 text-base block">${ngay(b.ngay)}</time></div></div>
<div class="article-content [&amp;_*+*]:mt-5 mt-5 text-xl"><article>${b.noi_dung || ''}</article></div>${kemTheo(b, c)}${tk.length ? `<div class="keywords mt-5 pt-5 flex flex-wrap rem:gap-[10px] border-t border-t-neutral-200">${tk.map((t) =>
    `<a href="${url(t.duong_dan)}" class="text-neutral-500 font-semibold hover:text-white hover:bg-primary-700 px-6 py-3 transition-all rounded-tr-5 rounded-bl-5 bg-neutral-50 block">${an(t.ten)}</a>`).join('')}</div>` : ''}</div>
<div class="col-right col-span-full lg:col-span-3">${lq.length ? `<div class="other-news"><div class="title text-32 font-bold text-primary-700">${c.lien_quan}</div><div class="list mt-5 space-y-5">${lq.map(theKhac).join('\n')}</div></div>` : ''}${(b.lien_ket || []).length ? `<div class="related-links border-t border-t-neutral-200 pt-8 mt-8"><div class="title text-32 font-bold text-primary-700">${c.lien_ket}</div><div class="links space-y-3 mt-5">${b.lien_ket.map((k) =>
    `<a class="text-neutral-500 font-semibold hover:text-white hover:bg-primary-700 px-6 py-3 border border-neutral-200 transition-all rounded-tr-5 rounded-bl-5 bg-neutral-50 block text-center" href="${an(k.url)}" target="_blank" rel="noopener">${an(k.ten)}</a>`).join('')}</div></div>` : ''}</div></div></div></section>`;
}
export function sanPham({ b, c, dau, khac, form }) {
  const a = b.anh_sp?.length ? b.anh_sp : [{ anh: b.anh }];
  const v = (x) => (x.video ? ' has-video' : '');
  return `${duongDan(dau)}<section class="product-detail section-py"><div class="container"><div class="relative wrapper"><div class="grid grid-cols-2 xl:gap-10 gap-6"><div class="col-left xl:-mr-10 lg:col-span-1 col-span-full"><div class="wrapper flex gap-5 sm:flex-row flex-col-reverse">
<div class="thumb w-full sm:max-w-[calc(120/720*100%)] relative"><div class="thumb-wrapper sm:absolute sm:inset-0 sm:[&amp;_&gt;*]:w-full sm:[&amp;_&gt;*]:h-full"><div class="swiper"><div class="swiper-wrapper">${a.map((x) => `<div class="swiper-slide flex items-center group"><div class="img w-full${v(x)}"><a class="[&amp;_img]:object-contain img-ratio border border-neutral-200 rem:rounded-tr-[32px] rem:rounded-bl-[32px] overflow-hidden transition-all duration-500 group-[.swiper-slide-thumb-active]:border-primary-700 sm:group-[.swiper-slide-thumb-active]:border-4">${hinh(x.anh, b.tieu_de)}</a></div></div>`).join('')}</div></div></div></div>
<div class="main w-full sm:max-w-[calc(580/720*100%)] relative"><div class="swiper"><div class="swiper-wrapper">${a.map((x) => `<div class="swiper-slide border border-neutral-200 flex items-center rem:rounded-tr-[96px] rem:rounded-bl-[96px] overflow-hidden"><div class="img w-full${v(x)}"><a class="img-ratio [&amp;_img]:object-contain"${x.video ? ` data-fancybox href="${an(x.video)}"` : ''}>${hinh(x.anh, b.tieu_de)}</a></div></div>`).join('')}</div></div><div class="wrap-button-slide"><div class="btn btn-prev btn-sw-1 leaf"></div><div class="btn btn-next btn-sw-1 leaf"></div></div></div></div></div>
<div class="col-right xl:pl-20 lg:col-span-1 col-span-full"><div class="share xl:absolute xl:-left-20 xl:h-full"><div class="share-wrapper xl:sticky top-28"><a id="facebook-share" class="${NUT}"><i class="fa-brands fa-facebook-f"></i></a></div></div><h1 class="title text-40 font-bold">${an(b.tieu_de)}</h1><div class="description mt-5">${b.noi_dung || ''}</div>
<div class="xl:mt-10 mt-6 w-fit"><a class="btn-primary btn undefined" data-fancybox="" data-popup="popup-form" data-src="#popup-form"><span>${c.lien_he}</span></a></div><div class="hidden"><div id="popup-form" data-san-pham="${an(b.tieu_de)}">${form}</div></div></div></div></div></div></section>
${khac.length ? `<section class="product-other section-py bg-neutral-50"><div class="container"><div class="title title-64 text-primary-700">${c.sp_khac}</div><div class="wrapper relative xl:mt-10 mt-6"><div class="swiper"><div class="swiper-wrapper">${khac.map((x) => `<div class="swiper-slide">${theSanPham(x)}</div>`).join('')}</div></div><div class="wrap-button-slide"><div class="btn btn-prev btn-sw-1"></div><div class="btn btn-next btn-sw-1"></div></div></div></div></section>` : ''}`;
}
export const timKiem = (c) => `<div class="single-frame"><section class="search-page section"><div class="container max-w-screen-2xl"><h1 class="title-64 text-primary-700 text-center">${c.tim}</h1><div class="search-query mt-5">${c.ket_qua} <span id="tu-tim"></span> "</div><div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 xl:gap-10 gap-6 mt-6" id="ket-qua-tim"></div></div></section></div>`;
export const khongThay = (c) => `<section class="section-py" id="trang-404"><div class="container text-center"><div class="title-64 text-primary-700">404</div><p class="text-xl mt-5">${c.khong_thay}</p><div class="flex-center mt-10"><a class="btn-primary btn" href="{{GOC}}${c.goc}"><span>${c.ve_chu}</span></a></div></div></section>`;
export const slideBanner = (s, c) => `<div class="swiper-slide"><div class="banner-item relative"><div class="img img-ratio ratio:pt-[760_1920]">${hinh(s.anh, s.tieu_de)}</div><div class="container absolute left-1/2 -translate-x-1/2 bottom-0 z-[99] w-full text-center pb-[5%] xl:pb-20"><h2 class="title text-white title-64 fade-in-up">${an(s.tieu_de)}</h2>${s.mo_ta ? `<div class="description lg:text-32 text-center text-white mt-5 rem:max-w-[1100px] w-full mx-auto fade-in-up">${an(s.mo_ta)}</div>` : ''}</div>${s.link ? `<a href="${an(s.link)}" class="absolute inset-0 z-2" aria-label="${an(c.ten)}"></a>` : ''}${s.video ? `<a class="play-btn absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-full z-2 rounded-full" data-fancybox href="${an(s.video)}"><i class="fa-light fa-play"></i></a>` : ''}</div></div>`;
export const slideTin = (b) => `<div class="swiper-slide"><div class="item-news-vertical"><div class="img zoom-img rem:rounded-tr-[64px] overflow-hidden transition-all duration-300"><a class="img-ratio ratio:pt-[320_440] [&amp;_img]:rem:rounded-tr-[64px]" href="${url(b.duong_dan)}">${hinh(b.anh, b.tieu_de)}</a></div><div class="content bg-white p-8 shape-left z-2 relative !rounded-tr-[0px] transition-all duration-300"><h3 class="title text-24px font-bold"><a href="${url(b.duong_dan)}">${an(b.tieu_de)}</a></h3><date class="text-base text-neutral-500 mt-2 block">${ngay(b.ngay)}</date><div class="desc mt-4 text-lg text-neutral-950 line-clamp-3">${an(b.tom_tat)}</div></div></div></div>`;
