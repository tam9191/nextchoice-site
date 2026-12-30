/**
 * ハイキャリEX（レーンF：案A 記事LP ＋ 案B 年収1,000万到達チェック即診断LP 共通スクリプト）
 * - ?v=a〜?v=g および window.__FORCED_VARIANT__ の完全連動
 * - スワイプ非公開求人カード操作（矢印・ドット・スクロール連動）
 * - 案B：3問即診断（現在年収・職種・重視点）に応じた到達年収試算＆一次ソース実例ハイライト
 * - A8のa8mat内「+」記号を保護する安全URLビルダー
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'lane_f_highclass_tracking_v1';
  var TRACK_KEYS = ['v', 'fbclid', 'gclid', 'yclid', 'ldtag_cl', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  var COMPARE_SPECS = {
    roughlogic: { field: 'コンサル・事業企画', range: '800万〜1,500万円', style: 'コンサル出身者直接担当', fee: '完全無料' },
    jac: { field: '管理職・外資・専門職', range: '600万〜2,000万円', style: '両面型コンサルタント制', fee: '完全無料' },
    concord: { field: '戦略コンサル・CxO', range: '700万〜2,000万円', style: '中長期キャリア設計伴走', fee: '完全無料' },
    myvision: { field: '全コンサルファーム', range: '600万〜1,500万円', style: '独自ケース面接徹底対策', fee: '完全無料' },
    ageless: { field: '40〜50代IT・PM', range: '700万〜1,400万円', style: 'ミドルシニアIT特化支援', fee: '完全無料' },
    techclips: { field: '自社開発エンジニア', range: '600万〜1,200万円', style: '現役エンジニア出身担当', fee: '完全無料' },
    techgo: { field: 'ITハイクラス・PdM', range: '700万〜1,500万円', style: 'メガベンチャー非公開枠', fee: '完全無料' }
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
      var sp = COMPARE_SPECS[o.id] || { field: 'ハイクラス全般', range: '600万〜1,500万円', style: '専任担当制', fee: '完全無料' };
      var isLive = Boolean(o.url);
      var ctaCell = '';
      if (idx === 0) {
        ctaCell = '<a class="tbl-btn is-primary" href="' + buildTrackedUrl(o, 'compare_table_rank1') + '" target="_blank" rel="noopener noreferrer sponsored" data-hc-offer="primary" data-placement="compare_table_rank1">非公開求人を見る ›</a>';
      } else if (isLive) {
        ctaCell = '<a class="tbl-btn" href="' + buildTrackedUrl(o, 'compare_table_rank' + (idx + 1)) + '" target="_blank" rel="noopener noreferrer sponsored" data-hc-offer="' + o.id + '" data-placement="compare_table_rank' + (idx + 1) + '">公式サイトを見る ›</a>';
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

  function hydratePrimaryUI() {
    var primaryOffer = resolveOffer('');
    if (!primaryOffer) return;

    renderCompareTable(primaryOffer);

    var spec = COMPARE_SPECS[primaryOffer.id] || { field: 'ハイクラス全般', range: '600万〜1,500万円', style: '専任コンサルタント制', fee: '完全無料' };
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
    var bottomMicroEl = document.getElementById('bottomCtaMicro');
    var stickyNameEl = document.getElementById('stickyOfferName');

    if (badgeEl) badgeEl.textContent = '★ 総合おすすめ第1位｜' + primaryOffer.badge;
    if (logoEl && primaryOffer.logoSvg) logoEl.innerHTML = primaryOffer.logoSvg;
    if (nameEl) nameEl.textContent = primaryOffer.name;
    if (subEl && primaryOffer.subName) subEl.textContent = primaryOffer.subName;
    if (descEl) descEl.textContent = primaryOffer.desc;
    if (targetEl) targetEl.textContent = primaryOffer.targetProfile;
    if (specFieldEl) specFieldEl.textContent = spec.field;
    if (specRangeEl) specRangeEl.textContent = spec.range;
    if (specStyleEl) specStyleEl.textContent = spec.style;
    if (pillsEl && primaryOffer.highlights) {
      pillsEl.innerHTML = primaryOffer.highlights.map(function (h) {
        return '<span class="pill">' + h + '</span>';
      }).join('');
    }
    if (microEl && primaryOffer.ctaMicro) microEl.textContent = primaryOffer.ctaMicro;
    if (bottomMicroEl && primaryOffer.ctaMicro) bottomMicroEl.textContent = primaryOffer.ctaMicro;
    if (stickyNameEl && primaryOffer.shortName) stickyNameEl.textContent = '非公開求人を無料確認｜' + primaryOffer.shortName;

    // 案件カラーに合わせて窓口カード・チェックボックスのデザインを100%連動
    var themeColor = primaryOffer.themeColor || '#0f766e';
    var themeDark = primaryOffer.themeDark || '#0b4f4a';
    var themeSoft = primaryOffer.themeSoft || '#e8f6f4';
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
    if (cbEl) cbEl.style.borderColor = themeColor;
    if (cbHd) {
      cbHd.textContent = primaryOffer.shortName + 'が選ばれる理由';
      cbHd.style.background = themeColor;
    }
    document.querySelectorAll('.hc-offer-btn').forEach(function (btn) {
      btn.style.background = 'linear-gradient(180deg, ' + themeColor + ' 0%, ' + themeDark + ' 100%)';
      btn.style.boxShadow = '0 5px 0 ' + themeDark;
    });

    document.querySelectorAll('a[data-hc-offer]').forEach(function (a) {
      var slotOfferId = a.getAttribute('data-hc-offer');
      var placement = a.getAttribute('data-placement') || 'cta';
      var resolved = slotOfferId === 'primary' ? primaryOffer : resolveOffer(slotOfferId);
      if (!resolved) return;
      a.setAttribute('href', buildTrackedUrl(resolved, placement));
      a.setAttribute('rel', 'noopener noreferrer sponsored');
      a.setAttribute('target', '_blank');

      if (placement === 'sticky_cta') {
        a.textContent = resolved.stickyText || (resolved.shortName + 'の公式へ');
      } else if (slotOfferId === 'primary' && placement !== 'compare_table_rank1' && a.getAttribute('data-keep-label') !== '1') {
        a.innerHTML = '<span class="cta-main-txt">' + resolved.ctaText + '</span><span class="cta-sub-txt">' + resolved.ctaSub + '</span>';
      }

      if (!a.dataset.bound) {
        a.dataset.bound = '1';
        a.addEventListener('click', function () { fireClick(resolved, placement); });
      }
    });
  }

  function initStickyBar() {
    var sticky = document.getElementById('stickyBar');
    if (!sticky) return;
    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      sticky.classList.toggle('is-visible', y > 320);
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

  /* 案B：年収1,000万円到達可能性チェック 3問即診断ロジック */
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

    var PROFILES = {
      u450: {
        range: '650万〜850万円',
        verdict: '未経験から年収＋200万〜300万円ジャンプが狙える伸び代ゾーンです！',
        example: '20代後半・SIerデータ分析（400万→700万／1.75倍）、20代後半・IT保守開発（450万→650万／1.44倍）',
        secretJob: '未経験歓迎・大手総合系コンサル（DX・業務改革）／年収650万〜900万円・リモート可・年休125日以上'
      },
      b450_600: {
        range: '780万〜1,050万円',
        verdict: '未経験コンサル・上流シフトで一気に1.5倍〜1,000万円大台を狙える有力ゾーンです！',
        example: '20代半ば・証券リテール営業（520万→780万／1.50倍）',
        secretJob: 'ブティック戦略・総合系コンサル（未経験歓迎枠）／年収750万〜1,100万円・賞与年2回・上流課題解決経験'
      },
      b600_750: {
        range: '950万〜1,200万円',
        verdict: '年収1,000万円の大台突破が十分に狙えるハイクラス即戦力ゾーンです！',
        example: '20代後半・外資系IT開発リーダー（750万→1,100万／＋350万・大台突破）',
        secretJob: '外資・日系総合コンサルファーム（シニア枠・未経験OK）／年収900万〜1,300万円・非公開特別推薦ルート'
      },
      b750_900: {
        range: '1,050万〜1,600万円',
        verdict: '年収1,000万円超え〜1,600万円帯の超優良非公開求人が最も豊富に届くゾーンです！',
        example: '30代・Web系BI/DWHエンジニア（900万→1,600万／＋700万）、30代前半・メーカー経営企画（780万→1,050万・大台突破）',
        secretJob: '戦略コンサル・大手事業会社DX統括・フルスタック上級枠／年収1,050万〜1,600万円・経営直下プロジェクト'
      },
      b900_1100: {
        range: '1,300万〜1,750万円',
        verdict: 'エグゼクティブ・上位管理職・シニアコンサルの極秘ポジションが狙える上位ゾーンです！',
        example: '50代・日系SIer金融PM（950万→1,480万／＋530万）、30代・Web系エンジニア（900万→1,600万／＋700万）',
        secretJob: '上場ITコンサルPM・事業会社部長/執行役員候補／年収1,200万〜1,800万円・非公開エグゼクティブ枠'
      },
      o1100: {
        range: '1,500万〜2,100万円超',
        verdict: '一般には一切出回らない経営幹部・CxO・戦略シニア枠へ直接アクセスすべき希少ゾーンです！',
        example: '40代前半・メーカー経営企画（1,500万→2,100万／＋600万）',
        secretJob: 'CIO・事業開発統括・戦略ファームマネージャー以上／年収1,500万〜2,100万円以上・完全非公開枠'
      }
    };

    function showStep(n) {
      [1, 2, 3].forEach(function (i) {
        if (steps[i]) steps[i].classList.toggle('is-active', i === n);
      });
      if (resultEl) resultEl.classList.remove('is-active');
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
      if (stepLabel) stepLabel.textContent = '判定完了！';
      if (pctLabel) pctLabel.textContent = '100%';

      var p = PROFILES[state.income] || PROFILES.b600_750;
      var rangeEl = document.getElementById('diagResRange');
      var verdictEl = document.getElementById('diagResVerdict');
      var exampleEl = document.getElementById('diagResExample');
      var secretEl = document.getElementById('diagResSecretJob');
      var metaEl = document.getElementById('diagResMeta');

      if (rangeEl) rangeEl.textContent = p.range;
      if (verdictEl) verdictEl.textContent = p.verdict;
      if (exampleEl) exampleEl.textContent = p.example;
      if (secretEl) secretEl.textContent = p.secretJob;
      if (metaEl) metaEl.textContent = 'あなたの条件：' + state.role + ' ／ 重視点：' + state.goal;

      if (resultEl) {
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
    if (resetBtn) resetBtn.addEventListener('click', function () { showStep(1); });

    showStep(1);
  }

  window.LaneFTracking = {
    captureParams: captureParams,
    getActiveVariant: getActiveVariant,
    resolveOffer: resolveOffer,
    buildTrackedUrl: buildTrackedUrl,
    hydratePrimaryUI: hydratePrimaryUI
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
