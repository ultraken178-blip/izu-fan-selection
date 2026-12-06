/* しずおか作り手市場 — 柄・一覧・商品・作り手・カート・カード決済 */
(function () {
  'use strict';
  // 決済と申し込みの受け口（Google Apps Script）
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbxg6iNWFrZCdZdwyvbJ46pFObkCMlNFdLEjkuC2Zvzq2sGRwvyRjoOYv5K5_EEY5Y0f7g/exec';

  var C = window.CATALOG || { products: [], makers: [], regions: {}, groups: {}, categories: [], shipping: { base: 0, cool: 0, freeOver: 0 } };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var yen = function (n) { return Number(n).toLocaleString('ja-JP'); };
  var maker = function (id) { return C.makers.find(function (m) { return m.id === id; }); };
  var product = function (id) { return C.products.find(function (p) { return p.id === id; }); };
  var param = function (k) { return new URLSearchParams(location.search).get(k); };
  var href = function (page, id) { return page + '.html?id=' + encodeURIComponent(id); };
  document.documentElement.classList.add('js');

  /* ---------- 和柄（SVGで描く） ---------- */
  var TONES = {
    ai: ['#2B4560', '#7891AA'], shu: ['#A8432F', '#D8876F'], matcha: ['#5F6A40', '#99A271'],
    kinari: ['#E9DFCC', '#CDBC9C'], sumi: ['#2E2824', '#544A42'], cha: ['#7A5A3E', '#AA8A6C']
  };
  function svg(w, h, body) { return 'url("data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + body + '</svg>') + '")'; }
  var PATTERNS = {
    seigaiha: function (fg, bg) {
      var pts = [[20, -10], [0, 0], [40, 0], [20, 10], [0, 20], [40, 20], [20, 30]], b = '';
      pts.forEach(function (p) {
        b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="19.4" fill="' + bg + '" stroke="' + fg + '" stroke-width="1.3"/>';
        [13.8, 8.2].forEach(function (r) { b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="none" stroke="' + fg + '" stroke-width="1.3"/>'; });
      });
      return svg(40, 20, b);
    },
    asanoha: function (fg) {
      var d = 'M-10 17.32H30M0 0H20M0 34.64H20M0 0L10 17.32L0 34.64M20 0L10 17.32L20 34.64M0 0L-10 17.32L0 34.64M20 0L30 17.32L20 34.64' +
        'M0 0L10 5.77M20 0L10 5.77M10 17.32L10 5.77M0 0L0 11.55M10 17.32L0 11.55M-10 17.32L0 11.55M20 0L20 11.55M30 17.32L20 11.55M10 17.32L20 11.55' +
        'M10 17.32L10 28.87M0 34.64L10 28.87M20 34.64L10 28.87M-10 17.32L0 23.09M10 17.32L0 23.09M0 34.64L0 23.09M10 17.32L20 23.09M30 17.32L20 23.09M20 34.64L20 23.09';
      return svg(20, 34.64, '<path d="' + d + '" fill="none" stroke="' + fg + '" stroke-width=".9"/>');
    },
    kikko: function (fg) { return svg(36, 20.78, '<path d="M6 10.39L12 0H24L30 10.39L24 20.78H12ZM0 10.39H6M30 10.39H36" fill="none" stroke="' + fg + '" stroke-width="1.2"/>'); },
    shippo: function (fg) {
      var b = ''; [[0, 0], [20, 0], [0, 20], [20, 20], [10, 10]].forEach(function (p) { b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="10" fill="none" stroke="' + fg + '" stroke-width="1.1"/>'; });
      return svg(20, 20, b);
    },
    ichimatsu: function (fg) { return svg(24, 24, '<path d="M0 0h12v12H0zM12 12h12v12H12z" fill="' + fg + '" fill-opacity=".55"/>'); },
    yagasuri: function (fg) { return svg(24, 32, '<path d="M0 0L12 8V24L0 16ZM24 16L12 24V40L24 32ZM24 -16L12 -8V8L24 0Z" fill="' + fg + '" fill-opacity=".6"/>'); }
  };
  function paint(el) {
    var t = TONES[el.getAttribute('data-tone')] || TONES.ai, p = PATTERNS[el.getAttribute('data-pattern')] || PATTERNS.seigaiha;
    el.style.setProperty('--bg', t[0]);
    el.style.backgroundImage = p(t[1], t[0]);
  }
  function paintAll(root) { $$('[data-pattern]', root).forEach(paint); }
  function fabric(pattern, tone, label) {
    return '<span class="fabric" data-pattern="' + esc(pattern || 'seigaiha') + '" data-tone="' + esc(tone || 'ai') + '" aria-hidden="true">' +
      (label ? '<span class="kanji"><span>' + esc(label) + '</span></span>' : '') + '</span>';
  }
  var CAT_KANJI = { 'たれ・調味料': '味', 'お茶': '茶', '海の幸': '海', 'スイーツ': '菓', '果物・ジュース': '果', '山の幸': '山', '着物リメイク服': '仕立', '和の小物': '小物' };
  function media(p, i) {
    if (p.images && p.images.length) return '<img src="' + esc(p.images[i || 0]) + '" alt="' + esc(p.name) + '" loading="lazy">';
    return fabric(p.pattern, p.tone, CAT_KANJI[p.category] || '品');
  }
  function priceHTML(p) { return typeof p.price === 'number' ? '<div class="price">¥' + yen(p.price) + '<small>' + (p.shipIncluded === true ? '税込・送料込み' : '税込') + '</small></div>' : '<div class="price tbd">価格は準備中</div>'; }
  function beforeImg(p) { return p.before && typeof p.before.image === 'string' ? p.before.image : ''; }
  function face(m) { return m.photo ? '<img src="' + esc(m.photo) + '" alt="" loading="lazy">' : fabric(m.pattern, 'ai', ''); }

  /* ---------- カート（このブラウザに保存） ---------- */
  var KEY = 'smk-cart-v1';
  var limit = function (p) { return Math.max(0, Math.min(20, p.stock == null ? 20 : p.stock)); };
  var cart = {
    read: function () { try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } },
    write: function (o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} badge(); },
    add: function (id, n) { var o = cart.read(), p = product(id); o[id] = Math.min(limit(p), (o[id] || 0) + n); cart.write(o); },
    set: function (id, n) { var o = cart.read(), p = product(id); if (!p || n <= 0) delete o[id]; else o[id] = Math.min(limit(p), n); cart.write(o); },
    clear: function () { cart.write({}); },
    lines: function () {
      var o = cart.read();
      return Object.keys(o).map(function (id) { var p = product(id); return { p: p, n: p ? Math.min(limit(p), o[id]) : 0 }; })
        .filter(function (l) { return l.p && l.p.status === 'on' && l.n > 0; });
    }
  };
  function badge() {
    var n = cart.lines().reduce(function (s, l) { return s + l.n; }, 0);
    $$('[data-cart-count]').forEach(function (el) { el.textContent = n; if (el.classList.contains('cart-count')) el.hidden = !n; });
  }
  function toast(msg) {
    var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2400);
  }
  /* 送料：作り手ごと（サーバー側の計算と同じ決まり） */
  function shipping(lines) {
    var S = C.shipping, by = {};
    lines.forEach(function (l) {
      var b = by[l.p.maker] || (by[l.p.maker] = { sub: 0, cool: false, included: true });
      b.sub += l.p.price * l.n; if (l.p.ship === '冷蔵' || l.p.ship === '冷凍') b.cool = true;
      if (l.p.shipIncluded !== true) b.included = false; // 送料込みの品だけの作り手は送料なし
    });
    var total = 0, n = 0;
    Object.keys(by).forEach(function (k) { n++; var b = by[k]; if (!(b.included || (S.freeOver && b.sub >= S.freeOver))) total += S.base + (b.cool ? S.cool : 0); });
    return { total: total, makers: n };
  }

  /* ---------- 部品 ---------- */
  function card(p) {
    var m = maker(p.maker) || {};
    var badgeHTML = p.status === 'soon' ? '<span class="badge">準備中</span>' : p.status === 'sold' ? '<span class="badge">売り切れ</span>' : p.stock === 1 ? '<span class="badge shu">一点もの</span>' : '';
    var bi = beforeImg(p);
    return '<a class="item-card reveal" href="' + href('item', p.id) + '"><div class="ph">' + media(p) + badgeHTML +
      (bi ? '<span class="before-pip"><img src="' + esc(bi) + '" alt="" loading="lazy"><span>元の着物</span></span>' : '') + '</div>' +
      '<div class="tagrow"><span class="tag">' + esc(p.category) + '</span><span class="tag">' + esc((C.regions[m.region] || {}).name || '') + '</span></div>' +
      '<h3>' + esc(p.name) + '</h3><div class="by">' + esc(m.name) + '</div>' +
      priceHTML(p) + '</a>';
  }
  /* 作り手のバナー（写真の上に、ひとこと・名前・ローマ字を重ねる。クリックで作り手のページへ） */
  function makerLines(m) {
    var k = Array.isArray(m.kicker) ? m.kicker.filter(function (x) { return typeof x === 'string' && x; }) : [];
    if (k.length) return k.slice(0, 2);
    var r = (C.regions[m.region] || {}).name || '';
    return [m.craft, r + (m.city ? '・' + m.city : '')].filter(function (x) { return x; });
  }
  function bannerInner(m, eager) {
    var img = m.cover || m.photo;
    return '<div class="mk-img">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(m.name) + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + '>' : fabric(m.pattern, 'ai', '')) + '</div>' +
      '<div class="mk-txt"><p class="mk-kick">' + makerLines(m).map(esc).join('　') + '</p>' +
      '<' + (eager ? 'h1' : 'h3') + ' class="mk-name">' + esc(m.name) + '</' + (eager ? 'h1' : 'h3') + '>' +
      (m.en ? '<span class="mk-en">' + esc(m.en) + '</span>' : '') + '</div>';
  }
  function makerBanner(m) {
    var n = C.products.filter(function (p) { return p.maker === m.id; }).length;
    return '<a class="mk-card reveal" href="' + href('maker', m.id) + '"><div class="mk-banner">' + bannerInner(m) + '</div>' +
      '<div class="mk-meta"><span>' + esc(m.quote || m.craft || '') + '</span><span class="go">' + (n ? '商品 ' + n + '点　' : '') + 'VIEW →</span></div></a>';
  }
  var SOON = '<p class="empty">ただいま、最初の品々を選んでいます。<br>公開まで今しばらくお待ちください。</p>';
  function itemsHTML(list) { return list.length ? list.map(card).join('') : C.products.length ? '<p class="empty">条件に合う商品が見つかりませんでした。</p>' : SOON; }

  /* ---------- トップ ---------- */
  function initTop() {
    var eat = $('#top-eat'), wear = $('#top-wear');
    if (!C.products.length) {
      // 公開前：品々は「準備中」の一文だけ、作り手の欄は出さない
      if (eat) { var w = eat.closest('.wrap'); w.innerHTML = w.querySelector('.sec-head').outerHTML + '<div class="items">' + SOON + '</div>'; }
      var ms = $('#top-makers'); if (ms) ms.closest('section').hidden = true;
      return;
    }
    var pick = function (g) { return C.products.filter(function (p) { return p.group === g && p.status !== 'sold'; }).slice(0, 3); };
    [[eat, 'eat'], [wear, 'wear']].forEach(function (x) {
      if (!x[0]) return;
      var list = pick(x[1]);
      x[0].innerHTML = list.length ? list.map(card).join('') : '<p class="empty">' + C.groups[x[1]].name + '品は、ただいま準備中です。</p>';
      var more = x[0].parentNode.querySelector('.more'); if (more) more.hidden = !list.length;
    });
    var mk = $('#top-makers'); if (mk) mk.innerHTML = C.makers.slice(0, 6).map(makerBanner).join('');
  }

  /* ---------- 商品一覧 ---------- */
  function initShop() {
    var grid = $('#shop-grid'); if (!grid) return;
    if (!C.products.length) { ['.toolbar', '#f-group', '#f-cat', '#f-region', '#result-note'].forEach(function (q) { var e = $(q); if (e) e.hidden = true; }); grid.innerHTML = SOON; return; }
    var state = { q: '', group: param('group') || '', cat: param('cat') || '', region: param('region') || '', sort: 'pick' };
    function chips(el, label, items, key) {
      el.innerHTML = '<span class="lbl">' + label + '</span>' + [['', 'すべて']].concat(items).map(function (x) {
        return '<button type="button" class="chip" data-k="' + key + '" data-v="' + esc(x[0]) + '" aria-pressed="' + (state[key] === x[0]) + '">' + esc(x[1]) + '</button>';
      }).join('');
    }
    function drawChips() {
      chips($('#f-group'), 'GENRE', Object.keys(C.groups).map(function (k) { return [k, C.groups[k].name]; }), 'group');
      var cats = C.categories.filter(function (c) { return C.products.some(function (p) { return p.category === c && (!state.group || p.group === state.group); }); });
      if (state.cat && cats.indexOf(state.cat) < 0) state.cat = '';
      chips($('#f-cat'), 'CATEGORY', cats.map(function (c) { return [c, c]; }), 'cat');
      chips($('#f-region'), 'AREA', Object.keys(C.regions).map(function (k) { return [k, C.regions[k].name]; }), 'region');
    }
    function render() {
      var q = state.q.trim().toLowerCase();
      var list = C.products.filter(function (p) {
        var m = maker(p.maker) || {};
        if (state.group && p.group !== state.group) return false;
        if (state.cat && p.category !== state.cat) return false;
        if (state.region && m.region !== state.region) return false;
        if (q && (p.name + p.catch + p.category + m.name + m.city + (C.regions[m.region] || {}).name).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      var rank = function (p) { return p.status === 'on' ? 0 : 1; };
      list.sort(function (a, b) {
        var pa = typeof a.price === 'number' ? a.price : Infinity, pb = typeof b.price === 'number' ? b.price : Infinity;
        if (state.sort === 'low') return pa === pb ? 0 : pa < pb ? -1 : 1;
        if (state.sort === 'high') return pa === pb ? 0 : pa > pb ? -1 : 1;
        return rank(a) - rank(b);
      });
      grid.innerHTML = itemsHTML(list);
      paintAll(grid); reveal(grid);
      var label = [state.group && C.groups[state.group].name, state.cat, state.region && C.regions[state.region].name, state.q && '「' + state.q + '」'].filter(Boolean).join(' × ');
      $('#result-note').textContent = (label ? label + '　' : '') + list.length + '点';
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state[b.dataset.k] = b.dataset.v;
      drawChips(); render();
      var u = new URLSearchParams(); ['group', 'cat', 'region'].forEach(function (k) { if (state[k]) u.set(k, state[k]); });
      history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
    });
    $('#q').addEventListener('input', function (e) { state.q = e.target.value; render(); });
    $('#sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
    drawChips(); render();
  }

  /* ---------- 作り手一覧 ---------- */
  function initMakers() { var el = $('#makers-grid'); if (el) el.innerHTML = C.makers.length ? C.makers.map(makerBanner).join('') : '<p class="empty">作り手のご紹介は、公開まで今しばらくお待ちください。</p>'; }

  /* ---------- 商品ページ ---------- */
  function initItem() {
    var root = $('#item'); if (!root) return;
    var p = product(param('id'));
    if (!p) { root.innerHTML = '<p class="empty">商品が見つかりませんでした。<br><a href="shop.html">商品一覧へ</a></p>'; return; }
    var m = maker(p.maker) || {}, n = 1, imgs = p.images || [], max = limit(p);
    document.title = p.name + '｜しずおか作り手市場';
    $('#crumb-name').textContent = p.name;
    var buy;
    if (p.status === 'on' && max > 0) {
      buy = '<div class="buy-row"><div class="qty" aria-label="数量"><button type="button" data-d="-1" aria-label="1つ減らす" disabled>−</button><output id="n">1</output><button type="button" data-d="1" aria-label="1つ増やす"' + (max <= 1 ? ' disabled' : '') + '>＋</button></div>' +
        '<button type="button" class="btn btn-solid" id="add">カートに入れる</button></div>' +
        '<p class="added" id="added" hidden></p><a class="note" href="cart.html">カートを見る（<span data-cart-count>0</span>点）</a>';
    } else {
      buy = '<p class="msg">' + (p.status === 'sold' ? 'この商品は売り切れました。' : 'この商品はただいま準備中です。販売開始までお待ちください。') + '</p>';
    }
    root.innerHTML =
      '<div class="gallery"><div class="main" id="main-img">' + media(p) + '</div>' +
      (imgs.length > 1 ? '<div class="thumbs">' + imgs.map(function (s, i) { return '<button type="button" data-i="' + i + '" aria-current="' + (i === 0) + '" aria-label="画像' + (i + 1) + '"><img src="' + esc(s) + '" alt=""></button>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="buy"><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="tag">' + esc(p.category) + '</span><span class="tag">' + esc((C.regions[m.region] || {}).name) + '・' + esc(m.city) + '</span>' + (p.stock === 1 ? '<span class="tag" style="color:var(--shu);border-color:var(--shu)">一点もの</span>' : '') + '</div>' +
      '<h1>' + esc(p.name) + '</h1><p class="catch">' + esc(p.catch) + '</p>' +
      priceHTML(p) +
      '<dl class="specs"><dt>内容</dt><dd>' + esc(p.unit) + '</dd><dt>お届け</dt><dd>' + esc(p.ship) + '便／作り手から直接お届けします</dd><dt>送料</dt><dd>' + (p.shipIncluded === true ? '送料込みの価格です。この作り手の送料込みの品だけのご注文なら、送料はかかりません。' : esc(C.shipping.note)) + '</dd><dt>作り手</dt><dd><a href="' + href('maker', m.id) + '">' + esc(m.name) + '</a></dd></dl>' +
      buy + '<p class="note" style="margin-top:18px">' + esc(p.detail) + '</p></div>' +
      (beforeImg(p) ? '<section class="ba"><span class="eyebrow">BEFORE / AFTER</span><h2>この着物から、仕立て直しました</h2>' +
        '<div class="ba-row"><figure><img src="' + esc(beforeImg(p)) + '" alt="仕立て直す前の' + esc(p.before.label || '着物') + '" loading="lazy"><figcaption><b>BEFORE</b>' + esc(p.before.label || 'もとの着物') + '</figcaption></figure>' +
        '<span class="ba-arrow" aria-hidden="true">→</span>' +
        '<figure><img src="' + esc(imgs[0] || '') + '" alt="' + esc(p.name) + '" loading="lazy"><figcaption><b>AFTER</b>' + esc(p.name) + '</figcaption></figure></div>' +
        '<p class="note">一着の着物をほどき、柄の位置を見極めて仕立て直しています。同じものは、ふたつとありません。</p></section>' : '') +
      '<section class="maker-box"><div class="face">' + face(m) + '</div><div><span class="eyebrow">MAKER</span><h2>' + esc(m.name) + '</h2>' +
      '<p>' + esc(m.story) + '</p><a class="btn" href="' + href('maker', m.id) + '">作り手のページへ</a></div><p class="q">' + esc(m.quote) + '</p></section>';
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.d) {
        n = Math.max(1, Math.min(max, n + Number(t.dataset.d))); $('#n').textContent = n;
        $$('.qty button', root).forEach(function (b) { b.disabled = (b.dataset.d === '1' && n >= max) || (b.dataset.d === '-1' && n <= 1); });
      }
      if (t.dataset.i) {
        $('#main-img').innerHTML = '<img src="' + esc(imgs[t.dataset.i]) + '" alt="' + esc(p.name) + '">';
        $$('.thumbs button', root).forEach(function (b) { b.setAttribute('aria-current', String(b === t)); });
      }
      if (t.id === 'add') {
        var before = cart.read()[p.id] || 0; cart.add(p.id, n);
        var now = cart.read()[p.id] || 0, a = $('#added'); a.hidden = false;
        a.textContent = now > before ? 'カートに入れました（この商品は' + now + '点）。' : 'この商品は' + max + '点までです。すでにカートに入っています。';
        toast(now > before ? 'カートに入れました' : 'すでにカートに入っています');
      }
    });
    var more = C.products.filter(function (x) { return x.maker === m.id && x.id !== p.id; });
    if (!more.length) more = C.products.filter(function (x) { return x.group === p.group && x.id !== p.id; }).slice(0, 3);
    var rel = $('#related');
    if (rel && more.length) rel.innerHTML = '<div class="cat-title"><h3>あわせて見たい</h3><span class="en">YOU MAY ALSO LIKE</span></div><div class="items">' + more.slice(0, 3).map(card).join('') + '</div>';
  }

  /* ---------- 作り手ページ（ブランドヒストリー・想い・品） ---------- */
  function paras(t) { return String(t || '').split(/\n+/).filter(function (x) { return x.trim(); }).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join(''); }
  function mkHead(en, ja) { return '<div class="mk-head"><span class="en">' + en + '</span><h2>' + ja + '</h2></div>'; }
  function initMaker() {
    var root = $('#maker'); if (!root) return;
    var m = maker(param('id'));
    if (!m) { root.innerHTML = '<p class="empty">作り手が見つかりませんでした。<br><a href="makers.html">作り手一覧へ</a></p>'; return; }
    document.title = m.name + '｜しずおか作り手市場';
    $('#crumb-name').textContent = m.name;
    var items = C.products.filter(function (p) { return p.maker === m.id; });
    var region = (C.regions[m.region] || {}).name || '';
    // ブランドヒストリー：年表（[{year, text}]）か文章。なければ紹介文（story）
    var hrows = Array.isArray(m.history) ? m.history.filter(function (h) { return h && typeof h === 'object' && (h.year || h.text); }) : [];
    var hist = hrows.length
      ? '<ol class="mk-history">' + hrows.map(function (h) { return '<li><b>' + esc(h.year) + '</b><div>' + paras(h.text) + '</div></li>'; }).join('') + '</ol>'
      : '<div class="mk-prose">' + paras(typeof m.history === 'string' && m.history ? m.history : m.story) + '</div>';
    var thoughts = typeof m.thoughts === 'string' && m.thoughts ? '<div class="mk-prose">' + paras(m.thoughts) + '</div>' : ((hrows.length || typeof m.history === 'string' && m.history) && m.story ? '<div class="mk-prose">' + paras(m.story) + '</div>' : '');
    var others = C.makers.filter(function (x) { return x.id !== m.id; }).slice(0, 2);
    root.innerHTML =
      '<section class="mk-hero"><div class="mk-banner">' + bannerInner(m, true) + '</div></section>' +
      '<div class="mk-tags"><span class="tag">' + esc(m.craft) + '</span>' + (region ? '<span class="tag">' + esc(region) + (m.city ? '・' + esc(m.city) : '') + '</span>' : '') +
        (m.since ? '<span class="tag">' + esc(m.since) + '年から</span>' : '') +
        (/^[A-Za-z0-9._]{1,30}$/.test(m.instagram || '') ? '<a class="maker-ig" href="https://www.instagram.com/' + m.instagram + '/" target="_blank" rel="noopener">Instagram　@' + esc(m.instagram) + ' →</a>' : '') + '</div>' +
      '<section class="mk-sec reveal">' + mkHead('BRAND HISTORY', 'ブランドヒストリー') + hist + '</section>' +
      (m.quote || thoughts ? '<section class="mk-sec mk-thoughts reveal">' + mkHead('THOUGHTS', '想い') + (m.quote ? '<blockquote>' + esc(m.quote) + '</blockquote>' : '') + thoughts + '</section>' : '') +
      '<section class="mk-sec" id="items">' + mkHead('ITEMS', esc(m.name) + 'の品') +
        (items.length ? '<div class="items">' + items.map(function (p) {
          var can = p.status === 'on' && limit(p) > 0;
          return '<div class="mk-item">' + card(p) + (can ? '<button type="button" class="btn mk-add" data-add="' + esc(p.id) + '">カートに入れる</button>' : '') + '</div>';
        }).join('') + '</div>' : '<p class="empty">品は、ただいま準備中です。</p>') + '</section>' +
      (others.length ? '<section class="mk-sec">' + mkHead('OTHER MAKERS', 'ほかの作り手') + '<div class="makers mk-grid">' + others.map(makerBanner).join('') + '</div>' +
        '<div class="more"><a class="btn" href="makers.html">作り手をすべて見る</a></div></section>' : '');
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-add]'); if (!t) return;
      var p = product(t.dataset.add); if (!p) return;
      var before = cart.read()[p.id] || 0; cart.add(p.id, 1);
      toast((cart.read()[p.id] || 0) > before ? 'カートに入れました' : 'この商品は' + limit(p) + '点までです');
    });
  }

  /* ---------- カート ---------- */
  function initCart() {
    var root = $('#cart'); if (!root) return;
    if (param('canceled')) setTimeout(function () { toast('お支払いは完了していません'); }, 300);
    function render(msg) {
      var lines = cart.lines();
      if (!lines.length) { root.innerHTML = '<p class="empty" style="grid-column:1/-1">カートは空です。<br><br><a class="btn" href="shop.html">商品を見る</a></p>'; return; }
      var sub = lines.reduce(function (s, l) { return s + l.p.price * l.n; }, 0), sh = shipping(lines);
      root.innerHTML = '<div class="cart-list">' + lines.map(function (l) {
        var m = maker(l.p.maker) || {}, max = limit(l.p);
        return '<div class="line" data-id="' + esc(l.p.id) + '"><a class="thumb" href="' + href('item', l.p.id) + '">' + media(l.p) + '</a>' +
          '<div><h3>' + esc(l.p.name) + '</h3><div class="by">' + esc(m.name) + '・' + esc(l.p.ship) + '便</div><div class="sub">¥' + yen(l.p.price * l.n) + '</div>' +
          '<button type="button" class="remove" data-rm>削除</button></div>' +
          '<div class="qty"><button type="button" data-d="-1" aria-label="1つ減らす"' + (l.n <= 1 ? ' disabled' : '') + '>−</button><output>' + l.n + '</output><button type="button" data-d="1" aria-label="1つ増やす"' + (l.n >= max ? ' disabled' : '') + '>＋</button></div></div>';
      }).join('') + '</div>' +
        '<aside class="summary"><h2>ご注文内容</h2>' +
        '<div class="row"><span>商品の合計</span><span>¥' + yen(sub) + '</span></div>' +
        '<div class="row"><span>送料（作り手' + sh.makers + '件から発送）</span><span>' + (sh.total ? '¥' + yen(sh.total) : '無料') + '</span></div>' +
        '<div class="row total"><span>お支払い合計（税込）</span><b>¥' + yen(sub + sh.total) + '</b></div>' +
        '<button type="button" class="btn btn-shu block" id="checkout">カードでお支払いへ進む</button>' +
        (msg ? '<p class="msg" role="alert">' + esc(msg) + '</p>' : '') +
        '<p class="note" style="margin-top:12px">お届け先とカード番号は、次の画面（決済サービスStripeの画面）で入力します。カード番号は当店には届きません。<br>ご注文の時点では請求されません。作り手が2日以内にご注文を確かめ、お受けできた品の分だけを請求します。</p>' +
        '<div class="cards"><span>VISA</span><span>Mastercard</span><span>JCB</span><span>AMEX</span><span>Apple Pay</span><span>Google Pay</span></div>' +
        '<p class="note" style="margin-top:12px">' + esc(C.shipping.note) + '</p></aside>';
      paintAll(root);
    }
    var busy = false;
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.id === 'checkout') { checkout(t); return; }
      var line = e.target.closest('.line'); if (!line || busy) return;
      var id = line.dataset.id, cur = cart.read()[id] || 0;
      if (t.hasAttribute('data-rm')) cart.set(id, 0); else if (t.dataset.d) cart.set(id, Math.max(1, cur + Number(t.dataset.d)));
      render();
    });
    function checkout(btn) {
      if (busy) return; busy = true;
      btn.disabled = true; btn.textContent = '決済画面を準備しています…';
      var items = cart.lines().map(function (l) { return { id: l.p.id, n: l.n }; });
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'checkout', items: items }) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j.ok && j.url && /^https:\/\/checkout\.stripe\.com\//.test(j.url)) { location.href = j.url; return; }
          var er = new Error(j.shop ? (j.error || 'お支払いの画面を開けませんでした。') : 'カード決済はただいま準備中です。もうしばらくお待ちください。'); er.user = true; throw er;
        })
        .catch(function (err) {
          busy = false;
          render(err && err.user ? err.message : '通信できませんでした。時間をおいて、もう一度お試しください。');
        });
    }
    window.addEventListener('pageshow', function (e) { if (e.persisted) { busy = false; render(); } });
    render();
  }

  /* ---------- ご注文完了 ---------- */
  function initThanks() {
    var root = $('#thanks'); if (!root) return;
    var sid = param('session_id');
    var fallback = 'ご注文を受け付けていれば、確認のメールが届きます。ご不明な点はお問い合わせください。';
    if (!sid || !/^cs_[A-Za-z0-9_]+$/.test(sid)) { root.innerHTML = '<p class="msg">ご注文の情報が見つかりませんでした。' + fallback + '</p>'; return; }
    root.innerHTML = '<p class="note">ご注文を確認しています…</p>';
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'confirm', session_id: sid }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.ok) { var er = new Error(j.shop ? (j.error || '') : ''); er.user = true; throw er; }
        // 同じ完了ページを開き直しても、あとから入れた商品は消さない
        var done = []; try { done = JSON.parse(localStorage.getItem('smk-done') || '[]'); } catch (e) {}
        if (done.indexOf(sid) < 0) { cart.clear(); done.push(sid); try { localStorage.setItem('smk-done', JSON.stringify(done.slice(-20))); } catch (e) {} }
        var o = j.order || {};
        root.innerHTML = '<p class="msg ok">ご注文を受け付けました。ご注文番号：' + esc(o.number || '') + '</p>' +
          '<table><tbody>' + (o.items || []).map(function (i) { return '<tr><th>' + esc(i.name) + '</th><td>' + esc(i.n) + '点　¥' + yen(i.amount) + '</td></tr>'; }).join('') +
          '<tr><th>送料</th><td>¥' + yen(o.shipping || 0) + '</td></tr><tr><th>お支払い予定の合計</th><td><b>¥' + yen(o.total || 0) + '</b></td></tr></tbody></table>' +
          '<p><b>まだ請求はしていません。</b>いまはカードの枠を一時的に押さえているだけです。それぞれの作り手が2日以内にご注文を確かめ、お受けできた品の分だけを請求して、ご入力のメールアドレスにお知らせします。</p>' +
          '<p>確定した品は、作り手から直接発送します（作り手ごとに別々に届きます）。発送したら、追跡番号をメールでお知らせします。</p>';
      })
      .catch(function (err) {
        root.innerHTML = '<p class="msg">' + esc(err && err.user && err.message ? err.message : 'ご注文の確認ができませんでした。') + fallback + '</p>';
      });
  }

  /* ---------- 共通：メニュー・ふわっと表示 ---------- */
  function initMenu() {
    var btn = $('.menu-btn'), hdr = $('.site-header'); if (!btn) return;
    btn.addEventListener('click', function () {
      document.documentElement.style.setProperty('--hdr', hdr.getBoundingClientRect().bottom + 'px');
      var open = document.body.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    $$('.menu-panel a').forEach(function (a) { a.addEventListener('click', function () { document.body.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); }); });
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  var still = /[?&]shot(=|&|$)/.test(location.search);
  function reveal(root) { $$('.reveal:not(.on)', root).forEach(function (el) { if (io && !still) io.observe(el); else el.classList.add('on'); }); }

  document.addEventListener('DOMContentLoaded', function () {
    initTop(); initShop(); initMakers(); initItem(); initMaker(); initCart(); initThanks(); initMenu();
    paintAll(document); badge(); reveal(document);
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  });
  window.SMK = { paintAll: paintAll };
})();
