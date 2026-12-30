/**
 * 広告クリックID（fbclid / gclid / yclid / utm_* / _fbc / _fbp）保持＆4媒体計測管理
 * 対応媒体：Meta Pixel / Google Ads (gtag) / Yahoo! Ads (ytag) / LINE Tag (_lt)
 * - LP内回遊では全パラメータを sessionStorage に完全保持
 * - 外部ASPリンクへは ASP 仕様を壊さない subIdParam 1本にクリックID・配置・エリアを安全に格納
 * - 【0円直URL誤発火防止ガード】遷移先が正式なASP計測URL（px.a8.net / ck.jp.ap.valuecommerce.com 等）でない
 *   公式直URL（プレースホルダー）の間は本番Meta AffiliateClick / Google conversion を発火させず、
 *   本番ASPリンクを設定した瞬間から自動で本番CV計測が有効化される安全設計
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'nurse_guide_tracking_v2';
  var TRACK_KEYS = [
    'v',
    'fbclid',
    'gclid',
    'yclid',
    'gbraid',
    'wbraid',
    'msclkid',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term'
  ];

  // 正式なASP計測トラッキングドメイン判定用正規表現
  var OFFICIAL_ASP_HOST_RE = /(^|\.)(px\.a8\.net|ck\.jp\.ap\.valuecommerce\.com|ad\.jp\.ap\.valuecommerce\.com|h\.accesstrade\.net|t\.afi-b\.com|track\.affiliate-b\.com|af\.moshimo\.com|www\.rentracks\.jp|track\.rentracks\.jp|c\.felmat\.net|js\.felmat\.net|ad2\.trafficgate\.net|link-ag\.net)$/i;

  function isOfficialAspUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return false;
    var trimmed = rawUrl.trim();
    if (!trimmed) return false;
    try {
      var base = (typeof window !== 'undefined' && window.location && window.location.origin)
        ? window.location.origin
        : 'https://nextchoice.jp';
      var u = new URL(trimmed, base);
      return OFFICIAL_ASP_HOST_RE.test(u.hostname);
    } catch (e) {
      return OFFICIAL_ASP_HOST_RE.test(trimmed);
    }
  }

  function generateEventId(prefix) {
    var rand = Math.random().toString(36).slice(2, 10);
    return (prefix || 'ev') + '_' + Date.now() + '_' + rand;
  }

  function readCookie(name) {
    try {
      var escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      var m = document.cookie.match(new RegExp('(?:^|; )' + escaped + '=([^;]*)'));
      return m ? decodeURIComponent(m[1]) : '';
    } catch (e) {
      return '';
    }
  }

  function readSavedParams() {
    try {
      var raw = window.sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function captureUrlParams() {
    var saved = readSavedParams();
    try {
      var search = new URLSearchParams(window.location.search);
      var updated = false;
      var forced = (typeof window.__FORCED_VARIANT__ === 'string' ? window.__FORCED_VARIANT__ : '').toLowerCase().trim();
      if (forced && saved.v !== forced) {
        saved.v = forced;
        updated = true;
      }
      TRACK_KEYS.forEach(function (key) {
        var val = search.get(key);
        if (val) {
          saved[key] = val;
          updated = true;
        }
      });
      var fbc = readCookie('_fbc');
      var fbp = readCookie('_fbp');
      if (fbc && saved._fbc !== fbc) {
        saved._fbc = fbc;
        updated = true;
      }
      if (fbp && saved._fbp !== fbp) {
        saved._fbp = fbp;
        updated = true;
      }
      if (!saved.click_session_id) {
        saved.click_session_id = generateEventId('cs');
        updated = true;
      }
      if (updated) {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      }
    } catch (e) {
      // sessionStorage無効環境でも画面動作を止めない
    }
    return saved;
  }

  function getActiveVariant() {
    var cfg = window.NURSE_GUIDE_CONFIG || {};
    var forced = (typeof window.__FORCED_VARIANT__ === 'string' ? window.__FORCED_VARIANT__ : '').toLowerCase().trim();
    if (forced && cfg.abVariants && cfg.abVariants[forced]) return forced;
    try {
      var directV = (new URLSearchParams(window.location.search).get('v') || '').toLowerCase().trim();
      if (directV && cfg.abVariants && cfg.abVariants[directV]) return directV;
    } catch (e) {}
    return '';
  }

  function resolveEffectiveAff(affId) {
    var cfg = window.NURSE_GUIDE_CONFIG || {};
    var affiliates = cfg.affiliates || {};
    var aff = affiliates[affId];
    if (aff && !aff.url && aff.fallbackId && affiliates[aff.fallbackId]) {
      return { id: aff.fallbackId, requestedId: affId, aff: affiliates[aff.fallbackId], isFallback: true };
    }
    return { id: affId, requestedId: affId, aff: aff || null, isFallback: false };
  }

  function resolveAffId(affId, placement) {
    var cfg = window.NURSE_GUIDE_CONFIG || {};
    var vKey = getActiveVariant();
    // ?v=a〜e または独立パス指定時、メイン導線のみバリアント指定案件へ切替し、2位・3位との重複を自動解消
    if (vKey && cfg.abVariants && cfg.abVariants[vKey] && cfg.abVariants[vKey].primaryAffId) {
      var targetId = resolveEffectiveAff(cfg.abVariants[vKey].primaryAffId).id;
      if (placement === 'rank2_main') {
        return (affId === 'levwell' && targetId === 'levwell') ? 'nursesenka' : resolveEffectiveAff(affId).id;
      }
      if (placement === 'rank3_main') {
        return (affId === 'supernurse' && targetId === 'supernurse') ? 'mynavi' : resolveEffectiveAff(affId).id;
      }
      if (placement === 'job_company' || placement === 'job_visit') {
        return resolveEffectiveAff(affId).id;
      }
      if (affId === 'nursesenka' || (placement && /^(rank1_main|bottom_rank1|hero|sticky_bar|mosaic_lock|route_cta|exit|primary|job_beauty|job_checkup|guide_.*rank1)/i.test(placement))) {
        return targetId;
      }
    }
    return resolveEffectiveAff(affId).id;
  }

  function buildTrackedUrl(baseUrl, affId, placement, extraArea) {
    var params = readSavedParams();
    var cfg = window.NURSE_GUIDE_CONFIG || {};
    var vKey = getActiveVariant();
    var effectiveAffId = resolveAffId(affId, placement);
    var aff = (cfg.affiliates && cfg.affiliates[effectiveAffId]) || {};
    var targetUrl = aff.url || baseUrl;
    var subKey = aff.subIdParam || cfg.defaultSubIdParam || 'pbid';

    var clickId =
      params.fbclid ||
      params.gclid ||
      params.yclid ||
      params.gbraid ||
      params.wbraid ||
      params._fbc ||
      params.click_session_id ||
      '';
    var sourceTag = params.utm_source || 'direct';
    var packedParts = [];
    if (vKey) packedParts.push('v_' + vKey);
    packedParts.push(clickId || 'na', sourceTag, effectiveAffId || 'unknown', placement || 'cta');
    if (extraArea) packedParts.push(extraArea);
    var safePacked = packedParts
      .join('__')
      .replace(/[^a-zA-Z0-9._-]/g, '')
      .slice(0, 128);

    // A8.netリンクはa8mat内の「+」を壊さないよう手動付与
    if (targetUrl && targetUrl.indexOf('px.a8.net/') !== -1) {
      var sep = targetUrl.indexOf('?') === -1 ? '?' : '&';
      var extra = [encodeURIComponent(subKey) + '=' + encodeURIComponent(safePacked)];
      if (vKey) extra.push('ab_v=' + encodeURIComponent(vKey));
      return targetUrl + sep + extra.join('&');
    }

    try {
      var u = new URL(targetUrl, window.location.origin);
      u.searchParams.set(subKey, safePacked);
      if (vKey) u.searchParams.set('ab_v', vKey);

      if (cfg.passRawUtm === true) {
        TRACK_KEYS.forEach(function (key) {
          if (key !== 'v' && params[key] && !u.searchParams.has(key)) {
            u.searchParams.set(key, params[key]);
          }
        });
      }
      return u.toString();
    } catch (e) {
      return targetUrl;
    }
  }

  function loadExternalTags() {
    var cfg = window.NURSE_GUIDE_CONFIG || {};
    var tags = cfg.tags || {};

    // 1. Meta Pixel
    if (tags.metaPixelId && typeof window.fbq === 'undefined') {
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
        if (s && s.parentNode) s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', tags.metaPixelId);
    }

    // 2. Google Ads (gtag)
    if (tags.googleAdsId && typeof window.gtag === 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', tags.googleAdsId);
      var gs = document.createElement('script');
      gs.async = true;
      gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(tags.googleAdsId);
      document.head.appendChild(gs);
    }

    // 3. Yahoo!広告 (ytag)
    if (tags.yahooAdsId && typeof window.ytag === 'undefined') {
      window.yjDataLayer = window.yjDataLayer || [];
      window.ytag = function () {
        window.yjDataLayer.push(arguments);
      };
      var ys = document.createElement('script');
      ys.async = true;
      ys.src = 'https://s.yimg.jp/images/listing/tool/cv/ytag.js';
      document.head.appendChild(ys);
    }

    // 4. LINE Tag (_lt)
    if (tags.lineTagId && typeof window._lt === 'undefined') {
      (function (g, d, o) {
        g._ltq = g._ltq || [];
        g._lt =
          g._lt ||
          function () {
            g._ltq.push(arguments);
          };
        var s = d.createElement('script');
        s.async = true;
        s.src = o;
        d.head.appendChild(s);
      })(window, document, 'https://d.line-scdn.net/n/line_tag/public/release/v1/lt.js');
      window._lt('init', { customerType: 'lap', tagId: tags.lineTagId, sharedCookieDomain: true });
    }
  }

  function firePageView() {
    var eventId = generateEventId('pv');
    var cfg = window.NURSE_GUIDE_CONFIG || {};
    var tags = cfg.tags || {};

    if (typeof window.fbq === 'function' && tags.metaPixelId) {
      window.fbq('track', 'PageView', {}, { eventID: eventId });
    }
    // Google Ads (gtag) は loadExternalTags() の gtag('config', ...) で自動PV計測されるため二重送信しない
    if (typeof window.ytag === 'function' && tags.yahooAdsId) {
      window.ytag({ type: 'yjad_retargeting', config: { yahoo_retargeting_id: tags.yahooAdsId } });
    }
    if (typeof window._lt === 'function' && tags.lineTagId) {
      window._lt('send', 'pv', [tags.lineTagId]);
    }

    window.__NURSE_GUIDE_EVENTS__ = window.__NURSE_GUIDE_EVENTS__ || [];
    window.__NURSE_GUIDE_EVENTS__.push({ event: 'PageView', eventId: eventId, ts: Date.now() });
  }

  function fireAffiliateClick(affId, placement, extraArea, explicitTargetUrl) {
    var eventId = generateEventId('ac');
    var cfg = window.NURSE_GUIDE_CONFIG || {};
    var tags = cfg.tags || {};
    var aff = (cfg.affiliates && cfg.affiliates[affId]) || {};
    var saved = readSavedParams();
    var targetUrl = explicitTargetUrl || aff.url || '';
    var payload = {
      affiliate_id: affId,
      affiliate_name: aff.name || affId,
      placement: placement || 'cta',
      area: extraArea || '',
      event_id: eventId,
      utm_source: saved.utm_source || ''
    };

    // 【緊急安全ガード】遷移先URLが正式なASP計測リンクでない公式直URL（プレースホルダー）の間は
    // 本番Meta AffiliateClick / Google conversion タグを発火させず、コンソール＆内部イベントのみ記録する。
    // affiliates.js に本番ASPリンク（px.a8.net / ck.jp.ap.valuecommerce.com 等）を設定した瞬間から自動で本番発火する。
    if (!isOfficialAspUrl(targetUrl)) {
      window.__NURSE_GUIDE_EVENTS__ = window.__NURSE_GUIDE_EVENTS__ || [];
      window.__NURSE_GUIDE_EVENTS__.push({
        event: 'AffiliateClickGuarded',
        guarded: true,
        reason: 'placeholder_direct_url',
        targetUrl: targetUrl,
        payload: payload,
        ts: Date.now()
      });
      if (typeof console !== 'undefined' && typeof console.info === 'function') {
        console.info('[NurseGuideTracking] Guarded production CV fire (placeholder URL):', affId, placement, targetUrl);
      }
      return eventId;
    }

    if (typeof window.fbq === 'function' && tags.metaPixelId) {
      window.fbq('trackCustom', 'AffiliateClick', payload, { eventID: eventId });
    }
    if (typeof window.gtag === 'function' && tags.googleAdsId) {
      if (tags.googleAdsLabel) {
        window.gtag('event', 'conversion', {
          send_to: tags.googleAdsId + '/' + tags.googleAdsLabel,
          transaction_id: eventId,
          transport_type: 'beacon'
        });
      } else {
        window.gtag('event', 'affiliate_click', Object.assign({ transport_type: 'beacon' }, payload));
      }
    }
    if (typeof window.ytag === 'function' && tags.yahooAdsId) {
      window.ytag({
        type: 'yss_conversion',
        config: {
          yahoo_conversion_id: tags.yahooAdsId,
          yahoo_conversion_label: tags.yahooAdsLabel || 'AffiliateClick',
          yahoo_conversion_value: '0'
        }
      });
    }
    if (typeof window._lt === 'function' && tags.lineTagId) {
      window._lt('send', 'cv', { type: 'AffiliateClick' }, [tags.lineTagId]);
    }

    window.__NURSE_GUIDE_EVENTS__ = window.__NURSE_GUIDE_EVENTS__ || [];
    window.__NURSE_GUIDE_EVENTS__.push({ event: 'AffiliateClick', guarded: false, payload: payload, ts: Date.now() });
    return eventId;
  }

  function paintBrandCard(cardEl, aff, isRank1) {
    if (!cardEl || !aff) return;
    var color = aff.themeColor || '#e84d6b';
    var dark = aff.themeDark || color;
    var soft = aff.themeSoft || '#fff4f6';
    var border = aff.themeBorder || color;
    var gradTop = aff.ctaGradTop || color;

    cardEl.style.borderColor = border;
    var strip = cardEl.querySelector('.brand-rank-strip');
    if (strip) {
      strip.style.background = 'linear-gradient(90deg, ' + gradTop + ' 0%, ' + color + ' 100%)';
    }
    var stripSpan = cardEl.querySelector('.brand-rank-strip span');
    if (stripSpan && aff.badge) stripSpan.textContent = (isRank1 ? '人気 No.1｜' : '併用おすすめ｜') + aff.badge.replace(/^人気 No\.1｜/, '');
    var logoStage = cardEl.querySelector('[data-logo-slot]');
    if (logoStage && aff.id) {
      logoStage.setAttribute('data-logo-slot', aff.id);
    }
    var plate = cardEl.querySelector('.brand-logo-plate');
    if (plate) {
      plate.style.background = soft;
      plate.style.borderColor = border;
    }
    var svg = cardEl.querySelector('.brand-logo-svg');
    if (svg && aff.logoSvg) svg.innerHTML = aff.logoSvg;
    var logoMain = cardEl.querySelector('.brand-logo-main');
    if (logoMain) {
      logoMain.textContent = aff.name;
      logoMain.style.color = color;
    }
    var logoSub = cardEl.querySelector('.brand-logo-sub');
    if (logoSub && aff.subName) logoSub.textContent = aff.subName;
    cardEl.querySelectorAll('.highlight-pill').forEach(function (hp) {
      hp.style.background = soft;
    });
    var tops = cardEl.querySelectorAll('.highlight-top');
    if (aff.highlightLabels && tops.length) {
      aff.highlightLabels.forEach(function (hl, i) {
        if (tops[i]) tops[i].textContent = hl;
      });
    }
    var vals = cardEl.querySelectorAll('.highlight-val');
    if (aff.highlights && vals.length) {
      aff.highlights.forEach(function (hv, i) {
        if (vals[i]) vals[i].textContent = hv;
      });
    }
    var descEl = cardEl.querySelector('.brand-desc');
    if (descEl && aff.desc) descEl.textContent = aff.desc;
    var microEl = cardEl.querySelector('.cta-micro');
    if (microEl) microEl.style.color = dark;
    var cta = cardEl.querySelector('a.cta-btn');
    if (cta && aff.ctaText && !cta.classList.contains('gloss-cta') && !cta.classList.contains('alt-btn') && !cta.classList.contains('lime-btn') && !cta.classList.contains('coral-cta-btn')) {
      cta.innerHTML = aff.ctaText + '<span class="cta-btn-sub">' + (aff.ctaSub || '利用無料（公式サイトへ）') + '</span>';
      cta.style.background = 'linear-gradient(180deg, ' + gradTop + ' 0%, ' + color + ' 100%)';
      cta.style.boxShadow = '0 5px 0 ' + dark + ', 0 8px 18px rgba(15, 23, 42, 0.16)';
    }
  }

  function applyVariantVisuals() {
    var cfg = window.NURSE_GUIDE_CONFIG || {};
    var vKey = getActiveVariant();
    if (!vKey || !cfg.abVariants || !cfg.abVariants[vKey]) return;
    var resolved = resolveEffectiveAff(cfg.abVariants[vKey].primaryAffId);
    var aff = resolved.aff;
    if (!aff) return;

    // 1位カード（#rank1）のロゴ・色・見出し・特徴・ボタン文言を飛び先案件と100%一致させる
    paintBrandCard(document.getElementById('rank1'), aff, true);

    // 重複防止：1位がレバウェル看護(?v=b)のとき2位をナース専科へ、1位がスーパーナース(?v=d)のとき3位をマイナビへ自動スワップ
    if (resolved.id === 'levwell' && cfg.affiliates && cfg.affiliates.nursesenka) {
      paintBrandCard(document.getElementById('rank2'), cfg.affiliates.nursesenka, false);
    }
    if (resolved.id === 'supernurse' && cfg.affiliates && cfg.affiliates.mynavi) {
      paintBrandCard(document.getElementById('rank3'), cfg.affiliates.mynavi, false);
    }

    // 追従バー左側のサービス名テキスト・色も飛び先案件へ完全同期
    var stickyNameEl = document.querySelector('#stickyCtaBar .sticky-cta-name');
    if (stickyNameEl && aff.name) {
      stickyNameEl.textContent = aff.name;
    }
    var stickySubEl = document.querySelector('#stickyCtaBar .sticky-cta-sub');
    if (stickySubEl && aff.stickyLead) {
      stickySubEl.textContent = aff.stickyLead;
    }

    // 主力CTAボタン（sticky_bar 等）の表示文言も完全同期
    document.querySelectorAll('a[data-aff-id]').forEach(function (anchor) {
      var placement = anchor.getAttribute('data-placement') || '';
      if (placement === 'sticky_bar') {
        if (aff.stickyText) anchor.textContent = aff.stickyText;
        if (aff.themeColor && !anchor.classList.contains('sticky-coral-keep')) {
          anchor.style.background = 'linear-gradient(180deg, ' + (aff.ctaGradTop || aff.themeColor) + ' 0%, ' + aff.themeColor + ' 100%)';
        }
      } else if ((placement === 'bottom_rank1' || /^guide_.*rank1/i.test(placement)) && !anchor.classList.contains('gloss-cta') && !anchor.classList.contains('lime-btn') && !anchor.classList.contains('coral-cta-btn') && !anchor.classList.contains('cta-solid')) {
        if (aff.ctaText) {
          var ctaGradTop = aff.ctaGradTop || aff.themeColor || '#ff7994';
          var ctaDark = aff.themeDark || aff.themeColor || '#b33650';
          anchor.innerHTML = aff.ctaText + '<span class="cta-btn-sub">' + (aff.ctaSub || '利用無料（公式サイトへ）') + '</span>';
          if (aff.themeColor) {
            anchor.style.background = 'linear-gradient(180deg, ' + ctaGradTop + ' 0%, ' + aff.themeColor + ' 100%)';
            anchor.style.boxShadow = '0 5px 0 ' + ctaDark + ', 0 8px 18px rgba(15, 23, 42, 0.16)';
          }
        }
      }
    });
  }

  function bindAffiliateLinks() {
    var cfg = window.NURSE_GUIDE_CONFIG || {};
    var affiliates = cfg.affiliates || {};
    applyVariantVisuals();
    var links = document.querySelectorAll('a[data-aff-id]');

    links.forEach(function (anchor) {
      var affId = anchor.getAttribute('data-aff-id');
      var placement = anchor.getAttribute('data-placement') || 'cta';
      var area = anchor.getAttribute('data-area') || '';
      var effectiveId = resolveAffId(affId, placement);
      var aff = affiliates[effectiveId] || affiliates[affId];
      if (!aff || !aff.url) return;

      var trackedHref = buildTrackedUrl(aff.url, affId, placement, area);
      var isLiveAsp = isOfficialAspUrl(aff.url);
      anchor.setAttribute('href', trackedHref);
      anchor.setAttribute('rel', 'noopener noreferrer sponsored');
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('data-effective-aff', effectiveId);
      anchor.setAttribute('data-cv-guarded', isLiveAsp ? 'active' : 'placeholder');

      if (anchor.getAttribute('data-track-bound') === '1') return;
      anchor.setAttribute('data-track-bound', '1');

      anchor.addEventListener('click', function () {
        var curAffId = anchor.getAttribute('data-aff-id') || affId;
        var curPlace = anchor.getAttribute('data-placement') || placement;
        var curArea = anchor.getAttribute('data-area') || area;
        var curEffId = resolveAffId(curAffId, curPlace);
        var curAff = affiliates[curEffId] || affiliates[curAffId] || aff;
        var rawUrl = (curAff && curAff.url) ? curAff.url : '';
        if (rawUrl) {
          anchor.setAttribute('href', buildTrackedUrl(rawUrl, curAffId, curPlace, curArea));
          anchor.setAttribute('data-cv-guarded', isOfficialAspUrl(rawUrl) ? 'active' : 'placeholder');
        }
        fireAffiliateClick(curEffId, curPlace, curArea, rawUrl);
      });
    });
  }

  window.NurseGuideTracking = {
    isOfficialAspUrl: isOfficialAspUrl,
    captureUrlParams: captureUrlParams,
    readSavedParams: readSavedParams,
    getActiveVariant: getActiveVariant,
    resolveAffId: resolveAffId,
    buildTrackedUrl: buildTrackedUrl,
    fireAffiliateClick: fireAffiliateClick,
    bindAffiliateLinks: bindAffiliateLinks
  };

  document.addEventListener('DOMContentLoaded', function () {
    captureUrlParams();
    loadExternalTags();
    firePageView();
    bindAffiliateLinks();
  });
})();
