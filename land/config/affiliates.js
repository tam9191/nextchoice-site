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

  // 提携先比較サービス設定
  affiliates: {
    townlifeLand: {
      name: 'タウンライフ土地活用',
      category: 'land',
      url: 'https://www.town-life.jp/land/',
      clickIdParam: 'sub_id'
    },
    home4uLand: {
      name: 'HOME4U土地活用',
      category: 'land',
      url: 'https://land.home4u.jp/',
      clickIdParam: 'sub_id'
    },
    townlifeHouse: {
      name: 'タウンライフ家づくり',
      category: 'house',
      url: 'https://www.town-life.jp/home/',
      clickIdParam: 'sub_id'
    },
    home4uHouse: {
      name: 'HOME4U家づくりのとびら',
      category: 'house',
      url: 'https://house.home4u.jp/',
      clickIdParam: 'sub_id'
    }
  }
};
