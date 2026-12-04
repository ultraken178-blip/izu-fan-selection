/*
 * しずおか作り手市場 — 商品と作り手のデータ
 *
 * ・この「=」の右側は JSON の書き方で書いてください（キーも文字列も "ダブルクォート"、最後の要素のあとにカンマを付けない）。
 *   カード決済のサーバー（Google Apps Script）がこのファイルを読んで、価格を確かめています。
 * ・sample: true はサンプル。本番のカード決済（本番キー）では買えないようにしてあります。
 * ・公開前のため、掲載は許可をもらった商品だけ（いまは伊豆ファン倶楽部ジェラート1点・status: soon で販売前）。見本は EC/catalog_samples.json に保管。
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
    "izu": {
      "name": "伊豆",
      "area": "伊豆半島・熱海・三島など"
    },
    "suruga": {
      "name": "駿河",
      "area": "静岡市・沼津・富士・島田など"
    },
    "totomi": {
      "name": "遠江",
      "area": "浜松・掛川・磐田など"
    }
  },
  "groups": {
    "eat": {
      "name": "食す",
      "en": "EAT",
      "lead": "たれ、お茶、海の幸。この土地の水と光がつくる味。"
    },
    "wear": {
      "name": "纏う",
      "en": "WEAR",
      "lead": "眠っていた着物の生地を、毎日着られる服と小物に。"
    }
  },
  "categories": [
    "たれ・調味料",
    "お茶",
    "海の幸",
    "スイーツ",
    "果物・ジュース",
    "山の幸",
    "着物リメイク服",
    "和の小物"
  ],
  "makers": [
    {
      "id": "izu-fan-club",
      "name": "伊豆ファン倶楽部",
      "region": "izu",
      "city": "伊豆各地",
      "craft": "ジェラート",
      "quote": "伊豆の魅力を、ひとさじに。",
      "story": "三島の馬鈴薯、函南のマンゴー、熱海の塩、天城の本わさび、東伊豆のくろもじと熱海の椿油。伊豆の素材と、その土地の作り手と手を組んで、ジェラートに仕立てました。",
      "photo": "image/izufan-gelato-1.jpg",
      "pattern": "seigaiha"
    }
  ],
  "products": [
    {
      "id": "izufan-gelato-5",
      "maker": "izu-fan-club",
      "group": "eat",
      "category": "スイーツ",
      "status": "soon",
      "name": "伊豆ファン倶楽部ジェラート（5個・ギフトボックス入り）",
      "price": 3500,
      "unit": "5個・ギフトボックス入り",
      "catch": "伊豆の素材を閉じ込めた5つの味。贈りものにも。",
      "detail": "みしまコロッケ味（三島馬鈴薯 100%）、函南ダイヤマンゴー味（函南産マンゴー 100%）、熱海塩味（直火窯で焚いた熱海塩）、わさび味（天城の本わさび、三島の山本食品と共同）、椿＆くろもじ味（東伊豆くろもじ本舗のくろもじ、熱海サトウ椿の椿油）の5個入りです。冷凍便でお届けします。お届けまで1〜2週間ほどかかる場合があります。",
      "ship": "冷凍",
      "images": [
        "image/izufan-gelato-1.jpg",
        "image/izufan-gelato-2.jpg",
        "image/izufan-gelato-3.jpg",
        "image/izufan-gelato-4.jpg",
        "image/izufan-gelato-5.jpg",
        "image/izufan-gelato-6.jpg"
      ]
    },
    {
      "id": "izu-fan-club-w261204205503d3",
      "maker": "izu-fan-club",
      "group": "wear",
      "category": "着物リメイク服",
      "status": "on",
      "name": "テスト商品",
      "price": 1000,
      "unit": "Mサイズ",
      "catch": "島田の着物",
      "detail": "着物",
      "ship": "常温",
      "images": [
        "image/items/izu-fan-club-w261204205503d3-1.jpg"
      ]
    }
  ]
};
