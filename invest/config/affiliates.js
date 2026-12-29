/**
 * マンション投資ちゃん（マンション投資比較メディア）
 * 提携先リンク・広告計測設定ファイル
 */
window.SITE_CONFIG = {
  mediaName: "マンション投資ちゃん",
  operatorName: "マンション投資ちゃん編集部",
  contactLabel: "お問い合わせ窓口（公開時に専用フォームURLを設置）",
  updatedLabel: "2026年12月最新",

  // 広告計測タグ設定（本番配信前に各媒体IDを設定）
  tracking: {
    metaPixelId: "",
    googleAdsId: "",
    googleAdsConversionLabel: "",
    yahooAdsId: "",
    yahooConversionLabel: "",
    lineTagId: "",
    passThroughParams: [
      "fbclid", "gclid", "yclid", "ldtag_cl",
      "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"
    ]
  },

  // 掲載サービス設定（各社提携承認後に正規リンクへ差し替え）
  affiliates: {
    renosy: {
      id: "renosy",
      name: "RENOSY（リノシー）",
      shortName: "RENOSY",
      rank: 1,
      badge: "総合おすすめ第1位｜AI管理×都心築浅中古",
      url: "https://www.renosy.com/asset",
      isPlaceholderUrl: true,
      aspParamKey: "af_sub1",
      appendUtm: false,
      targetIncome: "個人年収500万円以上",
      targetJob: "上場企業・大手会社員・公務員・医師・士業など（勤続1年以上目安）",
      area: "東京23区・横浜・川崎・大阪・福岡など主要都市部",
      occupancy: "99.6%（2025年10月時点・RENOSY公式中古マンション実績）",
      ctaText: "RENOSYの無料オンライン面談・資料を見る"
    },
    jpreturns: {
      id: "jpreturns",
      name: "JPリターンズ（J.P.RETURNS）",
      shortName: "JPリターンズ",
      rank: 2,
      badge: "立地・高年収相談第2位｜超都心×駅近×専属コンサル",
      url: "https://jpreturns.com/",
      isPlaceholderUrl: true,
      aspParamKey: "af_sub1",
      appendUtm: false,
      targetIncome: "個人年収500万円〜700万円以上目安",
      targetJob: "会社員・公務員・医師・看護師・薬剤師など（勤続2年以上目安）",
      area: "東京23区・横浜・川崎の超都心・駅近エリア中心",
      occupancy: "99.98%（2026年3月末時点・J.P.RETURNS公式LP記載実績）",
      ctaText: "JPリターンズの無料個別相談・資料を見る"
    },
    glm: {
      id: "glm",
      name: "グローバル・リンク・マネジメント",
      shortName: "GLM（東証プライム上場）",
      rank: 3,
      badge: "上場企業の安心感第3位｜東京23区自社開発ブランド",
      url: "https://www.global-link-m.com/",
      isPlaceholderUrl: true,
      aspParamKey: "af_sub1",
      appendUtm: false,
      targetIncome: "個人年収500万円以上目安",
      targetJob: "会社員・公務員・専門職など安定収入のある方",
      area: "東京23区中心（自社ブランド「アルテシモ」シリーズ等）",
      occupancy: "年間平均98%超を14期連続維持（グローバル・リンク・マネジメント公式IR公表実績）",
      ctaText: "グローバル・リンク・マネジメントの無料面談を見る"
    }
  }
};
