/*
 * しずおか作り手市場 — 商品と作り手のデータ
 *
 * ・この「=」の右側は JSON の書き方で書いてください（キーも文字列も "ダブルクォート"、最後の要素のあとにカンマを付けない）。
 *   カード決済のサーバー（Google Apps Script）がこのファイルを読んで、価格を確かめています。
 * ・sample: true はサンプル。本番のカード決済（本番キー）では買えないようにしてあります。
 * ・group：eat=食す / wear=纏う
 * ・region（旧国名）：izu=伊豆 / suruga=駿河 / totomi=遠江
 * ・status：on=販売中 / soon=準備中 / sold=売り切れ
 * ・stock：一点ものなどは数を入れると、カートでその数までしか選べません
 * ・ship：常温 / 冷蔵 / 冷凍（冷蔵・冷凍は送料にクール便の料金が加わります）
 * ・shipping：送料（作り手ごとに発送するため、作り手1件ごとにかかります）
 */
window.CATALOG = {
  "shipping": {
    "base": 880,
    "cool": 330,
    "freeOver": 11000,
    "note": "送料は作り手ごとに880円（クール便は+330円）。同じ作り手の商品を11,000円以上お買い上げで、その作り手の分の送料は無料です。"
  },
  "regions": {
    "izu":    { "name": "伊豆", "area": "伊豆半島・熱海・三島など" },
    "suruga": { "name": "駿河", "area": "静岡市・沼津・富士・島田など" },
    "totomi": { "name": "遠江", "area": "浜松・掛川・磐田など" }
  },
  "groups": {
    "eat":  { "name": "食す", "en": "EAT",  "lead": "たれ、お茶、海の幸。この土地の水と光がつくる味。" },
    "wear": { "name": "纏う", "en": "WEAR", "lead": "眠っていた着物の生地を、毎日着られる服と小物に。" }
  },
  "categories": ["たれ・調味料", "お茶", "海の幸", "スイーツ", "果物・ジュース", "山の幸", "着物リメイク服", "和の小物"],

  "makers": [
    {
      "id": "jira-tare", "name": "ジラたれの台所", "sample": true,
      "region": "suruga", "city": "静岡県内", "craft": "たれ職人", "since": 2019,
      "quote": "何にかけても、ちゃんとおいしい。",
      "story": "店主ジラが、自分の店のためにつくりはじめたたれです。すっきりした辛味で、肉にも野菜にも、ごはんにも合います。瓶に詰めるのも、ラベルを貼るのも、ひとつずつ手作業です。",
      "photo": "image/jira-tare.jpg", "pattern": "asanoha"
    },
    {
      "id": "shimada-remake", "name": "島田のきものリメイク工房", "sample": true,
      "region": "suruga", "city": "島田市", "craft": "仕立て職人", "since": 2008,
      "quote": "箪笥の中の一枚に、もう一度出番を。",
      "story": "東海道の宿場町・島田で、着物の仕立てを続けてきました。いまは、着られなくなった着物をほどき、ワンピースやブラウスに仕立て直しています。同じ柄はふたつとありません。",
      "pattern": "seigaiha"
    },
    {
      "id": "nishiizu-tea", "name": "西伊豆の茶農家", "sample": true,
      "region": "izu", "city": "西伊豆町", "craft": "茶農家", "since": 1983,
      "quote": "霧の深い朝ほど、いいお茶になる。",
      "story": "標高400mの、毎朝霧に包まれる茶園。40年以上、手で摘み続けてきました。渋みの少ない、やわらかな甘さのお茶です。",
      "pattern": "kikko"
    },
    {
      "id": "numazu-himono", "name": "沼津の干物屋", "sample": true,
      "region": "suruga", "city": "沼津市", "craft": "干物職人", "since": 1962,
      "quote": "この海の豊かさを、もっと知ってほしい。",
      "story": "日本一深い駿河湾。その日の水揚げだけを使い、添加物を使わずに一夜干しにしています。",
      "pattern": "seigaiha"
    },
    {
      "id": "izu-gelato", "name": "伊豆のジェラート工房", "sample": true,
      "region": "izu", "city": "伊豆市", "craft": "ジェラート職人", "since": 2015,
      "quote": "地元の味を、遠くにいる人にも届けたい。",
      "story": "伊豆の旬のフルーツと、地元の牧場の牛乳だけでジェラートをつくっています。余計なものは入れない。それだけで、こんなにも豊かな色が生まれます。",
      "photo": "image/1213134106738647.1mbPXCrNcWgf5fYE5oMs_height640.png", "pattern": "shippo"
    },
    {
      "id": "kakegawa-tea", "name": "掛川の深蒸し茶園", "sample": true,
      "region": "totomi", "city": "掛川市", "craft": "茶農家", "since": 1968,
      "quote": "深く蒸すから、色も味も濃く出る。",
      "story": "掛川の日当たりのよい茶畑で、深蒸し茶をつくっています。毎日飲むお茶として、気軽に楽しんでほしい一杯です。",
      "pattern": "ichimatsu"
    },
    {
      "id": "hamamatsu-chusen", "name": "浜松の注染工房", "sample": true,
      "region": "totomi", "city": "浜松市", "craft": "注染職人", "since": 1951,
      "quote": "にじみも、ゆらぎも、手で染めた証。",
      "story": "浜松で受け継がれてきた注染（ちゅうせん）の技法で、手ぬぐいや浴衣地を染めています。裁ち落としの生地は、小物に仕立てて使い切ります。",
      "pattern": "yagasuri"
    }
  ],

  "products": [
    {
      "id": "jira-tare-1", "maker": "jira-tare", "group": "eat", "category": "たれ・調味料", "status": "on", "sample": true,
      "name": "ジラたれ", "price": 1080, "unit": "1瓶（約140g）",
      "catch": "すっきりした辛味が特徴の、店主ジラ特製のたれ。何にかけても合います。",
      "detail": "焼いた肉、野菜炒め、冷ややっこ、卵かけごはんに。開けたあとは冷蔵庫で保存し、1か月を目安にお使いください。",
      "ship": "常温", "images": ["image/jira-tare.jpg"]
    },
    {
      "id": "jira-tare-2", "maker": "jira-tare", "group": "eat", "category": "たれ・調味料", "status": "on", "sample": true,
      "name": "ジラたれ 2瓶セット", "price": 2050, "unit": "2瓶（約140g × 2）",
      "catch": "使い切ってもすぐ次がある、2瓶のセット。おすそ分けにも。",
      "detail": "開けたあとは冷蔵庫で保存し、1か月を目安にお使いください。",
      "ship": "常温", "images": ["image/jira-tare.jpg"]
    },
    {
      "id": "remake-onepiece", "maker": "shimada-remake", "group": "wear", "category": "着物リメイク服", "status": "on", "sample": true, "stock": 1,
      "name": "紬のワンピース（藍・縞）", "price": 16800, "unit": "一点もの／フリーサイズ（着丈約110cm）",
      "catch": "藍の縞の紬をほどいて仕立てた、ゆったりしたワンピース。",
      "detail": "絹100%。手洗いかクリーニングでお手入れしてください。古い着物を使っているため、小さなシミや色の濃淡がある場合があります。",
      "ship": "常温", "pattern": "yagasuri", "tone": "ai"
    },
    {
      "id": "remake-blouse", "maker": "shimada-remake", "group": "wear", "category": "着物リメイク服", "status": "on", "sample": true, "stock": 1,
      "name": "銘仙のブラウス（朱・麻の葉）", "price": 13800, "unit": "一点もの／M相当（身幅約54cm）",
      "catch": "大正から昭和に流行した銘仙の、鮮やかな柄をそのまま生かしました。",
      "detail": "絹100%。ボタンは貝ボタンに付け替えています。手洗いかクリーニングでお手入れしてください。",
      "ship": "常温", "pattern": "asanoha", "tone": "shu"
    },
    {
      "id": "remake-skirt", "maker": "shimada-remake", "group": "wear", "category": "着物リメイク服", "status": "on", "sample": true, "stock": 1,
      "name": "小紋の巻きスカート（若竹・七宝）", "price": 9800, "unit": "一点もの／ウエスト調整可（丈約75cm）",
      "catch": "巻いて結ぶだけ。小紋の細かな柄が、歩くたびに揺れます。",
      "detail": "絹100%。ウエストは紐で調整できます。手洗いかクリーニングでお手入れしてください。",
      "ship": "常温", "pattern": "shippo", "tone": "matcha"
    },
    {
      "id": "chusen-pochette", "maker": "hamamatsu-chusen", "group": "wear", "category": "和の小物", "status": "on", "sample": true,
      "name": "注染のポシェット", "price": 4400, "unit": "約18×22cm／肩ひも約120cm",
      "catch": "手ぬぐいの裁ち落としを、裏地付きのポシェットに仕立てました。",
      "detail": "綿100%。柄の出方は一点ずつ異なります。色落ちすることがあるので、洗うときは単独で手洗いしてください。",
      "ship": "常温", "pattern": "ichimatsu", "tone": "ai"
    },
    {
      "id": "kiriyama-sencha", "maker": "nishiizu-tea", "group": "eat", "category": "お茶", "status": "on", "sample": true,
      "name": "霧山 手摘み煎茶", "price": 1620, "unit": "100g",
      "catch": "霧に包まれる茶園で手摘みした、やわらかな甘さの煎茶。",
      "detail": "70〜80℃のお湯で、1分ほど待ってから注いでください。", "ship": "常温", "pattern": "kikko", "tone": "matcha"
    },
    {
      "id": "himono-set", "maker": "numazu-himono", "group": "eat", "category": "海の幸", "status": "on", "sample": true,
      "name": "駿河湾 一夜干しセット", "price": 3240, "unit": "あじ・さば・金目鯛 計5枚",
      "catch": "その日の水揚げだけで作る、添加物を使わない一夜干し。",
      "detail": "届いたら冷凍庫へ。焼くときは凍ったまま、中火で皮目から。", "ship": "冷凍", "pattern": "seigaiha", "tone": "ai"
    },
    {
      "id": "gelato-6", "maker": "izu-gelato", "group": "eat", "category": "スイーツ", "status": "on", "sample": true,
      "name": "伊豆フルーツジェラート 6個セット", "price": 3980, "unit": "90ml × 6個",
      "catch": "伊豆の旬のフルーツを使ったジェラート。6種の味の食べくらべ。",
      "detail": "季節ごとに伊豆で採れたフルーツを使っています。冷凍便でお届けします。",
      "ship": "冷凍", "images": ["image/1213134106738645.czviVzWe4adHgqCxopda_height640.png", "image/1213134106738647.1mbPXCrNcWgf5fYE5oMs_height640.png", "image/1213134106738643.h7wRzfSo7e6McOA9VsZl_height640.png"]
    },
    {
      "id": "fukamushi", "maker": "kakegawa-tea", "group": "eat", "category": "お茶", "status": "on", "sample": true,
      "name": "掛川 深蒸し茶", "price": 1296, "unit": "100g",
      "catch": "色も味も濃く出る、毎日のための深蒸し茶。",
      "detail": "80℃ほどのお湯で、30秒ほどで注いでください。", "ship": "常温", "pattern": "ichimatsu", "tone": "matcha"
    }
  ]
};
