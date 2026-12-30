/**
 * マンション投資ちゃん LP-A（株NAVI 徹底TTP版）インタラクション制御
 * - バリアントA〜G連動（王冠TOP3・比較表3軸・詳細カード・下部3タブ・追従バー）
 * - 未承認案件（RENOSY / GLM 等）への報酬0円外部流出を100%完全遮断し、承認済JPリターンズへ集中送客
 * - バリアント切替時に2位以下へ落ちたカードの強調枠・光沢ボタン残存バグを完全解消
 */
(function () {
  const META = {
    jpreturns: {
      img: "img/v3_banner_jpreturns.jpg",
      red: "個人年収500万円以上の会社員・公務員向け！",
      desc: "東京23区・駅徒歩5分圏内中心で入居率99.98%※！売主物件は仲介料0円＆最大5万円相当特典※",
      incMark: "◎", incVal: "500万円〜", incSub: "会社員/公務員",
      strMark: "◎", strVal: "23区駅近", strSub: "売主・99.98%※",
      benMark: "◎", benVal: "頭金10万〜", benSub: "最大5万円※",
      micro: "年収500万〜対象｜入居率99.98%※・仲介料0円",
      points: [
        "昨年度の個人年収500万円以上の会社員・公務員・医師・士業の方",
        "東京23区・駅徒歩5分圏内の売主直販物件（仲介手数料0円）で始めたい方",
        "条件達成でデジタルギフト最大50,000円相当※の初回無料面談を受けたい方"
      ],
      btnText: "JPリターンズの公式サイトへ ▶"
    },
    renosy: {
      img: "img/v3_banner_renosy.jpg",
      red: "【参考比較】AIデータ選定×専用アプリ管理",
      desc: "東京・大阪・福岡など主要都市部の中古区分を扱い、収支や書類をアプリで管理（※現在参考比較枠）",
      incMark: "○", incVal: "500万円〜", incSub: "会社員/公務員",
      strMark: "◎", strVal: "都市部中古", strSub: "入居99.6%※",
      benMark: "○", benVal: "頭金10万〜", benSub: "参考比較枠",
      micro: "AI選定×専用アプリ管理（参考比較枠）",
      points: [
        "スマホアプリによる月次収支・契約書類の一元管理機能を確認したい方",
        "東京23区だけでなく大阪・福岡など広域都市部の中古相場を知りたい方"
      ],
      btnText: "RENOSYの比較詳細を見る ▶"
    },
    glm: {
      img: "img/v3_banner_glm.jpg",
      red: "【参考比較】東証プライム上場×東京23区新築",
      desc: "自社ブランド「アルテシモ」シリーズを開発から賃貸管理まで一貫展開（※現在参考比較枠）",
      incMark: "○", incVal: "500万円〜", incSub: "安定収入層",
      strMark: "○", strVal: "23区新築", strSub: "14期98%超※",
      benMark: "○", benVal: "提携ローン", benSub: "参考比較枠",
      micro: "東証プライム上場×東京23区新築（参考比較枠）",
      points: [
        "東証プライム上場グループが自社開発する新築区分マンションの特徴を知りたい方",
        "新築区分と都心駅近中古（第1位JPリターンズ）の価格・利回り差を見比べたい方"
      ],
      btnText: "GLMの比較詳細を見る ▶"
    },
    figic: {
      img: "img/v3_banner_jpreturns.jpg",
      red: "FPの中立データ分析で失敗リスクを回避！",
      desc: "購入ありきではなく、FPが年収別の収支データと融資条件を中立にオンライン検証！",
      incMark: "◎", incVal: "年収500万〜", incSub: "会社員・公務員等",
      strMark: "◎", strVal: "都心1R分析", strSub: "FP中立データ",
      benMark: "◎", benVal: "相談0円", benSub: "オンライン完結",
      micro: "FPによる中立収支シミュレーションが無料",
      points: [
        "FPによる中立データ分析で投資の可否から確認したい方",
        "都心ワンルームの融資条件・収支表をオンラインで検証したい方"
      ],
      btnText: "フィジック（FIGIC）の公式ページへ ▶"
    },
    wealthcoach: {
      img: "img/v3_banner_renosy.jpg",
      red: "複数社の不動産投資提案をまとめて比較！",
      desc: "条件に合う提携会社の物件提案と金利条件を横並びで確認できる相談窓口！",
      incMark: "◎", incVal: "年収500万〜", incSub: "会社員・公務員等",
      strMark: "◎", strVal: "複数社比較", strSub: "中立窓口",
      benMark: "◎", benVal: "相談0円", benSub: "金利比較可",
      micro: "複数社の提案・金利を無料で横並び比較",
      points: [
        "年収・勤務先に合う提携ローン金利の差を確認したい方",
        "オンラインで効率よく収支条件を比較したい方"
      ],
      btnText: "ウェルスコーチの公式ページへ ▶"
    },
    jpreturnsDoc: {
      img: "img/v3_banner_jpreturns.jpg",
      red: "まずはスマホで無料資料請求からスタート！",
      desc: "東京23区駅近・入居率99.98%※の具体的な収支事例ガイドを無料で確認！",
      incMark: "◎", incVal: "年収500万〜", incSub: "会社員・公務員等",
      strMark: "◎", strVal: "23区駅近中古", strSub: "入居率99.98%※",
      benMark: "◎", benVal: "資料0円", benSub: "スマホ請求",
      micro: "スマホ60秒・まずは無料ガイドで仕組みを確認",
      points: [
        "自宅でじっくり都心マンション投資の仕組みと収支モデルを学びたい方",
        "東京23区駅近・入居率99.98%※の運用事例を確認したい方"
      ],
      btnText: "JPリターンズの無料資料を取り寄せる ▶"
    },
    landnet: {
      img: "img/v3_banner_glm.jpg",
      red: "東証スタンダード上場×直接仕入の豊富データ！",
      desc: "年収800万円超の方向けに、直接仕入の中古マンション収支を個別設計で提案！",
      incMark: "◎", incVal: "年収800万超", incSub: "25〜54歳目安",
      strMark: "◎", strVal: "直接仕入中古", strSub: "入居率98%超※",
      benMark: "◎", benVal: "個別設計", benSub: "上場企業基盤",
      micro: "東証スタンダード上場・中古直接仕入の個別相談",
      points: [
        "東証スタンダード上場企業の豊富な取引データで検証したい方",
        "年収800万円超で中古区分の収支設計を相談したい方"
      ],
      btnText: "ランドネットの無料個別相談へ ▶"
    }
  };

  function isApprovedKey(key) {
    const affMap = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    const aff = affMap[key];
    if (window.AssetNaviTracking && typeof window.AssetNaviTracking.isApprovedAffiliate === "function") {
      return window.AssetNaviTracking.isApprovedAffiliate(aff);
    }
    return Boolean(aff && !aff.isPlaceholderUrl && aff.isApprovedAffiliate !== false && aff.url);
  }

  function getOrderedKeys() {
    const base = ["jpreturns", "renosy", "glm"];
    const trk = window.AssetNaviTracking;
    if (!trk) return base;
    const primaryKey = trk.getVariantPrimaryKey();
    if (!primaryKey) return base;
    const resolved = trk.getResolvedAffiliate(primaryKey, "primary");
    const realKey = (resolved && resolved.key) || "jpreturns";
    const list = [realKey];
    base.forEach((k) => { if (list.indexOf(k) === -1 && list.length < 3) list.push(k); });
    return list;
  }

  function bindApprovedClick(el) {
    if (el.dataset.boundTracking) return;
    el.dataset.boundTracking = "1";
    el.addEventListener("click", function () {
      if (!window.AssetNaviTracking) return;
      const k = el.getAttribute("data-affiliate");
      const approved = isApprovedKey(k);
      window.AssetNaviTracking.emitEvent(approved ? "AffiliateClick" : "ReferenceCompareClick", {
        abVariant: window.AssetNaviTracking.getActiveVariant() || "default",
        affiliate: k,
        isPlaceholder: !approved,
        placement: el.getAttribute("data-placement") || "ranking"
      });
    });
  }

  function getImgPrefix() {
    const sample = document.querySelector("#hero-section img");
    if (!sample) return "";
    const src = sample.getAttribute("src") || "";
    const m = src.match(/^((?:\.\.\/)+)/);
    return m ? m[1] : "";
  }

  function renderQuickTop3() {
    const wrap = document.getElementById("quick-top3-list");
    const affMap = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    const trk = window.AssetNaviTracking;
    if (!wrap) return;
    const prefix = getImgPrefix();
    const keys = getOrderedKeys();

    wrap.innerHTML = keys.map((key, idx) => {
      const aff = affMap[key] || { name: key, shortName: key };
      const m = META[key] || META.jpreturns;
      const rank = idx + 1;
      const placement = idx === 0 ? "hero" : `quick_${key}`;
      const approved = isApprovedKey(key);
      const href = approved
        ? (trk ? trk.buildTrackedAffiliateUrl(key, placement) : (aff.url || "#card-jpreturns"))
        : `#card-${key}`;
      const linkAttrs = approved
        ? `href="${href}" data-affiliate="${key}" data-placement="${placement}" target="_blank" rel="noopener noreferrer nofollow sponsored"`
        : `href="${href}"`;
      return `
        <a class="quick-item${rank === 1 ? " is-rank1" : ""}" ${linkAttrs}>
          <div class="quick-thumb"><img src="${prefix}${m.img}" alt="${aff.shortName || aff.name}" width="224" height="104"></div>
          <div class="quick-info">
            <div class="quick-head">
              <span class="crown crown-${rank}">👑${rank}</span>
              <span class="quick-name">${aff.shortName || aff.name}</span>
            </div>
            <div class="quick-red">${m.red}</div>
            <div class="quick-desc">${m.desc}</div>
          </div>
          <span class="quick-arrow">${approved ? "▶" : "▼"}</span>
        </a>
      `;
    }).join("");
    wrap.querySelectorAll("a[data-affiliate]").forEach(bindApprovedClick);
  }

  function renderCompareTable() {
    const tbody = document.getElementById("cmp-table-body");
    const affMap = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    const trk = window.AssetNaviTracking;
    if (!tbody) return;
    const prefix = getImgPrefix();
    const keys = getOrderedKeys();

    tbody.innerHTML = keys.map((key, idx) => {
      const aff = affMap[key] || { name: key, shortName: key };
      const m = META[key] || META.jpreturns;
      const rank = idx + 1;
      const placement = `table_${key}`;
      const approved = isApprovedKey(key);
      const href = approved
        ? (trk ? trk.buildTrackedAffiliateUrl(key, placement) : (aff.url || "#card-jpreturns"))
        : `#card-${key}`;
      const coCellInner = approved
        ? `<a href="${href}" data-affiliate="${key}" data-placement="${placement}" target="_blank" rel="noopener noreferrer nofollow sponsored">
             <img class="cmp-thumb" src="${prefix}${m.img}" alt="${aff.shortName}" width="192" height="88">
             <span class="cmp-co-link">${aff.shortName || aff.name}</span>
           </a>`
        : `<a href="${href}">
             <img class="cmp-thumb" src="${prefix}${m.img}" alt="${aff.shortName}" width="192" height="88">
             <span class="cmp-co-static">${aff.shortName || aff.name}</span>
           </a>`;
      return `
        <tr class="${rank === 1 ? "is-rank1" : ""}">
          <td class="cmp-co-col">
            <span class="crown crown-${rank}">${rank}</span>
            ${coCellInner}
          </td>
          <td>
            <span class="${m.incMark === "◎" ? "mark-double" : "mark-single"}">${m.incMark}</span>
            <span class="cmp-val">${m.incVal}</span>
            <span class="cmp-sub">${m.incSub}</span>
          </td>
          <td>
            <span class="${m.strMark === "◎" ? "mark-double" : "mark-single"}">${m.strMark}</span>
            <span class="cmp-val">${m.strVal}</span>
            <span class="cmp-sub">${m.strSub}</span>
          </td>
          <td>
            <span class="${m.benMark === "◎" ? "mark-double" : "mark-single"}">${m.benMark}</span>
            <span class="cmp-val">${m.benVal}</span>
            <span class="cmp-sub">${m.benSub}</span>
          </td>
        </tr>
      `;
    }).join("");
    tbody.querySelectorAll("a[data-affiliate]").forEach(bindApprovedClick);
  }

  function renderFolderPanel(key) {
    const panel = document.getElementById("folder-panel");
    const affMap = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    const trk = window.AssetNaviTracking;
    if (!panel) return;
    const prefix = getImgPrefix();
    const aff = affMap[key] || affMap.jpreturns;
    const m = META[key] || META.jpreturns;
    const placement = `folder_${key}`;
    const approved = isApprovedKey(key);
    const href = approved
      ? (trk ? trk.buildTrackedAffiliateUrl(key, placement) : (aff.url || "#card-jpreturns"))
      : "#card-jpreturns";

    const bannerInner = approved
      ? `<a href="${href}" data-affiliate="${key}" data-placement="${placement}" target="_blank" rel="noopener noreferrer nofollow sponsored">
           <img src="${prefix}${m.img}" alt="${aff.name}" width="780" height="360">
         </a>`
      : `<img src="${prefix}${m.img}" alt="${aff.name}" width="780" height="360">`;

    const actionHtml = approved
      ? `<div class="cta-wrap">
           <span class="cta-micro-pill">${m.micro}</span>
           <a class="cta-btn-orange cta-btn-shimmer" href="${href}" data-affiliate="${key}" data-placement="${placement}" target="_blank" rel="noopener noreferrer nofollow sponsored">${m.btnText}</a>
         </div>`
      : `<div class="ref-only-box">
           <p class="ref-only-note">※現在、当サイトからの優先ご案内・デジタルギフト最大5万円相当の特典対象枠は「JPリターンズ」のみ受付中です（本枠は参考比較データ）。</p>
           <a class="cta-btn-scroll-top1" href="#card-jpreturns">JPリターンズの無料面談・特典詳細を見る</a>
         </div>`;

    panel.innerHTML = `
      <div class="folder-co-name">${aff.name}</div>
      <div class="offer-banner">
        ${bannerInner}
      </div>
      <div class="rec-box" style="margin-top:20px;margin-bottom:16px;">
        <span class="rec-badge">${approved ? "こんな方におすすめ！" : "参考比較ポイント"}</span>
        <ul class="rec-list">
          ${m.points.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>
      ${actionHtml}
    `;
    panel.querySelectorAll("a[data-affiliate]").forEach(bindApprovedClick);

    document.querySelectorAll(".folder-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-ftab") === key);
    });
  }

  function syncCardsAndSticky() {
    const keys = getOrderedKeys();
    const firstKey = keys[0];
    const trk = window.AssetNaviTracking;
    const m = META[firstKey] || META.jpreturns;
    const approved = isApprovedKey(firstKey);

    const ranking = document.getElementById("ranking");
    if (ranking) {
      [...ranking.querySelectorAll(".offer-box")].forEach((card, idx) => {
        const isFirst = idx === 0;
        card.classList.toggle("is-featured-card", isFirst);
        const cr = card.querySelector(".offer-co-title .crown");
        if (cr) {
          cr.className = `crown crown-${Math.min(idx + 1, 3)}`;
          cr.textContent = String(idx + 1);
        }
        // 2位以下へ落ちたカードに光沢エフェクト（.cta-btn-shimmer）が残り続けるバグを完全解消
        card.querySelectorAll(".cta-btn-orange, .cta-btn-sub, a.cta-btn").forEach((b) => {
          b.classList.toggle("cta-btn-shimmer", isFirst);
        });
      });
    }

    const micro = document.getElementById("float-micro");
    const btn = document.getElementById("floating-cta-btn");
    if (micro) micro.textContent = m.micro;
    if (btn) {
      btn.textContent = m.btnText;
      btn.setAttribute("data-affiliate", firstKey);
      if (approved && trk) {
        btn.setAttribute("href", trk.buildTrackedAffiliateUrl(firstKey, "sticky"));
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener noreferrer nofollow sponsored");
        btn.removeAttribute("data-unapproved-blocked");
      } else {
        // 未承認バリアント時は外部0円URLへ飛ばさずページ内へ留める
        btn.setAttribute("href", `#card-${firstKey}`);
        btn.removeAttribute("target");
        btn.removeAttribute("rel");
        btn.setAttribute("data-unapproved-blocked", "1");
      }
    }

    const bar = document.getElementById("floating-cta");
    const fv = document.getElementById("fv-compare-wrap");
    if (bar && fv) {
      const onScroll = () => {
        bar.classList.toggle("is-visible", fv.getBoundingClientRect().bottom < 80);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderQuickTop3();
    renderCompareTable();
    const firstKey = getOrderedKeys()[0];
    renderFolderPanel(firstKey);
    syncCardsAndSticky();

    document.querySelectorAll(".folder-tab").forEach((btn) => {
      btn.addEventListener("click", function () {
        renderFolderPanel(btn.getAttribute("data-ftab"));
      });
    });
  });
})();
