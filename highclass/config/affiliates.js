/**
 * ハイキャリちゃん（レーンF：コンサル・ITハイクラス転職専門）
 * 案件別ABテストURL（?v=a〜?v=g）＆見た目・ボタン文言・診断結果完全連動設定
 */
window.LANE_F_CONFIG = {
  siteName: 'ハイキャリちゃん',
  operatorName: 'ハイキャリちゃん運営事務局',
  tags: (function () {
    var host = (typeof window !== 'undefined' && window.location && window.location.hostname) ? window.location.hostname : '';
    var isProd = host === 'nextchoice.jp' || host.endsWith('.nextchoice.jp');
    return {
      metaPixelId: isProd ? '1214341731118434' : '',
      googleAdsId: isProd ? 'AW-18661302554' : '',
      googleAdsLabel: isProd ? 'LyKICL-YydYdEJrCs8JF' : ''
    };
  })(),

  offers: {
    roughlogic: {
      id: 'roughlogic',
      name: 'ラフロジック（コンサル転職専門）',
      shortName: 'ラフロジック',
      badge: 'コンサル出身者が直接支援｜年収800万〜1,500万円帯に強い',
      highlights: ['コンサル特化', 'ケース面接対策', '非公開求人多数'],
      targetProfile: '年収600万円以上・コンサル/事業企画/IT企画経験者',
      desc: 'コンサルファーム出身アドバイザーが直接担当し、ポストコンサル・戦略/総合ファームへの高年収転職とケース面接対策まで伴走してくれる専門エージェントです。',
      ctaText: 'ラフロジックの無料キャリア相談を見る',
      ctaSub: '利用無料・オンライン面談OK（公式サイトへ）',
      stickyText: 'ラフロジックで相談',
      expectedPayoutYen: 18000, // 2026-12-29 A8即時承認（18,000円・確定66.66%・リスティング可）
      status: 'live',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BJ2A1+BG00XU+5QBI+5YJRM',
      clickIdParam: 'sid'
    },
    jac: {
      id: 'jac',
      name: 'JAC Recruitment（ハイクラス総合）',
      shortName: 'JAC Recruitment',
      badge: '外資系・グローバル企業・管理職の定番｜実測満足度が高い大手',
      highlights: ['管理職・専門職', '両面型担当制', '外資・大手豊富'],
      targetProfile: '年収600万円以上・30代〜50代の管理職/専門職',
      desc: '企業側と求職者側を同じコンサルタントが担当する両面型だからこそ、経営陣の本音やポジション背景まで把握した高精度な年収交渉に強い大手エージェントです。',
      ctaText: 'JAC Recruitmentの無料転職サポートを見る',
      ctaSub: '利用無料・登録約60秒（公式サイトへ）',
      stickyText: 'JACで無料相談',
      expectedPayoutYen: 13384,
      status: 'pending',
      fallbackId: 'roughlogic',
      url: '',
      clickIdParam: 'sid'
    },
    concord: {
      id: 'concord',
      name: 'コンコードエグゼクティブグループ',
      shortName: 'コンコード',
      badge: '日本ヘッドハンター大賞コンサル部門初代MVP｜中長期キャリア設計',
      highlights: ['コンサル部門MVP', '経営幹部案件', '中長期伴走'],
      targetProfile: '年収700万円以上・戦略コンサル/CxO候補',
      desc: '戦略コンサル・PEファンド・大手事業会社の経営幹部ポジションに強みを持ち、目先の転職だけでなく10年単位のキャリア戦略から相談できる実績派です。',
      ctaText: 'コンコードの無料面談を申し込む',
      ctaSub: '利用無料・ハイクラス専門（公式サイトへ）',
      stickyText: 'コンコードで相談',
      expectedPayoutYen: 18000,
      status: 'pending',
      fallbackId: 'roughlogic',
      url: '',
      clickIdParam: 'sid'
    },
    myvision: {
      id: 'myvision',
      name: 'MyVision（コンサル転職特化）',
      shortName: 'MyVision',
      badge: '国内ほぼ全コンサルファームと提携｜未経験からの高年収挑戦も対応',
      highlights: ['全ファーム網羅', '徹底面接対策', '年収UP実績多数'],
      targetProfile: '20代〜40代・コンサル/DX/IT領域で年収アップ志向',
      desc: 'ビッグ4から戦略ブティックまで幅広いファームと太いパイプを持ち、独自の面接対策メソッドで内定率とオファー年収の底上げに定評があります。',
      ctaText: 'MyVisionの無料面談を見る',
      ctaSub: '利用無料・コンサル専門（公式サイトへ）',
      stickyText: 'MyVisionで相談',
      expectedPayoutYen: 18000,
      status: 'pending',
      fallbackId: 'roughlogic',
      url: '',
      clickIdParam: 'sid'
    },
    ageless: {
      id: 'ageless',
      name: 'エイジレスエージェント（40〜50代IT特化）',
      shortName: 'エイジレス',
      badge: '40〜50代IT人材の年収アップ特化｜年齢の壁を超えたハイクラス求人',
      highlights: ['40〜50代IT特化', 'PM/ITコンサル', '高単価案件'],
      targetProfile: '40〜50代・ITコンサル/PM/SE経験者',
      desc: '40代・50代のIT人材・プロジェクトマネージャー・ITコンサルに特化し、経験価値を正当評価する事業会社・SIer・ファームの高年収求人を厳選紹介しています。',
      ctaText: 'エイジレスエージェントの無料面談を見る',
      ctaSub: '40〜50代IT向け・利用無料（公式サイトへ）',
      stickyText: 'エイジレスで相談',
      expectedPayoutYen: 19690,
      status: 'pending',
      fallbackId: 'roughlogic',
      url: '',
      clickIdParam: 'sid'
    },
    techclips: {
      id: 'techclips',
      name: 'TechClipsエージェント（ITエンジニア専門）',
      shortName: 'TechClips',
      badge: '年収500万〜1,000万円超の自社開発・事業会社エンジニアに特化',
      highlights: ['自社開発中心', '現役エンジニア支援', '年収UP特化'],
      targetProfile: '実務経験のあるITエンジニア・テックリード',
      desc: 'エンジニア出身のコンサルタントが技術スタックを正確に理解したうえで、高年収の自社開発・事業会社ポジションを紹介してくれるIT専門サービスです。',
      ctaText: 'TechClipsエージェントで高年収求人を見る',
      ctaSub: 'ITエンジニア専門・利用無料（公式サイトへ）',
      stickyText: 'TechClipsで見る',
      expectedPayoutYen: 22000,
      status: 'pending',
      fallbackId: 'roughlogic',
      url: '',
      clickIdParam: 'sid'
    },
    techgo: {
      id: 'techgo',
      name: 'TechGo（ITハイクラス転職）',
      shortName: 'TechGo',
      badge: 'テック領域のハイクラス・PdM・テックリード特化',
      highlights: ['ITハイクラス', 'PdM/VPoE枠', '非公開求人'],
      targetProfile: 'ITエンジニア・PdM・EM・テックリード',
      desc: '成長テック企業やメガベンチャーのPdM・EM・シニアエンジニアなど、一般公開されないハイクラス求人を中心に年収交渉までサポートします。',
      ctaText: 'TechGoの無料面談を予約する',
      ctaSub: 'ITハイクラス向け・利用無料（公式サイトへ）',
      stickyText: 'TechGoで相談',
      expectedPayoutYen: 18000,
      status: 'pending',
      fallbackId: 'roughlogic',
      url: '',
      clickIdParam: 'sid'
    }
  },

  abVariants: {
    a: { label: 'ラフロジック コンサル転職 1.8万(A8即時承認・本番稼働)', primaryId: 'roughlogic' },
    b: { label: 'JAC Recruitment 1.34万(VC申請済)', primaryId: 'jac' },
    c: { label: 'コンコード 1.8万(A8申請済)', primaryId: 'concord' },
    d: { label: 'MyVision 1.8万(A8申請済)', primaryId: 'myvision' },
    e: { label: 'エイジレス 40〜50代IT 1.97万〜(VC即時提携)', primaryId: 'ageless' },
    f: { label: 'TechClips ITエンジニア 2.2万(VC即時提携)', primaryId: 'techclips' },
    g: { label: 'TechGo ITハイクラス 1.8万(A8申請済)', primaryId: 'techgo' }
  }
};
