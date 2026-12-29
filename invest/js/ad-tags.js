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

  function getActiveVariant() {
    const variants = (window.SITE_CONFIG && window.SITE_CONFIG.abVariants) || {};
    const forced = (typeof window.__FORCED_VARIANT__ === "string" ? window.__FORCED_VARIANT__ : "").toLowerCase().trim();
    if (forced && variants[forced]) return forced;
    const params = getStoredParams();
    const raw = String(params.v || "").toLowerCase().trim();
    return variants[raw] ? raw : "";
  }

  function getVariantPrimaryKey() {
    const vKey = getActiveVariant();
    const variants = (window.SITE_CONFIG && window.SITE_CONFIG.abVariants) || {};
    if (vKey && variants[vKey] && variants[vKey].primaryKey) {
      return variants[vKey].primaryKey;
    }
    return "";
  }

  function resolveAffiliateKey(affiliateKey, placement) {
    // 重要：個別社名ボタン（manga_renosy等）を別会社URLへ誤飛ばししない！
    // 社名指定のない汎用スロット（hero/sticky/sim_primary/chat_primary等）のみバリアント切替し、
    // ランキング領域はカードごと最上位へ並べ替えることで見た目と飛び先を100%一致させる。
    const primaryKey = getVariantPrimaryKey();
    if (primaryKey && placement && /^(hero|sticky|main|primary|sim_primary|chat_primary)$/i.test(placement)) {
      return primaryKey;
    }
    return affiliateKey;
  }

  function getResolvedAffiliate(affiliateKey, placement) {
    const affMap = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    const effectiveKey = resolveAffiliateKey(affiliateKey, placement);
    let aff = affMap[effectiveKey];
    let resolvedKey = effectiveKey;
    if (aff && !aff.url && aff.fallbackKey && affMap[aff.fallbackKey]) {
      resolvedKey = aff.fallbackKey;
      aff = affMap[aff.fallbackKey];
    }
    return { key: resolvedKey, requestedKey: effectiveKey, aff };
  }

  function buildTrackedAffiliateUrl(affiliateKey, placement) {
    const vKey = getActiveVariant();
    const resolved = getResolvedAffiliate(affiliateKey, placement);
    const aff = resolved.aff;
    if (!aff || !aff.url) return "#";

    const params = getStoredParams();
    const clickId = params.fbclid || params.gclid || params.yclid || params.ldtag_cl || "";
    const subParts = [];
    if (vKey) subParts.push("v_" + vKey);
    subParts.push(resolved.key);
    if (clickId) subParts.push(clickId.slice(0, 64));
    if (placement) subParts.push(placement);
    const subVal = subParts.join("__").replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 128);

    // A8.netリンクはa8mat内の「+」を壊さないよう手動で安全付与
    if (aff.url.indexOf("px.a8.net/") !== -1) {
      const sep = aff.url.indexOf("?") === -1 ? "?" : "&";
      const extra = [];
      if (subVal && aff.aspParamKey) extra.push(encodeURIComponent(aff.aspParamKey) + "=" + encodeURIComponent(subVal));
      if (vKey) extra.push("ab_v=" + encodeURIComponent(vKey));
      return extra.length ? aff.url + sep + extra.join("&") : aff.url;
    }

    try {
      const urlObj = new URL(aff.url);
      if (subVal && aff.aspParamKey) {
        urlObj.searchParams.set(aff.aspParamKey, subVal);
      }
      if (vKey) urlObj.searchParams.set("ab_v", vKey);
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

  function applyRankingOrderByVariant() {
    const ranking = document.getElementById("ranking");
    const primaryKey = getVariantPrimaryKey();
    if (!ranking || !primaryKey || ranking.dataset.variantApplied === primaryKey) return;
    ranking.dataset.variantApplied = primaryKey;

    const resolved = getResolvedAffiliate(primaryKey, "primary");
    const displayKey = resolved.key;
    const aff = resolved.aff;
    if (!aff) return;

    const boxes = [...ranking.querySelectorAll(".offer-box")];
    const existingBox = boxes.find((b) => b.querySelector(`a[data-affiliate="${displayKey}"]`));
    const firstBox = boxes[0];
    if (existingBox && firstBox) {
      if (existingBox !== firstBox) {
        ranking.insertBefore(existingBox, firstBox);
      }
      if (!existingBox.querySelector(".variant-top-pill")) {
        const pill = document.createElement("div");
        pill.className = "variant-top-pill";
        pill.style.cssText = "background:#0f766e;color:#fff;font-weight:800;font-size:14px;padding:6px 14px;border-radius:999px;display:inline-block;margin:0 0 10px;";
        pill.textContent = `★ 今回いちおし｜${aff.name}`;
        existingBox.insertBefore(pill, existingBox.firstChild);
      }
    } else if (firstBox) {
      // 新規比較枠（FIGIC / ウェルスコーチ / ランドネット等）は社名・特徴・ボタンが一致する専用カードを最上位に生成
      const card = document.createElement("div");
      card.className = "offer-box variant-dynamic-card";
      card.style.cssText = "background:#f8fcfb;border:2px solid #0d9488;border-radius:14px;padding:20px;margin:0 16px 20px;";
      card.innerHTML = `
        <div style="display:inline-block;background:#0d9488;color:#fff;font-size:13px;font-weight:800;padding:4px 12px;border-radius:999px;margin-bottom:10px;">★ 今回いちおし｜${aff.badge || aff.name}</div>
        <h3 style="margin:0 0 8px;font-size:21px;font-weight:900;color:#0f172a;">${aff.name}</h3>
        <p style="margin:0 0 8px;font-size:16px;color:#334155;">${aff.summaryDesc || ""}</p>
        <p style="margin:0 0 14px;font-size:14px;font-weight:700;color:#0f766e;">対象目安：${aff.targetIncome || "個人年収500万円以上"}</p>
        <div class="offer-cta">
          <a class="cta-btn cta-btn-green" data-affiliate="${displayKey}" data-placement="primary" href="#">${aff.ctaText || aff.name + "の無料相談を見る"}</a>
        </div>
      `;
      ranking.insertBefore(card, firstBox);
    }
  }

  function propagateVariantToInternalLinks() {
    const vKey = getActiveVariant();
    const params = getStoredParams();
    document.querySelectorAll('a[href*="chat.html"]').forEach((a) => {
      try {
        const u = new URL(a.getAttribute("href"), window.location.href);
        if (vKey) u.searchParams.set("v", vKey);
        ["fbclid", "gclid", "yclid", "ldtag_cl", "utm_source", "utm_medium", "utm_campaign"].forEach((k) => {
          if (params[k] && !u.searchParams.has(k)) u.searchParams.set(k, params[k]);
        });
        a.setAttribute("href", u.pathname + u.search + u.hash);
      } catch (e) {}
    });
  }

  function decorateAffiliateLinks() {
    propagateVariantToInternalLinks();
    applyRankingOrderByVariant();
    document.querySelectorAll("a[data-affiliate]").forEach((anchor) => {
      const key = anchor.getAttribute("data-affiliate");
      const placement = anchor.getAttribute("data-placement") || "article";
      const resolved = getResolvedAffiliate(key, placement);
      const finalUrl = buildTrackedAffiliateUrl(key, placement);
      anchor.setAttribute("href", finalUrl);
      anchor.setAttribute("rel", "noopener noreferrer nofollow sponsored");
      anchor.setAttribute("target", "_blank");
      // 汎用スロットの場合はボタン文言も飛び先社名と100%同期
      if (resolved.aff && resolved.aff.ctaText && /^(hero|sticky|main|primary|sim_primary|chat_primary)$/i.test(placement)) {
        anchor.textContent = resolved.aff.ctaText;
      }

      if (!anchor.dataset.boundTracking) {
        anchor.dataset.boundTracking = "1";
        anchor.addEventListener("click", function () {
          emitEvent("AffiliateClick", {
            abVariant: getActiveVariant() || "default",
            affiliate: resolved.key,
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
    getActiveVariant,
    getVariantPrimaryKey,
    resolveAffiliateKey,
    getResolvedAffiliate,
    buildTrackedAffiliateUrl,
    emitEvent,
    decorateAffiliateLinks
  };

  document.addEventListener("DOMContentLoaded", function () {
    decorateAffiliateLinks();
    emitEvent("PageView", { path: window.location.pathname });
  });
})();
