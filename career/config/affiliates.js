/**
 * ひるナース｜ASP送客リンク・公式ロゴ差替・広告計測タグ設定
 * - 狭小テーマ特化：看護師の「日勤のみ・病院以外」転職
 * - ASP提携通過後、url にアフィリエイトリンク、officialLogoUrl にASP公式ロゴURLを設定可能
 */
window.NURSE_GUIDE_CONFIG = {
  siteName: 'ひるナース',
  tags: (function () {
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
  defaultSubIdParam: 'pbid',
  passRawUtm: false,
  affiliates: {
    nursesenka: {
      id: 'nursesenka',
      rank: 1,
      name: 'ナース専科 転職',
      subName: '旧：ナース人材バンク',
      badge: '人気 No.1｜迷ったらまず1社目',
      highlights: ['24万件以上', '地域担当制', 'LINE相談OK'],
      highlightLabels: ['取り扱い累計', '強み', '連絡'],
      desc: 'エリア専任の担当者が、地元の「日勤のみ・病院以外の非公開求人」をピックアップ！残業や有給消化率も応募前に教えてもらえるから安心だよ。',
      ctaText: 'ナース専科 転職で求人を見る',
      ctaSub: '登録約60秒・利用無料（公式サイトへ）',
      stickyText: 'ナース専科で見る →',
      themeColor: '#e84d6b',
      themeDark: '#b33650',
      themeSoft: '#fff4f6',
      themeBorder: '#f7cdd6',
      ctaGradTop: '#ff7994',
      logoSvg: '<rect width="40" height="40" rx="10" fill="#e84d6b"/><path d="M17 9h6v8h8v6h-8v8h-6v-8H9v-6h8V9z" fill="#ffffff"/>',
      expectedPayoutYen: 26000, // A8申請中（26,000円・確定99.31%）
      url: 'https://tenshoku.nurse-senka.com/',
      officialLogoUrl: '',
      subIdParam: 'sid',
      asp: 'A8.net / afb / レントラックス'
    },
    levwell: {
      id: 'levwell',
      rank: 2,
      name: 'レバウェル看護',
      subName: '旧：看護のお仕事',
      badge: '職場の内部情報重視｜LINEで楽々相談',
      highlights: ['15万件以上', '人間関係情報', 'LINE中心OK'],
      highlightLabels: ['公開求人数', '強み', 'やり取り'],
      desc: '職場のリアルな人間関係や離職率・残業の実態を事前に教えてくれるのが強み！電話が苦手な人でもLINE中心で日勤求人を探せるよ。',
      ctaText: 'レバウェル看護で内部情報を見る',
      ctaSub: 'LINE相談OK・利用無料（公式サイトへ）',
      stickyText: 'レバウェルで見る →',
      themeColor: '#17a69a',
      themeDark: '#0d665e',
      themeSoft: '#effaf9',
      themeBorder: '#bce8e3',
      ctaGradTop: '#27bdb0',
      logoSvg: '<rect width="40" height="40" rx="10" fill="#17a69a"/><path d="M20 30s-9-5.8-9-12.4A5.4 5.4 0 0 1 20 14a5.4 5.4 0 0 1 9 3.6C29 24.2 20 30 20 30z" fill="#ffffff"/>',
      expectedPayoutYen: 15000, // A8申請中（15,000円・確定88.89%）
      url: 'https://kango-oshigoto.jp/',
      officialLogoUrl: '',
      subIdParam: 'sid',
      asp: 'A8.net / afb / レントラックス'
    },
    nursehatarako: {
      id: 'nursehatarako',
      rank: 3,
      name: 'ナースではたらこ',
      subName: 'ディップ運営・逆指名対応',
      badge: '希望の職場を逆指名｜全国対応',
      highlights: ['全国9万件超', '逆指名OK', '24時間窓口'],
      highlightLabels: ['求人数', '強み', '相談窓口'],
      desc: '気になっている近所のクリニックや企業に空きがあるか、代わりに確認してくれる「逆指名」ができるのが特徴！手厚いフォローが評判だよ。',
      ctaText: 'ナースではたらこで求人を見る',
      ctaSub: '逆指名対応・利用無料（公式サイトへ）',
      stickyText: 'はたらこで見る →',
      themeColor: '#e06b2b',
      themeDark: '#9a4313',
      themeSoft: '#fff7f0',
      themeBorder: '#f6d2b8',
      ctaGradTop: '#f58442',
      logoSvg: '<rect width="40" height="40" rx="10" fill="#e06b2b"/><circle cx="20" cy="20" r="9" fill="none" stroke="#ffffff" stroke-width="4"/>',
      expectedPayoutYen: 15000, // A8申請中（15,000円・確定74.27%）
      url: 'https://iryo-de-hatarako.net/',
      officialLogoUrl: '',
      subIdParam: 'sid',
      asp: 'A8.net'
    },
    supernurse: {
      id: 'supernurse',
      rank: 4,
      name: 'スーパーナース',
      subName: '長期派遣・応援ナース・高時給特化',
      badge: '高時給×日勤の長期派遣｜応援ナース',
      highlights: ['登録14万人超', '高時給派遣', '30年超実績'],
      highlightLabels: ['登録実績', '強み', '運営歴'],
      desc: '正社員に縛られず「日勤のみ・高時給の長期派遣」や期間限定の応援ナースでしっかり稼ぎたい看護師さんに人気！働き方の自由度が高いよ。',
      ctaText: 'スーパーナース長期派遣で求人を見る',
      ctaSub: '長期派遣向け・登録無料（公式サイトへ）',
      stickyText: 'スーパーナース →',
      themeColor: '#2563eb',
      themeDark: '#1d4ed8',
      themeSoft: '#eff6ff',
      themeBorder: '#bfdbfe',
      ctaGradTop: '#3b82f6',
      logoSvg: '<rect width="40" height="40" rx="10" fill="#2563eb"/><path d="M13 21l5 5 10-12" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
      expectedPayoutYen: 22000, // バリューコマース即時提携済み（22,000〜28,600円）
      url: 'https://www.supernurse.co.jp/',
      officialLogoUrl: '',
      subIdParam: 'sid',
      asp: 'バリューコマース'
    },
    clears: {
      id: 'clears',
      rank: 5,
      name: 'クリアス看護',
      subName: '医療系転職プロによる個別サポート',
      badge: '丁寧な個別面談｜条件交渉に強い',
      highlights: ['非公開求人', '条件交渉◎', '個別面談'],
      highlightLabels: ['求人', '強み', '相談方式'],
      desc: '医療業界に詳しい専任アドバイザーが、希望の勤務時間や給与条件を丁寧にヒアリングしてぴったりの日勤職場を提案してくれるよ。',
      ctaText: 'クリアス看護で無料面談を見る',
      ctaSub: '利用無料・じっくり相談（公式サイトへ）',
      stickyText: 'クリアス看護 →',
      themeColor: '#7c3aed',
      themeDark: '#5b21b6',
      themeSoft: '#f5f3ff',
      themeBorder: '#ddd6fe',
      ctaGradTop: '#8b5cf6',
      logoSvg: '<rect width="40" height="40" rx="10" fill="#7c3aed"/><path d="M20 10l3 7h7l-5.5 4.5 2 7-6.5-4.5-6.5 4.5 2-7L10 17h7z" fill="#ffffff"/>',
      expectedPayoutYen: 20000, // A8申請中（20,000円・承認後にURL投入で自動切替）
      fallbackId: 'nursesenka',
      url: '',
      officialLogoUrl: '',
      subIdParam: 'sid',
      asp: 'A8.net'
    },
    mynavi: {
      id: 'mynavi',
      rank: 6,
      name: 'マイナビ看護師',
      subName: '病院以外の求人に強い',
      badge: '企業・美容・健診に強い大手',
      highlights: ['全国展開', '病院外豊富', '丁寧面談'],
      highlightLabels: ['エリア', '強み', '相談'],
      themeColor: '#1791d0',
      themeDark: '#0b5982',
      themeSoft: '#eff8fd',
      themeBorder: '#bfe2f6',
      ctaGradTop: '#32a8e3',
      desc: '企業看護師や美容クリニック・健診センターなど病院以外の求人が豊富。大手ならではの安心感で初めての日勤転職にも選ばれるよ。',
      ctaText: 'マイナビ看護師で求人を見る',
      ctaSub: '利用無料・病院以外の非公開求人を確認',
      stickyText: 'マイナビで見る →',
      url: 'https://kango.mynavi.jp/',
      officialLogoUrl: '',
      subIdParam: 'pbid',
      asp: 'A8.net / afb / アクセストレード'
    }
  },

  // 看護師転職専用 ABテスト用バリアント（?v=a 〜 ?v=e。ハイクラス転職は別サイト /highclass/ へ完全分離）
  abVariants: {
    a: { label: 'ナース専科 転職 2.6万円(確定99.3%)', primaryAffId: 'nursesenka' },
    b: { label: 'レバウェル看護 1.5万円(確定88.9%)', primaryAffId: 'levwell' },
    c: { label: 'ナースではたらこ 1.5万円(確定74.3%)', primaryAffId: 'nursehatarako' },
    d: { label: 'スーパーナース長期派遣 2.2〜2.86万円(VC即時提携)', primaryAffId: 'supernurse' },
    e: { label: 'クリアス看護 2万円(A8申請中)', primaryAffId: 'clears' }
  }
};
