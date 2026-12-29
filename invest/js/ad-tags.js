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
    // クリーンパス（/a/〜/g/）で注入された強制バリアントをsessionStorageへ保持（7日Cookieへは書かない）
    const forced = (typeof window.__FORCED_VARIANT__ === "string" ? window.__FORCED_VARIANT__ : "").toLowerCase().trim();
    if (forced && saved.v !== forced) {
      saved.v = forced;
      updated = true;
    }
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
      // バリアント(v)はsessionStorage専用とし、7日Cookieへは保存しない（別バリアント訪問時の汚染防止）
      const cookiePayload = Object.assign({}, saved);
      delete cookiePayload.v;
      writeCookie(COOKIE_NAME, cookiePayload);
    }
    return saved;
  }

  function getActiveVariant() {
    const variants = (window.SITE_CONFIG && window.SITE_CONFIG.abVariants) || {};
    const forced = (typeof window.__FORCED_VARIANT__ === "string" ? window.__FORCED_VARIANT__ : "").toLowerCase().trim();
    if (forced && variants[forced]) return forced;
    let sessionV = "";
    try {
      const rawSession = sessionStorage.getItem(STORAGE_KEY);
      if (rawSession) sessionV = String((JSON.parse(rawSession) || {}).v || "");
    } catch (e) {}
    const raw = sessionV.toLowerCase().trim();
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
    if (typeof window._lt === "function" && cfg.lineTagId && eventName === "AffiliateClick") {
      window._lt("send", "cv", { type: eventName }, [cfg.lineTagId]);
    }
    return eventId;
  }

  function renderCompareSummaryCard(orderedKeys) {
    const affMap = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    if (!orderedKeys || !orderedKeys.length) return;
    const top3 = orderedKeys.slice(0, 3);

    const listEl = document.getElementById("compare-summary-list");
    if (listEl) {
      listEl.innerHTML = top3.map((key, idx) => {
        const a = affMap[key];
        if (!a) return "";
        const rankNum = idx + 1;
        const badgeCls = rankNum === 1 ? "is-1" : rankNum === 2 ? "is-2" : "is-3";
        return `
          <div class="cmp-row${rankNum === 1 ? " is-first" : ""}" data-cmp-key="${key}">
            <div class="cmp-row-top">
              <div class="cmp-row-brand"><span class="cmp-rank-badge ${badgeCls}">${rankNum}位</span><strong>${a.shortName || a.name}</strong></div>
              <span class="cmp-pill">${a.comparePill || "厳選比較"}</span>
            </div>
            <div class="cmp-row-grid">
              <div class="cmp-cell"><span>対象年収</span><strong>${a.compareIncome || a.targetIncome || "年収500万円〜"}</strong></div>
              <div class="cmp-cell"><span>最大の強み</span><strong>${a.compareStrength || a.badge || "オンライン無料相談"}</strong></div>
            </div>
          </div>
        `;
      }).join("");
    }

    // FV直下の王冠付きクイック比較リスト（sec-comparison.net完全TTP）もA〜G連動
    const quickEl = document.getElementById("fv-quick-list");
    if (quickEl) {
      quickEl.innerHTML = top3.map((key, idx) => {
        const a = affMap[key];
        if (!a) return "";
        const rankNum = idx + 1;
        const url = buildTrackedAffiliateUrl(key, rankNum === 1 ? "fv_quick_1" : "fv_quick_" + key);
        return `
          <a class="fv-q-item${rankNum === 1 ? " is-first" : ""}" href="${url}" target="_blank" rel="noopener noreferrer nofollow sponsored" data-affiliate="${key}" data-placement="${rankNum === 1 ? "fv_quick_1" : "fv_quick_" + key}">
            <div class="fv-q-logo" style="background:${a.brandColor || "#0f6b3a"};">
              <span class="fv-q-crown">${rankNum}位</span>
              <strong>${a.logoMark || "★"}</strong>
            </div>
            <div class="fv-q-info">
              <div class="fv-q-name">${a.name}</div>
              <div class="fv-q-tag">${a.comparePill || "厳選比較"}｜${a.compareIncome || "年収500万円〜"}</div>
              <p class="fv-q-copy">${a.catchCopy || a.summaryDesc || ""}</p>
            </div>
            <span class="fv-q-arrow" aria-hidden="true">▶</span>
          </a>
        `;
      }).join("");
    }

    // 横並び比較一覧表（fudousan-toushi-hikaku.com完全TTP）もA〜G連動
    const tblBody = document.getElementById("invest-compare-tbody");
    if (tblBody) {
      tblBody.innerHTML = top3.map((key, idx) => {
        const a = affMap[key];
        if (!a) return "";
        const rankNum = idx + 1;
        const url = buildTrackedAffiliateUrl(key, rankNum === 1 ? "table_1" : "table_" + key);
        return `
          <tr class="${rankNum === 1 ? "is-first" : ""}">
            <td>
              <span class="tbl-rank is-${rankNum}">${rankNum}位</span>
              <strong>${a.shortName || a.name}</strong>
            </td>
            <td><strong>${a.metric1Val || a.comparePill || "高水準"}</strong></td>
            <td>${a.compareIncome || "年収500万円〜"}</td>
            <td>${a.compareStrength || a.badge || "オンライン相談"}</td>
            <td><a class="tbl-cta" href="${url}" target="_blank" rel="noopener noreferrer nofollow sponsored" data-affiliate="${key}" data-placement="${rankNum === 1 ? "table_1" : "table_" + key}">公式サイト ›</a></td>
          </tr>
        `;
      }).join("");
    }

    // 追従バー（1位社名連動）
    const stickyTop = affMap[top3[0]];
    const stickyBtn = document.getElementById("sticky-primary-btn");
    if (stickyTop && stickyBtn) {
      stickyBtn.setAttribute("data-affiliate", top3[0]);
      stickyBtn.setAttribute("href", buildTrackedAffiliateUrl(top3[0], "sticky"));
      stickyBtn.textContent = (stickyTop.shortName || stickyTop.name) + "の公式サイトへ ›";
    }
  }

  function applyRankingOrderByVariant() {
    const ranking = document.getElementById("ranking");
    const primaryKey = getVariantPrimaryKey();
    if (!primaryKey) return;
    const resolved = getResolvedAffiliate(primaryKey, "primary");
    const displayKey = resolved.key;
    const aff = resolved.aff;
    if (!aff) return;

    // chat.html等（#rankingが無いページ）でも比較一覧表の1位をバリアント連動する
    if (!ranking) {
      const order = [displayKey];
      ["renosy", "jpreturns", "glm"].forEach((k) => { if (!order.includes(k)) order.push(k); });
      renderCompareSummaryCard(order);
      return;
    }
    if (ranking.dataset.variantApplied === primaryKey) return;
    ranking.dataset.variantApplied = primaryKey;

    const boxes = [...ranking.querySelectorAll(".offer-box")];
    const existingBox = boxes.find((b) => b.getAttribute("data-offer-card") === displayKey || b.querySelector(`a[data-affiliate="${displayKey}"]`));
    const firstBox = boxes[0];
    if (existingBox && firstBox) {
      if (existingBox !== firstBox) {
        ranking.insertBefore(existingBox, firstBox);
      }
    } else if (firstBox) {
      // 新規比較枠（FIGIC / ウェルスコーチ / ランドネット等）は統一デザインのリッチカードを最上位に生成
      const color = aff.brandColor || "#0d7a72";
      const dark = aff.brandDark || "#08524d";
      const soft = aff.brandSoft || "#ebf8f7";
      const card = document.createElement("div");
      card.className = "offer-box variant-dynamic-card";
      card.setAttribute("data-offer-card", displayKey);
      card.innerHTML = `
        <div class="rank-brand-card" style="border-color:${color};">
          <div class="rbc-head" style="background:linear-gradient(90deg,${color},${dark});">
            <span class="rbc-rank-label">総合おすすめ第1位</span>
            <span class="rbc-stars">★★★★★ ${aff.rating || "4.7"}</span>
          </div>
          <div class="rbc-body">
            <div class="rbc-brand-row">
              <div class="rbc-logo-box" style="background:${color};">${aff.logoMark || "★"}</div>
              <div>
                <h3 class="rbc-name" style="color:${dark};">${aff.name}</h3>
                <p class="rbc-sub">${aff.subTitle || aff.badge || ""}</p>
              </div>
            </div>
            <p class="rbc-catch">${aff.catchCopy || aff.summaryDesc || ""}</p>
            <div class="rbc-metrics">
              <div class="rbc-metric" style="background:${soft};border-color:${color}44;"><span>${aff.metric1Label || "相談方式"}</span><strong>${aff.metric1Val || "オンライン無料"}</strong></div>
              <div class="rbc-metric" style="background:${soft};border-color:${color}44;"><span>${aff.metric2Label || "強み"}</span><strong>${aff.metric2Val || "収支比較"}</strong></div>
            </div>
            <div class="rbc-feature" style="background:${soft};border-color:${color}44;">${aff.featureLine || aff.summaryDesc || "無料で融資条件と収支表を確認"}</div>
            <div class="rbc-target" style="background:${dark};">対象目安：${aff.targetIncome || "個人年収500万円以上"}</div>
          </div>
        </div>
        <div class="offer-cta">
          <a class="cta-btn cta-btn-green" data-affiliate="${displayKey}" data-placement="primary" href="#">${aff.ctaText || aff.name + "の無料相談を見る"}</a>
        </div>
      `;
      ranking.insertBefore(card, firstBox);
    }

    // 並び替え後の実際の順序に合わせて各カードの順位ラベルと比較カード（1位〜3位）を100%同期
    const updatedBoxes = [...ranking.querySelectorAll(".offer-box")];
    const rankLabels = ["★ 総合おすすめ第1位", "併用おすすめ 第2位", "比較検討 第3位", "あわせて比較 第4位"];
    const orderedKeys = [];
    updatedBoxes.forEach((box, idx) => {
      const cardKey = box.getAttribute("data-offer-card") || (box.querySelector("a[data-affiliate]") && box.querySelector("a[data-affiliate]").getAttribute("data-affiliate"));
      if (cardKey) orderedKeys.push(cardKey);
      const labelEl = box.querySelector(".rbc-rank-label");
      if (labelEl) {
        labelEl.textContent = rankLabels[idx] || `おすすめ第${idx + 1}位`;
      }
      const ctaBtn = box.querySelector("a.cta-btn");
      if (ctaBtn) {
        if (idx === 0) {
          ctaBtn.classList.remove("cta-btn-navy");
          ctaBtn.classList.add("cta-btn-green");
        }
      }
    });
    renderCompareSummaryCard(orderedKeys);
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
