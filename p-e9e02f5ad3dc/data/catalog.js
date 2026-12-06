/*
 * しずおか作り手市場 — 商品と作り手のデータ
 *
 * ・この「=」の右側は JSON の書き方で書いてください（キーも文字列も "ダブルクォート"、最後の要素のあとにカンマを付けない）。
 *   カード決済のサーバー（Google Apps Script）がこのファイルを読んで、価格を確かめています。
 * ・sample: true はサンプル。本番のカード決済（本番キー）では買えないようにしてあります。
 * ・公開前のため、掲載は許可をもらった商品だけ（いまは伊豆ファン倶楽部ジェラート1点・status: soon で販売前）。見本は EC/catalog_samples.json に保管。
 * ・作り手（makers）の任意の項目：
 *     en：ローマ字（バナーと作り手ページの名前の下に小さく出る）
 *     kicker：名前の上に出す短いことば（2行まで。例 ["駿河竹千筋細工", "三代目の工房"]）。なければ「品の種類」と「地域・市町」
 *     cover：バナー用の写真（なければ photo）
 *     history：ブランドヒストリー。文章か、年表にするときは year（年）と text（できごと）の組を並べる（なければ story）
 *     thoughts：想いの文章（quote の下に出る）
 * ・商品の任意の項目：before：リメイク前の着物（image に写真、label に「黒留袖」などの呼び名）。商品ページに「仕立て直す前の着物」として並べて出す
 * ・shipIncluded：true にすると「送料込み」。その作り手の送料込みの品だけのご注文なら、送料をいただかない
 * ・price：まだ決まっていないときは null（「価格は準備中」と出る。status は soon のまま）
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
      "city": "三島市・熱海市・函南町",
      "craft": "ジェラート",
      "quote": "伊豆の魅力を、ひとさじに。",
      "story": "三島の馬鈴薯、函南のマンゴー、熱海の塩、天城の本わさび、東伊豆のくろもじと熱海の椿油。伊豆の素材と、その土地の作り手と手を組んで、ジェラートに仕立てました。",
      "photo": "image/izufan-gelato-1.jpg",
      "en": "izu fan club",
      "kicker": [
        "伊豆が好きな人たちのアイデアから",
        "生まれたジェラート"
      ],
      "pattern": "seigaiha",
      "history": [
        {
          "year": "はじまり",
          "text": "三島市・熱海市・函南町が共同で進める事業として、伊豆ファン倶楽部が生まれる。伊豆に住む人、訪れる人、応援する人が、一緒にまちづくりに関わる仕組みです。"
        },
        {
          "year": "広がり",
          "text": "加盟店はおよそ350店舗、登録した伊豆ファンは2,588名に。三島・熱海・函南をめぐるモデルコースも紹介しています。"
        },
        {
          "year": "かたちに",
          "text": "コミュニティで出たアイデアを、地域の事業者と一緒に商品にする取り組みを開始。その一つが、伊豆の素材でつくったこのジェラートです。"
        },
        {
          "year": "これから",
          "text": "三島・熱海・函南から、伊豆のほかの地域へも広げていくことを目指しています。"
        }
      ],
      "thoughts": "伊豆を訪れる理由は、人それぞれ。仕事でも、旅でも、別荘暮らしでも。関わるほどに、伊豆のまちづくりが少しずつ身近になっていく。伊豆が好きな仲間と一緒に、地域の魅力づくりや課題の解決を進めたい。そんな思いから、地元の作り手と手を組んで、伊豆の素材をひとさじに閉じ込めました。",
      "instagram": "izufanclub"
    },
    {
      "id": "amanoya-gofuku",
      "name": "天野屋呉服店",
      "region": "suruga",
      "city": "島田市",
      "craft": "着物リメイク服",
      "en": "Amanoya Gofukuten",
      "kicker": [
        "呉服店が仕立て直す",
        "きもの Re: クロース"
      ],
      "quote": "「きもの」は最大のサスティナブル。",
      "story": "東海道の宿場町・島田の本通りで、120余年続く呉服店です。タンスで眠ったままの着物を、柄の位置と生地の張りを見極めて、いま着られる洋服に仕立て直しています。",
      "history": "江戸時代の両替商、質屋を経て、明治時代の後期に衣料を扱う「ふるてや」に。そこから呉服の専門店として、島田市本通りで120余年、地元のお客様と歩んできました。「信用・信頼・安心」を信条に、着物の販売だけでなく、丸洗いやしみ抜き、染め直しといったお手入れ（悉皆）まで、着物のことを丸ごと引き受けています。",
      "thoughts": "親の着物がたくさんあるけれど自分は着ない。防虫剤のにおいやシミが気になる。体格が変わって、そのままでは着られない。そんな声が、お店に日ごろから寄せられてきました。新しい着物を売るだけでは応えきれないと考え、着物をお持ちの方のお困りごと全般に応える取り組みを始め、その一つとして着物を洋服に仕立て直す「きもの Re: クロース」が生まれました。着物の生地は反物の幅（約39cm）しかなく、ほどいて洋服にするには、柄をどこに持ってくるかという技術と手間がいります。呉服店として生地の張りや素材に合う形を見極め、専門の仕立て職人と細かく調整しながら仕上げています。",
      "photo": "image/amanoya-casual-a-kimono.jpg",
      "cover": "image/amanoya-cover.jpg",
      "pattern": "asanoha"
    },
    {
      "id": "tippaya",
      "name": "Tippaya（ティパヤ）",
      "region": "suruga",
      "city": "清水町",
      "craft": "タイの家庭料理・たれ",
      "en": "tippaya thai",
      "kicker": [
        "タイ出身の店主ジラがつくる",
        "ジラタレ"
      ],
      "quote": "もう一つの我が家のように。",
      "story": "駿東郡清水町の、タイの家庭料理のお店です。新鮮な野菜とハーブを使い、注文を受けてから一品ずつ作っています。お店の名前「Tippaya」は、店主ジラの旧姓です。",
      "history": [
        {
          "year": "はじまり",
          "text": "近所の人や友人を家に招いて、タイの家庭料理をふるまっていました。"
        },
        {
          "year": "2022",
          "text": "7月、営業許可を取得。"
        },
        {
          "year": "2023",
          "text": "5月、駿東郡清水町にお店をオープン。"
        }
      ],
      "thoughts": "新鮮な野菜やハーブを使った、体にやさしいタイの家庭料理を、出来たてで味わってほしい。お店に来た人が、もう一つの我が家で過ごすように、心も体も満たされて帰ってほしい。その台所で生まれたたれが、ジラタレです。",
      "photo": "image/tippaya-cover.jpg",
      "cover": "image/tippaya-cover.jpg",
      "pattern": "asanoha",
      "instagram": "tippayathai"
    },
    {
      "id": "test-maker-a",
      "name": "【テスト】作り手A",
      "region": "suruga",
      "city": "テスト市",
      "craft": "テスト",
      "quote": "決済の試験用です。",
      "story": "カード決済の試験のための作り手です。公開前に必ず消します。",
      "photo": "image/hero-fuji.jpg",
      "pattern": "seigaiha",
      "test": true,
      "instagram": "machi_pro_test"
    },
    {
      "id": "test-maker-b",
      "name": "【テスト】作り手B",
      "region": "suruga",
      "city": "テスト町",
      "craft": "テスト",
      "quote": "決済の試験用です。",
      "story": "カード決済の試験のための作り手です。公開前に必ず消します。",
      "photo": "image/hero-fuji.jpg",
      "pattern": "seigaiha",
      "test": true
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
      "maker": "tippaya",
      "group": "eat",
      "category": "たれ・調味料",
      "status": "on",
      "ship": "常温",
      "shipIncluded": true,
      "images": [
        "image/tippaya-jiratare.jpg",
        "image/tippaya-jiratare-photo.jpg"
      ],
      "id": "tippaya-jiratare",
      "name": "ジラタレ",
      "price": 1900,
      "unit": "1瓶",
      "catch": "店主ジラ特製のたれ。すっきりした辛味で、何にかけても合います。",
      "detail": "清水町のタイ料理店 Tippaya の店主ジラが、お店の台所でつくっているたれです。すっきりした辛味が特徴で、肉にも野菜にも、ごはんにも。送料込みの価格です。"
    },
    {
      "maker": "tippaya",
      "group": "eat",
      "category": "たれ・調味料",
      "status": "on",
      "ship": "常温",
      "shipIncluded": true,
      "images": [
        "image/tippaya-jiratare-6.jpg",
        "image/tippaya-jiratare-photo.jpg"
      ],
      "id": "tippaya-jiratare-6",
      "name": "ジラタレ 6本セット",
      "price": 6800,
      "unit": "6瓶",
      "catch": "6本まとめて、1本あたりがお得なセット。おすそ分けや手みやげにも。",
      "detail": "清水町のタイ料理店 Tippaya の店主ジラ特製のたれを6本セットで。すっきりした辛味で、何にかけても合います。送料込みの価格です。"
    },
    {
      "maker": "amanoya-gofuku",
      "group": "wear",
      "category": "着物リメイク服",
      "status": "soon",
      "price": null,
      "stock": 1,
      "ship": "常温",
      "unit": "1点のみ・サイズM（身長156〜162cmの方が目安）",
      "id": "amanoya-party-a",
      "name": "黒の着物から仕立てたパーティードレス（Party dress-A）",
      "catch": "黒地に白く流れる柄を、裾にそのまま生かしました。",
      "detail": "天野屋呉服店の「きもの Re: クロース」。一着の着物をほどいて仕立て直した、世界にひとつだけの服です（在庫1点）。古い着物の生地を使っているため、小さなシミや色の濃淡がある場合があります。採寸表は準備中です。お手入れはクリーニングをおすすめします。",
      "images": [
        "image/amanoya-party-a-after.jpg",
        "image/amanoya-party-a-kimono.jpg"
      ],
      "before": {
        "image": "image/amanoya-party-a-kimono.jpg",
        "label": "黒地の着物"
      }
    },
    {
      "maker": "amanoya-gofuku",
      "group": "wear",
      "category": "着物リメイク服",
      "status": "soon",
      "price": null,
      "stock": 1,
      "ship": "常温",
      "unit": "1点のみ・サイズM（身長156〜162cmの方が目安）",
      "id": "amanoya-party-b",
      "name": "黒留袖から仕立てたパーティードレス（Party dress-B）",
      "catch": "裾模様の花をそのまま残した、ケープ袖のドレス。",
      "detail": "天野屋呉服店の「きもの Re: クロース」。一着の着物をほどいて仕立て直した、世界にひとつだけの服です（在庫1点）。古い着物の生地を使っているため、小さなシミや色の濃淡がある場合があります。採寸表は準備中です。お手入れはクリーニングをおすすめします。",
      "images": [
        "image/amanoya-party-b-after.jpg",
        "image/amanoya-party-b-kimono.jpg"
      ],
      "before": {
        "image": "image/amanoya-party-b-kimono.jpg",
        "label": "黒留袖"
      }
    },
    {
      "maker": "amanoya-gofuku",
      "group": "wear",
      "category": "着物リメイク服",
      "status": "soon",
      "price": null,
      "stock": 1,
      "ship": "常温",
      "unit": "1点のみ・サイズM（身長156〜162cmの方が目安）",
      "id": "amanoya-casual-a",
      "name": "小紋から仕立てたワンピース（Casual dress-A）",
      "catch": "総柄の小紋を、街に出かけたくなる一着に。",
      "detail": "天野屋呉服店の「きもの Re: クロース」。一着の着物をほどいて仕立て直した、世界にひとつだけの服です（在庫1点）。古い着物の生地を使っているため、小さなシミや色の濃淡がある場合があります。採寸表は準備中です。お手入れはクリーニングをおすすめします。",
      "images": [
        "image/amanoya-casual-a-after.jpg",
        "image/amanoya-casual-a-kimono.jpg"
      ],
      "before": {
        "image": "image/amanoya-casual-a-kimono.jpg",
        "label": "小紋の着物"
      }
    },
    {
      "maker": "amanoya-gofuku",
      "group": "wear",
      "category": "着物リメイク服",
      "status": "soon",
      "price": null,
      "stock": 1,
      "ship": "常温",
      "unit": "1点のみ・サイズM（身長156〜162cmの方が目安）",
      "id": "amanoya-casual-b",
      "name": "縞の着物から仕立てたワンピース（Casual dress-B）",
      "catch": "淡い縞の着物を、軽やかなワンピースに。",
      "detail": "天野屋呉服店の「きもの Re: クロース」。一着の着物をほどいて仕立て直した、世界にひとつだけの服です（在庫1点）。古い着物の生地を使っているため、小さなシミや色の濃淡がある場合があります。採寸表は準備中です。お手入れはクリーニングをおすすめします。",
      "images": [
        "image/amanoya-casual-b-after.jpg",
        "image/amanoya-casual-b-kimono.jpg"
      ],
      "before": {
        "image": "image/amanoya-casual-b-kimono.jpg",
        "label": "縞の着物"
      }
    },
    {
      "maker": "amanoya-gofuku",
      "group": "wear",
      "category": "着物リメイク服",
      "status": "soon",
      "price": null,
      "stock": 1,
      "ship": "常温",
      "unit": "1点のみ・サイズM（身長156〜162cmの方が目安）",
      "id": "amanoya-skirt-a",
      "name": "格子の着物から仕立てたロングスカート（Long skirt-A）",
      "catch": "赤と黒の格子を、冬に合うロングスカートに。",
      "detail": "天野屋呉服店の「きもの Re: クロース」。一着の着物をほどいて仕立て直した、世界にひとつだけの服です（在庫1点）。古い着物の生地を使っているため、小さなシミや色の濃淡がある場合があります。採寸表は準備中です。お手入れはクリーニングをおすすめします。",
      "images": [
        "image/amanoya-skirt-a-after.jpg",
        "image/amanoya-skirt-a-kimono.jpg"
      ],
      "before": {
        "image": "image/amanoya-skirt-a-kimono.jpg",
        "label": "格子の着物"
      }
    },
    {
      "id": "test-a-1",
      "maker": "test-maker-a",
      "group": "eat",
      "category": "スイーツ",
      "status": "on",
      "sample": true,
      "test": true,
      "name": "【テスト】商品A-1",
      "price": 1000,
      "unit": "1点",
      "catch": "決済の試験用の商品です。",
      "detail": "カード決済の試験のための商品です。お届けはしません。",
      "ship": "常温",
      "images": [
        "image/hero-fuji.jpg"
      ]
    },
    {
      "id": "test-a-2",
      "maker": "test-maker-a",
      "group": "eat",
      "category": "スイーツ",
      "status": "on",
      "sample": true,
      "test": true,
      "name": "【テスト】商品A-2",
      "price": 2000,
      "unit": "1点",
      "catch": "決済の試験用の商品です。",
      "detail": "カード決済の試験のための商品です。お届けはしません。",
      "ship": "常温",
      "images": [
        "image/hero-fuji.jpg"
      ]
    },
    {
      "id": "test-b-1",
      "maker": "test-maker-b",
      "group": "eat",
      "category": "スイーツ",
      "status": "on",
      "sample": true,
      "test": true,
      "name": "【テスト】商品B-1",
      "price": 1500,
      "unit": "1点",
      "catch": "決済の試験用の商品です。",
      "detail": "カード決済の試験のための商品です。お届けはしません。",
      "ship": "冷蔵",
      "images": [
        "image/hero-fuji.jpg"
      ]
    }
  ]
};
