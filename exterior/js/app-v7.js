/**
 * リフォームちゃん v11 連動スクリプト
 * - 相見積もり漫画LP（index.html）のデフォルト＆/exterior/b/は「外装工事ヒカーク」で100%整合
 * - /exterior/a/・/exterior/f/（ニッカホーム Re:est 指定時）は「一括比較サイト」等の虚偽文言をゼロにし、
 *   ニッカ直営専用の逆張り漫画・直営3ポイント図解・Webセルフ概算訴求へ全要素100%完全連動
 * - 比較LP（hikaku.html）は「2大見積もりルート比較＋足場共用太陽光特別枠」として1〜3枠すべてで
 *   AffiliateClick / Google Ads conversion 計測と rel="noopener noreferrer sponsored" を100%保証
 */
(function () {
  'use strict';

  var REGIONS = [
    { name: '北海道・<br>東北', prefs: ['北海道', '青森県', '秋田県', '山形県', '岩手県', '宮城県', '福島県'] },
    { name: '関東', prefs: ['東京都', '神奈川県', '千葉県', '埼玉県', '茨城県', '群馬県', '栃木県'] },
    { name: '中部', prefs: ['新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県', '静岡県', '愛知県'] },
    { name: '関西', prefs: ['大阪府', '兵庫県', '京都府', '三重県', '滋賀県', '奈良県', '和歌山県'] },
    { name: '中国・<br>四国', prefs: ['鳥取県', '島根県', '岡山県', '広島県', '山口県', '徳島県', '香川県', '愛媛県', '高知県'] },
    { name: '九州・<br>沖縄', prefs: ['福岡県', '大分県', '佐賀県', '長崎県', '熊本県', '宮崎県', '鹿児島県', '沖縄県'] }
  ];

  // 各サービスの事実に100%即した比較プロフィール（ニッカを一括比較と偽る記述は一切排除）
  var SERVICE_PROFILES = {
    a8_gaisou_hikaku: {
      name: '外装工事ヒカーク',
      tableNameHtml: '外装工事<br>ヒカーク',
      routePill: '複数社比較',
      routeClass: 'is-compare',
      routeKicker: 'ルート① 優良塗装店をまとめて最安比較',
      img: 'img/v7_b_svc_hikaku.jpg',
      alt: '外装工事ヒカーク 外壁・屋根塗装の無料一括見積もり比較画面',
      tableMethodHtml: '優良店を<br>一括比較',
      tablePointHtml: '地域の最安相場<br>と助成金を確認',
      score: '4.7/5',
      stars: '★★★★★',
      timeRing: '#ring-double-pink',
      timeLabel: '最短15秒',
      miniBtnText: '無料比較 ▶',
      lead1: '外装工事ヒカークは、厳しい審査を通過した優良塗装店からまとめて見積もりを比較できる外壁・屋根塗装専門の一括見積もりサービスです。',
      lead2: '下請け丸投げの中間マージンを省いた自社施工の塗装店を並べて比較できるため、訪問営業の言い値契約を防いで30万円以上の節約につながる事例も多数あります。',
      lead3: 'スマホから最短15秒で入力でき、お住まいの地域で使える助成金・補助金に詳しい施工店探しの窓口としても無料で活用できます。',
      specs: {
        fee: '完全無料',
        method: '複数社の一括見積もり比較（最安比較向き）',
        area: '全国エリア対応',
        checkOnly: 'OK（相場確認・助成金相談のみ可）',
        warranty: '審査通過の優良塗装店のみ厳選紹介',
        works: '外壁塗装・屋根塗装・カバー工法・シーリング補修',
        buildings: '一戸建て・二世帯住宅・アパート等'
      },
      editor: '複数社の見積書を横並びで比べて一番安くて信頼できる塗装店を選びたい方に最適です。最短15秒のタップ選択で地元の相場幅と塗料グレードの違いがはっきり分かるため、ハウスメーカーや訪問営業の見積もりが高いと感じた方の比較窓口として最もおすすめできます。',
      urgentMid: '＼無料・最短15秒で優良塗装店を一括比較／',
      urgentBtm: '＼相場確認のみOK！助成金対象店をチェック／',
      ctaText: '最短15秒！地元の優良塗装店を無料で比べる ▶',
      rev1UserHtml: 'はる<br>(42歳)',
      rev1Text: '築12年で外壁のひび割れが気になり利用しました。紹介された優良塗装店3社で35万円近く価格差があり、一番説明が丁寧で納得できた会社にお願いできました。',
      rev2UserHtml: 'たかし<br>(48歳)',
      rev2Text: '一軒ずつ自分で業者を探して電話する手間が省けて助かりました。自治体の助成金の申請タイミングも事前に教えてもらえて、想定より大幅に安く塗り替えられました。'
    },
    a8_nikka_reest: {
      name: 'ニッカホーム Re:est',
      tableNameHtml: 'ニッカホーム<br>Re:est',
      routePill: '大手1社直営',
      routeClass: 'is-direct',
      routeKicker: 'ルート② 営業電話ラッシュなし！仲介マージン0円の大手直営',
      img: 'img/v7_b_svc_nikka.jpg',
      alt: 'ニッカホーム Re:est 大手直営Webセルフ概算見積もり画面',
      tableMethodHtml: '大手直営<br>Web概算',
      tablePointHtml: '電話ラッシュ0<br>仲介手数料0円',
      score: '4.8/5',
      stars: '★★★★★',
      timeRing: '#ring-double-pink',
      timeLabel: 'Web約30秒',
      miniBtnText: 'Web概算 ▶',
      lead1: 'ニッカホーム Re:est（リエスト）は、全国100店舗超を展開する大手リフォーム施工会社「ニッカホーム」が直営するWebかんたん概算見積もりシステムです。',
      lead2: '一括見積もりサイト（仲介ブローカー）を通さないため紹介手数料10〜20%の中間マージンが0円になり、複数社からの激しい営業電話ラッシュも一切ありません。',
      lead3: 'スマホ上で外壁塗装や希望の塗料グレードをタップするだけで、足場代・高圧洗浄込みの概算総額がその場で分かり、納得してから無料の現地調査（下見）を申し込めます。',
      specs: {
        fee: '完全無料（Webセルフ概算・現地調査0円）',
        method: '大手施工会社1社の直営Web概算＆現地調査',
        area: '全国100店舗超のニッカホーム施工エリア',
        checkOnly: 'OK（個人情報なしでWeb概算金額を即表示）',
        warranty: '自社職人施工・一貫管理＆充実の長期保証体制',
        works: '外壁塗装・屋根塗装・屋根葺き替え・内装・水まわり全般',
        buildings: '一戸建て・マンション'
      },
      editor: '「一括見積もりサイトに登録すると何社からも電話がかかってくるのが苦手…」という方に圧倒的におすすめの直営ルートです。仲介マージン0円の自社職人施工なので大手なのに価格が安く、最初から工事費込みの概算金額をWeb上で見て納得したうえで下見を頼めるのが最大の強みです。',
      urgentMid: '＼電話ラッシュなし！中間マージン0円直営／',
      urgentBtm: '＼個人情報なしで足場代込み概算を即確認／',
      ctaText: '営業電話なし！Webで外壁の概算見積もりを見る ▶',
      rev1UserHtml: 'まゆみ<br>(46歳)',
      rev1Text: '一括サイトの営業電話が苦手で、大手直営のRe:estを使いました。スマホで塗料を選ぶだけで足場代込みの概算金額がその場で分かり、ハウスメーカーの見積もりより40万円以上安く塗り替えられて大満足です。',
      rev2UserHtml: 'けんじ<br>(53歳)',
      rev2Text: '仲介サイトを通さずニッカホームの自社施工で直接お願いできる安心感が決め手でした。現地調査の担当者さんも劣化箇所を写真付きで丁寧に説明してくれて、保証面も含めて納得して任せられました。'
    },
    a8_ad_home: {
      name: 'AD-HOME（太陽光・蓄電池）',
      tableNameHtml: 'AD-HOME<br>(太陽光同時)',
      routePill: '足場共用枠',
      routeClass: 'is-solar',
      routeKicker: '特別枠 外壁の足場共用で約20万円浮く！太陽光・蓄電池補助金診断',
      img: 'img/v7_b_svc_adhome.jpg',
      alt: 'AD-HOME 足場共用タイミングの太陽光・蓄電池一括試算イメージ',
      tableMethodHtml: '太陽光・<br>補助金比較',
      tablePointHtml: '足場2回払いを<br>防ぎ光熱費削減',
      score: '4.5/5',
      stars: '★★★★☆',
      timeRing: '#ring-single-pink',
      timeLabel: '約60秒',
      miniBtnText: '補助金試算 ▶',
      lead1: 'AD-HOMEは、外壁・屋根塗装で足場を組む絶好のタイミングに合わせて、太陽光発電・家庭用蓄電池の導入費用と大型補助金を一括試算できる専門比較サービスです。',
      lead2: '後から別々に太陽光や蓄電池を設置すると2回目の足場代（約15〜25万円）が余計にかかりますが、塗装と同時検討すれば足場を1回で共用できて大幅な節約になります。',
      lead3: '国や自治体の高額な省エネ補助金（数十万円〜規模）の対象条件と、毎月の電気代がどれだけ下がるかを優良施工店から無料でまとめてシミュレーションできます。',
      specs: {
        fee: '完全無料',
        method: '太陽光・蓄電池の優良施工店一括見積もり＆補助金試算',
        area: '全国対応（離島等を除く）',
        checkOnly: 'OK（補助金・発電シミュレーションのみ可）',
        warranty: '審査通過の優良施工店のみ厳選比較',
        works: '太陽光パネル・家庭用蓄電池・屋根リフォーム同時相談',
        buildings: '一戸建て住宅'
      },
      editor: '築10年以上で外壁塗装の足場を組むご家庭なら、絶対に一度チェックしておきたい特別枠です。電気代が高騰している今、足場代を2回払わずに省エネ補助金を活用して太陽光・蓄電池を載せられるかどうかを無料で試算しておくだけでも大きな価値があります。',
      urgentMid: '＼足場代約20万円節約！省エネ補助金診断／',
      urgentBtm: '＼電気代削減と補助金を無料でまとめて試算／',
      ctaText: '足場共用でお得！太陽光・蓄電池の補助金を試算する ▶',
      rev1UserHtml: 'ゆかり<br>(49歳)',
      rev1Text: '外壁と屋根の塗り替えで足場を組むついでに蓄電池の見積もりも比較しました。別々に工事するより足場代が約20万円浮いたうえ、毎月の電気代も大きく下がって大助かりです。',
      rev2UserHtml: 'しょうた<br>(44歳)',
      rev2Text: '国と自治体の省エネ補助金がいくら使えるか自分では分かりませんでしたが、対象条件から実質負担額まで分かりやすく試算してもらえて安心でした。'
    },
    a8_eco_ene: {
      name: 'エコ×エネの相談窓口',
      tableNameHtml: 'エコ×エネ<br>相談窓口',
      routePill: '足場共用枠',
      routeClass: 'is-solar',
      routeKicker: '特別枠 屋根塗装と同時で足場代節約！蓄電池・太陽光一括比較',
      img: 'img/v7_b_svc_ecoene.jpg',
      alt: 'エコ×エネの相談窓口 蓄電池・太陽光一括見積もりイメージ',
      tableMethodHtml: '蓄電池・<br>太陽光比較',
      tablePointHtml: '省エネ補助金と<br>実質負担額を比較',
      score: '4.5/5',
      stars: '★★★★☆',
      timeRing: '#ring-single-pink',
      timeLabel: '約60秒',
      miniBtnText: '補助金試算 ▶',
      lead1: 'エコ×エネの相談窓口は、外壁・屋根メンテナンスと同時に家庭用蓄電池・太陽光発電の相場と補助金を無料比較できる専門窓口です。',
      lead2: '厳選された優良施工店の見積もりを並べて比較でき、足場共用によるコスト削減と補助金適用後の実質負担額がひと目で把握できます。',
      lead3: 'ご自宅の屋根条件や電気使用量に合わせたシミュレーションが無料で受けられ、相場確認だけの相談にも対応しています。',
      specs: {
        fee: '完全無料',
        method: '蓄電池・太陽光の優良施工店一括比較',
        area: '全国対応',
        checkOnly: 'OK（相場・補助金確認のみ可）',
        warranty: '厳しい基準を満たした優良施工店のみ紹介',
        works: '家庭用蓄電池・太陽光発電・屋根まわり省エネ相談',
        buildings: '一戸建て住宅（持ち家）'
      },
      editor: '足場が必要な屋根・外壁塗装のタイミングで蓄電池や太陽光の補助金も比較したいご家庭に選ばれています。複数社の条件を一度に確認できるのでトータルの家計防衛に役立ちます。',
      urgentMid: '＼足場共用＆最新の省エネ補助金を無料で一括チェック／',
      urgentBtm: '＼相場確認だけでもOK！電気代削減シミュレーション／',
      ctaText: 'エコ×エネで蓄電池・太陽光の補助金を無料比較 ▶',
      rev1UserHtml: 'さちこ<br>(47歳)',
      rev1Text: '屋根塗装を検討中に電気代対策も気になり相談しました。3社の見積もりで金額差と補助金額がはっきり分かり、納得して選べました。',
      rev2UserHtml: 'ひろし<br>(53歳)',
      rev2Text: '補助金の申請スケジュールまで丁寧に教えてもらえて安心でした。足場を組む前に試算しておいて正解でした。'
    }
  };

  function getImgPrefix() {
    var link = document.querySelector('link[href*="lp-v7.css"]');
    var href = link ? (link.getAttribute('href') || '') : '';
    if (href.indexOf('css/lp-v7.css') !== -1) {
      return href.replace(/css\/lp-v7\.css.*$/, 'img/');
    }
    return 'img/';
  }

  function renderPrefTable(offerKeyOverride) {
    var tbody = document.getElementById('prefTableBody');
    if (!tbody) return;
    var offerAttr = offerKeyOverride || tbody.getAttribute('data-pref-offer') || 'exterior_main';
    tbody.innerHTML = REGIONS.map(function (reg) {
      var links = reg.prefs.map(function (p) {
        return '<a class="pref-link" href="#" data-offer="' + offerAttr + '" data-placement="pref_' + encodeURIComponent(p) + '">' + p + '</a>';
      }).join('');
      return '<tr><th>' + reg.name + '</th><td><div class="pref-grid">' + links + '</div></td></tr>';
    }).join('');
  }

  function applySlot(slotNum, offerObj, profile, placementPrefix) {
    if (!offerObj || !profile) return;
    var imgPrefix = getImgPrefix();

    document.querySelectorAll('[data-slot="' + slotNum + '"][data-field]').forEach(function (el) {
      var f = el.getAttribute('data-field');
      if (f === 'name') el.textContent = profile.name;
      else if (f === 'tableName') el.innerHTML = profile.tableNameHtml || profile.name;
      else if (f === 'routePill') {
        el.textContent = profile.routePill;
        el.className = 'tbl-route-pill ' + (profile.routeClass || '');
      } else if (f === 'routeKicker') {
        el.textContent = profile.routeKicker;
        el.className = 'route-kicker ' + (profile.routeClass || '');
      } else if (f === 'tableMethod') el.innerHTML = profile.tableMethodHtml || profile.tableMethod;
      else if (f === 'tablePoint') el.innerHTML = profile.tablePointHtml || profile.tablePoint;
      else if (f === 'score') el.textContent = profile.score;
      else if (f === 'stars') el.textContent = profile.stars;
      else if (f === 'timeLabel') el.textContent = profile.timeLabel;
      else if (f === 'timeRing') {
        var useEl = el.querySelector('use');
        if (useEl && profile.timeRing) useEl.setAttribute('href', profile.timeRing);
      } else if (f === 'miniBtnText') el.textContent = profile.miniBtnText;
      else if (f === 'lead1') el.textContent = profile.lead1;
      else if (f === 'lead2') el.textContent = profile.lead2;
      else if (f === 'lead3') el.textContent = profile.lead3;
      else if (f === 'editor') el.textContent = profile.editor;
      else if (f === 'urgentMid') el.textContent = profile.urgentMid;
      else if (f === 'urgentBtm') el.textContent = profile.urgentBtm;
      else if (f === 'ctaText') el.textContent = profile.ctaText;
      else if (f === 'rev1User') el.innerHTML = profile.rev1UserHtml || profile.rev1User;
      else if (f === 'rev1Text') el.textContent = profile.rev1Text;
      else if (f === 'rev2User') el.innerHTML = profile.rev2UserHtml || profile.rev2User;
      else if (f === 'rev2Text') el.textContent = profile.rev2Text;
      else if (f && f.indexOf('spec.') === 0) {
        var sk = f.slice(5);
        if (profile.specs && profile.specs[sk]) el.textContent = profile.specs[sk];
      } else if (f === 'img' && el.tagName === 'IMG') {
        el.setAttribute('src', imgPrefix + profile.img.replace(/^img\//, ''));
        el.setAttribute('alt', profile.alt);
      }
    });

    // 1位・2位・3位すべてのリンクに A8トラッキングURL・sponsored属性・AffiliateClick/Googleコンバージョン計測を100%確実に付与
    document.querySelectorAll('a[data-slot-link="' + slotNum + '"]').forEach(function (a) {
      var pos = a.getAttribute('data-placement') || (placementPrefix + '_link');
      var u = (window.LaneBTracking && typeof window.LaneBTracking.buildTrackedUrl === 'function')
        ? window.LaneBTracking.buildTrackedUrl(offerObj.url, offerObj.clickIdParam || 'sid', pos, offerObj.id)
        : offerObj.url;
      a.setAttribute('href', u);
      a.setAttribute('rel', 'noopener noreferrer sponsored');
      a.setAttribute('data-resolved-offer-id', offerObj.id);
      a.__slotResolvedOffer = offerObj;

      if (!a.getAttribute('data-slot-track-bound')) {
        a.setAttribute('data-slot-track-bound', '1');
        a.addEventListener('click', function () {
          var currentOffer = a.__slotResolvedOffer || offerObj;
          if (window.LaneBTracking && typeof window.LaneBTracking.trackEvent === 'function') {
            var vKey = typeof window.LaneBTracking.getActiveVariant === 'function'
              ? window.LaneBTracking.getActiveVariant()
              : '';
            window.LaneBTracking.trackEvent('AffiliateClick', {
              abVariant: vKey || 'default',
              offerKey: 'slot_' + slotNum,
              offerId: currentOffer.id,
              category: currentOffer.category,
              placement: pos,
              expectedPayoutYen: currentOffer.expectedPayoutYen
            });
          }
        });
      }
    });
  }

  // /exterior/a/ や /exterior/f/ で相見積もり漫画LPが開かれた場合も、一括比較の虚偽が1文字も出ないようニッカ直営専用クリエイティブ＆コピーへ100%切替
  function syncMangaDirectMode(ext1) {
    if (!document.body.classList.contains('lp-manga-a')) return;
    if (document.body.classList.contains('is-static-reest')) return;
    if (!ext1) return;

    var imgPrefix = getImgPrefix();
    var isNikka = ext1.id === 'a8_nikka_reest';

    document.querySelectorAll('[data-rank1-name]').forEach(function (el) {
      if (ext1.shortName) el.textContent = ext1.shortName;
    });

    if (isNikka) {
      var fv = document.querySelector('[data-manga-fv]');
      if (fv) {
        fv.setAttribute('src', imgPrefix + 'v11_reest_fv.jpg');
        fv.setAttribute('alt', '一括サイトの営業電話ラッシュが嫌な方へ！仲介マージン0円の大手直営Webセルフ見積もりで45万円安くなった話');
      }
      var m1 = document.querySelector('[data-manga-p1]');
      if (m1) {
        m1.setAttribute('src', imgPrefix + 'v11_reest_manga_01.jpg');
        m1.setAttribute('alt', '一括見積もりサイトの営業電話ラッシュに懲りて仲介マージン0円の大手直営を知った夫婦');
      }
      var m2 = document.querySelector('[data-manga-p2]');
      if (m2) {
        m2.setAttribute('src', imgPrefix + 'v11_reest_manga_02.jpg');
        m2.setAttribute('alt', 'ハウスメーカー見積もり155万円とニッカホーム直営110万円の45万円差とWebセルフ概算');
      }
      var m3 = document.querySelector('[data-manga-p3]');
      if (m3) {
        m3.setAttribute('src', imgPrefix + 'v11_reest_manga_03.jpg');
        m3.setAttribute('alt', '自社職人施工と充実保証で45万円安く新築のように塗り替え完了');
      }
      document.querySelectorAll('[data-hide-on-nikka]').forEach(function (el) {
        el.style.display = 'none';
      });

      var introBlock = document.querySelector('[data-manga-intro-copy]');
      if (introBlock) {
        introBlock.innerHTML =
          '<p>『<span>ニッカホーム Re:est</span>』は</p>' +
          '<p>全国100店舗超の<br>大手施工会社が直営する<br><span class="hl-red">Webかんたん概算見積もり！</span></p>' +
          '<p>仲介サイトの<span class="hl-ylw">中間マージン0円</span>で</p>' +
          '<p>自社職人施工の<span class="hl-red">工事費込み適正価格</span>が<br>その場ですぐわかるから安心！</p>';
      }
      var svcImg = document.querySelector('[data-manga-service-img]');
      if (svcImg) {
        svcImg.setAttribute('src', imgPrefix + 'v11_reest_service.jpg');
        svcImg.setAttribute('alt', 'ニッカホーム直営 Re:est が選ばれる3つの理由');
      }
      var pointCopy = document.querySelector('[data-manga-point-copy]');
      if (pointCopy) {
        pointCopy.innerHTML =
          '<p>さらに！</p>' +
          '<p><span class="hl-ylw">複数社からの営業電話ラッシュがなく</span><br>納得してから無料下見を頼めるのもポイント！</p>';
      }
      var howtoCopy = document.querySelector('[data-manga-howto-copy]');
      if (howtoCopy) {
        howtoCopy.innerHTML =
          '<p>使い方はとってもシンプル！<br>スマホから外壁や塗料を選ぶだけで</p>' +
          '<p><span class="hl-red">工事費・足場代込みの概算総額</span>が<br>個人情報なしでその場ですぐわかります！</p>';
      }
      var afterPhoneCopy = document.querySelector('[data-manga-after-phone-copy]');
      if (afterPhoneCopy) {
        afterPhoneCopy.innerHTML =
          '<p>概算金額を見て納得できたら<br><span class="hl-ylw">無料の下見を申し込むだけ！</span></p>';
      }
      var urgentCopy = document.querySelector('[data-manga-urgent-copy]');
      if (urgentCopy) {
        urgentCopy.innerHTML =
          '<p>外壁のひび割れや色あせを放置すると<br><span class="hl-red">下地補修で余計な費用がかかる</span>ため</p>' +
          '<p><span class="hl-ylw">＼まずは30秒で概算チェック／</span></p>';
      }
      document.querySelectorAll('[data-manga-cta]').forEach(function (btn) {
        btn.classList.add('is-nikka');
        btn.innerHTML = '営業電話ラッシュなし！<br>Webで外壁概算見積もりを見る ▶';
      });
      document.querySelectorAll('[data-manga-cta-sub]').forEach(function (sub) {
        sub.textContent = '※Web概算チェックは完全無料・個人情報なしで金額がわかります';
      });
      var prefTitle = document.querySelector('[data-pref-heading]');
      if (prefTitle) {
        prefTitle.innerHTML = '<span>▼ 地域から直営Web概算を見る ▼</span>';
      }
      var prefNote = document.querySelector('[data-pref-note]');
      if (prefNote) {
        prefNote.textContent = '※Web概算見積もりは全国どなたでも無料でお試しいただけます（現地調査・施工は全国100店舗超のニッカホーム対応エリアにて承ります）。';
      }
    } else {
      // 外装工事ヒカーク等の複数社比較バリアント
      document.querySelectorAll('.a-cta-btn[data-manga-cta]').forEach(function (btn) {
        btn.classList.remove('is-nikka');
        btn.style.background = 'linear-gradient(180deg, #ea7a1c 0%, #c25709 100%)';
        btn.style.boxShadow = '0 5px 0 #8c3d05, 0 8px 18px rgba(194, 87, 9, 0.28)';
      });
    }

    var phoneMap = {
      a8_nikka_reest: { file: 'v10_a_phone_nikka.jpg', alt: '営業電話ラッシュなし！ニッカホーム Re:est のWebセルフ概算画面' },
      a8_gaisou_hikaku: { file: 'v9_a_phone_hikaku.jpg', alt: '完全無料・最短15秒！外装工事ヒカークのかんたん相場チェック画面' }
    };
    var pInfo = phoneMap[ext1.id] || phoneMap.a8_gaisou_hikaku;
    document.querySelectorAll('img[data-rank1-phone]').forEach(function (imgEl) {
      imgEl.setAttribute('src', imgPrefix + pInfo.file);
      imgEl.setAttribute('alt', pInfo.alt);
    });
  }

  function syncComparisonPage() {
    if (!document.body.classList.contains('lp-rank-b')) return;
    if (!window.LaneBTracking || typeof window.LaneBTracking.resolveOffer !== 'function') return;
    var cfg = window.LANE_B_CONFIG || {};
    var pool = cfg.offerPool || {};

    var ext1 = window.LaneBTracking.resolveOffer('exterior_main') || pool.a8_gaisou_hikaku;
    // 2大見積もりルート（一括比較のヒカーク vs 大手直営のニッカ）が常にペアで重複ゼロで並ぶ構造
    var ext2 = (ext1 && ext1.id === 'a8_nikka_reest') ? pool.a8_gaisou_hikaku : pool.a8_nikka_reest;
    var sol1 = window.LaneBTracking.resolveOffer('solar_main') || pool.a8_ad_home;

    applySlot(1, ext1, SERVICE_PROFILES[ext1.id] || SERVICE_PROFILES.a8_gaisou_hikaku, 'slot1');
    applySlot(2, ext2, SERVICE_PROFILES[ext2.id] || SERVICE_PROFILES.a8_nikka_reest, 'slot2');
    applySlot(3, sol1, SERVICE_PROFILES[sol1.id] || SERVICE_PROFILES.a8_ad_home, 'slot3');
  }

  function init() {
    var isStaticReest = document.body.classList.contains('is-static-reest');
    renderPrefTable(isStaticReest ? 'exterior_direct' : 'exterior_main');

    if (window.LaneBTracking && typeof window.LaneBTracking.hydrateOfferLinks === 'function') {
      window.LaneBTracking.hydrateOfferLinks();
    }

    if (window.LaneBTracking && typeof window.LaneBTracking.resolveOffer === 'function') {
      var ext1 = isStaticReest
        ? window.LaneBTracking.resolveOffer('exterior_direct')
        : window.LaneBTracking.resolveOffer('exterior_main');
      syncMangaDirectMode(ext1);
    }

    syncComparisonPage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
