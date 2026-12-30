/**
 * マンション投資ちゃん LP-A（株NAVI 徹底TTP版）インタラクション制御
 * - バリアントA〜G完全連動（王冠TOP3・比較表・詳細カード・下部3タブ・追従バー）
 * - 仮URL（ASP未承認）ではCVタグを誤発火させず OutboundInfoClick に分離
 */
(function () {
  const META = {
    jpreturns: {
      img: "img/v3_banner_jpreturns.jpg",
      red: "年収500万円以上の方必見！",
      desc: "超都心・駅近の厳選物件で入居率99.98%※を実現！WEB面談2万円・対面最大5万円相当※",
      costMark: "◎", costVal: "10万円〜", costSub: "仲介料0円",
      occMark: "◎", occVal: "99.98%※", occSub: "26年3月末",
      featMark: "◎", featVal: "最大5万円※", featSub: "管理〜売却一貫",
      micro: "入居率99.98%※・仲介手数料0円",
      points: [
        "年収500万円以上の会社員・公務員・医師・士業の方",
        "初回無料面談でデジタルギフト最大50,000円相当※",
        "東京23区の超都心×駅近で入居率99.98%※の高水準"
      ],
      btnText: "JPリターンズの公式サイトへ ▶"
    },
    renosy: {
      img: "img/v3_banner_renosy.jpg",
      red: "AI選定×専用アプリで手間いらず！",
      desc: "頭金10万円〜始められ、毎月の収支確認や確定申告書類もスマホアプリで一括管理できる！",
      costMark: "◎", costVal: "10万円〜", costSub: "月1万円台〜",
      occMark: "◎", occVal: "99.6%※", occSub: "25年10月末",
      featMark: "◎", featVal: "アプリ管理", featSub: "上場グループ",
      micro: "AI選定×専用アプリでほったらかし管理",
      points: [
        "スマホアプリで手軽に月次収支・確定申告書類を管理",
        "AIのデータ査定で都市部の築浅中古マンションを厳選",
        "オンライン相談で自宅から手軽にシミュレーション比較"
      ],
      btnText: "RENOSYの公式ページへ ▶"
    },
    glm: {
      img: "img/v3_banner_glm.jpg",
      red: "東証プライム上場グループが自社開発！",
      desc: "東京23区の省エネ新築ブランド「アルテシモ」を開発から賃貸管理まで一貫サポート！",
      costMark: "○", costVal: "提携ローン", costSub: "新築1R",
      occMark: "○", occVal: "98%超※", occSub: "14期連続",
      featMark: "◎", featVal: "上場企業", featSub: "開発〜管理一貫",
      micro: "東証プライム上場×東京23区新築",
      points: [
        "東証プライム上場グループの安心感で長期運用",
        "東京23区の自社開発新築マンションを比較できる",
        "中古2社と新築の利回り・価格差を並べて検討可能"
      ],
      btnText: "GLMの公式ページへ ▶"
    },
    figic: {
      img: "img/v3_banner_jpreturns.jpg",
      red: "FPの中立データ分析で失敗リスクを回避！",
      desc: "購入ありきではなく、FPが年収別の収支データと融資条件を中立にオンライン検証！",
      costMark: "◎", costVal: "完全無料", costSub: "FP面談",
      occMark: "◎", occVal: "都心1R", occSub: "データ選定",
      featMark: "◎", featVal: "中立分析", featSub: "オンライン完結",
      micro: "FPによる中立収支シミュレーションが無料",
      points: [
        "FPによる中立データ分析で投資の可否から確認できる",
        "都心ワンルームの融資条件・収支表をオンラインで検証",
        "強引な営業なしで他社提案のセカンドオピニオンにも最適"
      ],
      btnText: "フィジック（FIGIC）の公式ページへ ▶"
    },
    wealthcoach: {
      img: "img/v3_banner_renosy.jpg",
      red: "複数社の不動産投資提案をまとめて一括比較！",
      desc: "1社だけで決めたくない方に！条件に合う複数社の物件と金利条件を横並び比較！",
      costMark: "◎", costVal: "完全無料", costSub: "一括比較",
      occMark: "◎", occVal: "複数社比較", occSub: "中立窓口",
      featMark: "◎", featVal: "金利比較", featSub: "オンライン可",
      micro: "複数社の提案・金利を無料で横並び比較",
      points: [
        "1社の言い値にならず複数社の物件条件をまとめて比較",
        "年収・勤務先に合う提携ローン金利の差がひと目でわかる",
        "相談から比較検討まで完全無料で利用可能"
      ],
      btnText: "ウェルスコーチの公式ページへ ▶"
    },
    jpreturnsDoc: {
      img: "img/v3_banner_jpreturns.jpg",
      red: "まずはスマホで無料資料請求からスタート！",
      desc: "いきなり面談は不安な方に！東京23区駅近・入居率99.98%※の収支事例ガイドを無料送付！",
      costMark: "◎", costVal: "資料0円", costSub: "スマホ請求",
      occMark: "◎", occVal: "99.98%※", occSub: "26年3月末",
      featMark: "◎", featVal: "自宅で確認", featSub: "初心者向け",
      micro: "スマホ60秒・まずは無料ガイドで仕組みを確認",
      points: [
        "いきなり個別面談せず自宅でじっくり仕組みを学べる",
        "東京23区駅近・入居率99.98%※の具体的な収支事例を収録",
        "資料請求は完全無料・スキマ時間に確認OK"
      ],
      btnText: "JPリターンズの無料資料を取り寄せる ▶"
    },
    landnet: {
      img: "img/v3_banner_glm.jpg",
      red: "東証スタンダード上場×直接仕入の豊富データ！",
      desc: "年収800万円超の方向けに、直接仕入の中古マンション収支を個別設計で提案！",
      costMark: "◎", costVal: "個別設計", costSub: "直接仕入",
      occMark: "◎", occVal: "98%超※", occSub: "上場企業",
      featMark: "◎", featVal: "高年収向け", featSub: "データ豊富",
      micro: "東証スタンダード上場・中古直接仕入の個別相談",
      points: [
        "東証スタンダード上場企業の透明性と豊富な取引データ",
        "直接仕入ならではの物件情報と収支シミュレーション",
        "年収800万円超・25〜54歳の方の資産形成に強い"
      ],
      btnText: "ランドネットの無料個別相談へ ▶"
    }
  };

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

  function bindSafeClick(el) {
    el.addEventListener("click", function () {
      if (!window.AssetNaviTracking) return;
      const k = el.getAttribute("data-affiliate");
      const affObj = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates && window.SITE_CONFIG.affiliates[k]) || {};
      window.AssetNaviTracking.emitEvent(affObj.isPlaceholderUrl ? "OutboundInfoClick" : "AffiliateClick", {
        abVariant: window.AssetNaviTracking.getActiveVariant() || "default",
        affiliate: k,
        placement: el.getAttribute("data-placement") || "ranking"
      });
    });
  }

  function getImgPrefix() {
    // /invest/a/ 配下から呼ばれても画像パスが壊れないよう既存<img>から接頭辞を取得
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
      const isPlaceholder = Boolean(aff.isPlaceholderUrl);
      const href = isPlaceholder
        ? `#card-${key}`
        : (trk ? trk.buildTrackedAffiliateUrl(key, placement) : (aff.url || "#"));
      const linkAttrs = isPlaceholder
        ? `href="${href}"`
        : `href="${href}" data-affiliate="${key}" data-placement="${placement}" target="_blank" rel="noopener noreferrer nofollow sponsored"`;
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
          <span class="quick-arrow">▶</span>
        </a>
      `;
    }).join("");
    wrap.querySelectorAll("a[data-affiliate]").forEach(bindSafeClick);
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
      const href = trk ? trk.buildTrackedAffiliateUrl(key, placement) : (aff.url || "#");
      return `
        <tr class="${rank === 1 ? "is-rank1" : ""}">
          <td class="cmp-co-col">
            <span class="crown crown-${rank}">${rank}</span>
            <a href="${href}" data-affiliate="${key}" data-placement="${placement}" target="_blank" rel="noopener noreferrer nofollow sponsored">
              <img class="cmp-thumb" src="${prefix}${m.img}" alt="${aff.shortName}" width="192" height="88">
              <span class="cmp-co-link">${aff.shortName || aff.name}</span>
            </a>
          </td>
          <td>
            <span class="${m.costMark === "◎" ? "mark-double" : "mark-single"}">${m.costMark}</span>
            <span class="cmp-val">${m.costVal}</span>
            <span class="cmp-sub">${m.costSub}</span>
          </td>
          <td>
            <span class="${m.occMark === "◎" ? "mark-double" : "mark-single"}">${m.occMark}</span>
            <span class="cmp-val">${m.occVal}</span>
            <span class="cmp-sub">${m.occSub}</span>
          </td>
          <td>
            <span class="${m.featMark === "◎" ? "mark-double" : "mark-single"}">${m.featMark}</span>
            <span class="cmp-val">${m.featVal}</span>
            <span class="cmp-sub">${m.featSub}</span>
          </td>
        </tr>
      `;
    }).join("");
    tbody.querySelectorAll("a[data-affiliate]").forEach(bindSafeClick);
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
    const href = trk ? trk.buildTrackedAffiliateUrl(key, placement) : (aff.url || "#");

    panel.innerHTML = `
      <div class="folder-co-name">${aff.name}</div>
      <div class="offer-banner">
        <a href="${href}" data-affiliate="${key}" data-placement="${placement}" target="_blank" rel="noopener noreferrer nofollow sponsored">
          <img src="${prefix}${m.img}" alt="${aff.name}" width="780" height="360">
        </a>
      </div>
      <div class="rec-box" style="margin-top:20px;margin-bottom:16px;">
        <span class="rec-badge">こんな方におすすめ！</span>
        <ul class="rec-list">
          ${m.points.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>
      <div class="cta-wrap">
        <span class="cta-micro-pill">${m.micro}</span>
        <a class="cta-btn-orange" href="${href}" data-affiliate="${key}" data-placement="${placement}" target="_blank" rel="noopener noreferrer nofollow sponsored">${m.btnText}</a>
      </div>
    `;
    panel.querySelectorAll("a[data-affiliate]").forEach(bindSafeClick);

    document.querySelectorAll(".folder-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-ftab") === key);
    });
  }

  function syncCardsAndSticky() {
    const keys = getOrderedKeys();
    const firstKey = keys[0];
    const affMap = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    const trk = window.AssetNaviTracking;
    const m = META[firstKey] || META.jpreturns;
    const aff = affMap[firstKey] || affMap.jpreturns;

    const ranking = document.getElementById("ranking");
    if (ranking) {
      [...ranking.querySelectorAll(".offer-box")].forEach((card, idx) => {
        card.classList.toggle("is-featured-card", idx === 0);
        const cr = card.querySelector(".offer-co-title .crown");
        if (cr) {
          cr.className = `crown crown-${idx + 1}`;
          cr.textContent = String(idx + 1);
        }
      });
    }

    const micro = document.getElementById("float-micro");
    const btn = document.getElementById("floating-cta-btn");
    if (micro) micro.textContent = m.micro;
    if (btn && trk) {
      btn.setAttribute("data-affiliate", firstKey);
      btn.setAttribute("href", trk.buildTrackedAffiliateUrl(firstKey, "sticky"));
      btn.textContent = m.btnText;
    }

    // 追従バーはFV比較一覧を通過後に表示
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
