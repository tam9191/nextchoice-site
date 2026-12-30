/**
 * 図面ちゃん A案・B案 共通インタラクション＆案件完全連動UIスクリプト
 * - 3D間取りカルーセル・事例カルーセルのスワイプ＋矢印＋ドット同期
 * - 親URL（パラメータなし）および承認済バリアントを100%「くふうイエタテカウンター（A8・20,000円）」に統一
 * - 対象外エリアタップ時の報酬0円他社直URL流出＆誤CVを完全遮断し、誠実な10府県限定案内を表示
 * - B案（漫画LP）の読了直後インライン具体4択カード選択連動（読書を邪魔する中盤強制モーダル廃止）
 */
(function () {
  'use strict';

  var OFFER_COPY = {
    kufuIetate: {
      serviceName: 'くふうイエタテカウンター',
      brandShort: 'くふうイエタテカウンター',
      brandChip: '中立・無料相談',
      accentColor: '#dc7331',
      accentDark: '#a94f19',
      partnerCountHtml: 'およそ<strong>330社以上※</strong>と提携',
      solLeadHtml: 'たった<span class="sol-num">30秒</span>のWEB予約で<br>330社以上から予算に合う間取りを<br><span class="sol-hl">中立プロと無料比較</span>できる！',
      areaHeading1: 'くふうイエタテ対応（10府県・29店舗＋WEB）',
      areaHeading2: '上記10府県以外のエリアをご検討中の方',
      reasonProof1: '✓ 提携330社以上・展示場に出ていない地元優良工務店も対象',
      reasonProof3: '✓ 満足度94.5%・一斉営業電話ラッシュなし＆お断り代行も0円',
      micro: '＼ 完全無料・お断り代行つき・30秒WEB予約 ／',
      btn: 'エリアを選んで無料相談予約',
      stickyArea: '対応10府県｜愛知・静岡・岐阜・三重・大阪・埼玉・千葉・群馬・栃木・山梨',
      stickyBtn: 'エリアを選んで無料相談予約',
      laurels: [
        { crown: '相談・お断り代行', num: '0', unit: '円', sub: '何度でも完全無料' },
        { crown: 'ユーザー満足度', num: '94.5', unit: '%', sub: '中立アドバイザー' },
        { crown: '提携住宅会社', num: '330', unit: '社+', sub: '大手〜地元工務店' }
      ],
      savingsTop: 'くふうイエタテカウンター実績',
      savingsMain: '当初予算より平均<strong>460万円</strong>抑えた実績※',
      savingsNote: '※「当初予算より平均460万円抑えた」実績は、くふうイエタテカウンター公式の2021年9月〜2023年8月実績（事前ヒアリング時の建物予算金額より建物本体価格が下回った方の平均差額）です。満足度94.5%は2022年8月〜2023年9月アンケート、提携330社以上は2024年8月時点の実績です。',
      giftFootnote: '※Amazonギフト券5,000円分特典は、くふうイエタテカウンター公式ページ所定の適用条件（事前WEB予約・初回相談・アンケート回答等）を満たした方が対象です。詳細は遷移先公式ページにてご確認ください。',
      giftText: '🎁 事前WEB予約＆初回相談でAmazonギフト券5,000円分特典※',
      giftHtml: '🎁 事前WEB予約＆初回相談で<br>Amazonギフト券5,000円分特典※',
      steps: [
        { num: 'STEP 1', title: 'エリアと相談方法を選ぶ（店舗／WEB）', desc: 'モール内など29店舗または自宅オンライン相談から選べます。' },
        { num: 'STEP 2', title: 'ご都合のよい希望日時を予約する', desc: '土日祝もOK。家事や仕事の合間にスマホ30秒で空き枠を選べます。' },
        { num: 'STEP 3', title: '中立プロと予算・間取りを無料整理', desc: '営業電話ラッシュなし。所定条件でAmazonギフト券5,000円分特典も※' }
      ],
      isRegional10: true
    },
    townlifeHouse: {
      serviceName: 'タウンライフ家づくり',
      brandShort: 'タウンライフ家づくり',
      brandChip: '家づくり一括比較',
      accentColor: '#1f8a5b',
      accentDark: '#14623f',
      partnerCountHtml: '全国<strong>1,100社以上※</strong>と提携',
      solLeadHtml: 'スマホ<span class="sol-num">3分</span>の無料入力で<br>全国1,100社以上から予算に合う<br><span class="sol-hl">間取りと見積もりを一括比較</span>できる！',
      areaHeading1: '主要エリアから選ぶ（全国47都道府県対応）',
      areaHeading2: 'その他のエリア（全国47都道府県・自宅完結）',
      reasonProof1: '✓ 全国1,100社以上・大手から地元優良工務店まで一括比較',
      reasonProof3: '✓ シリーズ累計67万人利用・選んだ会社からだけプラン到着',
      micro: '＼タウンライフ家づくり｜スマホ3分で複数社一括比較／',
      btn: '無料で間取りプランをもらう',
      stickyArea: '全国47都道府県対応｜大手ハウスメーカー〜優良工務店1,100社以上',
      stickyBtn: '無料で間取りプランをもらう',
      laurels: [
        { crown: 'サイト運用歴', num: '14', unit: '年', sub: 'タウンライフ実績' },
        { crown: '累計利用者数', num: '67', unit: '万人', sub: 'シリーズ累計' },
        { crown: '提携住宅会社', num: '1,100', unit: '社+', sub: '全国エリア対応' }
      ],
      savingsTop: '複数社の間取り・資金計画を一括比較',
      savingsMain: '同じ条件でも総額に<strong>最大500万円</strong>の差が出ることも※',
      savingsNote: '※金額差・プラン内容・提携社数（1,100社以上・シリーズ累計67万人）は希望条件・建築エリアおよびタウンライフ家づくり公式公表値に基づく目安です。',
      giftFootnote: '※「オリジナル間取り図・資金計画書・土地提案」の3点セットは無料で依頼できます。対応内容や提案社数は建築エリア・条件により異なります。',
      giftText: '🏠 自宅にいながら「オリジナル間取り図・資金計画書・土地提案」の3点セットが0円',
      steps: [
        { num: 'STEP 1', title: '希望の階数・間取り目安を選ぶ', desc: '平屋・2階建てや3LDK・4LDKなど、理想の暮らしをタップ。' },
        { num: 'STEP 2', title: '建築予定エリアと予算を入力', desc: '土地が未定・建築時期が1年以上先でもそのまま依頼できます。' },
        { num: 'STEP 3', title: '気になる住宅会社を選んで完了', desc: '自分で選んだ会社からだけ、間取りプランと資金計画書が無料で届きます。' }
      ],
      isRegional10: false
    },
    lifullSumai: {
      serviceName: 'LIFULL HOME\'S 住まいの窓口',
      brandShort: 'LIFULL HOME\'S',
      brandChip: '住まいの窓口',
      accentColor: '#e25822',
      accentDark: '#a6380d',
      partnerCountHtml: '<strong>全国の厳選住宅会社</strong>と提携',
      solLeadHtml: 'たった<span class="sol-num">30秒</span>のWEB予約で<br>全国の厳選会社から予算に合う<br><span class="sol-hl">間取りと住宅会社を中立プロと無料比較</span>できる！',
      areaHeading1: '主要エリアから選ぶ（全国オンライン・店舗対応）',
      areaHeading2: 'その他のエリア（全国オンライン相談対応）',
      reasonProof1: '✓ 大手〜地元優良工務店まで中立アドバイザーが厳選比較',
      reasonProof3: '✓ 利用者満足度99.1%・お断り代行まで何度でも完全無料',
      micro: '＼LIFULL HOME\'S 住まいの窓口｜何度でも完全無料／',
      btn: '無料で住まい相談を予約',
      stickyArea: '全国オンライン・店舗対応｜中立アドバイザーが予算＆会社選びをサポート',
      stickyBtn: '無料で住まい相談を予約',
      laurels: [
        { crown: '相談料・紹介料', num: '0', unit: '円', sub: '何度でも完全無料' },
        { crown: 'ご利用満足度', num: '99.1', unit: '%', sub: '中立サポート実績' },
        { crown: '相談方法', num: '全国', unit: '対応', sub: '店舗・オンライン' }
      ],
      savingsTop: 'LIFULL HOME\'S 住まいの窓口',
      savingsMain: '予算整理から<strong>優良工務店・大手比較</strong>まで0円※1',
      savingsNote: '※1 LIFULL HOME\'S 住まいの窓口の相談・紹介・お断り代行は完全無料です。満足度99.1%は公式利用者アンケート公表値です。',
      giftFootnote: '※相談形式（オンライン・店舗）や紹介可能な住宅会社は建築エリア・条件により異なります。',
      giftText: '✨ 注文住宅・規格住宅・建売の違いから中立プロが無料で整理します',
      steps: [
        { num: 'STEP 1', title: 'オンラインまたは近くの店舗を選ぶ', desc: '自宅からビデオ通話でも、最寄り店舗でもお好きな方を選択。' },
        { num: 'STEP 2', title: '希望の日時を選ぶ', desc: '土日・平日いつでもOK。事前準備は一切不要です。' },
        { num: 'STEP 3', title: '簡単入力で予約完了', desc: '予算・間取り・住宅会社選びまで中立プロが無料で伴走します。' }
      ],
      isRegional10: false
    },
    home4uHouse: {
      serviceName: 'HOME4U 家づくりのとびら',
      brandShort: 'HOME4U',
      brandChip: '家づくりのとびら',
      accentColor: '#1d4ed8',
      accentDark: '#1e3a8a',
      partnerCountHtml: '<strong>NTTデータ厳選の優良社</strong>と提携',
      solLeadHtml: 'スマホ<span class="sol-num">1分</span>のWEB予約で<br>NTTデータ厳選の優良会社から<br><span class="sol-hl">予算に合う間取り・見積もりを無料比較</span>できる！',
      areaHeading1: '主要エリアから選ぶ（全国47都道府県オンライン対応）',
      areaHeading2: 'その他のエリア（全国オンライン完結）',
      reasonProof1: '✓ NTTデータグループ運営・最大5社の優良プランを一括比較',
      reasonProof3: '✓ 専門アドバイザーの中立サポート＆お断り代行つき',
      micro: '＼NTTデータグループ運営｜オンライン無料相談＆プラン比較／',
      btn: '無料でプラン作成を依頼',
      stickyArea: '全国47都道府県対応｜NTTデータグループ運営で個人情報も安心',
      stickyBtn: '無料でプラン作成を依頼',
      laurels: [
        { crown: '運営母体', num: 'NTT', unit: '系', sub: 'NTTデータ・ウィズ' },
        { crown: '相談・依頼', num: '0', unit: '円', sub: '完全オンラインOK' },
        { crown: '同時比較', num: '最大5', unit: '社', sub: '厳選優良メーカー' }
      ],
      savingsTop: 'NTTデータグループ運営の安心比較',
      savingsMain: '専門アドバイザー相談＋<strong>複数社プラン比較</strong>が0円※1',
      savingsNote: '※1 HOME4U 家づくりのとびら（NTTデータ・ウィズ運営）は相談・プラン比較・お断り代行まですべて無料で利用できます。',
      giftFootnote: '※オンライン完結で自宅から相談可能です。対応会社・プラン内容はエリアと希望条件により異なります。',
      giftText: '🎁 オンライン完結＆お断り代行つきで忙しい共働き世帯にも人気',
      steps: [
        { num: 'STEP 1', title: '希望の条件・予算をスマホ入力', desc: '約1〜3分で完了。土地探しからの相談もOK。' },
        { num: 'STEP 2', title: '中立アドバイザーが要望を整理', desc: '予算内で叶うハウスメーカー・工務店を厳選提案。' },
        { num: 'STEP 3', title: '複数社の間取り・見積もりを比較', desc: '日程調整やお断り代行もお任せできて安心です。' }
      ],
      isRegional10: false
    }
  };

  function getResolvedHouseOfferKey() {
    if (window.LaneCTracking && typeof window.LaneCTracking.saveTrackingParams === 'function') {
      var params = window.LaneCTracking.saveTrackingParams();
      var activeV = typeof window.LaneCTracking.getActiveVariant === 'function'
        ? window.LaneCTracking.getActiveVariant(params)
        : '';
      // バリアントが明示指定されている場合（/a/〜/g/ または ?v=a〜g）のみバリアントテーブルに従う
      if (activeV) {
        var res = window.LaneCTracking.resolveAffiliateItem('townlifeHouse', params, 'top_cta');
        if (res && res.key && OFFER_COPY[res.key]) return res.key;
      }
    }
    // パラメータなしの親ページ（/land/madori.html, /land/madori-manga.html）は100% A8承認済みのくふうイエタテに固定
    return 'kufuIetate';
  }

  var pickedAxis = '';

  function applyOfferCopy() {
    var key = getResolvedHouseOfferKey();
    var data = OFFER_COPY[key] || OFFER_COPY.kufuIetate;
    var activeV = '';
    if (window.LaneCTracking) {
      var params = window.LaneCTracking.saveTrackingParams();
      activeV = window.LaneCTracking.getActiveVariant(params) || (key === 'kufuIetate' ? 'a' : '');
    }

    document.querySelectorAll('[data-kufu-only]').forEach(function (el) {
      el.hidden = (key !== 'kufuIetate');
    });
    document.querySelectorAll('[data-offer-micro]').forEach(function (el) { el.textContent = data.micro; });
    document.querySelectorAll('[data-offer-btn]').forEach(function (el) { el.textContent = data.btn; });
    document.querySelectorAll('[data-sticky-area]').forEach(function (el) { el.textContent = data.stickyArea; });
    document.querySelectorAll('[data-sticky-btn]').forEach(function (el) { el.textContent = data.stickyBtn; });
    document.querySelectorAll('[data-savings-top]').forEach(function (el) { el.textContent = data.savingsTop; });
    document.querySelectorAll('[data-savings-main]').forEach(function (el) { el.innerHTML = data.savingsMain; });
    document.querySelectorAll('[data-savings-note]').forEach(function (el) { el.textContent = data.savingsNote; });
    document.querySelectorAll('[data-gift-text]').forEach(function (el) {
      if (data.giftHtml) el.innerHTML = data.giftHtml;
      else el.textContent = data.giftText;
    });
    document.querySelectorAll('[data-brand-name]').forEach(function (el) { el.textContent = data.brandShort || data.serviceName; });
    document.querySelectorAll('[data-brand-chip]').forEach(function (el) {
      el.textContent = data.brandChip || '家づくり比較';
      if (data.accentColor) el.style.background = data.accentColor;
    });
    document.querySelectorAll('[data-partner-count]').forEach(function (el) {
      if (data.partnerCountHtml) el.innerHTML = data.partnerCountHtml;
    });
    document.querySelectorAll('[data-sol-lead]').forEach(function (el) {
      if (data.solLeadHtml) el.innerHTML = data.solLeadHtml;
    });
    document.querySelectorAll('[data-area-heading-1]').forEach(function (el) {
      if (data.areaHeading1) el.textContent = data.areaHeading1;
    });
    document.querySelectorAll('[data-area-heading-2]').forEach(function (el) {
      if (data.areaHeading2) el.textContent = data.areaHeading2;
    });
    document.querySelectorAll('[data-reason-proof-1]').forEach(function (el) {
      if (data.reasonProof1) el.textContent = data.reasonProof1;
    });
    document.querySelectorAll('[data-reason-proof-3]').forEach(function (el) {
      if (data.reasonProof3) el.textContent = data.reasonProof3;
    });
    document.querySelectorAll('[data-offer-footnote]').forEach(function (el) {
      if (data.savingsNote) el.textContent = data.savingsNote;
    });
    document.querySelectorAll('[data-gift-footnote]').forEach(function (el) {
      if (data.giftFootnote) el.textContent = data.giftFootnote;
    });
    if (!data.isRegional10) {
      document.querySelectorAll('.pref-btn-a small, .pref-btn-b small').forEach(function (sm) {
        sm.textContent = '無料比較 ›';
      });
    }
    // 案件ブランドカラーをアクセント要素へ自然反映
    if (data.accentColor && key !== 'kufuIetate') {
      document.documentElement.style.setProperty('--offer-accent', data.accentColor);
      document.querySelectorAll('.cta-terra-btn, .b-cta-btn, .sticky-btn-a, .sticky-btn-b').forEach(function (btn) {
        btn.style.background = 'linear-gradient(180deg, ' + data.accentColor + ' 0%, ' + (data.accentDark || data.accentColor) + ' 100%)';
        btn.style.boxShadow = '0 5px 0 ' + (data.accentDark || data.accentColor);
      });
      document.querySelectorAll('.gift-ticket-tag, .sorega-pill').forEach(function (tag) {
        tag.style.background = data.accentColor;
      });
    }

    var laurelRoot = document.querySelector('[data-laurel-row]');
    if (laurelRoot && data.laurels) {
      var laurelSvg = '<svg class="laurel-svg-bg" viewBox="0 0 120 116" fill="none" aria-hidden="true">' +
        '<path d="M53 14l4-7 3 5 3-5 4 7H53z" fill="#6b4e3c"/>' +
        '<path d="M20 92C8 78 6 52 14 34c4-9 10-15 17-19" stroke="#9e826c" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5"/>' +
        '<path d="M100 92c12-14 14-40 6-58-4-9-10-15-17-19" stroke="#9e826c" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5"/>' +
        '</svg>';
      laurelRoot.innerHTML = data.laurels.map(function (l) {
        return '<div class="laurel-badge">' + laurelSvg +
          '<div class="laurel-inner">' +
          '<span class="laurel-top">' + l.crown + '</span>' +
          '<span class="laurel-val">' + l.num + '<small>' + l.unit + '</small></span>' +
          '<span class="laurel-ribbon">' + l.sub + '</span>' +
          '</div></div>';
      }).join('');
    }

    var stepRoot = document.querySelector('[data-steps-list]');
    if (stepRoot && data.steps) {
      stepRoot.innerHTML = data.steps.map(function (s) {
        return '<li><span class="step-num">' + s.num + '</span>' +
          '<div class="step-txt"><strong>' + s.title + '</strong><span>' + s.desc + '</span></div></li>';
      }).join('');
    }

    // エリア選択リンクのルーティング制御
    // くふうイエタテ（isRegional10=true）時は対応10府県のみブリッジへ遷移し、
    // 10府県以外のボタンは報酬0円他社直URLへ絶対に飛ばさずインライン誠実案内を表示する
    document.querySelectorAll('a[data-bridge-pref]').forEach(function (a) {
      var pref = a.getAttribute('data-bridge-pref');
      var isOther = a.getAttribute('data-bridge-other') === '1';
      var origHref = a.getAttribute('data-orig-bridge-href');
      if (!origHref) {
        origHref = (a.getAttribute('href') || './madori-check.html').split('?')[0];
        if (origHref.charAt(0) === '#') origHref = './madori-check.html';
        a.setAttribute('data-orig-bridge-href', origHref);
      }

      if (isOther && data.isRegional10) {
        a.setAttribute('href', '#out-of-area-notice');
        a.classList.add('is-out-of-area-chip');
        if (!a.dataset.boundOutNotice) {
          a.dataset.boundOutNotice = '1';
          a.addEventListener('click', function (ev) {
            if (!data.isRegional10) return;
            ev.preventDefault();
            var regionName = (a.textContent || '選択されたエリア').replace(/\s+/g, ' ').trim();
            document.querySelectorAll('[data-out-of-area-box]').forEach(function (box) {
              var regSpan = box.querySelector('[data-out-region-name]');
              if (regSpan) regSpan.textContent = '「' + regionName + '」';
              box.hidden = false;
              box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
          });
        }
        return;
      }

      var qs = new URLSearchParams();
      qs.set('pref', pref);
      if (activeV) qs.set('v', activeV);
      qs.set('route', key);
      if (pickedAxis) qs.set('axis', pickedAxis);
      a.setAttribute('href', origHref + '?' + qs.toString());
    });
  }

  function syncAxisToBridgeLinks(axisLabel) {
    pickedAxis = axisLabel || '';
    document.querySelectorAll('a[data-bridge-pref]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#') return;
      var parts = href.split('?');
      var qs = new URLSearchParams(parts[1] || '');
      if (pickedAxis) qs.set('axis', pickedAxis);
      else qs.delete('axis');
      a.setAttribute('href', parts[0] + '?' + qs.toString());
    });
  }

  function initInlineAxisPicker() {
    var pickBtns = document.querySelectorAll('[data-axis-pick]');
    if (!pickBtns.length) return;
    pickBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var label = btn.getAttribute('data-axis-pick') || '';
        pickBtns.forEach(function (b) {
          var active = (b === btn);
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        syncAxisToBridgeLinks(label);
        var note = document.getElementById('selectedAxisBanner');
        if (note && label) {
          note.textContent = '✓「' + label + '」を選択中！このままお住まいの対応エリアをタップしてください';
          note.hidden = false;
        }
        var areaSec = document.getElementById('area-select');
        if (areaSec) {
          areaSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function initCarousels() {
    document.querySelectorAll('[data-carousel]').forEach(function (wrap) {
      var track = wrap.querySelector('.carousel-track');
      var cards = wrap.querySelectorAll('.carousel-track > *');
      var dotsWrap = wrap.querySelector('.c-dots');
      var prevBtn = wrap.querySelector('[data-c-prev]');
      var nextBtn = wrap.querySelector('[data-c-next]');
      if (!track || !cards.length) return;

      var idx = 0;
      if (dotsWrap) {
        dotsWrap.innerHTML = '';
        for (var i = 0; i < cards.length; i++) {
          var d = document.createElement('span');
          d.className = 'c-dot' + (i === 0 ? ' is-active' : '');
          dotsWrap.appendChild(d);
        }
      }
      var dots = dotsWrap ? dotsWrap.querySelectorAll('.c-dot') : [];

      function updateDots(newIdx) {
        idx = Math.max(0, Math.min(cards.length - 1, newIdx));
        dots.forEach(function (dot, i) {
          dot.classList.toggle('is-active', i === idx);
        });
      }

      function scrollToIndex(targetIdx) {
        var clamped = Math.max(0, Math.min(cards.length - 1, targetIdx));
        var card = cards[clamped];
        if (!card) return;
        track.scrollTo({ left: card.offsetLeft - 12, behavior: 'smooth' });
        updateDots(clamped);
      }

      if (prevBtn) prevBtn.addEventListener('click', function () { scrollToIndex(idx - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { scrollToIndex(idx + 1); });

      var timer = null;
      track.addEventListener('scroll', function () {
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          var center = track.scrollLeft + track.clientWidth / 2;
          var best = 0;
          var bestDist = Infinity;
          cards.forEach(function (c, i) {
            var cMid = c.offsetLeft + c.offsetWidth / 2;
            var dist = Math.abs(cMid - center);
            if (dist < bestDist) { bestDist = dist; best = i; }
          });
          updateDots(best);
        }, 60);
      }, { passive: true });
    });
  }

  function initStickyHideOnArea() {
    var sticky = document.getElementById('stickyCtaBar');
    var area = document.getElementById('area-select');
    if (!sticky || !area || typeof IntersectionObserver === 'undefined') return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        sticky.style.display = ent.isIntersecting ? 'none' : '';
      });
    }, { threshold: 0.12 });
    io.observe(area);
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyOfferCopy();
    initInlineAxisPicker();
    initCarousels();
    initStickyHideOnArea();
  });
})();
