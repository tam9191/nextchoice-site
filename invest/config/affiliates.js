/**
 * マンション投資ちゃん（マンション投資比較メディア）
 * 提携先リンク・広告計測設定ファイル
 */
window.SITE_CONFIG = {
  mediaName: "マンション投資ちゃん",
  operatorName: "マンション投資ちゃん編集部",
  contactLabel: "お問い合わせ窓口（公開時に専用フォームURLを設置）",
  updatedLabel: "2026年12月最新",

  // 広告計測タグ設定（本番ドメイン nextchoice.jp 配下で自動有効化）
  tracking: (function () {
    var host = (typeof window !== "undefined" && window.location && window.location.hostname) ? window.location.hostname : "";
    var isProd = host === "nextchoice.jp" || host.endsWith(".nextchoice.jp");
    return {
      metaPixelId: isProd ? "1214341731118434" : "",
      googleAdsId: isProd ? "AW-18661302554" : "",
      googleAdsConversionLabel: isProd ? "LyKICL-YydYdEJrCs8JF" : "",
      yahooAdsId: "",
      yahooConversionLabel: "",
      lineTagId: "",
      passThroughParams: [
        "v", "fbclid", "gclid", "yclid", "ldtag_cl",
        "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"
      ]
    };
  })(),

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
      expectedPayoutYen: 37485, // 2026-12-29 A8即時承認（個別面談37,485円）
      url: "https://px.a8.net/svt/ejp?a8mat=4BJ2A1+BIZ6YQ+40OC+BWVTE",
      isPlaceholderUrl: false,
      aspParamKey: "sid",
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
    },
    figic: {
      id: "figic",
      name: "フィジック（FIGIC）",
      shortName: "FIGIC",
      badge: "データドリブン投資判断｜FPによる1Rマンション無料オンライン面談",
      targetIncome: "個人年収500万円以上目安",
      ctaText: "フィジック（FIGIC）の無料オンライン面談を見る",
      summaryDesc: "FPによる中立的な収支データ分析をもとに、都心ワンルームマンション投資の可否と融資条件をオンラインで比較相談できます。",
      expectedPayoutYen: 30000, // A8申請中（30,000円）
      fallbackKey: "jpreturns",
      url: "",
      aspParamKey: "sid",
      appendUtm: false
    },
    wealthcoach: {
      id: "wealthcoach",
      name: "ウェルスコーチ（一括比較）",
      shortName: "ウェルスコーチ",
      badge: "不動産投資の一括比較｜複数社の提案をまとめて見比べ",
      targetIncome: "個人年収500万円以上目安",
      ctaText: "ウェルスコーチで複数社の条件を無料比較する",
      summaryDesc: "1社だけで決めたくない方向けに、条件に合う不動産投資会社の提案・金利条件をまとめて比較できる無料面談窓口です。",
      expectedPayoutYen: 15000, // A8申請中（15,000円・確定66.66%）
      fallbackKey: "jpreturns",
      url: "",
      aspParamKey: "sid",
      appendUtm: false
    },
    jpreturnsDoc: {
      id: "jpreturnsDoc",
      name: "JPリターンズ（無料資料請求）",
      shortName: "JPリターンズ資料請求",
      badge: "まずはスマホで情報収集｜超都心マンション投資の無料ガイド",
      targetIncome: "個人年収500万円以上目安",
      ctaText: "JPリターンズの無料資料を取り寄せる",
      summaryDesc: "いきなり個別面談はハードルが高い方向けに、都心駅近マンションの収支事例と仕組みをスマホで手軽に確認できる資料請求窓口です。",
      expectedPayoutYen: 12495, // A8申請中（12,495円・確定69.23%）
      fallbackKey: "jpreturns",
      url: "",
      aspParamKey: "sid",
      appendUtm: false
    },
    landnet: {
      id: "landnet",
      name: "ランドネット（無料個別相談）",
      shortName: "ランドネット",
      badge: "東証スタンダード上場｜中古マンション直接仕入・入居率98%超",
      targetIncome: "個人年収800万円超・25〜54歳（上場企業・公務員等）",
      ctaText: "ランドネットの無料個別相談を見る",
      summaryDesc: "東証スタンダード上場・直接仕入の豊富な物件データから、高年収層向けに中古マンションの収支設計を個別相談できます。",
      expectedPayoutYen: 11000, // バリューコマース提携待ち（11,000円）
      fallbackKey: "jpreturns",
      url: "",
      aspParamKey: "sid",
      appendUtm: false
    }
  },

  // 案件別ABテスト用バリアント（?v=a 〜 ?v=g で主力飛び先を切替＆計測IDへ刻印）
  abVariants: {
    a: { label: "JPリターンズ個別面談 37,485円(A8即時承認・本番稼働)", primaryKey: "jpreturns" },
    b: { label: "RENOSY不動産投資 17,217円(VC提携待ち)", primaryKey: "renosy" },
    c: { label: "フィジックFIGIC面談 3万円(A8審査後切替)", primaryKey: "figic" },
    d: { label: "ウェルスコーチ一括比較 1.5万円(A8審査後切替)", primaryKey: "wealthcoach" },
    e: { label: "JPリターンズ資料請求 12,495円(低ハードル比較テスト)", primaryKey: "jpreturnsDoc" },
    f: { label: "ランドネット個別相談 1.1万円(年収800万超テスト)", primaryKey: "landnet" },
    g: { label: "GLM/クローズド特単枠(3〜5万円帯)", primaryKey: "glm" }
  }
};
