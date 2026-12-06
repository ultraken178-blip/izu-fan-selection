/*
 * 送料の目安（出品フォームと作り手の管理画面で使う）
 * ・日本郵便 ゆうパック、静岡県から出したときの基本運賃（日本郵便の運賃表・2026年10月の改定後）
 *   https://www.post.japanpost.jp/service/domestic/charge/list/yu-pack/22.html
 * ・チルドゆうパック（冷蔵）の加算額も日本郵便の表から。冷凍はゆうパックでは送れないため、ヤマトのクール便などの目安として同じ加算額を使う
 * ・あくまで目安。持ち込み割引や、運送会社との契約の料金は入れていない
 * ・運賃が変わったら、この表だけ直せばよい
 */
(function () {
  var AREAS = [
    ['静岡県内', [840, 1150, 1480, 1810]],
    ['関東・信越・北陸・東海・近畿', [970, 1320, 1650, 2010]],
    ['東北・中国・四国', [1090, 1440, 1780, 2130]],
    ['九州', [1270, 1580, 1960, 2290]],
    ['北海道', [1750, 2080, 2410, 2750]],
    ['沖縄', [1600, 1990, 2480, 2860]]
  ];
  var SIZES = [60, 80, 100, 120];
  var COOL = [225, 360, 675, 675];
  // 1回に送るもの → 箱の大きさ（3辺の合計）
  var PACKS = [
    ['小さなビン・袋もの 1〜2個', 0],
    ['ビン 3〜6本／箱入りのお菓子', 1],
    ['ビン 7〜12本／大きめの箱', 2],
    ['服 1着（たたんで）／小物', 0],
    ['服 2〜3着', 1],
    ['もっと大きなもの', 3]
  ];
  var GUESS = { '着物リメイク服': 3, '和の小物': 3 };
  var yen = function (n) { return Number(n).toLocaleString('ja-JP') + '円'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var site = function () { return (window.CATALOG && window.CATALOG.shipping) || { base: 880, cool: 330, freeOver: 11000 }; };

  function estimate(sizeIndex, temp) {
    var cool = temp === '冷蔵' || temp === '冷凍';
    return AREAS.map(function (a) { return { area: a[0], fee: a[1][sizeIndex] + (cool ? COOL[sizeIndex] : 0) }; });
  }

  /*
   * mount(箱, { price: 関数→数, temp: 関数→'常温'など, category: 関数→文字, onChange: 登録用 })
   * 箱の中に「1回に送るもの」の選択と、地域ごとの送料の目安を出す
   */
  function mount(box, o) {
    var id = 'sc' + Math.random().toString(36).slice(2, 8);
    var picked = null;
    box.classList.add('shipcalc');
    box.innerHTML = '<label class="sc-lbl" for="' + id + '">1回の発送で送るもの</label>' +
      '<select id="' + id + '">' + PACKS.map(function (p, i) { return '<option value="' + i + '">' + esc(p[0]) + '（' + SIZES[p[1]] + 'サイズ）</option>'; }).join('') + '</select>' +
      '<div class="sc-out" aria-live="polite"></div>';
    var sel = box.querySelector('select'), out = box.querySelector('.sc-out');
    function guess() { var g = GUESS[(o.category && o.category()) || '']; return g == null ? 0 : g; }
    function draw() {
      if (picked == null) sel.value = String(guess());
      var p = PACKS[Number(sel.value)] || PACKS[0], si = p[1], temp = (o.temp && o.temp()) || '常温';
      var rows = estimate(si, temp), S = site();
      var charge = S.base + (temp === '冷蔵' || temp === '冷凍' ? S.cool : 0);
      var near = rows[1].fee, far = Math.max.apply(null, rows.map(function (r) { return r.fee; }));
      var price = Number((o.price && o.price()) || 0);
      var html = '<table><thead><tr><th>届け先</th><th>送料の目安</th></tr></thead><tbody>' +
        rows.map(function (r) { return '<tr><th>' + esc(r.area) + '</th><td>' + yen(r.fee) + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<p class="sc-sum">お客さまからいただく送料は、作り手ごとに一律 <b>' + yen(charge) + '</b>' + (temp !== '常温' ? '（クール便込み）' : '') + 'です。' +
        (near > charge ? '関東〜近畿へ送ると、目安で <b>' + yen(near - charge) + '</b> ほど足りません。' : '関東〜近畿へは、いただく送料でまかなえる目安です。') +
        (far > charge ? '遠い地域（' + esc(rows.filter(function (r) { return r.fee === far; })[0].area) + '）では ' + yen(far - charge) + ' ほど足りません。' : '') + '</p>';
      if (price >= 50 && S.freeOver) {
        var n = Math.ceil(S.freeOver / price);
        html += '<p class="sc-sum">同じ作り手の品が ' + yen(S.freeOver) + ' 以上で送料無料になります。この品だけなら <b>' + n + '点</b> から無料です' +
          (n > 1 ? '（そのときの箱はもっと大きくなります）' : '') + '。</p>';
      }
      if (temp === '冷凍') html += '<p class="sc-note">冷凍はゆうパックでは送れません。ヤマト運輸のクール宅急便などをお使いください（金額は近い目安として出しています）。</p>';
      html += '<p class="sc-note">日本郵便のゆうパック（静岡県から出す場合）の運賃をもとにした目安です。持ち込みの割引や、運送会社との契約の料金は入っていません。</p>';
      out.innerHTML = html;
    }
    sel.addEventListener('change', function () { picked = sel.value; draw(); });
    if (o.onChange) o.onChange(draw);
    draw();
    return { draw: draw };
  }

  window.ShipCalc = { mount: mount, estimate: estimate, sizes: SIZES };
})();
