/**
 * マンション投資ちゃん LP-1（検索PPC向け・ランキング比較型）インタラクション制御
 * - 3タブ切替比較表（総合比較／入居率・実績／対象・サポート）
 * - 30秒 相談対象＆相性2社チェック（第一候補1社＋比較用1社・節税断定なし）
 * - バリアントA〜G完全連動（未承認フォールバック時も社名・強み・URLを完全統一）
 * - FV比較表通過後のみ追従CTA表示
 */
(function () {
  const TAB_DATA = {
    jpreturns: {
      overall: { main: "超都心駅近×専属", sub: "23区・仲介料0円" },
      track: { main: "入居率 99.98%", sub: "2026年3月末（公表）" },
      support: { main: "年収500〜700万目安", sub: "管理〜売却を一貫対応" }
    },
    renosy: {
      overall: { main: "AIアプリ管理", sub: "収支・書類を自動管理" },
      track: { main: "入居率 99.6%", sub: "2025年10月（中古）" },
      support: { main: "年収500万円〜目安", sub: "オンライン・主要都市" }
    },
    glm: {
      overall: { main: "プライム上場×新築", sub: "東京23区・省エネ新築" },
      track: { main: "14期連続 98%超", sub: "公式IR（年間平均）" },
      support: { main: "年収500万円〜目安", sub: "開発〜賃貸管理一貫" }
    },
    figic: {
      overall: { main: "FP中立分析×1R相談", sub: "購入ありきでない収支検証" },
      track: { main: "FPオンライン面談", sub: "データドリブン投資判断" },
      support: { main: "年収500万円〜目安", sub: "中立シミュレーション確認" }
    },
    wealthcoach: {
      overall: { main: "複数社の条件を一括比較", sub: "金利・物件条件を横並び確認" },
      track: { main: "提携複数社を比較", sub: "1社即決を避けたい方向け" },
      support: { main: "年収500万円〜目安", sub: "完全無料・オンライン相談" }
    },
    jpreturnsDoc: {
      overall: { main: "まずスマホで無料資料", sub: "都心駅近の収支事例を確認" },
      track: { main: "入居率 99.98%", sub: "2026年3月末時点（公式公表）" },
      support: { main: "年収500万円〜目安", sub: "自宅でじっくり読んで比較" }
    },
    landnet: {
      overall: { main: "東証上場×直接仕入", sub: "高年収層向けの中古物件データ" },
      track: { main: "入居率 98%超", sub: "公式公表実績" },
      support: { main: "年収800万円超目安", sub: "25〜54歳・上場企業・公務員等" }
    }
  };

  function getOrderedTop3() {
    const trk = window.AssetNaviTracking;
    const base = ["jpreturns", "renosy", "glm"];
    if (!trk) return base;
    const primaryKey = trk.getVariantPrimaryKey();
    if (!primaryKey) return base;
    const resolved = trk.getResolvedAffiliate(primaryKey, "primary");
    const realKey = (resolved && resolved.key) || "jpreturns";
    const list = [realKey];
    base.forEach((k) => {
      if (list.indexOf(k) === -1 && list.length < 3) list.push(k);
    });
    return list;
  }

  let currentTab = "overall";

  function renderCompareTable(tabKey) {
    currentTab = tabKey || "overall";
    const tbody = document.getElementById("invest-compare-tbody");
    const affMap = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    const trk = window.AssetNaviTracking;
    if (!tbody) return;

    const top3 = getOrderedTop3();
    tbody.innerHTML = top3.map((key, idx) => {
      const aff = affMap[key];
      if (!aff) return "";
      const isFeatured = idx === 0;
      const cell = (TAB_DATA[key] && TAB_DATA[key][currentTab]) || { main: aff.compareStrength || "オンライン相談", sub: aff.compareIncome || "年収500万円〜" };
      const href = trk ? trk.buildTrackedAffiliateUrl(key, isFeatured ? "hero" : `table_${key}`) : (aff.url || "#");
      const badgeHtml = isFeatured
        ? `<span class="fv-badge is-pr">PR・注目</span>`
        : `<span class="fv-badge is-sub">比較候補${idx + 1}</span>`;
      const btnCls = isFeatured ? "tbl-btn tbl-btn-primary" : "tbl-btn tbl-btn-outline";
      const btnLabel = isFeatured ? "無料相談を<br>確認する" : "詳細・条件<br>を見る";
      const placement = isFeatured ? "hero" : `table_${key}`;
      return `
        <tr class="fv-row${isFeatured ? " is-featured" : ""}">
          <td>
            ${badgeHtml}
            <strong class="fv-co-name">${aff.shortName || aff.name}</strong>
          </td>
          <td>
            <span class="fv-metric-main">${cell.main}</span>
            <span class="fv-metric-sub">${cell.sub}</span>
          </td>
          <td>
            <a class="${btnCls}" href="${href}" data-affiliate="${key}" data-placement="${placement}" target="_blank" rel="noopener noreferrer nofollow sponsored">${btnLabel}</a>
          </td>
        </tr>
      `;
    }).join("");

    // タブ状態反映
    document.querySelectorAll(".compare-tab").forEach((btn) => {
      const active = btn.getAttribute("data-tab") === currentTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    // クリック計測バインド（仮URLはCV発火させずOutboundInfoClickに分離）
    tbody.querySelectorAll("a[data-affiliate]").forEach((a) => {
      a.addEventListener("click", function () {
        if (window.AssetNaviTracking) {
          const k = a.getAttribute("data-affiliate");
          const affObj = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates && window.SITE_CONFIG.affiliates[k]) || {};
          window.AssetNaviTracking.emitEvent(affObj.isPlaceholderUrl ? "OutboundInfoClick" : "AffiliateClick", {
            abVariant: window.AssetNaviTracking.getActiveVariant() || "default",
            affiliate: k,
            placement: a.getAttribute("data-placement")
          });
        }
      });
    });
  }

  function syncFeaturedCardAndSticky() {
    const trk = window.AssetNaviTracking;
    const affMap = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    const top3 = getOrderedTop3();
    const firstKey = top3[0];
    const aff = affMap[firstKey];

    // 詳細カードの並びと見た目（注目枠だけ塗りCTA、他は枠線CTA）を完全統一
    const ranking = document.getElementById("ranking");
    if (ranking) {
      const cards = [...ranking.querySelectorAll(".offer-box")];
      cards.forEach((card, idx) => {
        const isFirst = idx === 0;
        card.classList.toggle("is-featured-card", isFirst);
        const roleEl = card.querySelector(".offer-role");
        if (roleEl) roleEl.textContent = isFirst ? "PR・最注目（収支比較の第一候補）" : `あわせて比較したい候補 ${idx + 1}`;
        const cta = card.querySelector(".offer-cta a.cta-btn");
        if (cta) {
          cta.classList.toggle("cta-btn-green", isFirst);
          cta.classList.toggle("cta-btn-outline", !isFirst);
          cta.classList.toggle("cta-btn-shimmer", isFirst);
        }
      });
    }

    // 追従バー同期
    if (aff && trk) {
      const stickyLabel = document.getElementById("floating-cta-label");
      const stickyBtn = document.getElementById("floating-cta-btn");
      if (stickyLabel) {
        stickyLabel.innerHTML = `<strong>PR・注目｜${aff.shortName || aff.name}</strong>${aff.compareStrength || "都心マンション投資"}・無料収支相談`;
      }
      if (stickyBtn) {
        stickyBtn.setAttribute("data-affiliate", firstKey);
        stickyBtn.setAttribute("href", trk.buildTrackedAffiliateUrl(firstKey, "sticky"));
        stickyBtn.textContent = "無料相談を見る ▶";
      }
    }
  }

  // 30秒 相談対象＆相性2社チェック（節税断定なし・第一候補1社＋比較用1社）
  const simState = { income: null, job: null, goal: null };

  function updateSim() {
    const answered = [simState.income, simState.job, simState.goal].filter(Boolean).length;
    const fill = document.getElementById("sim-progress-fill");
    const txt = document.getElementById("sim-progress-text");
    if (fill) fill.style.width = `${Math.round((answered / 3) * 100)}%`;
    if (txt) txt.textContent = answered < 3 ? `あと${3 - answered}問（約30秒・入力不要）` : "目安を表示しました";

    if (answered < 3) return;
    const box = document.getElementById("sim-result");
    if (!box) return;

    const affMap = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    const trk = window.AssetNaviTracking;
    const eligible = simState.income !== "under_500" && simState.job !== "self_other";

    if (trk) {
      trk.emitEvent("DiagnosisComplete", {
        income: simState.income,
        job: simState.job,
        goal: simState.goal,
        eligible
      });
    }

    if (!eligible) {
      box.innerHTML = `
        <div class="sim-warn-card">
          <h3 class="sim-res-title">事前確認：主要会社の無料面談基準に当てはまらない可能性があります</h3>
          <p class="sim-res-text">都心マンション投資の提携ローン相談は、原則として<strong>「昨年の個人年収500万円以上・勤続2年以上目安の会社員・公務員・医師・士業など」</strong>が対象目安です。条件に満たない場合は、まず下の「向いている人／やめたほうがいい人」と悪化シナリオをご確認ください。</p>
          <a href="#fit-section" class="cta-btn cta-btn-outline">向いている人・リスク基準を確認する</a>
        </div>
      `;
      box.hidden = false;
      return;
    }

    const top3 = getOrderedTop3();
    const firstKey = top3[0];
    const secondKey = simState.goal === "newbuild" ? "glm" : (firstKey === "jpreturns" ? "renosy" : "jpreturns");
    const firstAff = affMap[firstKey];
    const secondAff = affMap[secondKey];

    const pairLabel = secondKey === "glm" ? "中古中心の1社と新築開発の1社" : "超都心駅近型とAI管理型の2社";
    const incomeDesc = simState.income === "1000_plus"
      ? `年収1,000万円以上の高年収帯は、${pairLabel}を並べて提携金融機関の金利・管理条件を見比べやすい相談対象です。`
      : simState.income === "700_999"
        ? `年収700万〜999万円帯は、${pairLabel}を並べて金利・管理費・出口条件を比べやすい相談対象です。`
        : "年収500万〜699万円帯は、都心区分1戸の堅実な収支と悪化時（複合時月約3万円・空室時月約9万円超）の耐性を確認するのが第一歩です。";

    const firstUrl = trk ? trk.buildTrackedAffiliateUrl(firstKey, "sim_primary") : firstAff.url;
    const secondUrl = trk ? trk.buildTrackedAffiliateUrl(secondKey, `sim_sub_${secondKey}`) : secondAff.url;

    box.innerHTML = `
      <span class="sim-res-badge">相談対象の目安：オンライン面談OK</span>
      <h3 class="sim-res-title">まずは「第一候補1社＋比較用1社」で収支表を並べるのがおすすめです</h3>
      <p class="sim-res-text">${incomeDesc} その場で即決せず、金利・家賃10%下落時の手出し・売却出口の3点を比較してください。</p>
      <div class="sim-pick-box sim-pick-primary">
        <div class="sim-pick-label">第一候補（PR・注目）</div>
        <div class="sim-pick-name">${firstAff.name}</div>
        <div class="sim-pick-desc">${firstAff.catchCopy}</div>
        <a class="cta-btn cta-btn-green" href="${firstUrl}" data-affiliate="${firstKey}" data-placement="sim_primary" target="_blank" rel="noopener noreferrer nofollow sponsored">${firstAff.shortName}で無料収支相談する ▶</a>
      </div>
      <div class="sim-pick-box sim-pick-secondary">
        <div class="sim-pick-label">あわせて比べる比較用1社</div>
        <div class="sim-pick-name">${secondAff.name}</div>
        <div class="sim-pick-desc">${secondAff.catchCopy}</div>
        <a class="cta-btn cta-btn-outline" href="${secondUrl}" data-affiliate="${secondKey}" data-placement="sim_sub_${secondKey}" target="_blank" rel="noopener noreferrer nofollow sponsored">${secondAff.shortName}の条件も比較する</a>
      </div>
    `;
    box.hidden = false;
    box.querySelectorAll("a[data-affiliate]").forEach((a) => {
      a.addEventListener("click", function () {
        if (window.AssetNaviTracking) {
          const k = a.getAttribute("data-affiliate");
          const affObj = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates && window.SITE_CONFIG.affiliates[k]) || {};
          window.AssetNaviTracking.emitEvent(affObj.isPlaceholderUrl ? "OutboundInfoClick" : "AffiliateClick", {
            abVariant: window.AssetNaviTracking.getActiveVariant() || "default",
            affiliate: k,
            placement: a.getAttribute("data-placement")
          });
        }
      });
    });
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function bindFloatingVisibility() {
    const bar = document.getElementById("floating-cta");
    const fvCompare = document.getElementById("fv-compare-wrap");
    if (!bar || !fvCompare) return;
    function onScroll() {
      const rect = fvCompare.getBoundingClientRect();
      // FV比較表を通過した後のみ表示（Claude監査指摘準拠）
      bar.classList.toggle("is-visible", rect.bottom < 0);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener("DOMContentLoaded", function () {
    // タブ初期化
    document.querySelectorAll(".compare-tab").forEach((btn) => {
      btn.addEventListener("click", function () {
        renderCompareTable(btn.getAttribute("data-tab"));
      });
    });

    // ad-tags.js の処理直後にテーブル＆カード同期
    renderCompareTable("overall");
    syncFeaturedCardAndSticky();
    bindFloatingVisibility();

    // 30秒チェック選択肢
    document.querySelectorAll(".sim-opt").forEach((btn) => {
      btn.addEventListener("click", function () {
        const q = btn.getAttribute("data-q");
        const val = btn.getAttribute("data-val");
        simState[q] = val;
        document.querySelectorAll(`.sim-opt[data-q="${q}"]`).forEach((b) => b.classList.toggle("is-selected", b === btn));
        updateSim();
      });
    });
  });
})();
