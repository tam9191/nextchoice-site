/**
 * 広告計測タグローダーおよびクリック識別子引き回し
 * sessionStorage と 1st Party Cookie（SameSite=Lax）を併用し、各媒体タグを安全に初期化
 */
(function () {
  const STORAGE_KEY = "asset_navi_tracking_v1";
  const COOKIE_NAME = "asset_navi_trk";
  const cfg = (window.SITE_CONFIG && window.SITE_CONFIG.tracking) || {};
  const keys = cfg.passThroughParams || [
    "fbclid", "gclid", "yclid", "ldtag_cl",
    "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"
  ];

  function generateEventId(prefix) {
    const rand = Math.random().toString(36).slice(2, 10);
    return `${prefix}_${Date.now()}_${rand}`;
  }

  function readCookie(name) {
    try {
      const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
      return m ? JSON.parse(decodeURIComponent(m[1])) : {};
    } catch (e) {
      return {};
    }
  }

  function writeCookie(name, obj) {
    try {
      const encoded = encodeURIComponent(JSON.stringify(obj));
      const maxAge = 60 * 60 * 24 * 7; // 7日間保持
      document.cookie = `${name}=${encoded}; path=/; max-age=${maxAge}; SameSite=Lax`;
    } catch (e) {}
  }

  function getStoredParams() {
    let fromSession = {};
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) fromSession = JSON.parse(raw);
    } catch (e) {}
    const fromCookie = readCookie(COOKIE_NAME);
    return Object.assign({}, fromCookie, fromSession);
  }

  function captureUrlParams() {
    const saved = getStoredParams();
    const search = new URLSearchParams(window.location.search);
    let updated = false;
    keys.forEach((k) => {
      const val = search.get(k);
      if (val) {
        saved[k] = val;
        updated = true;
      }
    });
    if (updated) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch (e) {}
      writeCookie(COOKIE_NAME, saved);
    }
    return saved;
  }

  function buildTrackedAffiliateUrl(affiliateKey, placement) {
    const aff = window.SITE_CONFIG && window.SITE_CONFIG.affiliates && window.SITE_CONFIG.affiliates[affiliateKey];
    if (!aff || !aff.url) return "#";

    const params = getStoredParams();
    try {
      const urlObj = new URL(aff.url);
      const clickId = params.fbclid || params.gclid || params.yclid || params.ldtag_cl || "";
      const subParts = [];
      if (clickId) subParts.push(clickId.slice(0, 64));
      if (placement) subParts.push(placement);
      if (subParts.length && aff.aspParamKey) {
        urlObj.searchParams.set(aff.aspParamKey, subParts.join("__"));
      }
      // UTM引き回しは案件設定で明示許可された場合のみ付与（ASPリダイレクトURL保護）
      if (aff.appendUtm) {
        ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => {
          if (params[k] && !urlObj.searchParams.has(k)) {
            urlObj.searchParams.set(k, params[k]);
          }
        });
      }
      return urlObj.toString();
    } catch (e) {
      return aff.url;
    }
  }

  function loadVendorTags() {
    const head = document.head || document.getElementsByTagName("head")[0];

    // Meta Pixel
    if (cfg.metaPixelId && typeof window.fbq !== "function") {
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = true;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        if (s && s.parentNode) s.parentNode.insertBefore(t, s);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", cfg.metaPixelId);
    }

    // Google Ads (gtag.js)
    if (cfg.googleAdsId && typeof window.gtag !== "function") {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      if (head) {
        const s = document.createElement("script");
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cfg.googleAdsId)}`;
        head.appendChild(s);
      }
      window.gtag("js", new Date());
      window.gtag("config", cfg.googleAdsId);
    }

    // Yahoo! Ads (ytag.js)
    if (cfg.yahooAdsId && typeof window.ytag !== "function") {
      window.yjDataLayer = window.yjDataLayer || [];
      window.ytag = function () { window.yjDataLayer.push(arguments); };
      if (head) {
        const s = document.createElement("script");
        s.async = true;
        s.src = "https://s.yjtag.jp/tag.js#site=" + encodeURIComponent(cfg.yahooAdsId);
        head.appendChild(s);
      }
    }

    // LINE Tag (lt.js)
    if (cfg.lineTagId && typeof window._lt !== "function") {
      window._ltq = window._ltq || [];
      window._lt = function () { window._ltq.push(arguments); };
      if (head) {
        const s = document.createElement("script");
        s.async = true;
        s.src = "https://d.line-scdn.net/n/line_tag/public/release/v1/lt.js";
        head.appendChild(s);
      }
      window._lt("init", { customerType: "lap", tagId: cfg.lineTagId, sharedCookieDomain: location.hostname });
      window._lt("send", "pv", [cfg.lineTagId]);
    }
  }

  function emitEvent(eventName, payload) {
    const eventId = generateEventId(eventName.toLowerCase());
    const data = Object.assign({ eventId: eventId, timestamp: Date.now() }, payload || {});
    window.__ASSET_NAVI_EVENTS__ = window.__ASSET_NAVI_EVENTS__ || [];
    window.__ASSET_NAVI_EVENTS__.push({ eventName, data });

    if (typeof window.fbq === "function") {
      if (eventName === "PageView") {
        window.fbq("track", "PageView", {}, { eventID: eventId });
      } else {
        window.fbq("trackCustom", eventName, data, { eventID: eventId });
      }
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, data);
      if (eventName === "AffiliateClick" && cfg.googleAdsId && cfg.googleAdsConversionLabel) {
        window.gtag("event", "conversion", {
          send_to: `${cfg.googleAdsId}/${cfg.googleAdsConversionLabel}`,
          transaction_id: eventId
        });
      }
    }
    if (typeof window.ytag === "function" && eventName === "AffiliateClick" && cfg.yahooAdsId) {
      window.ytag({
        type: "yss_conversion",
        config: {
          yahoo_conversion_id: cfg.yahooAdsId,
          yahoo_conversion_label: cfg.yahooConversionLabel || ""
        }
      });
    }
    if (typeof window._lt === "function" && cfg.lineTagId) {
      window._lt("send", "cv", { type: eventName }, [cfg.lineTagId]);
    }
    return eventId;
  }

  function decorateAffiliateLinks() {
    document.querySelectorAll("a[data-affiliate]").forEach((anchor) => {
      const key = anchor.getAttribute("data-affiliate");
      const placement = anchor.getAttribute("data-placement") || "article";
      const finalUrl = buildTrackedAffiliateUrl(key, placement);
      anchor.setAttribute("href", finalUrl);
      anchor.setAttribute("rel", "noopener noreferrer nofollow sponsored");
      anchor.setAttribute("target", "_blank");

      if (!anchor.dataset.boundTracking) {
        anchor.dataset.boundTracking = "1";
        anchor.addEventListener("click", function () {
          emitEvent("AffiliateClick", {
            affiliate: key,
            placement: placement,
            hasClickId: Boolean(getStoredParams().fbclid || getStoredParams().gclid || getStoredParams().yclid || getStoredParams().ldtag_cl)
          });
        });
      }
    });
  }

  captureUrlParams();
  loadVendorTags();

  window.AssetNaviTracking = {
    captureUrlParams,
    getStoredParams,
    buildTrackedAffiliateUrl,
    emitEvent,
    decorateAffiliateLinks
  };

  document.addEventListener("DOMContentLoaded", function () {
    decorateAffiliateLinks();
    emitEvent("PageView", { path: window.location.pathname });
  });
})();
