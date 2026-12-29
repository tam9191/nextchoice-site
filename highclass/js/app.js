/**
 * ハイキャリEX（レーンF：ハイクラス転職エージェント厳選比較ガイド）
 * - ?v=a〜?v=g および window.__FORCED_VARIANT__ の完全連動
 *   （比較一覧表1位行・おすすめ1位徹底レビュー・ロゴSVG・テーマ色・マイクロコピー・ボタン文言・追従バー・sid刻印）
 * - 未承認案件を別社URLへ誤飛ばししない厳格チェック（比較表2位以降は実承認済みのみ直リンク、未承認は比較情報のみ表示）
 * - A8のa8mat内「+」記号を保護する安全URLビルダー
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'lane_f_highclass_tracking_v1';
  var TRACK_KEYS = ['v', 'fbclid', 'gclid', 'yclid', 'ldtag_cl', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  // 比較一覧表用の客観スペック定義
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
        ctaCell = '<a class="tbl-btn is-primary" href="' + buildTrackedUrl(o, 'compare_table_rank1') + '" target="_blank" rel="noopener noreferrer sponsored" data-hc-offer="primary" data-placement="compare_table_rank1">公式サイトを見る ›</a>';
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
    if (stickyNameEl && primaryOffer.shortName) stickyNameEl.textContent = 'おすすめ第1位｜' + primaryOffer.shortName;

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
      } else if (slotOfferId === 'primary' && placement !== 'compare_table_rank1') {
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
      sticky.classList.toggle('is-visible', y > 360);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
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
  });
})();
