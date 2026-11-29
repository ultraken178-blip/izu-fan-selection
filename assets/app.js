/* しずおか作り手市場 — 一覧・商品・作り手・カート */
(function () {
  'use strict';
  var C = window.CATALOG;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var yen = function (n) { return n.toLocaleString('ja-JP'); };
  var makerOf = function (p) { return C.makers.find(function (m) { return m.id === p.maker; }); };
  var product = function (id) { return C.products.find(function (p) { return p.id === id; }); };
  var param = function (k) { return new URLSearchParams(location.search).get(k); };
  var REGION_COLOR = { izu: ['var(--izu)', 'var(--sea-soft)'], suruga: ['var(--suruga)', 'var(--tea-soft)'], totomi: ['var(--totomi)', 'var(--mikan-soft)'] };
  var CAT_CHAR = { 'スイーツ': '菓', 'お茶': '茶', '海の幸': '海', '果物・ジュース': '果', '山の幸': '山' };

  /* ---------- cart (このブラウザに保存) ---------- */
  var KEY = 'smk-cart-v1';
  var cart = {
    read: function () { try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } },
    write: function (o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} badge(); },
    add: function (id, n) { var o = cart.read(); o[id] = Math.min(20, (o[id] || 0) + n); cart.write(o); },
    set: function (id, n) { var o = cart.read(); if (n <= 0) delete o[id]; else o[id] = Math.min(20, n); cart.write(o); },
    lines: function () {
      var o = cart.read();
      return Object.keys(o).map(function (id) { return { p: product(id), n: o[id] }; })
        .filter(function (l) { return l.p && l.p.status === 'on' && l.n > 0; });
    }
  };
  function badge() {
    var n = cart.lines().reduce(function (s, l) { return s + l.n; }, 0);
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = n; });
  }
  function toast(msg) {
    var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2200);
  }

  /* ---------- parts ---------- */
  function cover(p, big) {
    var m = makerOf(p), c = REGION_COLOR[m.region];
    if (p.images && p.images.length) return '<img src="' + esc(p.images[0]) + '" alt="' + esc(p.name) + '" loading="lazy">';
    return '<div class="tile" style="--c:' + c[0] + ';--s:' + c[1] + (big ? ';font-size:120px' : '') + '" aria-hidden="true">' + (CAT_CHAR[p.category] || '品') + '</div>';
  }
  function avatar(m) {
    var c = REGION_COLOR[m.region];
    return '<div class="avatar" style="--c:' + c[0] + ';--s:' + c[1] + '">' + (m.photo ? '<img src="' + esc(m.photo) + '" alt="">' : esc(m.name.replace(/^.*の/, '').slice(0, 1))) + '</div>';
  }
  function regionTag(m) {
    return '<span class="tag"><span class="dot" style="--c:' + REGION_COLOR[m.region][0] + '"></span>' + esc(C.regions[m.region].name) + '・' + esc(m.city) + '</span>';
  }
  function card(p) {
    var m = makerOf(p);
    return '<article class="card">' +
      '<a class="cover" href="item.html?id=' + esc(p.id) + '">' + cover(p) + (p.status === 'soon' ? '<span class="badge">準備中</span>' : '') + '</a>' +
      '<div class="card-body">' + regionTag(m) +
      '<h3><a href="item.html?id=' + esc(p.id) + '">' + esc(p.name) + '</a></h3>' +
      '<div class="maker-line">作り手：<a href="maker.html?id=' + esc(m.id) + '">' + esc(m.name) + '</a></div>' +
      '<div class="price">' + yen(p.price) + '<small>円（税込）</small></div></div></article>';
  }
  function makerCard(m) {
    var n = C.products.filter(function (p) { return p.maker === m.id; }).length;
    return '<a class="maker-card" href="maker.html?id=' + esc(m.id) + '"><div class="maker-top">' + avatar(m) +
      '<div><b>' + esc(m.name) + '</b><span>' + esc(m.craft) + '・' + esc(C.regions[m.region].name) + '・' + esc(m.city) + '</span></div></div>' +
      '<p class="quote">' + esc(m.quote) + '</p><span class="maker-line">商品 ' + n + '点 →</span></a>';
  }

  /* ---------- top page ---------- */
  function initTop() {
    var grid = $('#grid'); if (!grid) return;
    var state = { q: '', region: '', cat: '', sort: 'pick' };
    var chips = $('#chips');
    chips.innerHTML = ['すべて'].concat(C.categories).map(function (c, i) {
      return '<button type="button" class="chip" data-cat="' + (i ? esc(c) : '') + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(c) + '</button>';
    }).join('');
    var regions = $('#regions');
    regions.innerHTML = Object.keys(C.regions).map(function (k) {
      return '<button type="button" class="region-card" data-region="' + k + '" aria-pressed="false" style="--c:' + REGION_COLOR[k][0] + '"><b>' + esc(C.regions[k].name) + '</b><span>' + esc(C.regions[k].area) + '</span></button>';
    }).join('');
    function render() {
      var q = state.q.trim().toLowerCase();
      var list = C.products.filter(function (p) {
        var m = makerOf(p);
        if (state.region && m.region !== state.region) return false;
        if (state.cat && p.category !== state.cat) return false;
        if (q && (p.name + p.catch + p.category + m.name + m.city + C.regions[m.region].name).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      if (state.sort === 'low') list.sort(function (a, b) { return a.price - b.price; });
      if (state.sort === 'high') list.sort(function (a, b) { return b.price - a.price; });
      if (state.sort === 'pick') list.sort(function (a, b) { return (a.status === 'soon') - (b.status === 'soon'); });
      grid.innerHTML = list.length ? list.map(card).join('') : '<p class="empty">条件に合う商品が見つかりませんでした。絞り込みを外してみてください。</p>';
      var label = [state.region && C.regions[state.region].name, state.cat, state.q && '「' + state.q + '」'].filter(Boolean).join(' × ');
      $('#result-note').textContent = (label ? label + '：' : '') + list.length + '件';
    }
    $('#q').addEventListener('input', function (e) { state.q = e.target.value; render(); });
    $('#sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.cat = b.dataset.cat;
      chips.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      render();
    });
    regions.addEventListener('click', function (e) {
      var b = e.target.closest('.region-card'); if (!b) return;
      state.region = state.region === b.dataset.region ? '' : b.dataset.region;
      regions.querySelectorAll('.region-card').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.region === state.region)); });
      render();
      $('#products').scrollIntoView({ block: 'start' });
    });
    render();
    $('#makers').innerHTML = C.makers.map(makerCard).join('');
  }

  /* ---------- item page ---------- */
  function initItem() {
    var root = $('#item'); if (!root) return;
    var p = product(param('id'));
    if (!p) { root.innerHTML = '<p class="empty">商品が見つかりませんでした。<a href="index.html#products">商品一覧へ</a></p>'; return; }
    var m = makerOf(p), n = 1, imgs = p.images || [];
    document.title = p.name + '｜しずおか作り手市場';
    $('#crumb-name').textContent = p.name;
    root.innerHTML =
      '<div class="gallery"><div class="main" id="main-img">' + cover(p, true) + '</div>' +
      (imgs.length > 1 ? '<div class="thumbs">' + imgs.map(function (s, i) { return '<button type="button" data-i="' + i + '" aria-current="' + (i === 0) + '" aria-label="画像' + (i + 1) + '"><img src="' + esc(s) + '" alt=""></button>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="buy">' + regionTag(m) + '<h1>' + esc(p.name) + '</h1><p style="margin:0">' + esc(p.catch) + '</p>' +
      '<div class="price">' + yen(p.price) + '<small>円（税込）</small></div>' +
      '<dl class="specs"><dt>内容量</dt><dd>' + esc(p.unit) + '</dd><dt>お届け</dt><dd>' + esc(p.ship) + '（送料はご注文手続きで表示）</dd><dt>作り手</dt><dd><a href="maker.html?id=' + esc(m.id) + '">' + esc(m.name) + '</a></dd></dl>' +
      (p.status === 'on'
        ? '<div class="qty"><span>数量</span><button type="button" data-d="-1" aria-label="1つ減らす">−</button><output id="n">1</output><button type="button" data-d="1" aria-label="1つ増やす">＋</button></div>' +
          '<button type="button" class="btn btn-primary" id="add">カートに入れる</button><a class="btn btn-ghost" href="cart.html">カートを見る（<span data-cart-count>0</span>）</a><p class="added" id="added" hidden></p>'
        : '<p class="added">この商品はただいま準備中です。販売開始までお待ちください。</p>') +
      '<p style="margin:0;font-size:14px;color:var(--muted)">' + esc(p.detail) + '</p></div>' +
      '<section class="maker-box">' + avatar(m) + '<div><span class="tag">この商品の作り手</span><h2 style="font-size:20px;margin:2px 0 8px">' + esc(m.name) + '</h2>' +
      '<p class="quote" style="margin-bottom:10px">' + esc(m.quote) + '</p><p style="margin:0 0 10px">' + esc(m.story) + '</p><a href="maker.html?id=' + esc(m.id) + '">作り手のページへ →</a></div></section>';
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.d) { n = Math.max(1, Math.min(20, n + Number(t.dataset.d))); $('#n').textContent = n; }
      if (t.dataset.i) {
        $('#main-img').innerHTML = '<img src="' + esc(imgs[t.dataset.i]) + '" alt="' + esc(p.name) + '">';
        root.querySelectorAll('.thumbs button').forEach(function (b) { b.setAttribute('aria-current', String(b === t)); });
      }
      if (t.id === 'add') { cart.add(p.id, n); var a = $('#added'); a.hidden = false; a.textContent = 'カートに' + n + '点入れました。'; toast('カートに入れました'); }
    });
    var more = C.products.filter(function (x) { return x.maker === m.id && x.id !== p.id; });
    if (more.length) $('#more').innerHTML = '<div class="sec-head"><h2>同じ作り手の商品</h2></div><div class="grid">' + more.map(card).join('') + '</div>';
    badge();
  }

  /* ---------- maker page ---------- */
  function initMaker() {
    var root = $('#maker'); if (!root) return;
    var m = C.makers.find(function (x) { return x.id === param('id'); });
    if (!m) { root.innerHTML = '<p class="empty">作り手が見つかりませんでした。<a href="index.html#makers-sec">作り手一覧へ</a></p>'; return; }
    document.title = m.name + '｜しずおか作り手市場';
    $('#crumb-name').textContent = m.name;
    var items = C.products.filter(function (p) { return p.maker === m.id; });
    root.innerHTML = '<div class="maker-hero">' + avatar(m) + '<div>' + regionTag(m) + '<h1>' + esc(m.name) + '</h1>' +
      '<div class="maker-line">' + esc(m.craft) + (m.since ? '・' + m.since + '年から' : '') + '</div></div></div>' +
      '<div class="story"><p class="quote" style="margin-bottom:12px">' + esc(m.quote) + '</p><p style="margin:0">' + esc(m.story) + '</p></div>' +
      '<div class="sec-head"><h2>' + esc(m.name) + 'の商品</h2><p>' + items.length + '点</p></div><div class="grid">' + items.map(card).join('') + '</div>';
  }

  /* ---------- cart page ---------- */
  function initCart() {
    var root = $('#cart'); if (!root) return;
    function render() {
      var lines = cart.lines();
      if (!lines.length) { root.innerHTML = '<p class="empty" style="grid-column:1/-1">カートは空です。<br><a href="index.html#products">商品を見る →</a></p>'; return; }
      var sub = lines.reduce(function (s, l) { return s + l.p.price * l.n; }, 0);
      var makers = lines.map(function (l) { return l.p.maker; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
      root.innerHTML = '<div class="cart-list">' + lines.map(function (l) {
        var m = makerOf(l.p);
        return '<div class="line" data-id="' + esc(l.p.id) + '"><a class="thumb" href="item.html?id=' + esc(l.p.id) + '">' + cover(l.p) + '</a>' +
          '<div><h3>' + esc(l.p.name) + '</h3><div class="maker-line">' + esc(m.name) + '・' + esc(l.p.ship) + '</div><div style="font-weight:700">' + yen(l.p.price * l.n) + '円</div>' +
          '<button type="button" class="remove" data-rm>削除</button></div>' +
          '<div class="qty"><button type="button" data-d="-1" aria-label="1つ減らす">−</button><output>' + l.n + '</output><button type="button" data-d="1" aria-label="1つ増やす">＋</button></div></div>';
      }).join('') + '</div>' +
        '<aside class="summary"><h2 style="font-size:18px">ご注文内容</h2>' +
        '<div class="row"><span>商品の合計（税込）</span><b>' + yen(sub) + '円</b></div>' +
        '<div class="row"><span>送料</span><span>手続きの画面で表示</span></div>' +
        '<p class="note">作り手から直接お届けするため、作り手ごとに送料がかかります（今回は' + makers.length + '件）。</p>' +
        '<div class="row total"><span>合計</span><span>' + yen(sub) + '円〜</span></div>' +
        '<button type="button" class="btn btn-primary" id="checkout">ご購入手続きへ</button>' +
        '<p class="note" id="checkout-note" hidden>カード決済は準備中です。次の段階で、Stripeの決済画面につなぎます。</p>' +
        '<p class="note">お支払いはクレジットカード（Stripe）を予定しています。</p></aside>';
    }
    root.addEventListener('click', function (e) {
      var line = e.target.closest('.line'); var t = e.target.closest('button');
      if (t && t.id === 'checkout') { $('#checkout-note').hidden = false; return; }
      if (!line || !t) return;
      var id = line.dataset.id, cur = cart.read()[id] || 0;
      if (t.hasAttribute('data-rm')) cart.set(id, 0); else if (t.dataset.d) cart.set(id, Math.max(1, cur + Number(t.dataset.d)));
      render();
    });
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTop(); initItem(); initMaker(); initCart(); badge();
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  });
})();
