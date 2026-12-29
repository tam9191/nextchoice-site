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
      ctaMicro: '＼NTTデータグループ運営 HOME4U｜無料一括比較／',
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
      ctaMicro: '＼くふうイエタテカウンター｜中立アドバイザーに無料相談／',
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
      fallbackKey: 'kufuIetate',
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
      fallbackKey: 'kufuIetate',
      url: '',
      clickIdParam: 'sid'
    }
  },

  // 案件別ABテスト用バリアント（?v=a 〜 ?v=g で飛び先案件を切替＆計測IDへ刻印）
  abVariants: {
    a: { label: 'くふうイエタテ2万円(即時承認・本番稼働)', primaryHouse: 'kufuIetate', primaryLand: 'kufuIetate' },
    b: { label: 'タウンライフ土地活用VC 22,077円(審査後切替)', primaryHouse: 'kufuIetate', primaryLand: 'townlifeLand' },
    c: { label: 'タウンライフ土地活用A8 1.2万円(リスティング用)', primaryHouse: 'kufuIetate', primaryLand: 'townlifeLandA8' },
    d: { label: 'タウンライフ家づくりVC 13,376円(審査後切替)', primaryHouse: 'townlifeHouse', primaryLand: 'townlifeLand' },
    e: { label: 'LIFULL住まいの窓口1.25万円(審査後切替)', primaryHouse: 'lifullSumai', primaryLand: 'kufuIetate' },
    f: { label: 'HOME4U比較枠', primaryHouse: 'home4uHouse', primaryLand: 'home4uLand' },
    g: { label: 'くふうイエタテ×タウンライフ2社比較テスト', primaryHouse: 'kufuIetate', primaryLand: 'townlifeLand' }
  }
};
