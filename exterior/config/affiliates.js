/**
 * リフォームちゃん（レーンB：外壁塗装 × 太陽光・蓄電池）
 * 高単価ASP送客・広告計測・クロス送客設定ファイル
 *
 * 【運用方針】
 * - 広告主力はすべて成果単価10,000円以上（理想15,000〜40,000円帯）に限定
 * - 相見積もり漫画LP（exterior/index.html デフォルトおよび /exterior/b/）は本物の一括比較案件「外装工事ヒカーク（10,000円）」へ送客
 * - 単一施工会社1社の「ニッカホーム Re:est（20,000円）」は専用直営LP（exterior/reest.html → /exterior/reest/a/）および /exterior/a/ で「一括サイトの営業電話ラッシュなし・中間マージン0円の大手直営Webセルフ概算」として正直に訴求・送客
 * - 外壁塗装で足場を組む築10年超戸建て向けに確定率100%「AD-HOME（10,000円）」をクロス送客
 */
window.LANE_B_CONFIG = {
  siteName: 'リフォームちゃん',
  operatorName: 'リフォームちゃん運営事務局',
  mode: 'asp',

  // 広告計測タグID（本番ドメイン nextchoice.jp 配下でのみ自動有効化）
  adTags: (function () {
    var host = (typeof window !== 'undefined' && window.location && window.location.hostname) ? window.location.hostname : '';
    var isProd = host === 'nextchoice.jp' || host.endsWith('.nextchoice.jp');
    return {
      metaPixelId: isProd ? '1214341731118434' : '',
      googleAdsId: isProd ? 'AW-18661302554' : '',
      googleConvLabel: isProd ? 'MtcmCK2kndgdEJrCs8JF' : '',
      yahooAccountId: '',
      lineTagId: ''
    };
  })(),

  // デフォルトオファー（親URL /exterior/ は相見積もり漫画と100%一致する外装工事ヒカークを主役に設定）
  offers: {
    exterior_main: {
      id: 'a8_gaisou_hikaku',
      category: 'exterior',
      shortName: '外装工事ヒカーク',
      label: '外壁・屋根塗装の優良店一括見積もり【外装工事ヒカーク】',
      aspName: 'a8',
      expectedPayoutYen: 10000,
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+D8ATI2+5S9I+5ZEMP',
      clickIdParam: 'sid'
    },
    exterior_direct: {
      id: 'a8_nikka_reest',
      category: 'exterior',
      shortName: 'ニッカホーム Re:est',
      label: '大手直営Webセルフ概算見積もり【ニッカホーム Re:est】',
      aspName: 'a8',
      expectedPayoutYen: 20000,
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+D9HOPM+5UT6+5YJRM',
      clickIdParam: 'sid'
    },
    exterior_sub: {
      id: 'a8_nikka_reest',
      category: 'exterior',
      shortName: 'ニッカホーム Re:est',
      label: '大手直営Webセルフ概算見積もり【ニッカホーム Re:est】',
      aspName: 'a8',
      expectedPayoutYen: 20000,
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+D9HOPM+5UT6+5YJRM',
      clickIdParam: 'sid'
    },
    solar_main: {
      id: 'a8_ad_home',
      category: 'solar',
      shortName: 'AD-HOME',
      label: '太陽光パネル・蓄電池 見積り比較【AD-HOME】',
      aspName: 'a8',
      expectedPayoutYen: 10000,
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+CWE5EI+5K96+5YJRM',
      clickIdParam: 'sid'
    },
    solar_battery_sub: {
      id: 'a8_eco_ene',
      category: 'solar',
      shortName: 'エコ×エネの相談窓口',
      label: '太陽光・蓄電池一括見積もり【エコ×エネの相談窓口】',
      aspName: 'a8',
      expectedPayoutYen: 10000,
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+CVSPSQ+5CRG+5YJRM',
      clickIdParam: 'sid'
    }
  },

  // 案件別ABテスト用バリアント定義（?v=a 〜 ?v=g / 独立クリーンパス /a/ 〜 /g/）
  abVariants: {
    a: { label: '外壁:ニッカホーム直営2万 × 太陽光:AD-HOME1万', exterior_main: 'a8_nikka_reest', solar_main: 'a8_ad_home' },
    b: { label: '外壁:ヒカーク一括比較1万 × 太陽光:AD-HOME1万', exterior_main: 'a8_gaisou_hikaku', solar_main: 'a8_ad_home' },
    c: { label: '外壁:セレクトナビ2万(審査後切替) × 太陽光:AD-HOME1万', exterior_main: 'a8_select_navi', solar_main: 'a8_ad_home' },
    d: { label: '外壁:外壁塗装パートナーズ1.4万(審査後切替) × 太陽光:エコ×エネ1万', exterior_main: 'a8_gaiheki_partners', solar_main: 'a8_eco_ene' },
    e: { label: '外壁:外壁塗装一括net1.1万(審査後切替) × 太陽光:ソーラーパートナーズ1万', exterior_main: 'a8_gaiheki_ikkatsu_net', solar_main: 'a8_solar_partners' },
    f: { label: '外壁:ニッカホーム直営2万 × 太陽光:エコ×エネ1万', exterior_main: 'a8_nikka_reest', solar_main: 'a8_eco_ene' },
    g: { label: '外壁:ヒカーク一括比較1万 × 太陽光:東京ガス太陽光1万(審査後切替)', exterior_main: 'a8_gaisou_hikaku', solar_main: 'a8_tokyo_gas_solar' }
  },

  // ABテスト用オファープール（承認済みは実URL、審査中の一括比較案件は本物の一括比較であるヒカークへ安全フォールバック）
  offerPool: {
    a8_nikka_reest: {
      id: 'a8_nikka_reest',
      category: 'exterior',
      offerType: 'direct_single',
      shortName: 'ニッカホーム Re:est',
      ctaMini: '営業電話ラッシュなし｜大手直営Webセルフ概算',
      ctaText: '営業電話ラッシュなし！Webで自宅の外壁概算見積もりを見る ▶',
      stickyText: 'Re:estでWeb概算',
      expectedPayoutYen: 20000,
      status: 'live',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+D9HOPM+5UT6+5YJRM',
      clickIdParam: 'sid'
    },
    a8_gaisou_hikaku: {
      id: 'a8_gaisou_hikaku',
      category: 'exterior',
      offerType: 'multi_compare',
      shortName: '外装工事ヒカーク',
      ctaMini: '完全無料・最短15秒｜審査通過の優良塗装店を比較',
      ctaText: 'まずは完全無料・最短15秒！自宅の外壁相場と助成金対象を調べる ▶',
      stickyText: 'ヒカークで相場比較',
      expectedPayoutYen: 10000,
      status: 'live',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+D8ATI2+5S9I+5ZEMP',
      clickIdParam: 'sid'
    },
    a8_select_navi: {
      id: 'a8_select_navi',
      category: 'exterior',
      offerType: 'multi_compare',
      shortName: '外壁塗装セレクトナビ',
      ctaMini: '老舗比較サイト｜無料・最大5社一括見積り',
      ctaText: '外壁塗装セレクトナビで優良社の見積りを比べる ▶',
      stickyText: 'セレクトナビで確認',
      expectedPayoutYen: 20000,
      status: 'pending',
      fallbackId: 'a8_gaisou_hikaku',
      url: '',
      clickIdParam: 'sid'
    },
    a8_gaiheki_partners: {
      id: 'a8_gaiheki_partners',
      category: 'exterior',
      offerType: 'multi_compare',
      shortName: '外壁塗装パートナーズ',
      ctaMini: '建築士運営・自社施工店のみ厳選｜無料比較',
      ctaText: '外壁塗装パートナーズで優良施工店の相場を見る ▶',
      stickyText: 'パートナーズで確認',
      expectedPayoutYen: 14000,
      status: 'pending',
      fallbackId: 'a8_gaisou_hikaku',
      url: '',
      clickIdParam: 'sid'
    },
    a8_gaiheki_ikkatsu_net: {
      id: 'a8_gaiheki_ikkatsu_net',
      category: 'exterior',
      offerType: 'multi_compare',
      shortName: '外壁塗装一括net',
      ctaMini: '全国対応・無料で複数社を比較｜最短60秒',
      ctaText: '外壁塗装一括netで適正価格をチェックする ▶',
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
      offerType: 'solar_compare',
      shortName: 'AD-HOME',
      ctaMini: '足場共用で20万円節約｜太陽光・蓄電池補助金比較',
      ctaText: '足場共用でお得！屋根×太陽光・蓄電池の補助金を無料チェック ▶',
      stickyText: 'AD-HOMEで試算',
      expectedPayoutYen: 10000,
      status: 'live',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+CWE5EI+5K96+5YJRM',
      clickIdParam: 'sid'
    },
    a8_eco_ene: {
      id: 'a8_eco_ene',
      category: 'solar',
      offerType: 'solar_compare',
      shortName: 'エコ×エネの相談窓口',
      ctaMini: '業界最大級の太陽光・蓄電池比較｜無料相談',
      ctaText: 'エコ×エネで太陽光・蓄電池の補助金と相場を比較する ▶',
      stickyText: 'エコ×エネで試算',
      expectedPayoutYen: 10000,
      status: 'live',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ1HU+CVSPSQ+5CRG+5YJRM',
      clickIdParam: 'sid'
    },
    a8_solar_partners: {
      id: 'a8_solar_partners',
      category: 'solar',
      offerType: 'solar_compare',
      shortName: 'ソーラーパートナーズ',
      ctaMini: '自社施工店のみ厳選紹介｜無料見積り比較',
      ctaText: 'ソーラーパートナーズで太陽光・蓄電池を比較 ▶',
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
      offerType: 'solar_compare',
      shortName: '東京ガスの太陽光・蓄電池',
      ctaMini: '大手東京ガスグループの安心無料相談',
      ctaText: '東京ガスで太陽光・蓄電池の無料見積りを相談 ▶',
      stickyText: '東京ガスで相談',
      expectedPayoutYen: 10000,
      status: 'pending',
      fallbackId: 'a8_eco_ene',
      url: '',
      clickIdParam: 'sid'
    }
  }
};
