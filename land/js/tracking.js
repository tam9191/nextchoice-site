/**
 * 空き地ちゃん・図面ちゃん 計測・パラメータ引き回し・UI補助スクリプト
 * - fbclid / gclid / yclid / ldtag_cl / utm_* を sessionStorage へ保持
 * - ASPリンクには原則 clickIdParam（1項目）のみ安全付与（過剰パラメータによる計測欠損を防止）
 * - Meta Pixel / Google gtag / Yahoo ytag / LINE Tag の PageView・AffiliateClick 発火対応
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'lane_c_tracking_params_v1';
  var EXIT_SHOWN_KEY = 'lane_c_exit_modal_shown_v1';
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
    return prefix + '_' + Date.now() + '_' + rand;
  }

  function loadStoredParams() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  var CLICK_ID_KEYS = ['fbclid', 'gclid', 'yclid', 'ldtag_cl'];

  function saveTrackingParams() {
    var stored = loadStoredParams();
    var search = new URLSearchParams(window.location.search);
    var updated = false;

    // クリーンパス（/a/〜/g/）で注入された強制バリアントをsessionStorageへ保持し、guides/*.html回遊時も維持
    var forced = (typeof window.__FORCED_VARIANT__ === 'string' ? window.__FORCED_VARIANT__ : '').toLowerCase().trim();
    if (forced && stored.v !== forced) {
      stored.v = forced;
      updated = true;
    }

    TRACK_KEYS.forEach(function (key) {
      var val = search.get(key);
      if (val && val.trim() !== '') {
        stored[key] = val.trim();
        if (CLICK_ID_KEYS.indexOf(key) !== -1) {
          stored.latest_click_id = val.trim();
        }
        updated = true;
      }
    });

    if (updated || Object.keys(stored).length > 0) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      } catch (e) {
        // 保存不可環境でも導線は止めない
      }
    }
    return stored;
  }

  function getActiveVariant(params) {
    var cfg = window.LANE_C_CONFIG || {};
    var forced = (typeof window.__FORCED_VARIANT__ === 'string' ? window.__FORCED_VARIANT__ : '').toLowerCase().trim();
    if (forced && cfg.abVariants && cfg.abVariants[forced]) return forced;
    var raw = ((params && params.v) || '').toLowerCase().trim();
    return (cfg.abVariants && cfg.abVariants[raw]) ? raw : '';
  }

  function resolveAffiliateItem(affKey, params, slotName) {
    var cfg = window.LANE_C_CONFIG || {};
    var affMap = cfg.affiliates || {};
    var vKey = getActiveVariant(params);
    var resolvedKey = affKey;
    var isSubSlot = typeof slotName === 'string' && /^sub_/i.test(slotName);
    if (!isSubSlot && vKey && cfg.abVariants && cfg.abVariants[vKey]) {
      var vCfg = cfg.abVariants[vKey];
      if ((affKey === 'townlifeHouse' || affKey === 'home4uHouse') && vCfg.primaryHouse) {
        resolvedKey = vCfg.primaryHouse;
      } else if ((affKey === 'townlifeLand' || affKey === 'home4uLand') && vCfg.primaryLand) {
        resolvedKey = vCfg.primaryLand;
      }
    }
    var item = affMap[resolvedKey];
    if (item && !item.url && item.fallbackKey && affMap[item.fallbackKey]) {
      resolvedKey = item.fallbackKey;
      item = affMap[item.fallbackKey];
    }
    return { key: resolvedKey, item: item || affMap[affKey], variant: vKey };
  }

  function buildAffiliateUrl(affKey, slotName, params, fallbackHref) {
    var cfg = window.LANE_C_CONFIG || {};
    var resolved = resolveAffiliateItem(affKey, params, slotName);
    var item = resolved.item;
    var vKey = resolved.variant;
    var baseUrl = (item && item.url) ? item.url : (fallbackHref || '');
    if (!baseUrl || baseUrl === '#') {
      return fallbackHref || '#';
    }

    var rawClickId = (params && (params.latest_click_id || params.fbclid || params.gclid || params.yclid || params.ldtag_cl)) || slotName || 'direct';
    var subVal = vKey ? ('v_' + vKey + '__' + resolved.key + '__' + rawClickId) : rawClickId;
    var subParam = (item && item.clickIdParam) ? item.clickIdParam : 'sub_id';

    // A8.netリンクはa8mat内の「+」を壊さないよう手動で安全付与
    if (baseUrl.indexOf('px.a8.net/') !== -1) {
      var extra = [encodeURIComponent(subParam) + '=' + encodeURIComponent(subVal.slice(0, 128))];
      if (vKey) extra.push('ab_v=' + encodeURIComponent(vKey));
      var sep = baseUrl.indexOf('?') === -1 ? '?' : '&';
      return baseUrl + sep + extra.join('&');
    }

    try {
      var url = new URL(baseUrl);
      url.searchParams.set(subParam, subVal.slice(0, 128));
      if (vKey) url.searchParams.set('ab_v', vKey);

      if (cfg.passUtmToAffiliate === true && params) {
        ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (key) {
          if (params[key] && !url.searchParams.has(key)) {
            url.searchParams.set(key, params[key]);
          }
        });
      }
      return url.toString();
    } catch (e) {
      return baseUrl;
    }
  }

  function initAdTags() {
    var cfg = window.LANE_C_CONFIG || {};
    var ids = cfg.tagIds || {};
    var pvEventId = generateEventId('pv');

    // Meta Pixel
    if (ids.metaPixelId && !window.fbq) {
      (function (f, b, e, v, n, t, s) {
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
      window.fbq('init', ids.metaPixelId);
      window.fbq('track', 'PageView', {}, { eventID: pvEventId });
    }

    // Google Ads gtag
    if (ids.googleAdsId && !window.gtag) {
      var gScript = document.createElement('script');
      gScript.async = true;
      gScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ids.googleAdsId);
      document.head.appendChild(gScript);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', ids.googleAdsId);
    }

    // Yahoo!広告 サイトジェネラルタグ（ytag）
    if (ids.yahooAdsId && !window.ytag) {
      var yScript = document.createElement('script');
      yScript.async = true;
      yScript.src = 'https://s.yimg.jp/images/listing/tool/cv/ytag.js';
      document.head.appendChild(yScript);
      window.yjDataLayer = window.yjDataLayer || [];
      window.ytag = function () {
        window.yjDataLayer.push(arguments);
      };
      window.ytag({
        type: 'yjad_retargeting',
        config: { yahoo_retargeting_id: ids.yahooAdsId }
      });
    }

    // LINE Tag
    if (ids.lineTagId && !window._lt) {
      (function (g, d) {
        g._ltq = g._ltq || [];
        g._lt = g._lt || function () { g._ltq.push(arguments); };
        var s = d.createElement('script');
        s.async = true;
        s.src = 'https://d.line-scdn.net/n/line_tag/public/release/v1/lt.js';
        var t = d.getElementsByTagName('script')[0];
        t.parentNode.insertBefore(s, t);
      })(window, document);
      window._lt('init', { customerType: 'lap', tagId: ids.lineTagId, sharedCookieDomain: location.hostname });
      window._lt('send', 'pv', [ids.lineTagId]);
    }
  }

  function fireAffiliateClick(affKey, slotName, extraParams) {
    var cfg = window.LANE_C_CONFIG || {};
    var ids = cfg.tagIds || {};
    var eventId = generateEventId('aff');
    var payload = Object.assign({
      partner: affKey,
      aff_key: affKey,
      slot: slotName
    }, extraParams || {});

    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', 'AffiliateClick', payload, { eventID: eventId });
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'affiliate_click', payload);
      var gAdsId = ids.googleAdsId || 'AW-18661302554';
      var gAdsLabel = ids.googleAdsLabel || 'LyKICL-YydYdEJrCs8JF';
      if (gAdsId && gAdsLabel) {
        window.gtag('event', 'conversion', {
          send_to: gAdsId + '/' + gAdsLabel,
          transaction_id: eventId
        });
      }
    }

    if (typeof window.ytag === 'function' && ids.yahooAdsId && ids.yahooAdsLabel) {
      window.ytag({
        type: 'yss_conversion',
        config: {
          yahoo_conversion_id: ids.yahooAdsId,
          yahoo_conversion_label: ids.yahooAdsLabel,
          yahoo_conversion_value: '0'
        }
      });
    }

    if (typeof window._lt === 'function' && ids.lineTagId) {
      window._lt('send', 'cv', { type: 'AffiliateClick' }, [ids.lineTagId]);
    }
    return eventId;
  }

  function wireAffiliateLinks(params) {
    var vKey = getActiveVariant(params);
    var links = document.querySelectorAll('a[data-aff-key]');
    var mainResolvedKey = '';
    var mainResolvedItem = null;

    links.forEach(function (link) {
      var affKey = link.getAttribute('data-aff-key');
      var slotName = link.getAttribute('data-aff-slot') || 'inline';
      var isSubSlot = /^sub_/i.test(slotName);
      var fallbackHref = link.getAttribute('href') || '';
      var resolved = resolveAffiliateItem(affKey, params, slotName);
      var resolvedUrl = buildAffiliateUrl(affKey, slotName, params, fallbackHref);
      link.setAttribute('href', resolvedUrl);
      link.setAttribute('rel', 'noopener noreferrer sponsored');
      link.setAttribute('target', '_blank');

      if (!isSubSlot && resolved && resolved.item) {
        mainResolvedKey = resolved.key;
        mainResolvedItem = resolved.item;
      }

      // ?v=a〜g または独立パス指定時はメイン枠のボタン表示テキスト＋直上のマイクロコピーを飛び先サービス名に100%連動
      // ※サブ比較枠（sub_home4u等）は「NTTデータグループ運営」の見出しと矛盾しないよう上書きしない
      if (!isSubSlot && vKey && resolved && resolved.item && resolved.item.ctaLabel) {
        var badge = link.querySelector('.cta-badge');
        if (badge) {
          link.innerHTML = '<span class="cta-badge">' + badge.textContent + '</span>' + resolved.item.ctaLabel;
        } else {
          link.textContent = resolved.item.ctaLabel + '（無料）';
        }
        var band = link.closest && link.closest('.cta-band');
        var micro = band && band.querySelector('.cta-micro');
        if (micro && resolved.item.ctaMicro) {
          micro.textContent = resolved.item.ctaMicro;
        }
      }

      link.addEventListener('click', function () {
        fireAffiliateClick(resolved ? resolved.key : affKey, slotName);
      });
    });

    // メイン枠がHOME4U（?v=f）のときはサブ比較枠のHOME4U重複を防ぐため非表示にする
    if (mainResolvedKey === 'home4uLand' || mainResolvedKey === 'home4uHouse') {
      document.querySelectorAll('.sub-band').forEach(function (sb) { sb.hidden = true; });
    }

    // 空き地ちゃん・図面ちゃん：タウンライフ固有スライドと非タウンライフ用HTMLカードの切替＆社名同期
    var isTownlife = !mainResolvedKey || mainResolvedKey === 'townlifeLand' || mainResolvedKey === 'townlifeLandA8' || mainResolvedKey === 'townlifeHouse';
    document.querySelectorAll('[data-townlife-only]').forEach(function (el) {
      el.hidden = !isTownlife;
    });
    document.querySelectorAll('[data-non-townlife-card]').forEach(function (el) {
      el.hidden = isTownlife;
    });

    var land3setPill = document.getElementById('land3setPill');
    if (land3setPill && vKey && mainResolvedItem && mainResolvedItem.name) {
      land3setPill.textContent = mainResolvedItem.name + 'なら相談無料！';
    }
    if (mainResolvedItem && mainResolvedItem.name) {
      document.querySelectorAll('[data-brand-pill]').forEach(function (p) {
        p.textContent = mainResolvedItem.name + 'なら相談無料！';
      });
    }
  }

  function initStickyBar() {
    var sticky = document.getElementById('stickyCta');
    if (!sticky) return;

    function onScroll() {
      if (window.scrollY > 420) {
        sticky.classList.add('is-visible');
      } else {
        sticky.classList.remove('is-visible');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initExitModal() {
    var modal = document.getElementById('exitModal');
    if (!modal) return;

    var closeBtns = modal.querySelectorAll('[data-close-modal]');
    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    function openOnce() {
      try {
        if (sessionStorage.getItem(EXIT_SHOWN_KEY) === '1') return;
        sessionStorage.setItem(EXIT_SHOWN_KEY, '1');
      } catch (e) {
        // ignore
      }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }

    document.addEventListener('mouseout', function (e) {
      if (!e.relatedTarget && e.clientY <= 8 && window.scrollY > 360) {
        openOnce();
      }
    });
  }

  window.LaneCTracking = {
    saveTrackingParams: saveTrackingParams,
    getActiveVariant: getActiveVariant,
    resolveAffiliateItem: resolveAffiliateItem,
    buildAffiliateUrl: buildAffiliateUrl,
    fireAffiliateClick: fireAffiliateClick
  };

  document.addEventListener('DOMContentLoaded', function () {
    var params = saveTrackingParams();
    initAdTags();
    wireAffiliateLinks(params);
    initStickyBar();
    initExitModal();
  });
})();
