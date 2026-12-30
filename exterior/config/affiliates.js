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

  // 広告計測タグID（本番ドメイン nextchoice.jp 配下でのみ自動有効化）
  adTags: (function () {
    var host = (typeof window !== 'undefined' && window.location && window.location.hostname) ? window.location.hostname : '';
    var isProd = host === 'nextchoice.jp' || host.endsWith('.nextchoice.jp');
    return {
      metaPixelId: isProd ? '1214341731118434' : '',
      googleAdsId: isProd ? 'AW-18661302554' : '',
      googleConvLabel: isProd ? 'MtcmCK2kndgdEJrCs8JF' : '',
      yahooAccountId: '',    // 例: '1000XXXXXX'
      lineTagId: ''          // 例: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
    };
  })(),

  // 高単価ASP案件マスタ（2026-12-29 A8.net承認済みニッカホーム【Re:est】20,000円をexterior_mainへ昇格反映済み）
  offers: {
    exterior_main: {
      id: 'a8_nikka_reest',
      category: 'exterior',
      label: '外壁・屋根・リフォーム簡単見積もり【ニッカホーム Re:est】',
      aspName: 'a8',
      expectedPayoutYen: 20000, // 本番20,000円（新規本見積完了or下見実施・見積15万円超・確定率36.36%）
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+D9HOPM+5UT6+5YJRM',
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
  },

  // 案件別ABテスト用バリアント定義（?v=a 〜 ?v=g で同一LPの飛び先案件だけを切替＆sidへ自動刻印）
  abVariants: {
    a: { label: '外壁:ニッカホーム2万 × 太陽光:AD-HOME1万', exterior_main: 'a8_nikka_reest', solar_main: 'a8_ad_home' },
    b: { label: '外壁:ヒカーク1万 × 太陽光:AD-HOME1万', exterior_main: 'a8_gaisou_hikaku', solar_main: 'a8_ad_home' },
    c: { label: '外壁:セレクトナビ2万(審査後切替) × 太陽光:AD-HOME1万', exterior_main: 'a8_select_navi', solar_main: 'a8_ad_home' },
    d: { label: '外壁:外壁塗装パートナーズ1.4万(審査後切替) × 太陽光:エコ×エネ1万', exterior_main: 'a8_gaiheki_partners', solar_main: 'a8_eco_ene' },
    e: { label: '外壁:外壁塗装一括net1.1万(審査後切替) × 太陽光:ソーラーパートナーズ1万', exterior_main: 'a8_gaiheki_ikkatsu_net', solar_main: 'a8_solar_partners' },
    f: { label: '外壁:ニッカホーム2万 × 太陽光:エコ×エネ1万', exterior_main: 'a8_nikka_reest', solar_main: 'a8_eco_ene' },
    g: { label: '外壁:ヒカーク1万 × 太陽光:東京ガス太陽光1万(審査後切替)', exterior_main: 'a8_gaisou_hikaku', solar_main: 'a8_tokyo_gas_solar' }
  },

  // ABテスト用オファープール（承認済みは実URL、審査中は承認後1行差し替えで自動有効化／UIボタン文言も完全連動）
  offerPool: {
    a8_nikka_reest: {
      id: 'a8_nikka_reest',
      category: 'exterior',
      shortName: 'ニッカホーム Re:est',
      ctaMini: '大手ニッカホーム運営 Re:est｜無料・最短60秒',
      ctaText: 'ニッカホーム Re:estで外壁見積りを比べる',
      stickyText: 'Re:estで相場確認',
      expectedPayoutYen: 20000,
      status: 'live',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+D9HOPM+5UT6+5YJRM',
      clickIdParam: 'sid'
    },
    a8_gaisou_hikaku: {
      id: 'a8_gaisou_hikaku',
      category: 'exterior',
      shortName: '外装工事ヒカーク',
      ctaMini: '地元の優良塗装店を一括比較｜無料・最短60秒',
      ctaText: '外装工事ヒカークで外壁の相場を見る',
      stickyText: 'ヒカークで相場確認',
      expectedPayoutYen: 10000,
      status: 'live',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+D8ATI2+5S9I+5ZEMP',
      clickIdParam: 'sid'
    },
    a8_select_navi: {
      id: 'a8_select_navi',
      category: 'exterior',
      shortName: '外壁塗装セレクトナビ',
      ctaMini: '老舗比較サイト｜無料・最大5社一括見積り',
      ctaText: '外壁塗装セレクトナビで優良社の見積りを比べる',
      stickyText: 'セレクトナビで確認',
      expectedPayoutYen: 20000,
      status: 'pending',
      fallbackId: 'a8_nikka_reest',
      url: '',
      clickIdParam: 'sid'
    },
    a8_gaiheki_partners: {
      id: 'a8_gaiheki_partners',
      category: 'exterior',
      shortName: '外壁塗装パートナーズ',
      ctaMini: '建築士運営・自社施工店のみ厳選｜無料比較',
      ctaText: '外壁塗装パートナーズで優良施工店の相場を見る',
      stickyText: 'パートナーズで確認',
      expectedPayoutYen: 14000,
      status: 'pending',
      fallbackId: 'a8_nikka_reest',
      url: '',
      clickIdParam: 'sid'
    },
    a8_gaiheki_ikkatsu_net: {
      id: 'a8_gaiheki_ikkatsu_net',
      category: 'exterior',
      shortName: '外壁塗装一括net',
      ctaMini: '全国対応・無料で複数社を比較｜最短60秒',
      ctaText: '外壁塗装一括netで適正価格をチェックする',
      stickyText: '一括netで相場確認',
      expectedPayoutYen: 11000,
      status: 'pending',
      fallbackId: 'a8_gaisou_hikaku',
      url: '',
      clickIdParam: 'sid'
    },
    a8_ad_home: {
      id: 'a8_ad_home',
      category: 'solar',
      shortName: 'AD-HOME',
      ctaMini: '太陽光・蓄電池の優良社比較｜無料・最短60秒',
      ctaText: 'AD-HOMEで太陽光・蓄電池を比較する',
      stickyText: 'AD-HOMEで試算',
      expectedPayoutYen: 10000,
      status: 'live',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+CWE5EI+5K96+5YJRM',
      clickIdParam: 'sid'
    },
    a8_eco_ene: {
      id: 'a8_eco_ene',
      category: 'solar',
      shortName: 'エコ×エネの相談窓口',
      ctaMini: '業界最大級の太陽光・蓄電池比較｜無料相談',
      ctaText: 'エコ×エネで蓄電池の相場を比較する',
      stickyText: 'エコ×エネで試算',
      expectedPayoutYen: 10000,
      status: 'live',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+CVSPSQ+5CRG+5YJRM',
      clickIdParam: 'sid'
    },
    a8_solar_partners: {
      id: 'a8_solar_partners',
      category: 'solar',
      shortName: 'ソーラーパートナーズ',
      ctaMini: '自社施工店のみ厳選紹介｜無料見積り比較',
      ctaText: 'ソーラーパートナーズで太陽光・蓄電池を比較',
      stickyText: 'ソーラーPで試算',
      expectedPayoutYen: 10000,
      status: 'pending',
      fallbackId: 'a8_ad_home',
      url: '',
      clickIdParam: 'sid'
    },
    a8_tokyo_gas_solar: {
      id: 'a8_tokyo_gas_solar',
      category: 'solar',
      shortName: '東京ガスの太陽光・蓄電池',
      ctaMini: '大手東京ガスグループの安心無料相談',
      ctaText: '東京ガスで太陽光・蓄電池の無料見積りを相談',
      stickyText: '東京ガスで相談',
      expectedPayoutYen: 10000,
      status: 'pending',
      fallbackId: 'a8_eco_ene',
      url: '',
      clickIdParam: 'sid'
    }
  }
};
