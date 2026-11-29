/*
 * しずおか作り手市場 — 商品と作り手のデータ
 * いまは試作用のサンプルです（sample: true）。本番では実際の出品者の情報に差し替えます。
 *
 * region（旧国名）: izu=伊豆 / suruga=駿河 / totomi=遠江
 * status: on=販売中 / soon=準備中
 */
window.CATALOG = {
  regions: {
    izu:    { name: '伊豆',  area: '伊豆半島・熱海・三島など' },
    suruga: { name: '駿河',  area: '静岡市・沼津・富士など' },
    totomi: { name: '遠江',  area: '浜松・掛川・磐田など' }
  },
  categories: ['スイーツ', 'お茶', '海の幸', '果物・ジュース', '山の幸'],

  makers: [
    {
      id: 'izu-gelato', name: '伊豆のジェラート工房', sample: true,
      region: 'izu', city: '伊豆市', craft: 'ジェラート職人', since: 2015,
      quote: '地元の味を、遠くにいる人にも届けたい。',
      story: '伊豆の旬のフルーツと、地元の牧場の牛乳だけでジェラートをつくっています。余計なものは入れない。それだけで、こんなにも豊かな色が生まれます。',
      photo: 'image/1213134106738647.1mbPXCrNcWgf5fYE5oMs_height640.png'
    },
    {
      id: 'nishiizu-tea', name: '西伊豆の茶農家', sample: true,
      region: 'izu', city: '西伊豆町', craft: '茶農家', since: 1983,
      quote: '霧の深い朝ほど、いいお茶になる。',
      story: '標高400mの、毎朝霧に包まれる茶園。40年以上、手で摘み続けてきました。渋みの少ない、やわらかな甘さのお茶です。'
    },
    {
      id: 'numazu-himono', name: '沼津の干物屋', sample: true,
      region: 'suruga', city: '沼津市', craft: '干物職人', since: 1962,
      quote: 'この海の豊かさを、もっと知ってほしい。',
      story: '日本一深い駿河湾。その日の水揚げだけを使い、添加物を使わずに一夜干しにしています。'
    },
    {
      id: 'atami-citrus', name: '熱海の柑橘農家', sample: true,
      region: 'izu', city: '熱海市', craft: 'みかん農家', since: 1990,
      quote: '海からの照り返しが、甘さをつくる。',
      story: '海を見下ろす段々畑で、みかんを育てています。搾ったままのジュースは、砂糖も水も加えていません。'
    },
    {
      id: 'amagi-wasabi', name: '天城のわさび農家', sample: true,
      region: 'izu', city: '伊豆市 天城', craft: 'わさび農家', since: 1975,
      quote: '山が深いから、水がきれいで、わさびが育つ。',
      story: '天城の清流で、わさびを育てています。すりおろしたときの香りと、あとから来る甘みを味わってください。'
    },
    {
      id: 'kakegawa-tea', name: '掛川の深蒸し茶園', sample: true,
      region: 'totomi', city: '掛川市', craft: '茶農家', since: 1968,
      quote: '深く蒸すから、色も味も濃く出る。',
      story: '掛川の日当たりのよい茶畑で、深蒸し茶をつくっています。毎日飲むお茶として、気軽に楽しんでほしい一杯です。'
    }
  ],

  products: [
    {
      id: 'gelato-6', maker: 'izu-gelato', category: 'スイーツ', status: 'on', sample: true,
      name: '伊豆フルーツジェラート 6個セット', price: 3980, unit: '90ml × 6個',
      catch: '伊豆の旬のフルーツを使ったジェラート。6種の味の食べくらべ。',
      detail: '季節ごとに伊豆で採れたフルーツを使っています。冷凍便でお届けします。',
      ship: '冷凍便', images: ['image/1213134106738645.czviVzWe4adHgqCxopda_height640.png', 'image/1213134106738647.1mbPXCrNcWgf5fYE5oMs_height640.png', 'image/1213134106738643.h7wRzfSo7e6McOA9VsZl_height640.png']
    },
    {
      id: 'kiriyama-sencha', maker: 'nishiizu-tea', category: 'お茶', status: 'on', sample: true,
      name: '霧山 手摘み煎茶', price: 1620, unit: '100g',
      catch: '霧に包まれる茶園で手摘みした、やわらかな甘さの煎茶。',
      detail: '70〜80℃のお湯で、1分ほど待ってから注いでください。', ship: '常温便'
    },
    {
      id: 'himono-set', maker: 'numazu-himono', category: '海の幸', status: 'on', sample: true,
      name: '駿河湾 一夜干しセット', price: 3240, unit: 'あじ・さば・金目鯛 計5枚',
      catch: 'その日の水揚げだけで作る、添加物を使わない一夜干し。',
      detail: '届いたら冷凍庫へ。焼くときは凍ったまま、中火で皮目から。', ship: '冷凍便'
    },
    {
      id: 'mikan-juice', maker: 'atami-citrus', category: '果物・ジュース', status: 'on', sample: true,
      name: '熱海みかん ストレートジュース', price: 2800, unit: '720ml × 2本',
      catch: 'みかんを搾ったまま。砂糖・水を加えていません。',
      detail: '開けたあとは冷蔵庫で保存し、早めにお飲みください。', ship: '常温便'
    },
    {
      id: 'wasabi-set', maker: 'amagi-wasabi', category: '山の幸', status: 'soon', sample: true,
      name: '天城 生わさび 2本セット', price: 2160, unit: '2本（約80〜100g）',
      catch: '天城の清流で育った生わさび。さめ肌おろし付き。',
      detail: 'ぬらしたキッチンペーパーで包み、冷蔵庫で保存してください。', ship: '冷蔵便'
    },
    {
      id: 'fukamushi', maker: 'kakegawa-tea', category: 'お茶', status: 'on', sample: true,
      name: '掛川 深蒸し茶', price: 1296, unit: '100g',
      catch: '色も味も濃く出る、毎日のための深蒸し茶。',
      detail: '80℃ほどのお湯で、30秒ほどで注いでください。', ship: '常温便'
    }
  ]
};
