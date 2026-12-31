/* Phần thay cho WordPress: gửi biểu mẫu, tìm kiếm, chia sẻ, bài mới đăng chưa kịp dựng trang tĩnh */
(function () {
  var V = window.VRG || {}, EN = V.l === 'en';
  var C = EN ? { ok: 'Thank you for your message. It has been sent.', loi: 'There was an error trying to send your message. Please try again later.', email: 'Please enter a valid email address.' }
    : { ok: 'Xin cảm ơn, biểu mẫu đã được gửi thành công.', loi: 'Có lỗi xảy ra trong quá trình gửi. Xin vui lòng thử lại sau.', email: 'Vui lòng nhập địa chỉ email hợp lệ.' };
  function an(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML.replace(/"/g, '&quot;'); }
  // Tìm kiếm: hai ô ở đầu trang chuyển sang trang kết quả
  document.querySelectorAll('form.news-search-box,form.productsearchbox').forEach(function (f) { f.setAttribute('action', V.goc + (EN ? '/en/search/' : '/tim-kiem/')); });
  var o = document.getElementById('ket-qua-tim');
  if (o) {
    var bo = function (s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
    var tu = (new URLSearchParams(location.search).get('s') || '').trim(); document.getElementById('tu-tim').textContent = tu;
    if (tu) fetch(V.goc + '/tim_' + (EN ? 'en' : 'vi') + '.json').then(function (r) { return r.json(); }).then(function (ds) {
      var w = bo(tu).split(/\s+/), k = ds.map(function (b) { var t = bo(b.t), s = bo(b.s); if (!w.every(function (x) { return t.indexOf(x) >= 0 || s.indexOf(x) >= 0; })) return null; return { b: b, d: w.filter(function (x) { return t.indexOf(x) >= 0; }).length }; })
        .filter(Boolean).sort(function (a, b) { return b.d - a.d; }).slice(0, 60);
      o.innerHTML = k.map(function (x) { var b = x.b, u = V.goc + b.u; return '<div class="bn bn-small group relative flex flex-col h-full"><div class="img"><a href="' + an(u) + '" class="img-ratio ratio:pt-[320_440] rem:rounded-tr-[64px]">' + (b.a ? '<img src="' + an(V.tep + '/' + b.a) + '" alt="" loading="lazy">' : '') + '</a></div><div class="content p-5 sm:p-6 md:p-8 shadow-drop-light rem:rounded-bl-[64px] flex-1 flex flex-col"><a href="' + an(u) + '" class="title md:text-24px font-bold text-neutral-950 flex-1"><span class="line-clamp-2">' + an(b.t) + '</span></a><time class="text-base block text-neutral-500 mt-2">' + b.n + '</time></div></div>'; }).join('')
        || '<p class="col-span-full text-center">' + (EN ? 'No results.' : 'Không có kết quả.') + '</p>';
    });
  }
  // Chia sẻ
  var u = encodeURIComponent(location.href), t = encodeURIComponent(document.title);
  [['facebook-share', 'https://www.facebook.com/sharer/sharer.php?u=' + u], ['linkedin-share', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u], ['twitter-share', 'https://twitter.com/share?text=' + t + '&url=' + u]].forEach(function (x) {
    var e = document.getElementById(x[0]); if (e) { e.style.cursor = 'pointer'; e.addEventListener('click', function (ev) { ev.preventDefault(); window.open(x[1], '_blank', 'width=600,height=400'); }); } });
  // Biểu mẫu liên hệ
  var pop = document.querySelector('#popup-form[data-san-pham]');
  if (pop) pop.querySelectorAll('.form-product-name input').forEach(function (i) { i.value = pop.dataset.sanPham; i.readOnly = true; });
  document.querySelectorAll('form.wpcf7-form').forEach(function (f) {
    var ra = f.querySelector('.wpcf7-response-output'); if (!ra) { ra = document.createElement('div'); ra.className = 'wpcf7-response-output'; f.appendChild(ra); }
    function bao(s, lop) { ra.textContent = s; ra.removeAttribute('aria-hidden'); ra.setAttribute('role', 'status'); f.classList.remove('init', 'sent', 'invalid', 'failed', 'dang-gui'); f.classList.add(lop); }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var d = {}; new FormData(f).forEach(function (v, k) { if (typeof v === 'string') d[k] = v.trim(); });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '')) return bao(C.email, 'invalid');
      if (!V.api) return bao(C.loi, 'failed');
      d.trang = location.pathname; d.lang = V.l; bao('…', 'dang-gui');
      fetch(V.api + '/api/lien-he', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) }).then(function (r) { if (!r.ok) throw 0; f.reset(); if (pop) pop.querySelectorAll('.form-product-name input').forEach(function (i) { i.value = pop.dataset.sanPham; }); bao(C.ok, 'sent'); }).catch(function () { bao(C.loi, 'failed'); });
    });
  });
  // Bài vừa đăng, trang tĩnh chưa dựng kịp: lấy thẳng từ máy chủ
  var k = document.getElementById('trang-404');
  if (k && V.api) { var p = location.pathname.slice(V.goc.length); fetch(V.api + '/api/bai?duong_dan=' + encodeURIComponent(p)).then(function (r) { return r.ok ? r.json() : null; }).then(function (b) {
    if (!b) return; document.title = b.tieu_de; var th = function (s) { return (s || '').split('{{TEP}}').join(V.tep_api).split('{{GOC}}').join(V.goc); };
    k.outerHTML = '<section class="news-detail section-py"><div class="container"><h1 class="title font-bold text-black text-40">' + an(b.tieu_de) + '</h1><div class="article-content [&_*+*]:mt-5 mt-5 text-xl"><article>' + th(b.noi_dung) + '</article></div>' + (b.bo_anh && b.bo_anh.length ? '<div class="kem-theo"><div class="kem-anh">' + b.bo_anh.map(function (f) { return '<a class="img-ratio ratio:pt-[320_440]" target="_blank" href="' + an(V.tep_api + '/' + f) + '"><img src="' + an(V.tep_api + '/' + f) + '" alt=""></a>'; }).join('') + '</div></div>' : '') + (b.tep ? '<p class="kem-theo"><a class="btn-primary btn w-fit" target="_blank" rel="noopener" href="' + an(V.tep_api + '/' + b.tep) + '"><span>' + (EN ? 'Download' : 'Tải tài liệu') + '</span></a></p>' : '') + '</div></section>'; }).catch(function () {}); }
})();
