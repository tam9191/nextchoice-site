/**
 * 空き地ちゃん・図面ちゃん 登録不要30秒かんたん収支・見積もりチェッカー
 * - 初期HTMLに標準モデル（50坪更地 / 30坪平屋）の計算結果・内訳が素のHTMLで書き出し済み
 * - JS動作時はボタン選択で即座にリアルタイム再計算（暗算100%一致）
 */
(function () {
  'use strict';

  // 土地活用「空き地ちゃん」試算テーブル（単位：万円）
  var LAND_IDLE = {
    30: { tax: 12, maint: 8 },
    50: { tax: 18, maint: 10 },
    80: { tax: 28, maint: 14 },
    100: { tax: 35, maint: 16 }
  };

  var LAND_PLANS = {
    parking: {
      label: '駐車場活用の例',
      byTsubo: {
        30: { rev: 84, cost: 24 },
        50: { rev: 132, cost: 36 },
        80: { rev: 204, cost: 54 },
        100: { rev: 252, cost: 66 }
      }
    },
    kodate: {
      label: '戸建賃貸モデル',
      byTsubo: {
        30: { rev: 120, cost: 54 },
        50: { rev: 168, cost: 66 },
        80: { rev: 240, cost: 96 },
        100: { rev: 288, cost: 114 }
      }
    },
    apartment: {
      label: 'アパート経営モデル',
      byTsubo: {
        30: { rev: 216, cost: 132 },
        50: { rev: 336, cost: 204 },
        80: { rev: 528, cost: 312 },
        100: { rev: 660, cost: 390 }
      }
    }
  };

  // 注文住宅「図面ちゃん」試算テーブル（単位：万円）
  var HOUSE_MODELS = {
    '25_hiraya': { label: '25坪・平屋モデル', high: 2840, low: 2490 },
    '25_2f': { label: '25坪・2階建てモデル', high: 2680, low: 2360 },
    '30_hiraya': { label: '30坪・平屋モデル', high: 3480, low: 3060 },
    '30_2f': { label: '30坪・2階建てモデル', high: 3280, low: 2890 },
    '35_hiraya': { label: '35坪・平屋モデル', high: 3960, low: 3480 },
    '35_2f': { label: '35坪・2階建てモデル', high: 3720, low: 3270 }
  };

  function calcMonthlyMan(manYen) {
    var principal = manYen * 10000;
    var r = 0.006 / 12;
    var n = 35 * 12;
    var pmt = principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return (pmt / 10000).toFixed(1);
  }

  function formatComma(num) {
    return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function initLandChecker() {
    var root = document.getElementById('akichichanChecker');
    if (!root) return;

    var state = { tsubo: 50, cond: 'vacant', plan: 'parking' };

    function render() {
      var idle = LAND_IDLE[state.tsubo];
      var extra = state.cond === 'oldhouse' ? 4 : 0;
      var annualLoss = idle.tax + idle.maint + extra;
      var tenYearLoss = annualLoss * 10;

      var planDef = LAND_PLANS[state.plan];
      var p = planDef.byTsubo[state.tsubo];
      var annualNet = p.rev - p.cost;
      var tenYearGain = annualNet * 10;
      var totalDiff = tenYearGain + tenYearLoss;

      var elLoss10 = document.getElementById('simLoss10');
      var elLossBreakdown = document.getElementById('simLossBreakdown');
      var elGainLabel = document.getElementById('simGainLabel');
      var elGain10 = document.getElementById('simGain10');
      var elGainBreakdown = document.getElementById('simGainBreakdown');
      var elDiff = document.getElementById('simTotalDiff');

      if (elLoss10) elLoss10.textContent = '−' + formatComma(tenYearLoss) + '万円';
      if (elLossBreakdown) {
        var extraText = extra > 0 ? '＋古家維持' + extra + '万' : '';
        elLossBreakdown.textContent = '税' + idle.tax + '万＋管理' + idle.maint + '万' + extraText + '＝年−' + annualLoss + '万円';
      }
      if (elGainLabel) elGainLabel.textContent = planDef.label;
      if (elGain10) elGain10.textContent = '＋' + formatComma(tenYearGain) + '万円';
      if (elGainBreakdown) {
        elGainBreakdown.textContent = '収入' + p.rev + '万−諸費' + p.cost + '万＝年＋' + annualNet + '万円';
      }
      if (elDiff) elDiff.textContent = formatComma(totalDiff) + '万円の差';
    }

    root.querySelectorAll('[data-sim-group]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.getAttribute('data-sim-group');
        var val = btn.getAttribute('data-sim-val');
        root.querySelectorAll('[data-sim-group="' + group + '"]').forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        state[group] = group === 'tsubo' ? parseInt(val, 10) : val;
        render();
      });
    });
  }

  function initHouseChecker() {
    var root = document.getElementById('zumenchanChecker');
    if (!root) return;

    var state = { tsubo: '30', style: 'hiraya' };

    function render() {
      var key = state.tsubo + '_' + state.style;
      var m = HOUSE_MODELS[key];
      if (!m) return;
      var diff = m.high - m.low;
      var pmtHigh = calcMonthlyMan(m.high);
      var pmtLow = calcMonthlyMan(m.low);
      var pmtDiff = (parseFloat(pmtHigh) - parseFloat(pmtLow)).toFixed(1);

      var elHigh = document.getElementById('simHouseHigh');
      var elHighM = document.getElementById('simHouseHighMonthly');
      var elLow = document.getElementById('simHouseLow');
      var elLowM = document.getElementById('simHouseLowMonthly');
      var elDiff = document.getElementById('simHouseDiff');

      if (elHigh) elHigh.textContent = formatComma(m.high) + '万円';
      if (elHighM) elHighM.textContent = '35年ローン目安：月々約' + pmtHigh + '万円';
      if (elLow) elLow.textContent = formatComma(m.low) + '万円';
      if (elLowM) elLowM.textContent = '35年ローン目安：月々約' + pmtLow + '万円';
      if (elDiff) elDiff.textContent = formatComma(diff) + '万円差（月々約' + pmtDiff + '万円軽減）';
    }

    root.querySelectorAll('[data-sim-group]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.getAttribute('data-sim-group');
        var val = btn.getAttribute('data-sim-val');
        root.querySelectorAll('[data-sim-group="' + group + '"]').forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        state[group] = val;
        render();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLandChecker();
    initHouseChecker();
  });
})();
