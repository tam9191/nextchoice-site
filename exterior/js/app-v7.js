/**
 * リフォームちゃん v7 連動スクリプト（老眼対応・文字拡大版）
 * - 47都道府県タップ表を動的生成し、全県リンクへ A〜G バリアント対応の本番ASP URL＋sid刻印を付与
 * - 案B（#2外壁塗装123完全コピー）の1位・2位・3位を affiliates.js の現在バリアントへ完全同期
 *   比較表内は見やすさ最優先の短いサービス名・短い強みへ整理（詳細ブロックはフル名称表示）
 */
(function () {
  'use strict';

  var REGIONS = [
    { name: '北海道・東北', prefs: ['北海道', '青森県', '秋田県', '山形県', '岩手県', '宮城県', '福島県'] },
    { name: '関東', prefs: ['東京都', '神奈川県', '千葉県', '埼玉県', '茨城県', '群馬県', '栃木県'] },
    { name: '中部', prefs: ['新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県', '静岡県', '愛知県'] },
    { name: '関西', prefs: ['大阪府', '兵庫県', '京都府', '三重県', '滋賀県', '奈良県', '和歌山県'] },
    { name: '中国・四国', prefs: ['鳥取県', '島根県', '岡山県', '広島県', '山口県', '徳島県', '香川県', '愛媛県', '高知県'] },
    { name: '九州・沖縄', prefs: ['福岡県', '大分県', '佐賀県', '長崎県', '熊本県', '宮崎県', '鹿児島県', '沖縄県'] }
  ];

  var SERVICE_PROFILES = {
    a8_nikka_reest: {
      name: 'ニッカホーム Re:est',
      tableName: 'ニッカホーム Re:est',
      img: 'img/v7_b_svc_nikka.jpg',
      alt: 'ニッカホーム Re:est 外壁・屋根リフォーム一括見積もり画面イメージ',
      tablePoint: '大手運営で安心・最短60秒比較',
      score: '4.7/5',
      stars: '★★★★★',
      timeLabel: '約60秒',
      satLabel: '4.7/5',
      lead1: 'ニッカホーム Re:estは、全国展開の大手リフォームグループが運営する外壁・屋根リフォームの一括見積もりサービスです。',
      lead2: '複数社の見積りを並べて比較できるため、相場より高額な言い値契約を防ぎながら適正価格を把握できます。',
      lead3: '外壁塗装・屋根塗装・雨漏り修理まで幅広く対応しており、相場確認だけの無料相談もOKです。',
      specs: {
        fee: '完全無料',
        area: '全国対応',
        checkOnly: 'OK（比較のみ可）',
        anon: '無料相談OK',
        feature: '大手グループ運営・厳選優良社紹介',
        works: '外壁塗装・屋根塗装・張り替え・防水・雨漏り修理',
        buildings: '一戸建て・アパート・マンション等'
      },
      editor: '大手リフォームグループの運営という安心感に加え、外壁塗装だけでなく屋根修繕や雨漏り対策までまとめて相談できるのが最大の強みです。入力フォームも最短60秒と簡単で、お住まいの地域で使える助成金の相談もあわせて進められるため、まず最初に相場を調べる1社目として最もおすすめできます。',
      ctaText: '→ 適正価格診断はこちら',
      rev1User: 'まゆみ (44歳)',
      rev1Text: '築13年で初めての外壁塗装でした。訪問営業の見積りより35万円近く安い地元の優良店が見つかり、仕上がりもとても綺麗で大満足です。比較して本当によかったです。',
      rev2User: 'けんじ (51歳)',
      rev2Text: '外壁と屋根のセット塗装で相場がまったく分からず利用しました。複数社の見積書を並べて説明してもらえたので納得して依頼できました。'
    },
    a8_gaisou_hikaku: {
      name: '外装工事ヒカーク',
      tableName: '外装工事ヒカーク',
      img: 'img/v7_b_svc_hikaku.jpg',
      alt: '外装工事ヒカーク 地域別外壁塗装一括比較画面イメージ',
      tablePoint: '地元優良店を最安比較・無料',
      score: '4.5/5',
      stars: '★★★★★',
      timeLabel: '約60秒',
      satLabel: '4.5/5',
      lead1: '外装工事ヒカークは、お住まいのエリアに対応した地元の優良塗装店をまとめて一括比較できる専門サービスです。',
      lead2: '下請け丸投げの中間マージンを抑えた自社施工店と比べられるため、費用を抑えつつ品質にこだわりたい方に選ばれています。',
      lead3: '外壁塗装や屋根の塗り替えはもちろん、地域の助成金・補助金に詳しい会社探しの窓口としても活用できます。',
      specs: {
        fee: '完全無料',
        area: '全国エリア対応',
        checkOnly: 'OK（相場確認可）',
        anon: '無料相談OK',
        feature: '地元の優良外装会社を厳選比較',
        works: '外壁塗装・屋根塗装・カバー工法・シーリング補修',
        buildings: '一戸建て・二世帯住宅・アパート等'
      },
      editor: '地元密着の優良施工店を複数社ピックアップして比較できるため、ハウスメーカーの見積りが高すぎると感じた方のセカンドオピニオンに最適です。スマホから60秒ほどで入力が完了し、価格と塗料グレードの違いが一目で分かるので失敗したくない方におすすめです。',
      ctaText: '→ 簡単見積もりはこちら',
      rev1User: 'はる (38歳)',
      rev1Text: 'サイディングのひび割れが気になり利用しました。紹介された地元の塗装店3社で30万円近く価格差があり、一番丁寧で納得できた会社にお願いできました。',
      rev2User: 'taka (46歳)',
      rev2Text: '一軒ずつ電話して問い合わせる手間が省けて助かりました。自治体の助成金手続きについても教えてもらえて、予想以上に安く収まりました。'
    },
    a8_ad_home: {
      name: 'AD-HOME（屋根×太陽光セット相談）',
      tableName: 'AD-HOME',
      img: 'img/v7_b_svc_adhome.jpg',
      alt: 'AD-HOME 屋根塗装と太陽光・蓄電池セット比較画面イメージ',
      tablePoint: '足場共用で太陽光も無料試算',
      score: '4.3/5',
      stars: '★★★★☆',
      timeLabel: '約60秒',
      satLabel: '4.4/5',
      lead1: 'AD-HOMEは、屋根塗装や外壁リフォームで足場を組むタイミングに合わせて、太陽光発電・蓄電池の相場も一括比較できるサービスです。',
      lead2: '足場代を何度も払わずに済む同時検討で、長期的な電気代削減と省エネ補助金の活用をまとめてシミュレーションできます。',
      lead3: '複数社の優良施工店から条件を比較できるため、リフォームと光熱費対策を同時に考えたいご家庭に好評です。',
      specs: {
        fee: '完全無料',
        area: '全国対応（一部除く）',
        checkOnly: 'OK（試算のみ可）',
        anon: '無料相談OK',
        feature: '複数社の優良施工店を一括比較',
        works: '太陽光パネル・蓄電池・屋根リフォーム同時相談',
        buildings: '一戸建て住宅（持ち家）'
      },
      editor: '外壁塗装で足場を組むなら、屋根まわりの点検や太陽光・蓄電池の導入も一緒に比較しておくと将来の足場代を節約できます。最新の省エネ補助金や電気代シミュレーションも無料確認できるため、築10年以上の戸建てオーナー様に人気です。',
      ctaText: '→ 無料でまとめて試算する',
      rev1User: 'ゆかり (49歳)',
      rev1Text: '屋根の塗り替えと一緒に蓄電池の見積りも比較しました。別々に工事するより足場代が浮いたうえ、毎月の電気代も下がって助かっています。',
      rev2User: 'しょうた (42歳)',
      rev2Text: '補助金が使えるか不安でしたが、地域の対象条件まで分かりやすく案内してもらえました。無理な営業もなく安心して比較できました。'
    },
    a8_eco_ene: {
      name: 'エコ×エネの相談窓口',
      tableName: 'エコ×エネ',
      img: 'img/v7_b_svc_ecoene.jpg',
      alt: 'エコ×エネの相談窓口 屋根×太陽光・蓄電池一括見積もり画面イメージ',
      tablePoint: '太陽光・蓄電池の補助金比較',
      score: '4.3/5',
      stars: '★★★★☆',
      timeLabel: '約60秒',
      satLabel: '4.4/5',
      lead1: 'エコ×エネの相談窓口は、外壁・屋根メンテナンスと同時に太陽光・蓄電池の導入相場を無料比較できる専門窓口です。',
      lead2: '複数社の見積りを並べて比較できるため、適正価格と補助金適用後の実質負担額がひと目で把握できます。',
      lead3: '戸建て住宅の屋根条件に合わせたシミュレーションが無料で受けられ、比較検討だけの相談も歓迎しています。',
      specs: {
        fee: '完全無料',
        area: '全国対応',
        checkOnly: 'OK（相場確認可）',
        anon: '無料相談OK',
        feature: '太陽光・蓄電池の厳選優良社比較',
        works: '太陽光発電・蓄電池・屋根まわり省エネ相談',
        buildings: '一戸建て住宅'
      },
      editor: '足場が必要な屋根工事のタイミングで太陽光・蓄電池もまとめて比較したいご家庭に選ばれています。複数社の条件と地域の省エネ補助金を一度に確認できるので、トータルの家計節約に役立ちます。',
      ctaText: '→ 無料で相場を比較する',
      rev1User: 'さちこ (47歳)',
      rev1Text: '屋根塗装を検討中に電気代対策も気になり相談しました。3社の見積りで金額差がはっきり分かり、納得して選べました。',
      rev2User: 'ひろし (53歳)',
      rev2Text: '補助金の申請スケジュールまで丁寧に教えてもらえて安心でした。まずは相場を知るだけでも価値があります。'
    },
    a8_select_navi: {
      name: '外壁塗装セレクトナビ',
      tableName: 'セレクトナビ',
      img: 'img/v7_b_svc_nikka.jpg',
      alt: '外壁塗装セレクトナビ 最大5社一括見積もり画面イメージ',
      tablePoint: '老舗サイト・最大5社一括比較',
      score: '4.6/5',
      stars: '★★★★★',
      timeLabel: '約60秒',
      satLabel: '4.6/5',
      lead1: '外壁塗装セレクトナビは、運営実績の長い老舗の外壁・屋根塗装専門一括見積もりサービスです。',
      lead2: '地域の優良塗装店から最大5社の見積りを並べて比較できるため、適正相場と工事内容の違いが明確になります。',
      lead3: '相場確認だけの無料相談や自治体助成金に詳しい業者の紹介にも対応しています。',
      specs: {
        fee: '完全無料',
        area: '全国対応',
        checkOnly: 'OK（相場確認可）',
        anon: '無料相談OK',
        feature: '最大5社の優良塗装店を一括比較',
        works: '外壁塗装・屋根塗装・防水・シーリング補修',
        buildings: '一戸建て・アパート・マンション等'
      },
      editor: '運営実績が長く、最大5社までまとめて見積り比較できるのが強みです。まずは地元の相場幅をしっかり掴みたい方におすすめです。',
      ctaText: '→ セレクトナビで無料比較',
      rev1User: 'みき (45歳)',
      rev1Text: '複数社の見積書を並べて比較でき、塗料のグレードと総額の納得感が全然違いました。',
      rev2User: 'たかし (52歳)',
      rev2Text: '地元の助成金に詳しい施工店を紹介してもらえて想定より安く収まりました。'
    },
    a8_gaiheki_partners: {
      name: '外壁塗装パートナーズ',
      tableName: '外壁塗装パートナーズ',
      img: 'img/v7_b_svc_hikaku.jpg',
      alt: '外壁塗装パートナーズ 自社施工店厳選一括比較画面イメージ',
      tablePoint: '建築士運営・自社施工店のみ厳選',
      score: '4.6/5',
      stars: '★★★★★',
      timeLabel: '約60秒',
      satLabel: '4.6/5',
      lead1: '外壁塗装パートナーズは、建築士が運営し自社施工店だけを厳選紹介する外壁塗装の専門比較サービスです。',
      lead2: '下請け丸投げの中間マージンを省いた優良塗装店と直接比較できるため、高品質かつ適正価格で工事できます。',
      lead3: 'お断り代行サービスもあるため、初めて外壁塗装を検討する方でも安心して相場確認できます。',
      specs: {
        fee: '完全無料',
        area: '全国対応',
        checkOnly: 'OK（相場確認可）',
        anon: '無料相談OK',
        feature: '自社施工店のみ厳選・お断り代行あり',
        works: '外壁塗装・屋根塗装・カバー工法・雨漏り修繕',
        buildings: '一戸建て・二世帯住宅・アパート等'
      },
      editor: '自社施工店に絞って比較できるため中間マージンを抑えやすく、品質と価格のバランスを重視する方に最適です。',
      ctaText: '→ 優良施工店の相場を見る',
      rev1User: 'なおみ (48歳)',
      rev1Text: '自社施工の塗装店だけを比較できたので、同じ塗料でもハウスメーカーより大幅に安くなりました。',
      rev2User: 'かずや (55歳)',
      rev2Text: '専門スタッフに相談しながら選べたので、見積書の細かい項目まで納得できました。'
    },
    a8_gaiheki_ikkatsu_net: {
      name: '外壁塗装一括net',
      tableName: '外壁塗装一括net',
      img: 'img/v7_b_svc_hikaku.jpg',
      alt: '外壁塗装一括net 全国対応一括見積もり画面イメージ',
      tablePoint: '全国対応・最短60秒で複数社比較',
      score: '4.4/5',
      stars: '★★★★☆',
      timeLabel: '約60秒',
      satLabel: '4.4/5',
      lead1: '外壁塗装一括netは、全国エリアに対応した地元の優良外装会社からまとめて見積り比較できる無料サービスです。',
      lead2: 'スマホから最短60秒で入力でき、複数社の価格と施工条件を並べてチェックできます。',
      lead3: '外壁・屋根の塗り替え相場を知りたい段階での無料相談にも対応しています。',
      specs: {
        fee: '完全無料',
        area: '全国対応',
        checkOnly: 'OK（比較のみ可）',
        anon: '無料相談OK',
        feature: '全国エリアの優良施工店を簡単比較',
        works: '外壁塗装・屋根塗装・防水工事',
        buildings: '一戸建て・アパート等'
      },
      editor: 'シンプルな入力で複数社の見積りを素早く集められるため、まずは地元相場を把握したい方に便利です。',
      ctaText: '→ 無料で適正価格を見る',
      rev1User: 'えりこ (43歳)',
      rev1Text: '入力がとても簡単で、地元の複数社からすぐ相場の目安が届いて比較しやすかったです。',
      rev2User: 'まさる (50歳)',
      rev2Text: '訪問営業の言い値で契約する前に相場を知れて本当に助かりました。'
    },
    a8_solar_partners: {
      name: 'ソーラーパートナーズ',
      tableName: 'ソーラーパートナーズ',
      img: 'img/v7_b_svc_adhome.jpg',
      alt: 'ソーラーパートナーズ 太陽光・蓄電池自社施工比較画面イメージ',
      tablePoint: '自社施工店のみ厳選・太陽光比較',
      score: '4.5/5',
      stars: '★★★★★',
      timeLabel: '約60秒',
      satLabel: '4.5/5',
      lead1: 'ソーラーパートナーズは、自社施工の優良太陽光・蓄電池会社だけを厳選紹介する専門比較サービスです。',
      lead2: '屋根塗装と同時検討することで足場代を節約しながら、補助金と電気代削減効果をまとめて試算できます。',
      lead3: 'アドバイザーによる中立サポートつきで、比較検討だけの無料相談も歓迎しています。',
      specs: {
        fee: '完全無料',
        area: '全国対応',
        checkOnly: 'OK（試算のみ可）',
        anon: '無料相談OK',
        feature: '自社施工店のみ厳選紹介',
        works: '太陽光パネル・蓄電池・屋根リフォーム同時相談',
        buildings: '一戸建て住宅（持ち家）'
      },
      editor: '自社施工店のみを厳選しているため、価格透明性が高く屋根工事とセットの蓄電池比較にも人気です。',
      ctaText: '→ 太陽光・蓄電池を無料比較',
      rev1User: 'ともこ (46歳)',
      rev1Text: '屋根工事と同じタイミングで蓄電池も比較し、足場代と電気代の両方を節約できました。',
      rev2User: 'だいすけ (51歳)',
      rev2Text: '自治体の省エネ補助金まで丁寧に教えてもらえて納得して導入できました。'
    },
    a8_tokyo_gas_solar: {
      name: '東京ガスの太陽光・蓄電池',
      tableName: '東京ガス太陽光',
      img: 'img/v7_b_svc_ecoene.jpg',
      alt: '東京ガスの太陽光・蓄電池 無料見積もり相談画面イメージ',
      tablePoint: '大手東京ガスグループの安心相談',
      score: '4.4/5',
      stars: '★★★★☆',
      timeLabel: '約60秒',
      satLabel: '4.4/5',
      lead1: '東京ガスの太陽光・蓄電池相談は、大手エネルギーグループならではの安心体制で導入シミュレーションを受けられます。',
      lead2: '屋根メンテナンスとあわせて光熱費削減・停電対策・補助金活用をプロに無料相談できます。',
      lead3: '長期保証やアフターサポート重視のご家庭から高く支持されています。',
      specs: {
        fee: '完全無料',
        area: '関東エリア中心',
        checkOnly: 'OK（試算のみ可）',
        anon: '無料相談OK',
        feature: '大手東京ガスグループの安心サポート',
        works: '太陽光発電・蓄電池・光熱費最適化相談',
        buildings: '一戸建て住宅（持ち家）'
      },
      editor: '大手インフラグループの信頼感と長期アフターサポートを重視するご家庭に特におすすめです。',
      ctaText: '→ 東京ガスへ無料相談する',
      rev1User: 'あや (44歳)',
      rev1Text: '大手の安心感があり、補助金の条件から収支シミュレーションまで分かりやすく説明してもらえました。',
      rev2User: 'けんいち (54歳)',
      rev2Text: '屋根の点検と合わせて蓄電池の比較ができ、停電対策としても安心できました。'
    }
  };

  function renderPrefTable() {
    var tbody = document.getElementById('prefTableBody');
    if (!tbody) return;
    tbody.innerHTML = REGIONS.map(function (reg) {
      var links = reg.prefs.map(function (p) {
        return '<a class="pref-link" href="#" data-offer="exterior_main" data-placement="pref_' + encodeURIComponent(p) + '">' + p + '</a>';
      }).join('');
      return '<tr><th>' + reg.name + '</th><td><div class="pref-grid">' + links + '</div></td></tr>';
    }).join('');
  }

  function getImgPrefix() {
    var link = document.querySelector('link[href*="lp-v7.css"]');
    var href = link ? (link.getAttribute('href') || '') : '';
    if (href.indexOf('css/lp-v7.css') !== -1) {
      return href.replace(/css\/lp-v7\.css.*$/, 'img/');
    }
    return 'img/';
  }

  function applySlot(slotNum, offerObj, profile, placementPrefix) {
    if (!offerObj || !profile) return;
    var imgPrefix = getImgPrefix();
    var trackedUrl = (window.LaneBTracking && typeof window.LaneBTracking.buildTrackedUrl === 'function')
      ? window.LaneBTracking.buildTrackedUrl(offerObj.url, offerObj.clickIdParam || 'sid', placementPrefix, offerObj.id)
      : offerObj.url;

    document.querySelectorAll('[data-slot="' + slotNum + '"][data-field]').forEach(function (el) {
      var f = el.getAttribute('data-field');
      if (f === 'name') el.textContent = profile.name;
      else if (f === 'tableName') el.textContent = profile.tableName || profile.name;
      else if (f === 'tablePoint') el.textContent = profile.tablePoint;
      else if (f === 'score') el.textContent = profile.score;
      else if (f === 'stars') el.textContent = profile.stars;
      else if (f === 'timeLabel') el.textContent = profile.timeLabel;
      else if (f === 'satLabel') el.textContent = profile.satLabel;
      else if (f === 'lead1') el.textContent = profile.lead1;
      else if (f === 'lead2') el.textContent = profile.lead2;
      else if (f === 'lead3') el.textContent = profile.lead3;
      else if (f === 'editor') el.textContent = profile.editor;
      else if (f === 'ctaText') el.textContent = profile.ctaText;
      else if (f === 'rev1User') el.textContent = profile.rev1User;
      else if (f === 'rev1Text') el.textContent = profile.rev1Text;
      else if (f === 'rev2User') el.textContent = profile.rev2User;
      else if (f === 'rev2Text') el.textContent = profile.rev2Text;
      else if (f && f.indexOf('spec.') === 0) {
        var sk = f.slice(5);
        if (profile.specs && profile.specs[sk]) el.textContent = profile.specs[sk];
      } else if (f === 'img' && el.tagName === 'IMG') {
        el.setAttribute('src', imgPrefix + profile.img.replace(/^img\//, ''));
        el.setAttribute('alt', profile.alt);
      }
    });

    document.querySelectorAll('a[data-slot-link="' + slotNum + '"]').forEach(function (a) {
      var pos = a.getAttribute('data-placement') || placementPrefix;
      var u = (window.LaneBTracking && typeof window.LaneBTracking.buildTrackedUrl === 'function')
        ? window.LaneBTracking.buildTrackedUrl(offerObj.url, offerObj.clickIdParam || 'sid', pos, offerObj.id)
        : trackedUrl;
      a.setAttribute('href', u);
      a.setAttribute('data-resolved-offer-id', offerObj.id);
    });
  }

  function syncVariants() {
    if (!window.LaneBTracking || typeof window.LaneBTracking.resolveOffer !== 'function') return;
    var cfg = window.LANE_B_CONFIG || {};
    var pool = cfg.offerPool || {};

    var ext1 = window.LaneBTracking.resolveOffer('exterior_main') || pool.a8_nikka_reest;
    var ext2 = ext1 && ext1.id === 'a8_nikka_reest' ? pool.a8_gaisou_hikaku : pool.a8_nikka_reest;
    var sol1 = window.LaneBTracking.resolveOffer('solar_main') || pool.a8_ad_home;

    document.querySelectorAll('[data-rank1-name]').forEach(function (el) {
      if (ext1 && ext1.shortName) el.textContent = ext1.shortName;
    });

    // 案A：案件に応じてCTAボタン文言の社名感・アクセント色も自然に差別化
    if (document.body.classList.contains('lp-manga-a') && ext1) {
      var aTheme = {
        a8_nikka_reest: { btnTop: '#24b457', btnBtm: '#15803d', shadow: '#0f5c2b' },
        a8_gaisou_hikaku: { btnTop: '#ea7a1c', btnBtm: '#c25709', shadow: '#8c3d05' },
        a8_select_navi: { btnTop: '#2563eb', btnBtm: '#1d4ed8', shadow: '#1e3a8a' },
        a8_gaiheki_partners: { btnTop: '#0d9488', btnBtm: '#0f766e', shadow: '#115e59' },
        a8_gaiheki_ikkatsu_net: { btnTop: '#16a34a', btnBtm: '#15803d', shadow: '#14532d' }
      }[ext1.id];
      if (aTheme && ext1.id !== 'a8_nikka_reest') {
        document.querySelectorAll('.a-cta-btn').forEach(function (btn) {
          btn.style.background = 'linear-gradient(180deg, ' + aTheme.btnTop + ' 0%, ' + aTheme.btnBtm + ' 100%)';
          btn.style.boxShadow = '0 5px 0 ' + aTheme.shadow;
        });
      }
    }

    // 案A：スマホ入力画面プレビューを、現在の飛び先案件（ニッカホーム Re:est / 外装工事ヒカーク）の実画面へ自動連動
    var phoneMap = {
      a8_nikka_reest: { file: 'v10_a_phone_nikka.jpg', alt: 'スマホで最短60秒！ニッカホーム Re:estのかんたん入力画面' },
      a8_gaisou_hikaku: { file: 'v9_a_phone_hikaku.jpg', alt: 'スマホで最短60秒！外装工事ヒカークのかんたん入力画面' }
    };
    var imgPrefix = getImgPrefix();
    var pInfo = (ext1 && phoneMap[ext1.id]) || phoneMap.a8_nikka_reest;
    document.querySelectorAll('img[data-rank1-phone]').forEach(function (imgEl) {
      imgEl.setAttribute('src', imgPrefix + pInfo.file);
      imgEl.setAttribute('alt', pInfo.alt);
    });

    if (document.body.classList.contains('lp-rank-b')) {
      applySlot(1, ext1, SERVICE_PROFILES[ext1.id] || SERVICE_PROFILES.a8_nikka_reest, 'rank1');
      applySlot(2, ext2, SERVICE_PROFILES[ext2.id] || SERVICE_PROFILES.a8_gaisou_hikaku, 'rank2');
      applySlot(3, sol1, SERVICE_PROFILES[sol1.id] || SERVICE_PROFILES.a8_ad_home, 'rank3');
    }
  }

  function bindSearchFilter() {
    var btn = document.getElementById('filterSearchBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var workSel = document.getElementById('filterWork');
      var targetId = 'rank-section-1';
      if (workSel && workSel.value === 'solar') targetId = 'rank-section-3';
      else if (workSel && workSel.value === 'local') targetId = 'rank-section-2';
      var el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('is-flash');
        setTimeout(function () { el.classList.remove('is-flash'); }, 1800);
      }
    });
  }

  function init() {
    renderPrefTable();
    if (window.LaneBTracking && typeof window.LaneBTracking.hydrateOfferLinks === 'function') {
      window.LaneBTracking.hydrateOfferLinks();
    }
    syncVariants();
    bindSearchFilter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
