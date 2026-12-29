/**
 * 空き地ちゃん・図面ちゃん 共通アフィリエイト・広告計測設定
 */
window.LANE_C_CONFIG = {
  // 送客方式: 'asp_redirect'（提携先比較ページ遷移） / 'direct_form'（自社フォーム切替口）
  mode: 'asp_redirect',

  // ASP遷移先URLへUTMを直接付与するか（デフォルトfalse: clickIdParamのみ安全付与）
  passUtmToAffiliate: false,

  // 広告計測タグID（本番ドメイン nextchoice.jp 配下でのみ自動有効化し、プレビュー閲覧のノイズを防止）
  tagIds: (function () {
    var host = (typeof window !== 'undefined' && window.location && window.location.hostname) ? window.location.hostname : '';
    var isProd = host === 'nextchoice.jp' || host.endsWith('.nextchoice.jp');
    return {
      metaPixelId: isProd ? '1214341731118434' : '',
      googleAdsId: isProd ? 'AW-18661302554' : '',
      googleAdsLabel: isProd ? 'LyKICL-YydYdEJrCs8JF' : '',
      yahooAdsId: '',
      yahooAdsLabel: '',
      lineTagId: ''
    };
  })(),

  // 提携先比較サービス設定（URLだけでなくボタン表示文言・サービス名も完全連動）
  affiliates: {
    townlifeLand: {
      name: 'タウンライフ土地活用',
      ctaLabel: 'タウンライフで活用プラン比較',
      ctaMicro: '＼タウンライフ土地活用｜無料で複数社の収支プラン比較／',
      category: 'land',
      url: 'https://www.town-life.jp/land/',
      clickIdParam: 'sub_id'
    },
    home4uLand: {
      name: 'HOME4U土地活用',
      ctaLabel: 'HOME4Uで土地活用を比較',
      ctaMicro: '＼NTTデータグループ運営 HOME4Uで無料比較／',
      category: 'land',
      url: 'https://land.home4u.jp/',
      clickIdParam: 'sub_id'
    },
    townlifeHouse: {
      name: 'タウンライフ家づくり',
      ctaLabel: 'タウンライフで間取り請求',
      ctaMicro: '＼タウンライフ家づくり｜無料で間取りと見積りを比較／',
      category: 'house',
      url: 'https://www.town-life.jp/home/',
      clickIdParam: 'sub_id'
    },
    home4uHouse: {
      name: 'HOME4U家づくりのとびら',
      ctaLabel: 'HOME4Uで無料相談を予約',
      ctaMicro: '＼HOME4U家づくりのとびら｜注文住宅の無料比較相談／',
      category: 'house',
      url: 'https://house.home4u.jp/',
      clickIdParam: 'sub_id'
    },
    kufuIetate: {
      name: 'くふうイエタテカウンター',
      ctaLabel: 'くふうイエタテで無料相談',
      ctaMicro: '＼くふうイエタテ｜中立アドバイザーに無料相談／',
      category: 'house',
      expectedPayoutYen: 20000, // 2026-12-29 A8即時承認（新規相談実施20,000円・確定率75%）
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ2A1+B9G9AA+5NVG+5YRHE',
      clickIdParam: 'sid'
    },
    townlifeLandA8: {
      name: 'タウンライフ土地活用',
      ctaLabel: 'タウンライフで土地活用を比較',
      ctaMicro: '＼タウンライフ土地活用｜無料で複数社の収支プラン比較／',
      category: 'land',
      expectedPayoutYen: 12000,
      status: 'pending',
      fallbackKey: 'townlifeLand',
      url: '',
      clickIdParam: 'sid'
    },
    lifullSumai: {
      name: 'LIFULL HOME\'S 住まいの窓口',
      ctaLabel: '住まいの窓口で無料相談',
      ctaMicro: '＼LIFULL HOME\'S 住まいの窓口｜何度でも無料相談／',
      category: 'house',
      expectedPayoutYen: 12500,
      status: 'pending',
      fallbackKey: 'townlifeLand',
      url: '',
      clickIdParam: 'sid'
    }
  },

  // 案件別ABテスト用バリアント（空き地ちゃん＝土地活用専業のみ、図面ちゃん＝注文住宅専業のみへ厳格分離）
  abVariants: {
    a: { label: '図面:くふうイエタテ2万(A8即時承認) / 空き地:タウンライフ土地活用VC', primaryHouse: 'kufuIetate', primaryLand: 'townlifeLand' },
    b: { label: 'タウンライフ土地活用VC 22,077円', primaryHouse: 'kufuIetate', primaryLand: 'townlifeLand' },
    c: { label: 'タウンライフ土地活用A8 1.2万円(承認後自動切替)', primaryHouse: 'kufuIetate', primaryLand: 'townlifeLandA8' },
    d: { label: 'タウンライフ家づくりVC 13,376円', primaryHouse: 'townlifeHouse', primaryLand: 'townlifeLand' },
    e: { label: '図面:LIFULL住まいの窓口1.25万 / 空き地:HOME4U土地活用', primaryHouse: 'lifullSumai', primaryLand: 'home4uLand' },
    f: { label: 'HOME4U比較枠', primaryHouse: 'home4uHouse', primaryLand: 'home4uLand' },
    g: { label: 'くふうイエタテ×タウンライフ比較テスト', primaryHouse: 'kufuIetate', primaryLand: 'townlifeLand' }
  }
};
