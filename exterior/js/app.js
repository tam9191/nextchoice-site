/**
 * リフォームちゃん（レーンB：外壁塗装 × 太陽光・蓄電池）
 * - 3問・15秒 超軽量補助金＆節約額シミュレーター（全27通り暗算完全一致）
 * - 都道府県別 地域補助金メモ切替＆送客リンク連動（初期HTMLにフォールバック完備）
 * - 自然な1回限り離脱防止モーダル
 */
(function () {
  'use strict';

  // 計算マスタ（すべて整数万円。見出し合計 = 足場節約 + 外壁節約 + 太陽光蓄電池節約 の完全一致を保証）
  var CALC_MASTER = {
    area: {
      tokyo: {
        label: '東京都',
        exteriorGrant: 15,      // 市区町村の遮熱塗装等助成金目安（万円）
        solarSubsidy: 120,      // 東京都クール・ネット東京 蓄電池上限目安（1kWh×10万円・上限120万円）
        areaNote: '東京都は蓄電池の補助制度（1kWhあたり10万円・上限120万円、DR実証参加で上限解除）が全国トップクラスに手厚く、外壁工事と同時検討するご家庭が急増しています。'
      },
      major: {
        label: '関東・東海・関西の都市部',
        exteriorGrant: 15,      // 市区町村の省エネ・遮熱塗装助成金目安（万円）
        solarSubsidy: 55,       // 国（DR蓄電池等）＋自治体上乗せ補助金目安（万円）
        areaNote: '関東・東海・関西の主要自治体では、外壁の遮熱塗装助成金（10〜20万円目安）と国・自治体の蓄電池補助金を併用できるケースが多くあります。'
      },
      other: {
        label: 'その他の地域（全国）',
        exteriorGrant: 10,      // 自治体の住宅リフォーム助成金目安（万円）
        solarSubsidy: 45,       // 国（DR蓄電池等）＋地域補助金目安（万円）
        areaNote: '国の蓄電池導入支援事業や県・市独自の省エネ補助金は全国で活用でき、地元優良社の相見積もりと組み合わせることで初期負担を大きく抑えられます。'
      }
    },
    work: {
      both: {
        label: '外壁塗装 ＋ 太陽光・蓄電池（同時検討）',
        includeExterior: true,
        includeSolar: true,
        scaffoldingSave: 20,    // 足場1回で済む節約額（万円）
        exteriorCompareSave: 25,// 外壁塗装の複数社比較差額（万円）
        solarCompareSave: 35    // 太陽光・蓄電池の複数社比較差額（万円）
      },
      exterior: {
        label: '外壁・屋根塗装のみ',
        includeExterior: true,
        includeSolar: false,
        scaffoldingSave: 0,
        exteriorCompareSave: 25,
        solarCompareSave: 0
      },
      solar: {
        label: '太陽光・蓄電池のみ',
        includeExterior: false,
        includeSolar: true,
        scaffoldingSave: 0,
        exteriorCompareSave: 0,
        solarCompareSave: 35
      }
    },
    bill: {
      low: {
        label: '月1万円未満',
        annualElectricSave: 9   // 年間電気代削減目安（万円）→ 10年で90万円
      },
      mid: {
        label: '月1万〜2万円',
        annualElectricSave: 14  // 年間電気代削減目安（万円）→ 10年で140万円
      },
      high: {
        label: '月2万円以上',
        annualElectricSave: 19  // 年間電気代削減目安（万円）→ 10年で190万円
      }
    }
  };

  function calculateBenefit(areaKey, workKey, billKey) {
    var area = CALC_MASTER.area[areaKey] || CALC_MASTER.area.major;
    var work = CALC_MASTER.work[workKey] || CALC_MASTER.work.both;
    var bill = CALC_MASTER.bill[billKey] || CALC_MASTER.bill.mid;

    var scaffoldingSave = work.scaffoldingSave;
    var exteriorGrant = work.includeExterior ? area.exteriorGrant : 0;
    var exteriorCompare = work.includeExterior ? work.exteriorCompareSave : 0;
    var exteriorTotalSave = exteriorGrant + exteriorCompare;

    var solarSubsidy = work.includeSolar ? area.solarSubsidy : 0;
    var solarCompare = work.includeSolar ? work.solarCompareSave : 0;
    var solarTotalSave = solarSubsidy + solarCompare;

    // 工事・導入時の直接お得額（暗算完全一致）
    var initialTotalSave = scaffoldingSave + exteriorTotalSave + solarTotalSave;

    // 10年間の電気代削減目安（太陽光・蓄電池を含む場合）
    var annualElectricSave = work.includeSolar ? bill.annualElectricSave : 0;
    var tenYearElectricSave = annualElectricSave * 10;

    // 10年トータルメリット（導入時お得額 ＋ 10年電気代削減）
    var grandTotal10Year = initialTotalSave + tenYearElectricSave;

    // もし外壁塗装のみ選択した場合の「同時検討したら追加で得する額」案内用
    var crossAdditionalSave = work.includeSolar
      ? 0
      : 20 + area.solarSubsidy + 35; // 足場20 + 蓄電池補助金 + 比較差額35

    return {
      areaLabel: area.label,
      workLabel: work.label,
      billLabel: bill.label,
      areaNote: area.areaNote,
      includeExterior: work.includeExterior,
      includeSolar: work.includeSolar,
      scaffoldingSave: scaffoldingSave,
      exteriorGrant: exteriorGrant,
      exteriorCompare: exteriorCompare,
      exteriorTotalSave: exteriorTotalSave,
      solarSubsidy: solarSubsidy,
      solarCompare: solarCompare,
      solarTotalSave: solarTotalSave,
      initialTotalSave: initialTotalSave,
      annualElectricSave: annualElectricSave,
      tenYearElectricSave: tenYearElectricSave,
      grandTotal10Year: grandTotal10Year,
      crossAdditionalSave: crossAdditionalSave,
      crossTenYearElectric: bill.annualElectricSave * 10
    };
  }

  // 自動テストからも直接検証できるように公開
  window.LaneBCalculator = {
    MASTER: CALC_MASTER,
    calculate: calculateBenefit
  };

  // 都道府県データ（47都道府県完全網羅・sb-news-home の地域別ボタン導線をTTP）
  var REGION_DATA = {
    kanto: {
      name: '関東',
      prefs: ['東京都', '神奈川県', '埼玉県', '千葉県', '茨城県', '栃木県', '群馬県'],
      note: '東京都は蓄電池補助金が1kWhあたり10万円（上限120万円〜）、神奈川・埼玉・千葉の各市でも遮熱塗装助成金や蓄電池上乗せ補助が充実しています。'
    },
    tokai: {
      name: '東海・北陸・甲信越',
      prefs: ['愛知県', '静岡県', '岐阜県', '三重県', '山梨県', '長野県', '新潟県', '富山県', '石川県', '福井県'],
      note: '愛知・静岡・岐阜・北陸・甲信越では住宅リフォーム助成金や県・市の省エネ蓄電池補助金を実施している自治体が多く、早めの枠確認が有利です。'
    },
    kansai: {
      name: '関西',
      prefs: ['大阪府', '兵庫県', '京都府', '滋賀県', '奈良県', '和歌山県'],
      note: '大阪・兵庫・京都の主要市町村では、遮熱塗装や省エネ設備（太陽光・蓄電池）に対する独自補助制度と国の制度を組み合わせるケースが増えています。'
    },
    tohoku_hokkaido: {
      name: '北海道・東北',
      prefs: ['北海道', '宮城県', '福島県', '岩手県', '青森県', '秋田県', '山形県'],
      note: '雪や寒さによる外壁劣化と冬の暖房電気代が高くなりやすい地域のため、高耐久塗装と蓄電池の同時比較で大きな費用差が出やすいエリアです。'
    },
    chugoku_shikoku: {
      name: '中国・四国',
      prefs: ['広島県', '岡山県', '山口県', '鳥取県', '島根県', '香川県', '愛媛県', '徳島県', '高知県'],
      note: '日照時間が長く太陽光発電の効率が非常に高いエリアです。屋根・外壁のメンテナンスと同時に太陽光を載せて電気代を大幅に減らす方が増えています。'
    },
    kyushu: {
      name: '九州・沖縄',
      prefs: ['福岡県', '熊本県', '鹿児島県', '長崎県', '大分県', '佐賀県', '宮崎県', '沖縄県'],
      note: '台風対策の屋根・外壁補修と、停電時にも電気が使える蓄電池の同時導入ニーズが高いエリアです。複数社の相見積もりで総額差が大きくなります。'
    }
  };

  window.LaneBRegionData = REGION_DATA;

  function initSimulator() {
    var root = document.getElementById('sim-root');
    if (!root) return;

    var state = { area: null, work: null, bill: null };
    var started = false;

    var step1 = document.getElementById('sim-step-1');
    var step2 = document.getElementById('sim-step-2');
    var step3 = document.getElementById('sim-step-3');
    var resultBox = document.getElementById('sim-result');
    var progressFill = document.getElementById('sim-progress-fill');
    var progressText = document.getElementById('sim-progress-text');

    function setProgress(stepNum) {
      var pct = stepNum === 1 ? 33 : stepNum === 2 ? 66 : 100;
      if (progressFill) progressFill.style.width = pct + '%';
      if (progressText) {
        progressText.textContent =
          stepNum <= 3 ? '質問 ' + stepNum + ' / 3（あと' + (4 - stepNum) + 'タップ）' : '診断完了';
      }
    }

    function showOnly(targetEl) {
      [step1, step2, step3, resultBox].forEach(function (el) {
        if (!el) return;
        el.hidden = el !== targetEl;
      });
    }

    function renderResult() {
      var r = calculateBenefit(state.area, state.work, state.bill);

      document.getElementById('res-cond-label').textContent =
        r.areaLabel + ' ／ ' + r.workLabel + ' ／ 電気代 ' + r.billLabel;
      document.getElementById('res-initial-total').textContent = r.initialTotalSave + '万円';

      var breakdownList = document.getElementById('res-breakdown');
      var items = [];
      if (r.scaffoldingSave > 0) {
        items.push('<li><span>足場1回まとめ節約</span><strong>▲' + r.scaffoldingSave + '万円</strong></li>');
      }
      if (r.includeExterior) {
        items.push(
          '<li><span>外壁塗装：複数社比較差額</span><strong>▲' + r.exteriorCompare + '万円</strong></li>'
        );
        items.push(
          '<li><span>外壁塗装：自治体助成金目安</span><strong>▲' + r.exteriorGrant + '万円</strong></li>'
        );
      }
      if (r.includeSolar) {
        items.push(
          '<li><span>太陽光・蓄電池：複数社比較差額</span><strong>▲' + r.solarCompare + '万円</strong></li>'
        );
        items.push(
          '<li><span>太陽光・蓄電池：国・自治体補助金目安</span><strong>▲' + r.solarSubsidy + '万円</strong></li>'
        );
      }
      items.push(
        '<li class="is-total"><span>導入時の合計お得目安</span><strong>▲' + r.initialTotalSave + '万円</strong></li>'
      );
      breakdownList.innerHTML = items.join('');

      var electricBox = document.getElementById('res-electric-box');
      if (r.includeSolar) {
        electricBox.hidden = false;
        document.getElementById('res-annual-save').textContent = '約' + r.annualElectricSave + '万円';
        document.getElementById('res-10y-save').textContent = '約' + r.tenYearElectricSave + '万円';
        document.getElementById('res-grand-total').textContent = '約' + r.grandTotal10Year + '万円';
      } else {
        electricBox.hidden = true;
      }

      var crossTip = document.getElementById('res-cross-tip');
      if (!r.includeSolar) {
        crossTip.hidden = false;
        crossTip.innerHTML =
          '<strong>あわせて確認するとさらにお得：</strong>外壁塗装の足場を活かして太陽光・蓄電池も比較すると、導入時メリットがさらに<strong>＋' +
          r.crossAdditionalSave +
          '万円</strong>、10年の電気代削減が<strong>約' +
          r.crossTenYearElectric +
          '万円</strong>上乗せできます。';
      } else if (!r.includeExterior) {
        crossTip.hidden = false;
        crossTip.innerHTML =
          '<strong>築10年超なら外装も同時チェック：</strong>太陽光を載せる前に屋根・外壁の塗り替え相場も確認しておくと、将来の足場2回目（約20万円）を防げます。';
      } else {
        crossTip.hidden = true;
      }

      document.getElementById('res-area-note').textContent = r.areaNote;

      // CTAボタンの並び順をユーザーの選択に合わせて最適化しつつ、両方（クロス送客）を提示
      var ctaPrimary = document.getElementById('res-cta-exterior-wrap');
      var ctaSecondary = document.getElementById('res-cta-solar-wrap');
      var ctaContainer = document.getElementById('res-cta-container');
      if (ctaContainer && ctaPrimary && ctaSecondary) {
        if (state.work === 'solar') {
          ctaContainer.insertBefore(ctaSecondary, ctaPrimary);
        } else {
          ctaContainer.insertBefore(ctaPrimary, ctaSecondary);
        }
      }

      setProgress(4);
      showOnly(resultBox);

      if (window.LaneBTracking) {
        window.LaneBTracking.trackEvent('SimulatorComplete', {
          area: state.area,
          work: state.work,
          bill: state.bill,
          initialTotalSave: r.initialTotalSave,
          grandTotal10Year: r.grandTotal10Year
        });
      }

      // 結果画面の先頭へ自然に戻す（スクロールバック）
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    root.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-sim-q]');
      if (!btn) return;

      var q = btn.getAttribute('data-sim-q');
      var val = btn.getAttribute('data-sim-val');

      if (!started) {
        started = true;
        if (window.LaneBTracking) {
          window.LaneBTracking.trackEvent('SimulatorStart', { firstAnswer: val });
        }
      }

      if (q === 'area') {
        state.area = val;
        setProgress(2);
        showOnly(step2);
      } else if (q === 'work') {
        state.work = val;
        setProgress(3);
        showOnly(step3);
      } else if (q === 'bill') {
        state.bill = val;
        renderResult();
      }
    });

    var resetBtn = document.getElementById('sim-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state = { area: null, work: null, bill: null };
        setProgress(1);
        showOnly(step1);
      });
    }

    setProgress(1);
    showOnly(step1);
  }

  function initRegionSelector() {
    var tabs = document.querySelectorAll('[data-region-tab]');
    var grid = document.getElementById('pref-btn-grid');
    var noteEl = document.getElementById('pref-region-note');
    var selectedBox = document.getElementById('pref-selected-box');
    var selectedTitle = document.getElementById('pref-selected-title');
    if (!tabs.length || !grid) return;

    function renderRegion(regionKey) {
      var data = REGION_DATA[regionKey] || REGION_DATA.kanto;
      tabs.forEach(function (t) {
        var active = t.getAttribute('data-region-tab') === regionKey;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (noteEl) noteEl.textContent = data.note;
      if (selectedBox) selectedBox.hidden = true;

      grid.innerHTML = data.prefs
        .map(function (pref) {
          return (
            '<button type="button" class="pref-chip" data-pref-name="' +
            pref +
            '">' +
            pref +
            '</button>'
          );
        })
        .join('');
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        renderRegion(tab.getAttribute('data-region-tab'));
      });
    });

    grid.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-pref-name]');
      if (!chip) return;
      var pref = chip.getAttribute('data-pref-name');
      grid.querySelectorAll('.pref-chip').forEach(function (c) {
        c.classList.toggle('is-selected', c === chip);
      });
      if (selectedTitle) {
        selectedTitle.textContent = pref + 'で使える補助金・優良社の相場を無料確認';
      }
      if (selectedBox) {
        selectedBox.hidden = false;
      }
      if (window.LaneBTracking) {
        window.LaneBTracking.trackEvent('RegionSelect', { pref: pref });
      }
    });

    renderRegion('kanto');
  }

  function initFaq() {
    // <details class="faq-item"> はJS不要でネイティブ開閉する。旧button形式の互換のみ残す
    var btns = document.querySelectorAll('button.faq-q');
    btns.forEach(function (btn) {
      var icon = btn.querySelector('.faq-icon');
      if (icon) {
        icon.textContent = btn.getAttribute('aria-expanded') === 'true' ? '−' : '＋';
      }
      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        var nextExpanded = !expanded;
        btn.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
        var answer = btn.nextElementSibling;
        if (answer) answer.hidden = !nextExpanded;
        if (icon) icon.textContent = nextExpanded ? '−' : '＋';
      });
    });
  }

  function initStickyCta() {
    var sticky = document.getElementById('sticky-cta');
    if (!sticky) return;

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      sticky.classList.toggle('is-visible', y > 420);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initExitModal() {
    var modal = document.getElementById('exit-modal');
    if (!modal) return;
    var shownKey = 'lane_b_exit_shown';

    function openModal() {
      try {
        if (sessionStorage.getItem(shownKey)) return;
        sessionStorage.setItem(shownKey, '1');
      } catch (e) {}
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    document.addEventListener('mouseleave', function (e) {
      if (e.clientY <= 4 && window.scrollY > 300) {
        openModal();
      }
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.closest('[data-modal-close]')) {
        closeModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSimulator();
    initRegionSelector();
    initFaq();
    initStickyCta();
    initExitModal();
  });
})();
