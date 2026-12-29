/**
 * マンション投資ちゃん
 * 3問シミュレーションおよびUI制御（全計算は1円単位で整合検証済み）
 */
(function () {
  // 年収帯別シミュレーション定数（所得税速算表のブラケット跨ぎが発生しないモデル課税所得を設定）
  // 500_699: 課税所得300万 - 赤字60万 = 240万（全額195万超〜330万以下の10%帯） -> 60 * 20% = 12万円
  // 700_999: 課税所得450万 - 赤字80万 = 370万（全額330万超〜695万以下の20%帯） -> 80 * 30% = 24万円
  // 1000_plus: 課税所得800万 - 赤字100万 = 700万（全額695万超〜900万以下の23%帯） -> 100 * 33% = 33万円
  const SIM_MODELS = {
    "500_699": {
      eligible: true,
      incomeLabel: "年収500万〜699万円",
      modelIncomeMan: 600,
      taxableIncomeMan: 300,
      incomeTaxRatePct: 10,
      residentTaxRatePct: 10,
      totalTaxRatePct: 20,
      initialDeficitMan: 60,
      taxSavingMan: 12,
      loanRangeText: "3,500万〜4,800万円",
      monthlyOutlayText: "月1万円前後〜",
      monthlyOutlaySub: "都心区分1戸からの堅実運用目安",
      primaryKey: "renosy",
      secondaryKey: "glm",
      advice:
        "年収500万〜699万円の会社員・公務員の方は、都心の中古・新築区分マンション1戸から無理なくスタートするケースが王道です。まずは提携金融機関の金利条件を2社で比較し、月々の手出しを抑えた収支表を並べて確認するのが鉄則です。"
    },
    "700_999": {
      eligible: true,
      incomeLabel: "年収700万〜999万円",
      modelIncomeMan: 800,
      taxableIncomeMan: 450,
      incomeTaxRatePct: 20,
      residentTaxRatePct: 10,
      totalTaxRatePct: 30,
      initialDeficitMan: 80,
      taxSavingMan: 24,
      loanRangeText: "5,000万〜6,500万円",
      monthlyOutlayText: "月1万円前後〜",
      monthlyOutlaySub: "条件次第で複数戸比較も視野",
      primaryKey: "renosy",
      secondaryKey: "jpreturns",
      advice:
        "課税所得の税率帯が上がる年収700万〜999万円層は、主要会社の融資条件を比較しやすいゾーンです。AI物件選定のRENOSYと、超都心駅近・専属コンサルのJPリターンズの2社を聞き比べると違いが明確になります。"
    },
    "1000_plus": {
      eligible: true,
      incomeLabel: "年収1,000万円以上",
      modelIncomeMan: 1200,
      taxableIncomeMan: 800,
      incomeTaxRatePct: 23,
      residentTaxRatePct: 10,
      totalTaxRatePct: 33,
      initialDeficitMan: 100,
      taxSavingMan: 33,
      loanRangeText: "7,000万〜1億円超",
      monthlyOutlayText: "複数戸設計も視野",
      monthlyOutlaySub: "優遇金利を活かした長期運用目安",
      primaryKey: "jpreturns",
      secondaryKey: "renosy",
      advice:
        "所得税と住民税の負担が重くなる年収1,000万円以上の層は、金融機関の優遇金利を引き出しやすいのが強みです。高年収向けの専属コンサルに強いJPリターンズと、データ管理に優れたRENOSYで融資条件と物件単価を比較するのがおすすめです。"
    },
    "under_500": {
      eligible: false,
      incomeLabel: "年収500万円未満"
    }
  };

  // 金利差ビフォーアフター定数（借入2,500万円・35年＝420回・元利均等返済）
  const LOAN_COMPARE = {
    principalYen: 25000000,
    years: 35,
    months: 420,
    highRatePct: 2.0,
    lowRatePct: 1.6,
    highMonthlyYen: 82816,
    lowMonthlyYen: 77777,
    highTotalYen: 34782720,
    lowTotalYen: 32666340,
    diffMonthlyYen: 5039,
    diffTotalYen: 2116380
  };

  // 1戸あたり月額収支モデル定数（借入2,500万円・年利1.6%・35年返済例）
  // 85,000 - 77,777 - 12,000 - 3,500 = -8,277円
  const MONTHLY_CASHFLOW = {
    rentIncomeYen: 85000,
    loanPaymentYen: 77777,
    buildingFeeYen: 12000,
    agencyFeeYen: 3500,
    netMonthlyYen: -8277
  };

  window.AssetNaviModels = { SIM_MODELS, LOAN_COMPARE, MONTHLY_CASHFLOW };

  const state = {
    income: null,
    job: null,
    goal: null,
    started: false,
    completed: false,
    eligible: null
  };

  function el(id) {
    return document.getElementById(id);
  }

  function updateStepProgress() {
    const answered = [state.income, state.job, state.goal].filter(Boolean).length;
    const bar = el("sim-progress-fill");
    const txt = el("sim-progress-text");
    if (bar) bar.style.width = `${Math.round((answered / 3) * 100)}%`;
    if (txt) txt.textContent = answered < 3 ? `あと${3 - answered}問で試算結果が出ます（30秒）` : "試算結果を表示しました";
  }

  function updateFloatingBarState() {
    const bar = el("floating-cta");
    const label = el("floating-cta-label");
    const btn = el("floating-cta-btn");
    const hero = el("hero-section");
    const sim = el("simulator");
    if (!bar || !hero) return;

    const heroRect = hero.getBoundingClientRect();
    const simRect = sim ? sim.getBoundingClientRect() : null;
    const isInSim = simRect ? (simRect.top < window.innerHeight * 0.85 && simRect.bottom > 120) : false;

    // 対象外判定後、またはシミュレーション表示中・FV表示中は邪魔にならないよう非表示
    if (heroRect.bottom >= 0 || isInSim || (state.completed && state.eligible === false)) {
      bar.classList.remove("is-visible");
      return;
    }

    if (state.completed && state.eligible === true && label && btn) {
      label.innerHTML = "試算完了｜条件に合う<br>大手3社を比較する";
      btn.textContent = "おすすめ3社を見る";
      btn.setAttribute("href", "#ranking");
    }
    bar.classList.add("is-visible");
  }

  function renderResult() {
    const box = el("sim-result");
    if (!box || !state.income || !state.job || !state.goal) return;

    const model = SIM_MODELS[state.income];
    const isEligibleJob = state.job !== "self_other";
    const isEligible = Boolean(model && model.eligible && isEligibleJob);

    state.completed = true;
    state.eligible = isEligible;

    if (window.AssetNaviTracking) {
      window.AssetNaviTracking.emitEvent("DiagnosisComplete", {
        income: state.income,
        job: state.job,
        goal: state.goal,
        eligible: isEligible
      });
    }

    if (!isEligible) {
      box.innerHTML = `
        <div class="sim-ineligible-card">
          <div class="sim-badge-warn">事前にご確認ください（融資・面談の一般基準）</div>
          <h3 class="sim-result-title">現在の条件では、主要会社の無料面談基準に当てはまらない可能性があります</h3>
          <p class="sim-result-text">
            都心マンション投資の提携ローンおよび主要会社の無料面談は、原則として<strong>「昨年の個人年収500万円以上の会社員・公務員・医師・士業など」</strong>が審査基準となっています。
          </p>
          <p class="sim-result-text">
            基準に満たない状態で申し込むと融資審査や面談対象外となるケースが多いため、まずは下の「始める前に押さえておきたい4つのリスクと基礎知識」をご参考ください。
          </p>
          <a href="#risk-section" class="btn-secondary-scroll">不動産投資のリスクと基礎知識を読む</a>
        </div>
      `;
      box.hidden = false;
      updateFloatingBarState();
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    const affs = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
    let firstKey = model.primaryKey;
    let secondKey = model.secondaryKey;

    if (state.goal === "tax" && state.income === "700_999") {
      firstKey = "jpreturns";
      secondKey = "renosy";
    }
    // ?v=a〜g 指定時は診断結果の相性1位をバリアント案件へ昇格し、社名・ボタン文言・URLを完全一致させる
    if (window.AssetNaviTracking && typeof window.AssetNaviTracking.getVariantPrimaryKey === "function") {
      const vPrimary = window.AssetNaviTracking.getVariantPrimaryKey();
      if (vPrimary && affs[vPrimary]) {
        const res = window.AssetNaviTracking.getResolvedAffiliate(vPrimary, "sim_primary");
        if (res && res.key) {
          if (secondKey === res.key) secondKey = firstKey;
          firstKey = res.key;
        }
      }
    }
    const first = affs[firstKey] || affs.renosy;
    const second = affs[secondKey] || (firstKey === "jpreturns" ? affs.renosy : affs.jpreturns);

    const goalNoteMap = {
      pension: "将来の私的年金・家賃収入づくりを重視する方",
      tax: "所得税・住民税の負担軽減の仕組みも確認したい方",
      neutral: "まずはメリットとリスクを中立に把握したい方"
    };

    box.innerHTML = `
      <div class="sim-eligible-card">
        <div class="sim-badge-ok">無料面談・提携ローンの対象目安クリア</div>
        <h3 class="sim-result-title">${model.incomeLabel}（${goalNoteMap[state.goal]}）の目安</h3>
        <div class="sim-metrics-grid">
          <div class="sim-metric">
            <span class="sim-metric-label">想定借入余力の目安</span>
            <strong class="sim-metric-value">${model.loanRangeText}</strong>
            <span class="sim-metric-sub">属性・既存借入により変動</span>
          </div>
          <div class="sim-metric">
            <span class="sim-metric-label">初年度税負担軽減イメージ</span>
            <strong class="sim-metric-value">約${model.taxSavingMan}万円</strong>
            <span class="sim-metric-sub">赤字${model.initialDeficitMan}万円×税率${model.totalTaxRatePct}%（所得税${model.incomeTaxRatePct}%＋住民税${model.residentTaxRatePct}%）</span>
          </div>
          <div class="sim-metric">
            <span class="sim-metric-label">毎月の手出し目安</span>
            <strong class="sim-metric-value">${model.monthlyOutlayText}</strong>
            <span class="sim-metric-sub">${model.monthlyOutlaySub}</span>
          </div>
        </div>
        <p class="sim-result-text">${model.advice}</p>
        <p class="sim-disclaimer">
          ※上記はモデル年収（${model.modelIncomeMan}万円・課税所得${model.taxableIncomeMan}万円前後・復興特別所得税は簡略化のため省略）で初年度に不動産所得が${model.initialDeficitMan}万円の赤字となった場合の概算例です。実際の融資額・税額・収支は物件条件や個人の控除状況により変動し、将来の利益や節税効果を保証するものではありません。
        </p>
        <div class="sim-reco-box">
          <div class="sim-reco-head">あなたの条件に合うおすすめ2社（2社聞き比べが鉄則）</div>
          <div class="sim-reco-list">
            <div class="sim-reco-item">
              <div class="sim-reco-rank">相性1位</div>
              <div class="sim-reco-name">${first.name}</div>
              <div class="sim-reco-cond">対象目安：${first.targetIncome}</div>
              <a class="cta-btn cta-btn-green" data-affiliate="${first.id}" data-placement="sim_primary" href="#">
                ${first.ctaText}
              </a>
            </div>
            <div class="sim-reco-item">
              <div class="sim-reco-rank sim-reco-rank-sub">比較用2位</div>
              <div class="sim-reco-name">${second.name}</div>
              <div class="sim-reco-cond">対象目安：${second.targetIncome}</div>
              <a class="cta-btn cta-btn-blue" data-affiliate="${second.id}" data-placement="sim_secondary" href="#">
                ${second.ctaText}
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    box.hidden = false;
    if (window.AssetNaviTracking) {
      window.AssetNaviTracking.decorateAffiliateLinks();
    }
    updateFloatingBarState();
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function initSimulator() {
    document.querySelectorAll(".sim-choice").forEach((btn) => {
      btn.addEventListener("click", function () {
        const q = btn.getAttribute("data-q");
        const val = btn.getAttribute("data-val");
        if (!state.started) {
          state.started = true;
          if (window.AssetNaviTracking) {
            window.AssetNaviTracking.emitEvent("DiagnosisStart", { firstQuestion: q });
          }
        }
        state[q] = val;

        document.querySelectorAll(`.sim-choice[data-q="${q}"]`).forEach((b) => {
          b.classList.toggle("is-selected", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });

        updateStepProgress();

        if (q === "income" && !state.job) {
          const q2 = el("sim-q2");
          if (q2) q2.scrollIntoView({ behavior: "smooth", block: "center" });
        } else if (q === "job" && !state.goal) {
          const q3 = el("sim-q3");
          if (q3) q3.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        if (state.income && state.job && state.goal) {
          renderResult();
        }
      });
    });
  }

  function initFaq() {
    document.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", function () {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const nextExpanded = !expanded;
        btn.setAttribute("aria-expanded", nextExpanded ? "true" : "false");
        const icon = btn.querySelector(".faq-icon");
        if (icon) icon.textContent = nextExpanded ? "－" : "＋";
        const answer = btn.nextElementSibling;
        if (answer) answer.hidden = !nextExpanded;
      });
    });
  }

  function initFloatingCta() {
    window.addEventListener("scroll", updateFloatingBarState, { passive: true });
    updateFloatingBarState();
  }

  function initExitModal() {
    const modal = el("exit-modal");
    const closeBtn = el("exit-modal-close");
    const modalCta = el("exit-modal-cta");
    if (!modal || !closeBtn) return;

    let shown = false;
    let lastFocused = null;

    function openModal() {
      if (shown) return;
      shown = true;
      lastFocused = document.activeElement;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    closeBtn.addEventListener("click", closeModal);
    if (modalCta) {
      modalCta.addEventListener("click", closeModal);
    }
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });

    document.addEventListener("mouseleave", function (e) {
      if (e.clientY <= 4 && window.scrollY > 500) {
        openModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initSimulator();
    initFaq();
    initFloatingCta();
    initExitModal();
    updateStepProgress();
  });
})();
