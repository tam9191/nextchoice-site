/**
 * ハイキャリちゃん（レーンF）
 * - ?v=a〜?v=g および window.__FORCED_VARIANT__ の案件別ABテスト切替
 *   （1位カード・ロゴSVG・テーマ色・マイクロコピー・ボタン文言・追従バー・診断結果1位・飛び先URL＆sid刻印が100%連動）
 * - A8のa8mat内「+」記号を壊さない安全URLビルダー
 * - 3問30秒 想定年収アップ＆相性エージェント診断（暗算100%一致）
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'lane_f_highclass_tracking_v1';
  var TRACK_KEYS = ['v', 'fbclid', 'gclid', 'yclid', 'ldtag_cl', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  // 年収帯×職種別の想定年収アップ目安（単位：万円・暗算完全一致）
  var SALARY_MODELS = {
    '500_700': { currentLabel: '現在年収 500〜700万円', baseMan: 600, upMin: 100, upMax: 220, marketNote: '事業会社や総合コンサルへのステップアップで年収700〜820万円帯が射程圏です。' },
    '700_1000': { currentLabel: '現在年収 700〜1,000万円', baseMan: 850, upMin: 150, upMax: 300, marketNote: 'マネジメント経験や専門領域を掛け合わせることで年収1,000〜1,150万円超の非公開枠が狙えます。' },
    '1000_plus': { currentLabel: '現在年収 1,000万円以上', baseMan: 1150, upMin: 200, upMax: 400, marketNote: 'エグゼクティブ・マネージャー・CxO直下ポジションなど非公開ヘッドハント枠での比較が鉄則です。' }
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
    // 未承認（url空）の場合は安全フォールバックしつつ、表示とURLが矛盾しないよう実稼働案件の情報を返す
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

  function hydratePrimaryUI() {
    var primaryOffer = resolveOffer('');
    if (!primaryOffer) return;

    var cardEl = document.getElementById('primaryCard');
    var stripEl = document.getElementById('primaryRankStrip');
    var badgeEl = document.getElementById('primaryBadge');
    var logoEl = document.getElementById('primaryLogoSvg');
    var plateEl = document.getElementById('primaryBrandPlate');
    var nameEl = document.getElementById('primaryName');
    var subEl = document.getElementById('primarySubName');
    var descEl = document.getElementById('primaryDesc');
    var targetEl = document.getElementById('primaryTarget');
    var pillsEl = document.getElementById('primaryHighlights');
    var microEl = document.getElementById('primaryCtaMicro');
    var bottomMicroEl = document.getElementById('bottomCtaMicro');
    var stickyNameEl = document.getElementById('stickyOfferName');

    if (cardEl && primaryOffer.themeColor) cardEl.style.borderColor = primaryOffer.themeColor;
    if (stripEl && primaryOffer.themeColor) stripEl.style.background = primaryOffer.themeColor;
    if (badgeEl) badgeEl.textContent = '★ おすすめ第1位｜' + primaryOffer.badge;
    if (logoEl && primaryOffer.logoSvg) logoEl.innerHTML = primaryOffer.logoSvg;
    if (plateEl && primaryOffer.themeSoft) {
      plateEl.style.background = primaryOffer.themeSoft;
      if (primaryOffer.themeColor) plateEl.style.borderColor = primaryOffer.themeColor;
    }
    if (nameEl) {
      nameEl.textContent = primaryOffer.name;
      if (primaryOffer.themeDark) nameEl.style.color = primaryOffer.themeDark;
    }
    if (subEl && primaryOffer.subName) subEl.textContent = primaryOffer.subName;
    if (descEl) descEl.textContent = primaryOffer.desc;
    if (targetEl) {
      targetEl.textContent = '向いている方：' + primaryOffer.targetProfile;
      if (primaryOffer.themeColor) targetEl.style.borderLeftColor = primaryOffer.themeColor;
    }
    if (pillsEl && primaryOffer.highlights) {
      pillsEl.innerHTML = primaryOffer.highlights.map(function (h) {
        return '<span class="pill" style="' +
          (primaryOffer.themeSoft ? 'background:' + primaryOffer.themeSoft + ';' : '') +
          (primaryOffer.themeDark ? 'color:' + primaryOffer.themeDark + ';' : '') +
          '">' + h + '</span>';
      }).join('');
    }
    if (microEl && primaryOffer.ctaMicro) microEl.textContent = primaryOffer.ctaMicro;
    if (bottomMicroEl && primaryOffer.ctaMicro) bottomMicroEl.textContent = primaryOffer.ctaMicro;
    if (stickyNameEl && primaryOffer.shortName) stickyNameEl.textContent = primaryOffer.shortName + '（無料面談）';

    document.querySelectorAll('a[data-hc-offer]').forEach(function (a) {
      var slotOfferId = a.getAttribute('data-hc-offer');
      var placement = a.getAttribute('data-placement') || 'cta';
      var resolved = slotOfferId === 'primary' ? primaryOffer : resolveOffer(slotOfferId);
      if (!resolved) return;
      a.setAttribute('href', buildTrackedUrl(resolved, placement));
      a.setAttribute('rel', 'noopener noreferrer sponsored');
      a.setAttribute('target', '_blank');

      if (placement === 'sticky_cta') {
        a.textContent = resolved.stickyText || (resolved.shortName + 'で相談');
      } else if (slotOfferId === 'primary') {
        a.innerHTML = '<span class="cta-main-txt">' + resolved.ctaText + '</span><span class="cta-sub-txt">' + resolved.ctaSub + '</span>';
      }

      if (!a.dataset.bound) {
        a.dataset.bound = '1';
        a.addEventListener('click', function () { fireClick(resolved, placement); });
      }
    });
  }

  function initDiagnosis() {
    var root = document.getElementById('hcDiagnosis');
    if (!root) return;
    var state = { income: null, role: null, timing: null };
    var resultBox = document.getElementById('diagResult');
    var progressFill = document.getElementById('diagProgressFill');
    var progressText = document.getElementById('diagProgressText');

    function updateProgress() {
      var answered = [state.income, state.role, state.timing].filter(Boolean).length;
      if (progressFill) progressFill.style.width = (answered === 0 ? 10 : Math.round((answered / 3) * 100)) + '%';
      if (progressText) {
        progressText.textContent = answered < 3 ? '3問タップ（あと ' + (3 - answered) + ' 問）' : '診断完了！下に結果が出ました';
      }
    }

    function renderResult() {
      if (!state.income || !state.role || !state.timing || !resultBox) return;
      var m = SALARY_MODELS[state.income] || SALARY_MODELS['700_1000'];
      var targetMin = m.baseMan + m.upMin;
      var targetMax = m.baseMan + m.upMax;
      var roleLabels = {
        consult: 'コンサル・事業企画領域',
        it: 'ITエンジニア・PM・ITコンサル領域',
        exec: '外資系・管理職・マネジメント領域'
      };
      var timingNotes = {
        soon: '3ヶ月〜半年以内の好条件オファー獲得に向けて、早めに非公開枠と面接対策を押さえるのが有利です。',
        info: 'まずは情報収集段階として、現職を続けながら市場相場と非公開求人の水準を確認するのが安心です。'
      };
      var roleText = roleLabels[state.role] || 'ハイクラス領域';
      var timingText = timingNotes[state.timing] || '';
      var primaryOffer = resolveOffer('');
      var trackedUrl = buildTrackedUrl(primaryOffer, 'diag_primary');
      var accent = primaryOffer.themeColor || '#0f766e';
      var soft = primaryOffer.themeSoft || '#e7f6f4';
      var dark = primaryOffer.themeDark || '#0b524c';

      resultBox.innerHTML =
        '<div class="res-badge">診断完了｜' + roleText + 'の想定年収と相性1位</div>' +
        '<div class="res-range-box">' +
          '<div class="res-current">' + m.currentLabel + '（' + roleText + '）</div>' +
          '<div class="res-target-num">想定 ' + targetMin.toLocaleString() + '〜' + targetMax.toLocaleString() + '万円</div>' +
          '<span class="res-up-pill">年収 +' + m.upMin + '〜' + m.upMax + '万円アップ目安</span>' +
        '</div>' +
        '<p class="res-note">' + m.marketNote + (timingText ? ' ' + timingText : '') + '</p>' +
        '<div class="res-offer-card" style="border-color:' + accent + ';">' +
          '<div class="res-offer-rank" style="background:' + accent + ';">今回の相性1位エージェント</div>' +
          '<div class="brand-plate" style="background:' + soft + ';border-color:' + accent + ';">' +
            '<svg class="brand-logo-svg" viewBox="0 0 40 40" aria-hidden="true">' + (primaryOffer.logoSvg || '') + '</svg>' +
            '<div class="brand-wordmark">' +
              '<div class="offer-name" style="color:' + dark + ';">' + primaryOffer.name + '</div>' +
              '<span class="offer-subname">' + (primaryOffer.subName || primaryOffer.badge) + '</span>' +
            '</div>' +
          '</div>' +
          '<p class="offer-desc">' + primaryOffer.desc + '</p>' +
          '<span class="cta-micro">' + (primaryOffer.ctaMicro || '＼ オンライン面談・利用無料 ／') + '</span>' +
          '<a class="btn-cta" href="' + trackedUrl + '" target="_blank" rel="noopener noreferrer sponsored" data-hc-offer="primary" data-placement="diag_primary">' +
            '<span class="cta-main-txt">' + primaryOffer.ctaText + '</span>' +
            '<span class="cta-sub-txt">' + primaryOffer.ctaSub + '</span>' +
          '</a>' +
        '</div>';
      resultBox.hidden = false;
      var diagBtn = resultBox.querySelector('a[data-placement="diag_primary"]');
      if (diagBtn) {
        diagBtn.addEventListener('click', function () { fireClick(primaryOffer, 'diag_primary'); });
      }
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    root.querySelectorAll('.opt-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = btn.getAttribute('data-q');
        var val = btn.getAttribute('data-val');
        state[q] = val;
        root.querySelectorAll('.opt-btn[data-q="' + q + '"]').forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        updateProgress();
        if (state.income && state.role && state.timing) renderResult();
      });
    });

    updateProgress();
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

  window.LaneFTracking = {
    captureParams: captureParams,
    getActiveVariant: getActiveVariant,
    resolveOffer: resolveOffer,
    buildTrackedUrl: buildTrackedUrl,
    hydratePrimaryUI: hydratePrimaryUI,
    SALARY_MODELS: SALARY_MODELS
  };

  document.addEventListener('DOMContentLoaded', function () {
    captureParams();
    loadTags();
    hydratePrimaryUI();
    initDiagnosis();
    initStickyBar();
  });
})();
