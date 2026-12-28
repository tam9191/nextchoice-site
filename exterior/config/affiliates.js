/**
 * リフォームちゃん（レーンB：外壁塗装 × 太陽光・蓄電池）
 * 高単価ASP送客・広告計測・クロス送客設定ファイル
 *
 * 【運用方針】
 * - 広告主力はすべて成果単価10,000円以上（理想15,000〜40,000円帯）に限定
 * - 2,000〜3,000円台の低単価案件は絶対に主力へ入れない
 * - mode: 'asp'（フェーズ1〜2 ASP送客） / 'direct_form'（フェーズ3 自社フォーム一体型）切替対応
 */
window.LANE_B_CONFIG = {
  siteName: 'リフォームちゃん',
  operatorName: 'リフォームちゃん運営事務局',
  mode: 'asp', // 'asp' | 'direct_form'

  // 広告計測タグID（共通ポートフォリオ・アカウントID設定済み／学習はレーン別イベント・URLで分離）
  adTags: {
    metaPixelId: '1214341731118434',
    googleAdsId: 'AW-18661302554',
    googleConvLabel: 'LyKICL-YydYdEJrCs8JF',
    yahooAccountId: '',    // 例: '1000XXXXXX'
    lineTagId: ''          // 例: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
  },

  // 高単価ASP案件マスタ（2026-12-28 A8.net即時提携完了の本番リンク反映済み／審査中2万円案件通過後は1行差し替えで昇格）
  offers: {
    exterior_main: {
      id: 'a8_gaisou_hikaku',
      category: 'exterior',
      label: '外壁・屋根塗装 一括比較【外装工事ヒカーク】',
      aspName: 'a8',
      expectedPayoutYen: 10000, // 本番10,000円（審査中の外壁塗装セレクトナビ20,000円承認後に差し替え予定）
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+D8ATI2+5S9I+5ZEMP',
      clickIdParam: 'sid'
    },
    exterior_sub: {
      id: 'a8_gaisou_hikaku_region',
      category: 'exterior',
      label: '地域別 外壁塗装・助成金相場比較【外装工事ヒカーク】',
      aspName: 'a8',
      expectedPayoutYen: 10000,
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+D8ATI2+5S9I+5ZEMP',
      clickIdParam: 'sid'
    },
    solar_main: {
      id: 'a8_ad_home',
      category: 'solar',
      label: '太陽光パネル・蓄電池 見積り比較【AD-HOME】',
      aspName: 'a8',
      expectedPayoutYen: 10000, // 本番10,000円・確定率100%
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+CWE5EI+5K96+5YJRM',
      clickIdParam: 'sid'
    },
    solar_battery_sub: {
      id: 'a8_eco_ene',
      category: 'solar',
      label: '太陽光・蓄電池一括見積もり【エコ×エネの相談窓口】',
      aspName: 'a8',
      expectedPayoutYen: 10000, // 本番10,000円・確定率57.14%
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+CVSPSQ+5CRG+5YJRM',
      clickIdParam: 'sid'
    }
  }
};
