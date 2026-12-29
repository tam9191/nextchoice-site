/**
 * 1画面完結30秒チャット診断ロジック
 * 1通目から自然な1.1秒入力中表示→15〜28字短文吹き出し→3タップ即結果
 */
(function () {
  const MODELS = {
    "500_699": {
      eligible: true,
      incomeLabel: "年収500万〜699万円",
      loanRange: "3,500万〜4,800万円",
      taxSavingMan: 12,
      taxDetail: "課税所得300万・赤字60万×税率20%",
      primaryKey: "renosy",
      secondaryKey: "glm"
    },
    "700_999": {
      eligible: true,
      incomeLabel: "年収700万〜999万円",
      loanRange: "5,000万〜6,500万円",
      taxSavingMan: 24,
      taxDetail: "課税所得450万・赤字80万×税率30%",
      primaryKey: "renosy",
      secondaryKey: "jpreturns"
    },
    "1000_plus": {
      eligible: true,
      incomeLabel: "年収1,000万円以上",
      loanRange: "7,000万〜1億円超",
      taxSavingMan: 33,
      taxDetail: "課税所得800万・赤字100万×税率33%",
      primaryKey: "jpreturns",
      secondaryKey: "renosy"
    },
    "under_500": {
      eligible: false,
      incomeLabel: "年収500万円未満"
    }
  };

  const QUESTIONS = [
    {
      key: "income",
      prompt: "昨年の個人ご年収を教えてください。",
      singleCol: false,
      options: [
        { val: "500_699", label: "500万〜699万円" },
        { val: "700_999", label: "700万〜999万円" },
        { val: "1000_plus", label: "1,000万円以上" },
        { val: "under_500", label: "500万円未満" }
      ]
    },
    {
      key: "job",
      prompt: "現在のご職業を教えてください。",
      singleCol: false,
      options: [
        { val: "listed", label: "会社員（上場・大手）" },
        { val: "regular", label: "会社員（一般正社員）" },
        { val: "public_pro", label: "公務員・医師・士業" },
        { val: "self_other", label: "自営業・その他" }
      ]
    },
    {
      key: "goal",
      prompt: "一番気になる目的を教えてください。",
      singleCol: true,
      options: [
        { val: "pension", label: "将来の私的年金・家賃収入" },
        { val: "tax", label: "税金負担軽減の仕組み確認" },
        { val: "neutral", label: "まずはリスクと相場を中立に確認" }
      ]
    }
  ];

  const stream = document.getElementById("chat-stream");
  const stepPill = document.getElementById("chat-step-pill");
  const progressBar = document.getElementById("chat-progress-bar");
  const state = { income: null, job: null, goal: null };

  function updateProgress(answeredCount) {
    const left = Math.max(0, 3 - answeredCount);
    if (stepPill) stepPill.textContent = left > 0 ? `あと${left}問` : "診断完了";
    if (progressBar) progressBar.style.width = `${answeredCount === 0 ? 12 : Math.round((answeredCount / 3) * 100)}%`;
  }

  let userInteracted = false;

  function scrollBottom() {
    if (!userInteracted || !stream || !stream.lastElementChild) return;
    stream.lastElementChild.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function createBotRow(innerHtml) {
    const row = document.createElement("div");
    row.className = "msg-row is-bot";
    row.innerHTML = `
      <div class="bot-avatar"><img src="img/avatar-mansion.jpg" alt="" width="42" height="42"></div>
      <div class="bubble">${innerHtml}</div>
    `;
    return row;
  }

  function appendBotWithTyping(text, delayMs) {
    return new Promise((resolve) => {
      const typingRow = createBotRow('<span class="typing-dots" aria-label="入力中"><i></i><i></i><i></i></span>');
      stream.appendChild(typingRow);
      scrollBottom();
      setTimeout(() => {
        typingRow.querySelector(".bubble").textContent = text;
        scrollBottom();
        resolve();
      }, delayMs);
    });
  }

  function appendUserBubble(text) {
    userInteracted = true;
    const row = document.createElement("div");
    row.className = "msg-row is-user";
    row.innerHTML = `<div class="bubble"></div>`;
    row.querySelector(".bubble").textContent = text;
    stream.appendChild(row);
    scrollBottom();
  }

  function renderChoices(stepIdx) {
    const q = QUESTIONS[stepIdx];
    const grid = document.createElement("div");
    grid.className = q.singleCol ? "choice-grid is-single" : "choice-grid";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn";
      btn.textContent = opt.label;
      btn.addEventListener("click", async () => {
        // 多重押下防止
        grid.querySelectorAll("button").forEach((b) => (b.disabled = true));
        grid.remove();

        if (stepIdx === 0 && window.AssetNaviTracking) {
          window.AssetNaviTracking.emitEvent("DiagnosisStart", { surface: "chat_lp" });
        }

        state[q.key] = opt.val;
        appendUserBubble(opt.label);
        updateProgress(stepIdx + 1);

        if (stepIdx + 1 < QUESTIONS.length) {
          await appendBotWithTyping(QUESTIONS[stepIdx + 1].prompt, 1100);
          renderChoices(stepIdx + 1);
        } else {
          await appendBotWithTyping("ありがとうございます！条件に合う結果が出ました。", 1100);
          renderResult();
        }
      });
      grid.appendChild(btn);
    });

    stream.appendChild(grid);
    scrollBottom();
  }

  function renderResult() {
    const model = MODELS[state.income];
    const isEligible = Boolean(model && model.eligible && state.job !== "self_other");

    if (window.AssetNaviTracking) {
      window.AssetNaviTracking.emitEvent("DiagnosisComplete", {
        surface: "chat_lp",
        income: state.income,
        job: state.job,
        goal: state.goal,
        eligible: isEligible
      });
    }

    const wrap = document.createElement("div");
    if (!isEligible) {
      wrap.className = "result-card is-warn";
      wrap.innerHTML = `
        <span class="result-badge">対象基準のご案内</span>
        <h2 class="result-title">現在の条件は無料面談の審査基準に当てはまらない可能性があります</h2>
        <p class="result-subnote">
          主要会社の提携ローンおよび無料面談は、原則「個人年収500万円以上の会社員・公務員・医師・士業など」が対象となります。まずは仕組みとリスクを漫画ガイドでご確認ください。
        </p>
        <a href="index.html#risk-section" class="chat-cta is-navy" style="margin-top:12px;">漫画で仕組みとリスクを見る</a>
        <button type="button" class="retry-btn" id="chat-retry">もう一度選び直す</button>
      `;
    } else {
      const affs = (window.SITE_CONFIG && window.SITE_CONFIG.affiliates) || {};
      let firstKey = model.primaryKey;
      let secondKey = model.secondaryKey;
      if (state.goal === "tax" && state.income === "700_999") {
        firstKey = "jpreturns";
        secondKey = "renosy";
      }
      // ?v=a〜g 指定時はチャット診断結果の相性1位もバリアント案件へ完全連動させる
      if (window.AssetNaviTracking && typeof window.AssetNaviTracking.getVariantPrimaryKey === "function") {
        const vPrimary = window.AssetNaviTracking.getVariantPrimaryKey();
        if (vPrimary && affs[vPrimary]) {
          const res = window.AssetNaviTracking.getResolvedAffiliate(vPrimary, "chat_primary");
          if (res && res.key) {
            if (secondKey === res.key) secondKey = firstKey;
            firstKey = res.key;
            if (secondKey === firstKey) {
              secondKey = firstKey === "jpreturns" ? "renosy" : "jpreturns";
            }
          }
        }
      }
      const first = affs[firstKey] || affs.renosy;
      const second = affs[secondKey] || (firstKey === "jpreturns" ? affs.renosy : affs.jpreturns);

      wrap.className = "result-card";
      wrap.innerHTML = `
        <span class="result-badge">対象目安クリア｜2社比較がおすすめ</span>
        <h2 class="result-title">${model.incomeLabel}の目安と相性ベスト2社</h2>
        <div class="result-nums">
          <div class="rnum"><span>想定借入目安</span><strong>${model.loanRange}</strong></div>
          <div class="rnum"><span>初年度税軽減例</span><strong>約${model.taxSavingMan}万円</strong></div>
        </div>
        <div class="reco-block">
          <span class="reco-rank">相性1位</span>
          <div class="reco-name">${first.name}</div>
          <a class="chat-cta" data-affiliate="${first.id}" data-placement="chat_primary" href="#">
            ${first.shortName}の無料オンライン面談を見る
          </a>
        </div>
        <div class="reco-block">
          <span class="reco-rank is-sub">比較用2位</span>
          <div class="reco-name">${second.name}</div>
          <a class="chat-cta is-blue" data-affiliate="${second.id}" data-placement="chat_secondary" href="#">
            ${second.shortName}の無料相談・資料を見る
          </a>
        </div>
        <p class="result-subnote">
          ※${model.taxDetail}のモデル試算（復興特別所得税省略）。実際の融資額・税額は条件により変動し、将来の収益や節税を保証するものではありません。
        </p>
        <button type="button" class="retry-btn" id="chat-retry">条件を変えてやり直す</button>
      `;
    }

    stream.appendChild(wrap);
    if (window.AssetNaviTracking) {
      window.AssetNaviTracking.decorateAffiliateLinks();
    }
    const retry = wrap.querySelector("#chat-retry");
    if (retry) {
      retry.addEventListener("click", startChat);
    }
    scrollBottom();
  }

  async function startChat() {
    state.income = null;
    state.job = null;
    state.goal = null;
    stream.innerHTML = "";
    updateProgress(0);
    await appendBotWithTyping("はじめに、30秒の質問をさせてください。", 1100);
    await appendBotWithTyping(QUESTIONS[0].prompt, 650);
    renderChoices(0);
  }

  document.addEventListener("DOMContentLoaded", startChat);
})();
