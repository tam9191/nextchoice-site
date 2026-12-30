/**
 * ハイキャリEX（レーンF：案A 記事LP ＋ 案B 年収1,000万到達チェック即診断LP 共通スクリプト）
 * - ?v=a〜?v=g および window.__FORCED_VARIANT__ の完全連動
 * - スワイプ非公開求人票UIカード操作（矢印・ドット・スクロール連動）
 * - 案B：Q1（現在年収）× Q2（現在職種）× Q3（重視するキャリア軸）の本物3軸マトリクス判定＋否認層誠実フィルター＋最適ASP自動出し分け
 * - A8のa8mat内「+」記号を保護する安全URLビルダー
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'lane_f_highclass_tracking_v1';
  var TRACK_KEYS = ['v', 'fbclid', 'gclid', 'yclid', 'ldtag_cl', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  var COMPARE_SPECS = {
    roughlogic: { field: 'コンサル・DX上流', range: '800万〜1,500万円', style: '元コンサル出身者が経歴翻訳' },
    jac: { field: '管理職・外資・専門職', range: '600万〜1,800万円', style: '両面型コンサルタント制' },
    concord: { field: '戦略コンサル・CxO', range: '700万〜1,800万円', style: '中長期キャリア設計伴走' },
    myvision: { field: '全コンサルファーム', range: '600万〜1,500万円', style: '独自ケース面接徹底対策' },
    ageless: { field: '40〜50代IT・PM', range: '700万〜1,400万円', style: 'ミドルシニアIT特化支援' },
    techclips: { field: '自社開発エンジニア', range: '600万〜1,200万円', style: '現役エンジニア出身担当' },
    techgo: { field: 'ITハイクラス・PdM', range: '700万〜1,500万円', style: 'メガベンチャー非公開枠' }
  };

  var ROLE_LABELS = {
    it_se_pm: 'ITエンジニア・SE・PM',
    sales_biz: '法人営業・企画・マーケ',
    consul_mgr: 'コンサル・専門職・管理職',
    other: 'その他（接客・事務・販売等）'
  };

  var INCOME_LABELS = {
    u450: '〜450万円未満',
    b450_600: '450万〜600万円',
    b600_750: '600万〜750万円',
    b750_900: '750万〜900万円',
    b900_1100: '900万〜1,100万円',
    o1100: '1,100万円以上'
  };

  var GOAL_LABELS = {
    consult_up: 'コンサル未経験から上流ファームへ挑戦',
    over_1000: '年収1,000万円の大台・大幅昇給を狙いたい',
    post_dx: '自社開発・事業会社DX・経営企画へ進みたい',
    workstyle: '高年収とリモート・柔軟な働き方を両立したい'
  };

  function generateEventId(prefix) {
    return (prefix || 'ev') + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
  }

  function loadParams() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function captureParams() {
    var saved = loadParams();
    var search = new URLSearchParams(window.location.search);
    var updated = false;
    var forced = (typeof window.__FORCED_VARIANT__ === 'string' ? window.__FORCED_VARIANT__ : '').toLowerCase().trim();
    if (forced && saved.v !== forced) {
      saved.v = forced;
      updated = true;
    }
    TRACK_KEYS.forEach(function (k) {
      var val = search.get(k);
      if (val) {
        saved[k] = val.trim();
        updated = true;
      }
    });
    if (!saved.uid) {
      saved.uid = generateEventId('uid');
      updated = true;
    }
    if (updated) {
      try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch (e) {}
    }
    return saved;
  }

  function getActiveVariant() {
    var cfg = window.LANE_F_CONFIG || {};
    var forced = (typeof window.__FORCED_VARIANT__ === 'string' ? window.__FORCED_VARIANT__ : '').toLowerCase().trim();
    if (forced && cfg.abVariants && cfg.abVariants[forced]) return forced;
    var params = captureParams();
    var raw = String(params.v || '').toLowerCase().trim();
    return (cfg.abVariants && cfg.abVariants[raw]) ? raw : '';
  }

  function resolveOffer(offerId) {
    var cfg = window.LANE_F_CONFIG || {};
    var offers = cfg.offers || {};
    var vKey = getActiveVariant();
    var targetId = offerId;
    if (!targetId && vKey && cfg.abVariants[vKey]) {
      targetId = cfg.abVariants[vKey].primaryId;
    }
    if (!targetId) targetId = 'roughlogic';
    var item = offers[targetId] || offers.roughlogic;
    if (item && !item.url && item.fallbackId && offers[item.fallbackId]) {
      var fb = offers[item.fallbackId];
      return Object.assign({}, fb, { requestedId: targetId, isFallback: true });
    }
    return item;
  }

  function buildTrackedUrl(offer, placement) {
    if (!offer || !offer.url) return '#';
    var params = captureParams();
    var vKey = getActiveVariant();
    var rawClickId = params.fbclid || params.gclid || params.yclid || params.ldtag_cl || params.uid || 'direct';
    var subVal = (vKey ? 'v_' + vKey + '__' : '') + offer.id + '__' + rawClickId + (placement ? '__' + placement : '');
    subVal = subVal.replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 128);
    var subKey = offer.clickIdParam || 'sid';

    if (offer.url.indexOf('px.a8.net/') !== -1) {
      var sep = offer.url.indexOf('?') === -1 ? '?' : '&';
      var extra = [encodeURIComponent(subKey) + '=' + encodeURIComponent(subVal)];
      if (vKey) extra.push('ab_v=' + encodeURIComponent(vKey));
      return offer.url + sep + extra.join('&');
    }
    try {
      var u = new URL(offer.url);
      u.searchParams.set(subKey, subVal);
      if (vKey) u.searchParams.set('ab_v', vKey);
      return u.toString();
    } catch (e) {
      return offer.url;
    }
  }

  function loadTags() {
    var tags = (window.LANE_F_CONFIG && window.LANE_F_CONFIG.tags) || {};
    if (tags.metaPixelId && !window.fbq) {
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if (!f._fbq) f._fbq = n;
        n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
        t = b.createElement(e); t.async = true; t.src = v;
        s = b.getElementsByTagName(e)[0];
        if (s && s.parentNode) s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', tags.metaPixelId);
      window.fbq('track', 'PageView', {}, { eventID: generateEventId('pv') });
    }
    if (tags.googleAdsId && !window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', tags.googleAdsId);
      var gs = document.createElement('script');
      gs.async = true;
      gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(tags.googleAdsId);
      document.head.appendChild(gs);
    }
  }

  function fireClick(offer, placement) {
    var tags = (window.LANE_F_CONFIG && window.LANE_F_CONFIG.tags) || {};
    var eventId = generateEventId('ac');
    var payload = { abVariant: getActiveVariant() || 'default', offerId: offer.id, placement: placement };
    window.__LANE_F_EVENTS = window.__LANE_F_EVENTS || [];
    window.__LANE_F_EVENTS.push({ event: 'AffiliateClick', eventId: eventId, payload: payload });
    if (typeof window.fbq === 'function' && tags.metaPixelId) {
      window.fbq('trackCustom', 'AffiliateClick', payload, { eventID: eventId });
    }
    if (typeof window.gtag === 'function' && tags.googleAdsId && tags.googleAdsLabel) {
      window.gtag('event', 'conversion', { send_to: tags.googleAdsId + '/' + tags.googleAdsLabel, transaction_id: eventId });
    }
  }

  function renderCompareTable(primaryOffer) {
    var tbody = document.getElementById('compareTableBody');
    if (!tbody || !window.LANE_F_CONFIG || !window.LANE_F_CONFIG.offers) return;
    var offers = window.LANE_F_CONFIG.offers;
    var order = [primaryOffer.id];
    ['jac', 'concord', 'myvision', 'ageless', 'techclips', 'techgo', 'roughlogic'].forEach(function (id) {
      if (order.indexOf(id) === -1 && offers[id]) order.push(id);
    });
    var rows = order.slice(0, 5);

    tbody.innerHTML = rows.map(function (id, idx) {
      var o = (idx === 0) ? primaryOffer : offers[id];
      var sp = COMPARE_SPECS[o.id] || { field: 'ハイクラス全般', range: '600万〜1,500万円', style: '専任担当制' };
      var isLive = Boolean(o.url);
      var ctaCell = '';
      if (idx === 0) {
        ctaCell = '<a class="tbl-btn is-primary" href="' + buildTrackedUrl(o, 'compare_table_rank1') + '" target="_blank" rel="noopener noreferrer sponsored" data-hc-offer="primary" data-placement="compare_table_rank1">非公開求人を見る ›</a>';
      } else if (isLive) {
        ctaCell = '<a class="tbl-btn" href="' + buildTrackedUrl(o, 'compare_table_rank' + (idx + 1)) + '" target="_blank" rel="noopener noreferrer sponsored" data-hc-offer="' + o.id + '" data-placement="compare_table_rank' + (idx + 1) + '">詳細を見る ›</a>';
      } else {
        ctaCell = '<a class="tbl-btn is-muted" href="#recommended">1位と特徴を比べる</a>';
      }
      return (
        '<tr class="' + (idx === 0 ? 'is-rank1' : '') + '">' +
          '<td class="col-service">' +
            '<span class="tbl-rank ' + (idx === 0 ? 'is-gold' : '') + '">' + (idx === 0 ? 'おすすめ1位' : '比較 ' + (idx + 1)) + '</span>' +
            '<strong class="tbl-name">' + o.shortName + '</strong>' +
            '<span class="tbl-sub">' + (o.subName || '') + '</span>' +
          '</td>' +
          '<td>' + sp.field + '</td>' +
          '<td><strong>' + sp.range + '</strong></td>' +
          '<td>' + sp.style + '</td>' +
          '<td class="col-cta">' + ctaCell + '</td>' +
        '</tr>'
      );
    }).join('');
  }

  function applyOfferToCard(offer, isFilteredMode) {
    if (!offer) return;
    var spec = COMPARE_SPECS[offer.id] || { field: 'ハイクラス全般', range: '600万〜1,500万円', style: '専任コンサルタント制' };
    var badgeEl = document.getElementById('primaryBadge');
    var logoEl = document.getElementById('primaryLogoSvg');
    var nameEl = document.getElementById('primaryName');
    var subEl = document.getElementById('primarySubName');
    var descEl = document.getElementById('primaryDesc');
    var targetEl = document.getElementById('primaryTarget');
    var pillsEl = document.getElementById('primaryHighlights');
    var specFieldEl = document.getElementById('specField');
    var specRangeEl = document.getElementById('specRange');
    var specStyleEl = document.getElementById('specStyle');
    var microEl = document.getElementById('primaryCtaMicro');
    var earlyNameEl = document.getElementById('earlyOfferName');
    var earlyTargetEl = document.getElementById('earlyOfferTarget');
    var stickyNameEl = document.getElementById('stickyOfferName');
    var stickySubEl = document.getElementById('stickyOfferSub');

    if (badgeEl) {
      badgeEl.textContent = isFilteredMode
        ? ('ご参考｜' + offer.shortName + 'の対象基準のご案内')
        : ('★ 総合おすすめ第1位｜' + offer.badge);
    }
    if (logoEl && offer.logoSvg) logoEl.innerHTML = offer.logoSvg;
    if (nameEl) nameEl.textContent = offer.name;
    if (subEl && offer.subName) subEl.textContent = offer.subName;
    if (descEl) {
      descEl.textContent = isFilteredMode
        ? '現職で法人営業・IT/SE・企画・マネジメント等の実務経験（目安年収450〜500万円以上）をお持ちの方向けに、経歴翻訳・ケース面接対策を行う専門窓口です。'
        : offer.desc;
    }
    if (targetEl) targetEl.textContent = offer.targetProfile;
    if (specFieldEl) specFieldEl.textContent = spec.field;
    if (specRangeEl) specRangeEl.textContent = spec.range;
    if (specStyleEl) specStyleEl.textContent = spec.style;
    if (pillsEl && offer.highlights) {
      pillsEl.innerHTML = offer.highlights.map(function (h) {
        return '<span class="pill">' + h + '</span>';
      }).join('');
    }
    if (microEl) {
      microEl.textContent = isFilteredMode
        ? '※法人実務・IT経験をお持ちの方は下記より対象条件をご確認いただけます'
        : (offer.ctaMicro || '');
    }
    if (earlyNameEl) earlyNameEl.textContent = offer.shortName;
    if (earlyTargetEl) earlyTargetEl.textContent = offer.targetProfile;
    if (stickyNameEl && offer.shortName) stickyNameEl.textContent = offer.shortName + '｜無料キャリア相談';
    if (stickySubEl) stickySubEl.textContent = '現職中・経歴書未完成でもオンラインOK';
    var stickyBarEl = document.getElementById('stickyBar');
    if (stickyBarEl) stickyBarEl.classList.toggle('is-suppressed', Boolean(isFilteredMode));

    var themeColor = isFilteredMode ? '#475569' : (offer.themeColor || '#0f766e');
    var themeDark = isFilteredMode ? '#334155' : (offer.themeDark || '#0b4f4a');
    var themeSoft = isFilteredMode ? '#f1f5f9' : (offer.themeSoft || '#e8f6f4');
    var offerCardEl = document.getElementById('primaryOfferCard');
    if (offerCardEl) offerCardEl.style.borderColor = themeColor;
    if (badgeEl) badgeEl.style.background = 'linear-gradient(90deg, ' + themeColor + ' 0%, ' + themeDark + ' 100%)';
    if (nameEl) nameEl.style.color = themeDark;
    if (pillsEl) {
      pillsEl.querySelectorAll('.pill').forEach(function (pl) {
        pl.style.background = themeSoft;
        pl.style.color = themeDark;
        pl.style.borderColor = themeColor + '55';
      });
    }
    var cbEl = document.getElementById('primaryCheckBox');
    var cbHd = document.getElementById('checkBoxHeading');
    if (cbEl) cbEl.style.borderColor = offer.themeColor || '#0f766e';
    if (cbHd) {
      cbHd.textContent = offer.shortName + 'が選ばれる理由';
      cbHd.style.background = offer.themeColor || '#0f766e';
    }
    document.querySelectorAll('.hc-offer-btn').forEach(function (btn) {
      var isDiagBtn = btn.getAttribute('data-placement') === 'diag_result_cta';
      if (isFilteredMode && isDiagBtn) {
        btn.style.background = '#ffffff';
        btn.style.color = '#334155';
        btn.style.border = '2px solid #94a3b8';
        btn.style.boxShadow = 'none';
      } else {
        var c1 = offer.themeColor || '#0f766e';
        var c2 = offer.themeDark || '#0b4f4a';
        btn.style.background = 'linear-gradient(180deg, ' + c1 + ' 0%, ' + c2 + ' 100%)';
        btn.style.color = '#ffffff';
        btn.style.border = '0';
        btn.style.boxShadow = '0 5px 0 ' + c2;
      }
    });

    document.querySelectorAll('a[data-hc-offer]').forEach(function (a) {
      var slotOfferId = a.getAttribute('data-hc-offer');
      var placement = a.getAttribute('data-placement') || 'cta';
      var resolved = slotOfferId === 'primary' ? offer : resolveOffer(slotOfferId);
      if (!resolved) return;
      a.setAttribute('href', buildTrackedUrl(resolved, placement));
      a.setAttribute('rel', 'noopener noreferrer sponsored');
      a.setAttribute('target', '_blank');

      if (placement === 'sticky_cta') {
        a.textContent = resolved.stickyText || '無料で相談する ›';
      } else if (placement === 'diag_result_cta' && isFilteredMode) {
        a.innerHTML = '<span class="cta-main-txt" style="font-size:15.5px;">' + resolved.shortName + 'の対象条件・公式案内を見る</span><span class="cta-sub-txt" style="color:#64748b;">※実務経験者向けの専門窓口です</span>';
      } else if (slotOfferId === 'primary' && placement !== 'compare_table_rank1' && a.getAttribute('data-keep-label') !== '1') {
        a.innerHTML = '<span class="cta-main-txt">' + resolved.ctaText + '</span><span class="cta-sub-txt">' + resolved.ctaSub + '</span>';
      }

      a.dataset.offerId = resolved.id;
      if (!a.dataset.bound) {
        a.dataset.bound = '1';
        a.addEventListener('click', function () {
          var currentOffer = resolveOffer(a.dataset.offerId || '');
          fireClick(currentOffer, placement);
        });
      }
    });
  }

  function hydratePrimaryUI() {
    var primaryOffer = resolveOffer('');
    if (!primaryOffer) return;
    renderCompareTable(primaryOffer);
    applyOfferToCard(primaryOffer, false);
  }

  function initStickyBar() {
    var sticky = document.getElementById('stickyBar');
    if (!sticky) return;
    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      sticky.classList.toggle('is-visible', y > 280);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* スワイプ非公開求人カード制御 */
  function initSwipeCards() {
    var track = document.getElementById('jobSwipeTrack');
    if (!track) return;
    var cards = Array.from(track.querySelectorAll('.job-card'));
    var dots = Array.from(document.querySelectorAll('#jobSwipeDots .swipe-dot'));
    var prevBtn = document.getElementById('swipePrev');
    var nextBtn = document.getElementById('swipeNext');
    var current = 0;

    function goTo(idx) {
      current = Math.max(0, Math.min(cards.length - 1, idx));
      if (cards[current]) {
        track.scrollTo({ left: cards[current].offsetLeft - track.offsetLeft, behavior: 'smooth' });
      }
      dots.forEach(function (d, i) { d.classList.toggle('is-active', i === current); });
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); });
    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { goTo(i); });
    });

    track.addEventListener('scroll', function () {
      var scrollLeft = track.scrollLeft;
      var bestIdx = 0;
      var bestDist = Infinity;
      cards.forEach(function (c, i) {
        var dist = Math.abs((c.offsetLeft - track.offsetLeft) - scrollLeft);
        if (dist < bestDist) { bestDist = dist; bestIdx = i; }
      });
      current = bestIdx;
      dots.forEach(function (d, i) { d.classList.toggle('is-active', i === current); });
    }, { passive: true });
  }

  /**
   * 診断結果に対する最適ASPルーティング（VCのTechClips・エイジレスの本番URL開通時は自動分岐、未開通時は承認済みラフロジックへ100%集中送客・0円流出ゼロ）
   */
  function selectRecommendedOfferForDiag(state) {
    var cfg = window.LANE_F_CONFIG || {};
    var offers = cfg.offers || {};
    var vKey = getActiveVariant();
    // 明示的にバリアントB〜Gの独立URLで訪問していて、かつその案件が開通済みならそれを優先
    if (vKey && vKey !== 'a' && cfg.abVariants && cfg.abVariants[vKey]) {
      var vPrimary = offers[cfg.abVariants[vKey].primaryId];
      if (vPrimary && vPrimary.url) return vPrimary;
    }
    // ミドル高年収IT/PM × 事業会社/高年収軸 → エイジレス開通時はエイジレスへ
    if (state.role === 'it_se_pm' && (state.income === 'b900_1100' || state.income === 'o1100') && offers.ageless && offers.ageless.url) {
      return offers.ageless;
    }
    // ITエンジニア × 自社開発・事業会社希望 → TechClips開通時はTechClipsへ
    if (state.role === 'it_se_pm' && state.goal === 'post_dx' && offers.techclips && offers.techclips.url) {
      return offers.techclips;
    }
    return resolveOffer('roughlogic');
  }

  /**
   * 案B：Q1（現在年収）× Q2（現在職種）× Q3（希望軸）の本物3軸マトリクス判定ロジック
   */
  function evaluateCareerDiagnosis(state) {
    var inc = state.income || 'b600_750';
    var role = state.role || 'it_se_pm';
    var goal = state.goal || 'consult_up';

    var roleLabel = ROLE_LABELS[role] || role;
    var incLabel = INCOME_LABELS[inc] || inc;
    var goalLabel = (role === 'consul_mgr' && goal === 'consult_up')
      ? '上位の戦略ファーム・FASへキャリアアップ'
      : (GOAL_LABELS[goal] || goal);

    // 1. 否認確定層への誠実フィルター（〜450万円未満 × その他［接客・事務・販売等］）
    if (inc === 'u450' && role === 'other') {
      return {
        isFiltered: true,
        headerLabel: '▼ ご案内対象基準のお知らせ',
        range: '対象目安：年収450〜500万円以上',
        verdict: 'ラフロジックは現職での法人営業・IT/SE・企画・マネジメント等の実務経験（目安年収450〜500万円以上）がある方向けの専門窓口です。',
        metaText: '回答条件：' + incLabel + ' ／ ' + roleLabel,
        translationTitle: '専門窓口の対象となるご経歴の目安',
        translationPoint: 'SIer・社内SE・Web開発・法人営業・金融営業・事業企画等の実務経験をお持ちの方が、職務経歴書の「経歴翻訳」によってコンサル・DX上流枠へ内定されています。',
        exampleTitle: '現在の状況での推奨ステップ',
        example: '接客・事務・販売職等で現職年収450万円未満の場合、ハイクラス・コンサル専門窓口ではご紹介可能な求人が限られます。まずは総合型転職サービス等で法人営業・IT・企画等の実務経験を積まれた段階でのご相談をおすすめいたします。',
        secretTitle: 'ご参考（過去にIT・法人営業等の実務経験がある場合）',
        secretJob: 'もし過去にSE・法人営業・企画等の実務経験（目安2年以上）があり、直近年収のみ450万円未満の場合は、下記より対象条件の詳細をご確認いただけます。'
      };
    }

    // 2. その他職種 × 年収450万円以上（店舗SV・バックオフィス管理・専門管理職等）
    if (role === 'other') {
      var otherRanges = {
        b450_600: '600万〜800万円',
        b600_750: '750万〜980万円',
        b750_900: '900万〜1,200万円',
        b900_1100: '1,100万〜1,450万円',
        o1100: '1,300万〜1,750万円'
      };
      return {
        isFiltered: false,
        headerLabel: '▼ 想定到達年収（実務管理経験がある場合）',
        range: otherRanges[inc] || '650万〜900万円',
        verdict: '現職で年収450万円以上の実績をお持ちのため、数値管理・業務改善・現場マネジメント等のご経験があれば業務改革（BPR）コンサル枠へ経歴翻訳できる可能性があります。',
        metaText: '選択条件：' + incLabel + ' × ' + roleLabel + '\n重視する軸：' + goalLabel,
        translationTitle: 'あなた専用の「経歴翻訳」突破ポイント',
        translationPoint: '店舗・拠点統括やバックオフィス業務改善の経験を「オペレーション改革・BPR推進スキル」として言語化することで、業界特化型コンサル枠の選考土台に乗せることが可能です（※法人実務・管理経験がある方向けの窓口です）。',
        exampleTitle: '近い年収帯からのキャリア転換事例',
        example: '20代半ば・リテール営業出身（520万→780万／＋260万円UP）、30代前半・事業会社バックオフィス企画（780万→1,050万／＋270万円UP）',
        secretTitle: '検討可能な非公開ポジション例',
        secretJob: goal === 'workstyle'
          ? '業務改革（BPR）・オペレーション改善コンサル枠（ハイブリッド在宅可・年休125日以上）'
          : '大手総合ファーム 業務改善・業界特化コンサルタント枠（ケース面接・書類翻訳サポート付）'
      };
    }

    // 3. ITエンジニア・SE・PM（it_se_pm）マトリクス
    if (role === 'it_se_pm') {
      var itMatrix = {
        u450: {
          range: '620万〜780万円',
          example: '20代後半・SIerデータ分析（コンサル未経験：400万→700万／＋300万円UP）、20代後半・ITシステム保守開発（450万→650万／＋200万円UP）',
          translation: '保守運用・開発・データ集計の現場実務を「DXプロジェクトの要件定義・業務改善推進力」へ経歴翻訳'
        },
        b450_600: {
          range: '750万〜1,000万円',
          example: '20代後半・ITシステム保守開発（コンサル未経験：450万→650万／＋200万円UP）、20代後半・外資系IT開発リーダー（750万→1,100万／＋350万円UP）',
          translation: 'SIer・社内SEでの設計・折衝経験を「IT・DX上流コンサルの課題解決スキル」へ経歴翻訳'
        },
        b600_750: {
          range: '950万〜1,200万円',
          example: '20代後半・外資系IT開発リーダー（コンサル未経験：750万→1,100万／＋350万円UP・1,000万円大台突破）',
          translation: '開発リード・ベンダー調整経験をファーム採用官が高く評価する「上流PMO・DX推進力」へ経歴翻訳'
        },
        b750_900: {
          range: '1,100万〜1,600万円',
          example: '30代・Web系BI/DWHエンジニア（900万→1,600万／＋700万円UP）、20代後半・IT開発リーダー（750万→1,100万／＋350万円UP）',
          translation: 'システム基盤・要件定義の専門知見を「全社DX統括・技術戦略アドバイザリー実績」へ経歴翻訳'
        },
        b900_1100: {
          range: '1,300万〜1,750万円',
          example: '50代・日系SIer金融PM（950万→1,480万／＋530万円UP）、30代・Web系エンジニア（900万→1,600万／＋700万円UP）',
          translation: '大規模PM・アーキテクチャ統括実績を「上場ITコンサルシニアPM・DX責任者クラス」へ特別推薦'
        },
        o1100: {
          range: '1,480万〜1,950万円',
          example: '50代・日系SIer金融PM（950万→1,480万／＋530万円UP）、30代・Web系エンジニア（900万→1,600万／＋700万円UP）',
          translation: '高度な技術統括・大規模PM実績を「ファームディレクター候補・事業会社CIO/DX統括枠」へ直結推薦'
        }
      };
      var itRow = itMatrix[inc] || itMatrix.b600_750;
      var itVerdictByGoal = {
        consult_up: 'SE・PMの現場知見は今DXファームで最も採用熱が高く、経歴翻訳でコンサル未経験から上流枠へ一気に跳ね上がる最有力ゾーンです。',
        over_1000: '下請け・開発テーブルから上流ファームの報酬テーブルへ商流を1段上げることで、1,000万円突破・大幅昇給が現実的に狙えます。',
        post_dx: '開発・PM経験を活かして、発注側である大手事業会社のDX推進統括や高単価IT上流ポジションを狙える好条件スペックです。',
        workstyle: '納期追われの現場から上流フェーズへ移り、リモート併用・フレックスが整ったDXファームで高年収と裁量を両立できます。'
      };
      var itJobByGoal = {
        consult_up: '大手総合・DXコンサルファーム（IT戦略・上流PMO／コンサル未経験歓迎の特別推薦枠・リモート可）',
        over_1000: '外資・日系大手DXコンサル 特別推薦ルート（想定850万〜1,600万円・賞与年2回・上流テーブル年収交渉）',
        post_dx: 'プライム上場事業会社 DX推進室リード ／ 大手ファームITアーキテクト非公開枠',
        workstyle: '大手DX・総合コンサルファーム（週3〜4リモート可・フルフレックス・年間休日125日以上）'
      };
      return {
        isFiltered: false,
        headerLabel: '▼ 想定到達年収レンジ（IT・SE・PM枠）',
        range: itRow.range,
        verdict: itVerdictByGoal[goal] || itVerdictByGoal.consult_up,
        metaText: '選択条件：' + incLabel + ' × ' + roleLabel + '\n重視する軸：' + goalLabel,
        translationTitle: 'あなた専用の「経歴翻訳」突破ポイント',
        translationPoint: itRow.translation,
        exampleTitle: '同職種（IT・SE・PM）の大幅アップ実在事例',
        example: itRow.example,
        secretTitle: '希望軸にマッチする非公開求人枠',
        secretJob: itJobByGoal[goal] || itJobByGoal.consult_up
      };
    }

    // 4. 法人営業・企画・マーケ（sales_biz）マトリクス
    if (role === 'sales_biz') {
      var bizMatrix = {
        u450: {
          range: '600万〜780万円',
          example: '20代半ば・証券リテール営業（コンサル未経験：520万→780万／＋260万円UP・1.50倍）',
          translation: '営業での目標達成プロセスと顧客折衝力を「経営課題の構造化・ソリューション提案力」へ経歴翻訳'
        },
        b450_600: {
          range: '750万〜980万円',
          example: '20代半ば・証券リテール営業（コンサル未経験：520万→780万／＋260万円UP・戦略ファーム内定）',
          translation: '法人・金融営業での課題ヒアリングと推進力を「総合・戦略ファームの要件定義・変革推進力」へ経歴翻訳'
        },
        b600_750: {
          range: '920万〜1,200万円',
          example: '30代前半・大手メーカー経営企画（コンサル未経験：780万→1,050万／＋270万円UP・1,000万突破）、20代半ば・証券営業（520万→780万）',
          translation: '法人営業・企画での計数管理とプロジェクト推進実績を「事業戦略・業務改革コンサルの即戦力軸」へ経歴翻訳'
        },
        b750_900: {
          range: '1,050万〜1,400万円',
          example: '30代前半・大手メーカー経営企画（コンサル未経験：780万→1,050万／＋270万円UP・戦略系ファーム内定）',
          translation: '事業企画・マーケ・大型法人提案の実績を「戦略・総合ファームのシニアコンサルタント評価軸」へ経歴翻訳'
        },
        b900_1100: {
          range: '1,250万〜1,750万円',
          example: '40代前半・メーカー経営企画（1,500万→2,100万／＋600万円UP）、30代前半・メーカー経営企画（780万→1,050万／＋270万円UP）',
          translation: '事業推進・組織リード実績を「戦略ファームマネージャー候補・FAS・事業会社経営幹部枠」へ特別推薦'
        },
        o1100: {
          range: '1,500万〜2,100万円',
          example: '40代前半・メーカー経営企画（1,500万→2,100万／＋600万円UP）',
          translation: '全社戦略・事業統括実績を「戦略ファーム上位職・M&Aアドバイザリー・上場企業経営幹部枠」へ直結推薦'
        }
      };
      var bizRow = bizMatrix[inc] || bizMatrix.b600_750;
      var bizVerdictByGoal = {
        consult_up: '法人顧客の課題に向き合ってきた営業・企画経験は、経歴翻訳とケース面接対策を掛け合わせることで総合・戦略ファームへ非常に高く評価されます。',
        over_1000: '年功序列の事業会社テーブルから実力評価のファーム報酬テーブルへ移ることで、1,000万円大台への到達速度が一気に早まります。',
        post_dx: '企画・営業推進力をベースに一度上流コンサルや事業開発枠を経由（または直結応募）することで、経営企画・事業責任者キャリアが開けます。',
        workstyle: '外回りや社内根回し中心の働き方から、フルフレックス・リモート併用のスマートなプロジェクト型ワークへ移行可能です。'
      };
      var bizJobByGoal = {
        consult_up: '外資BIG4・国内総合コンサルファーム（業務改革・事業戦略枠／コンサル未経験歓迎・英語不問枠あり）',
        over_1000: 'ブティック系戦略ファーム ／ FAS・M&Aアドバイザリー非公開推薦枠（想定850万〜1,550万円・高水準賞与）',
        post_dx: 'プライム上場企業 経営企画・新規事業開発枠 ／ 総合ファーム事業戦略部門',
        workstyle: '総合・事業変革コンサルファーム（フルフレックス・ハイブリッド在宅勤務・年休125日以上）'
      };
      return {
        isFiltered: false,
        headerLabel: '▼ 想定到達年収レンジ（法人営業・企画枠）',
        range: bizRow.range,
        verdict: bizVerdictByGoal[goal] || bizVerdictByGoal.consult_up,
        metaText: '選択条件：' + incLabel + ' × ' + roleLabel + '\n重視する軸：' + goalLabel,
        translationTitle: 'あなた専用の「経歴翻訳」＆ケース対策ポイント',
        translationPoint: bizRow.translation + '（企業別ケース面接の個別模擬対策つき）',
        exampleTitle: '同職種（営業・事業企画）の大幅アップ実在事例',
        example: bizRow.example,
        secretTitle: '希望軸にマッチする非公開求人枠',
        secretJob: bizJobByGoal[goal] || bizJobByGoal.consult_up
      };
    }

    // 5. コンサル・専門職・管理職（consul_mgr）マトリクス（経験者向けに「未経験から〜」を完全排除しポストコンサル・上位枠を提示）
    var mgrMatrix = {
      u450: {
        range: '700万〜950万円',
        example: '専門職・チームリーダー層からの総合・戦略ファーム移籍（520万→780万、780万→1,050万）',
        translation: '現職での専門領域・プロジェクト推進実績を「高単価ファームの即戦力ランク」へ引き上げて推薦'
      },
      b450_600: {
        range: '780万〜1,050万円',
        example: '専門職・プロジェクト推進層からの戦略系ファーム内定（520万→780万、780万→1,050万）',
        translation: '専門実務・マネジメント基盤を整理し、現職より1段上の総合・ブティック戦略ファームへ特別推薦'
      },
      b600_750: {
        range: '980万〜1,300万円',
        example: '30代前半・経営企画／専門職（780万→1,050万／＋270万円UP・大台突破）',
        translation: '上流企画・専門スキルを活かし、シニアコンサルタント待遇または事業会社企画マネージャー枠へ交渉'
      },
      b750_900: {
        range: '1,150万〜1,550万円',
        example: '50代・日系SIer金融PM（950万→1,480万／＋530万円UP）、30代前半・経営企画（780万→1,050万）',
        translation: 'コンサル・管理職としての課題解決実績を「ポストコンサル（事業会社DX/経営企画室長）・上位戦略枠」へ直結推薦'
      },
      b900_1100: {
        range: '1,350万〜1,850万円',
        example: '50代・日系SIer金融PM（950万→1,480万／＋530万円UP）、40代前半・経営企画（1,500万→2,100万／＋600万円UP）',
        translation: '部門統括・上流支援実績を「ポストコンサル経営幹部枠・戦略ファームマネージャー以上」へ非公開推薦'
      },
      o1100: {
        range: '1,550万〜2,100万円超',
        example: '40代前半・大手メーカー経営企画（1,500万→2,100万／＋600万円UP）',
        translation: 'エグゼクティブ・ファーム上位職実績を「プライム事業会社CxO候補・パートナークラス極秘枠」へ個別推薦'
      }
    };
    var mgrRow = mgrMatrix[inc] || mgrMatrix.b750_900;
    var mgrVerdictByGoal = {
      consult_up: 'すでに実務・マネジメント基盤をお持ちのため、上位の戦略ファーム・FASへのランクアップ移籍で大幅な報酬改定が狙えます。',
      over_1000: '経験者・管理職向けのパートナー直結推薦ルートを使うことで、一般公開されない高テーブル条件でのオファー交渉が可能です。',
      post_dx: 'まさにラフロジックが得意とする「ポストコンサル・事業会社経営企画／DX統括マネージャー枠」のストライクゾーンです。',
      workstyle: '激務な環境から、裁量とワークライフバランスが整ったプライム事業会社幹部枠（ポストコンサル）や優良ファームへ好条件で移籍できます。'
    };
    var mgrJobByGoal = {
      consult_up: '上位戦略コンサルファーム ／ FAS・M&Aアドバイザリー（シニア〜マネージャークラス非公開枠）',
      over_1000: '外資戦略・大手総合ファーム上位職 ／ プライム上場企業 役員直下特命ポスト（想定1,100万〜1,900万円）',
      post_dx: 'プライム上場事業会社 経営企画室マネージャー・DX推進統括（ポストコンサル非公開枠・土日祝休）',
      workstyle: '大手事業会社 ポストコンサル企画管理職（年休125日超・ハイブリッド在宅・ストック報酬あり）'
    };
    return {
      isFiltered: false,
      headerLabel: '▼ 想定到達年収レンジ（経験者・管理職枠）',
      range: mgrRow.range,
      verdict: mgrVerdictByGoal[goal] || mgrVerdictByGoal.post_dx,
      metaText: '選択条件：' + incLabel + ' × ' + roleLabel + '\n重視する軸：' + goalLabel,
      translationTitle: '経験者・管理職向けの特別推薦アプローチ',
      translationPoint: mgrRow.translation,
      exampleTitle: '近いクラスからのキャリアアップ実在事例',
      example: mgrRow.example,
      secretTitle: '今アクセスすべき非公開ポジション枠',
      secretJob: mgrJobByGoal[goal] || mgrJobByGoal.post_dx
    };
  }

  function initQuickDiagnosis() {
    var root = document.getElementById('diagApp');
    if (!root) return;

    var state = { income: '', role: '', goal: '' };
    var steps = {
      1: document.getElementById('diagStep1'),
      2: document.getElementById('diagStep2'),
      3: document.getElementById('diagStep3')
    };
    var resultEl = document.getElementById('diagResult');
    var progressFill = document.getElementById('diagProgressFill');
    var stepLabel = document.getElementById('diagStepLabel');
    var pctLabel = document.getElementById('diagPctLabel');

    function showStep(n) {
      [1, 2, 3].forEach(function (i) {
        if (steps[i]) steps[i].classList.toggle('is-active', i === n);
      });
      if (resultEl) {
        resultEl.classList.remove('is-active');
        resultEl.classList.remove('is-filtered');
      }
      var pct = n === 1 ? 33 : (n === 2 ? 66 : 92);
      if (progressFill) progressFill.style.width = pct + '%';
      if (stepLabel) stepLabel.textContent = 'STEP ' + n + ' / 3';
      if (pctLabel) pctLabel.textContent = 'あと' + (4 - n) + '問で結果表示';
    }

    function showResult() {
      [1, 2, 3].forEach(function (i) {
        if (steps[i]) steps[i].classList.remove('is-active');
      });
      if (progressFill) progressFill.style.width = '100%';
      if (stepLabel) stepLabel.textContent = '判定完了';
      if (pctLabel) pctLabel.textContent = '100%';

      var res = evaluateCareerDiagnosis(state);
      var lblEl = document.getElementById('diagResHeaderLbl');
      var rangeEl = document.getElementById('diagResRange');
      var verdictEl = document.getElementById('diagResVerdict');
      var metaEl = document.getElementById('diagResMeta');
      var transTitleEl = document.getElementById('diagResTransTitle');
      var transEl = document.getElementById('diagResTrans');
      var exTitleEl = document.getElementById('diagResExampleTitle');
      var exampleEl = document.getElementById('diagResExample');
      var secTitleEl = document.getElementById('diagResSecretTitle');
      var secretEl = document.getElementById('diagResSecretJob');

      if (lblEl) lblEl.textContent = res.headerLabel;
      if (rangeEl) rangeEl.textContent = res.range;
      if (verdictEl) verdictEl.textContent = res.verdict;
      if (metaEl) {
        metaEl.style.whiteSpace = 'pre-line';
        metaEl.textContent = res.metaText;
      }
      if (transTitleEl) transTitleEl.textContent = res.translationTitle;
      if (transEl) transEl.textContent = res.translationPoint;
      if (exTitleEl) exTitleEl.textContent = res.exampleTitle;
      if (exampleEl) exampleEl.textContent = res.example;
      if (secTitleEl) secTitleEl.textContent = res.secretTitle;
      if (secretEl) secretEl.textContent = res.secretJob;

      var bestOffer = selectRecommendedOfferForDiag(state);
      applyOfferToCard(bestOffer, res.isFiltered);

      if (resultEl) {
        resultEl.classList.toggle('is-filtered', Boolean(res.isFiltered));
        resultEl.classList.add('is-active');
        resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    root.querySelectorAll('[data-q="1"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.income = btn.getAttribute('data-val');
        showStep(2);
      });
    });
    root.querySelectorAll('[data-q="2"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.role = btn.getAttribute('data-val');
        var q3Opt1 = document.getElementById('diagQ3Opt1');
        if (q3Opt1) {
          q3Opt1.textContent = state.role === 'consul_mgr'
            ? '上位の戦略ファーム・FASへキャリアアップ'
            : 'コンサル未経験から上流ファームへ挑戦';
        }
        showStep(3);
      });
    });
    root.querySelectorAll('[data-q="3"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.goal = btn.getAttribute('data-val');
        showResult();
      });
    });

    var back2 = document.getElementById('diagBack2');
    var back3 = document.getElementById('diagBack3');
    var resetBtn = document.getElementById('diagResetBtn');
    if (back2) back2.addEventListener('click', function () { showStep(1); });
    if (back3) back3.addEventListener('click', function () { showStep(2); });
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        applyOfferToCard(resolveOffer(''), false);
        showStep(1);
      });
    }

    showStep(1);
  }

  window.LaneFTracking = {
    captureParams: captureParams,
    getActiveVariant: getActiveVariant,
    resolveOffer: resolveOffer,
    buildTrackedUrl: buildTrackedUrl,
    hydratePrimaryUI: hydratePrimaryUI,
    evaluateCareerDiagnosis: evaluateCareerDiagnosis,
    selectRecommendedOfferForDiag: selectRecommendedOfferForDiag
  };

  document.addEventListener('DOMContentLoaded', function () {
    captureParams();
    loadTags();
    hydratePrimaryUI();
    initStickyBar();
    initSwipeCards();
    initQuickDiagnosis();
  });
})();
