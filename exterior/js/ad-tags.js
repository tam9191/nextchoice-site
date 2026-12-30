/**
 * 広告クリックID（fbclid / gclid / yclid / ldtag_cl / utm_*）引き回し＆計測イベント送信
 * 将来のCAPI / ポストバック連携に備え、eventId・clickIdを全ASPリンクへ自動付与する。
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'lane_b_tracking_v1';
  var TRACK_KEYS = [
    'v',
    'fbclid',
    'gclid',
    'yclid',
    'ldtag_cl',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term'
  ];

  function generateEventId(prefix) {
    var rand = Math.random().toString(36).slice(2, 10);
    return (prefix || 'evt') + '_' + Date.now() + '_' + rand;
  }

  function loadStoredParams() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveTrackingParams() {
    var stored = loadStoredParams();
    var search = new URLSearchParams(window.location.search);
    var updated = false;

    var forced = (typeof window.__FORCED_VARIANT__ === 'string' ? window.__FORCED_VARIANT__ : '').toLowerCase().trim();
    if (forced && stored.v !== forced) {
      stored.v = forced;
      updated = true;
    }

    var clickIdKeys = ['fbclid', 'gclid', 'yclid', 'ldtag_cl'];
    var hasIncomingClickId = clickIdKeys.some(function (k) { return !!search.get(k); });
    if (hasIncomingClickId) {
      clickIdKeys.forEach(function (k) { delete stored[k]; });
      updated = true;
    }

    TRACK_KEYS.forEach(function (key) {
      var val = search.get(key);
      if (val) {
        stored[key] = val;
        updated = true;
      }
    });

    if (!stored.session_uid) {
      stored.session_uid = generateEventId('uid');
      updated = true;
    }

    if (updated) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      } catch (e) {
        // sessionStorage利用不可環境でも動作を止めない
      }
    }
    return stored;
  }

  function getActiveVariant() {
    var cfg = window.LANE_B_CONFIG || {};
    var variants = cfg.abVariants || {};
    var forced = (typeof window.__FORCED_VARIANT__ === 'string' ? window.__FORCED_VARIANT__ : '').toLowerCase().trim();
    if (forced && variants[forced]) return forced;
    // URLに明示指定がない親ページ（/exterior/ 等）で過去セッションのvが残って誤表示しないようURLクエリのみ優先確認
    var search = new URLSearchParams(window.location.search);
    var qv = (search.get('v') || '').toLowerCase().trim();
    if (qv && variants[qv]) return qv;
    return '';
  }

  function resolveOffer(offerKey) {
    var cfg = window.LANE_B_CONFIG || {};
    var offers = cfg.offers || {};
    var pool = cfg.offerPool || {};
    // 明示キー指定（exterior_direct / adhome 等）はそのまま対象オファーを解決
    if (offerKey === 'exterior_direct') {
      return pool.a8_nikka_reest || offers.exterior_direct || null;
    }
    if (offerKey === 'adhome') {
      return pool.a8_ad_home || offers.solar_main || null;
    }
    if (offerKey === 'hikaku_only') {
      return pool.a8_gaisou_hikaku || offers.exterior_main || null;
    }

    var vKey = getActiveVariant();
    var effectiveKey = offerKey;
    if (vKey) {
      if (offerKey === 'exterior_sub') effectiveKey = 'exterior_main';
      if (offerKey === 'solar_battery_sub') effectiveKey = 'solar_main';
    }
    if (vKey && cfg.abVariants && cfg.abVariants[vKey] && cfg.abVariants[vKey][effectiveKey]) {
      var targetId = cfg.abVariants[vKey][effectiveKey];
      var candidate = pool[targetId];
      if (candidate) {
        if (candidate.url) return candidate;
        if (candidate.fallbackId && pool[candidate.fallbackId] && pool[candidate.fallbackId].url) {
          return Object.assign({}, pool[candidate.fallbackId], { requestedId: targetId });
        }
      }
    }
    var base = offers[effectiveKey] || offers[offerKey] || null;
    if (base && pool[base.id]) {
      return Object.assign({}, base, pool[base.id]);
    }
    return base;
  }

  function buildTrackedUrl(baseUrl, clickIdParam, placement, offerId) {
    var params = saveTrackingParams();
    var vKey = getActiveVariant();
    try {
      var rawClickId = params.fbclid || params.gclid || params.yclid || params.ldtag_cl || params.session_uid;
      var clickId = vKey ? ('v_' + vKey + '__' + (offerId ? offerId + '__' : '') + rawClickId) : ((offerId ? offerId + '__' : '') + rawClickId);
      // A8.netリンクはa8mat内の「+」をエンコードせず安全に末尾へパラメータ付与する
      if (baseUrl.indexOf('px.a8.net/') !== -1) {
        var extra = [];
        if (clickIdParam && clickId) extra.push(encodeURIComponent(clickIdParam) + '=' + encodeURIComponent(clickId));
        if (vKey) extra.push('ab_v=' + encodeURIComponent(vKey));
        if (params.utm_source) extra.push('utm_source=' + encodeURIComponent(params.utm_source));
        if (params.utm_medium) extra.push('utm_medium=' + encodeURIComponent(params.utm_medium));
        if (params.utm_campaign) extra.push('utm_campaign=' + encodeURIComponent(params.utm_campaign));
        if (params.utm_content) extra.push('utm_content=' + encodeURIComponent(params.utm_content));
        if (params.utm_term) extra.push('utm_term=' + encodeURIComponent(params.utm_term));
        if (placement) extra.push('lp_pos=' + encodeURIComponent(placement));
        if (offerId) extra.push('offer_id=' + encodeURIComponent(offerId));
        if (!extra.length) return baseUrl;
        var sep = baseUrl.indexOf('?') === -1 ? '?' : '&';
        return baseUrl + sep + extra.join('&');
      }

      var url = new URL(baseUrl);
      if (clickIdParam && clickId) {
        url.searchParams.set(clickIdParam, clickId);
      }
      if (vKey) url.searchParams.set('ab_v', vKey);
      if (params.utm_source) url.searchParams.set('utm_source', params.utm_source);
      if (params.utm_medium) url.searchParams.set('utm_medium', params.utm_medium);
      if (params.utm_campaign) url.searchParams.set('utm_campaign', params.utm_campaign);
      if (params.utm_content) url.searchParams.set('utm_content', params.utm_content);
      if (params.utm_term) url.searchParams.set('utm_term', params.utm_term);
      if (placement) url.searchParams.set('lp_pos', placement);
      if (offerId) url.searchParams.set('offer_id', offerId);
      return url.toString();
    } catch (e) {
      return baseUrl;
    }
  }

  function loadExternalTags(adTags) {
    if (!adTags) return;

    // Meta Pixel
    if (adTags.metaPixelId && !window.fbq) {
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = true;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', adTags.metaPixelId);
      window.fbq('track', 'PageView', {}, { eventID: generateEventId('pv') });
    }

    // Google Ads gtag
    if (adTags.googleAdsId && !window.gtag) {
      var gs = document.createElement('script');
      gs.async = true;
      gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(adTags.googleAdsId);
      document.head.appendChild(gs);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', adTags.googleAdsId);
    }

    // Yahoo!広告 YTAG
    if (adTags.yahooAccountId && !window.yjDataLayer) {
      window.yjDataLayer = window.yjDataLayer || [];
      window.ytag = function () {
        window.yjDataLayer.push(arguments);
      };
      var ys = document.createElement('script');
      ys.async = true;
      ys.src = 'https://s.yjtag.jp/tag.js#site=' + encodeURIComponent(adTags.yahooAccountId);
      document.head.appendChild(ys);
      window.ytag({ type: 'yjad_retargeting', config: { yahoo_retargeting_id: adTags.yahooAccountId } });
    }

    // LINE Tag
    if (adTags.lineTagId && !window._lt) {
      (function (g, d, o) {
        g._ltq = g._ltq || [];
        g._lt =
          g._lt ||
          function () {
            g._ltq.push(arguments);
          };
        var h = d.location.protocol === 'https:' ? 'https://d.line-scdn.net' : 'http://d.line-cdn.net';
        var s = d.createElement(scriptTag());
        s.async = 1;
        s.src = o || h + '/n/line_tag/public/release/v1/lt.js';
        var t = d.getElementsByTagName('script')[0];
        t.parentNode.insertBefore(s, t);
      })(window, document);
      window._lt('init', { customerType: 'lap', tagId: adTags.lineTagId, sharedCookieDomain: '' });
      window._lt('send', 'pv', [adTags.lineTagId]);
    }
  }

  function scriptTag() { return 'script'; }

  function trackEvent(eventName, payload) {
    var cfg = window.LANE_B_CONFIG || {};
    var adTags = cfg.adTags || {};
    var params = saveTrackingParams();
    var eventId = generateEventId(eventName.toLowerCase());
    var detail = Object.assign(
      {
        eventName: eventName,
        eventId: eventId,
        timestamp: new Date().toISOString(),
        tracking: params
      },
      payload || {}
    );

    window.__LANE_B_EVENTS = window.__LANE_B_EVENTS || [];
    window.__LANE_B_EVENTS.push(detail);

    if (eventName !== 'PageView') {
      if (typeof window.fbq === 'function' && adTags.metaPixelId) {
        window.fbq('trackCustom', eventName, payload || {}, { eventID: eventId });
      }
      if (typeof window.gtag === 'function' && adTags.googleAdsId) {
        if (eventName === 'AffiliateClick' && adTags.googleConvLabel) {
          window.gtag('event', 'conversion', {
            send_to: adTags.googleAdsId + '/' + adTags.googleConvLabel,
            transaction_id: eventId
          });
        } else {
          window.gtag('event', eventName, payload || {});
        }
      }
    }
    if (typeof window.ytag === 'function' && adTags.yahooAccountId && eventName === 'AffiliateClick') {
      window.ytag({
        type: 'yss_conversion',
        config: {
          yahoo_conversion_id: adTags.yahooAccountId,
          yahoo_conversion_label: 'AffiliateClick'
        }
      });
    }
    if (typeof window._lt === 'function' && adTags.lineTagId && eventName === 'AffiliateClick') {
      window._lt('send', 'cv', { type: 'AffiliateClick' }, [adTags.lineTagId]);
    }

    return detail;
  }

  function bindOfferTracking(el, getOfferFn, offerKeyFallback) {
    if (el.getAttribute('data-bound-track')) return;
    el.setAttribute('data-bound-track', '1');
    el.addEventListener('click', function () {
      var vKey = getActiveVariant();
      var offer = typeof getOfferFn === 'function' ? getOfferFn() : null;
      if (!offer) return;
      var placement = el.getAttribute('data-placement') || 'inline';
      trackEvent('AffiliateClick', {
        abVariant: vKey || 'default',
        offerKey: el.getAttribute('data-offer') || offerKeyFallback || offer.id,
        offerId: offer.id,
        category: offer.category,
        placement: placement,
        expectedPayoutYen: offer.expectedPayoutYen
      });
    });
  }

  function hydrateOfferLinks() {
    var nodes = document.querySelectorAll('[data-offer]');

    nodes.forEach(function (el) {
      // 比較LPのスロット別リンク（data-slot-link="1..3"）は app-v7.js 側で実際のスロット案件と100%同期して計測バインドする
      if (el.hasAttribute('data-slot-link')) return;

      var offerKey = el.getAttribute('data-offer');
      var placement = el.getAttribute('data-placement') || 'inline';
      var offer = resolveOffer(offerKey);
      if (!offer) return;

      var trackedHref = buildTrackedUrl(offer.url, offer.clickIdParam || 'sid', placement, offer.id);
      el.setAttribute('href', trackedHref);
      el.setAttribute('rel', 'noopener noreferrer sponsored');
      el.setAttribute('data-resolved-offer-id', offer.id);

      bindOfferTracking(el, function () {
        return resolveOffer(el.getAttribute('data-offer'));
      }, offerKey);
    });
  }

  window.LaneBTracking = {
    getParams: saveTrackingParams,
    getActiveVariant: getActiveVariant,
    resolveOffer: resolveOffer,
    buildTrackedUrl: buildTrackedUrl,
    trackEvent: trackEvent,
    bindOfferTracking: bindOfferTracking,
    hydrateOfferLinks: hydrateOfferLinks
  };

  document.addEventListener('DOMContentLoaded', function () {
    saveTrackingParams();
    if (window.LANE_B_CONFIG && window.LANE_B_CONFIG.adTags) {
      loadExternalTags(window.LANE_B_CONFIG.adTags);
    }
    hydrateOfferLinks();
    trackEvent('PageView', { page: window.location.pathname });
  });
})();
