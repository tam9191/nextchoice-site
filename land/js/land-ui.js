/**
 * 空き地ちゃん（土地活用）専用UIスクリプト
 * - 希望条件チェックボックス絞り込み（土地活ナビTTP）
 * - A〜Gバリアント切替時の社名・解説文の完全同期
 */
(function () {
  'use strict';

  function syncLandVariantCopy() {
    if (!window.LaneCTracking || typeof window.LaneCTracking.resolveAffiliateItem !== 'function') return;
    var params = window.LaneCTracking.saveTrackingParams();
    var resolved = window.LaneCTracking.resolveAffiliateItem('townlifeLand', params, 'top_cta');
    if (!resolved || !resolved.item) return;

    document.querySelectorAll('[data-primary-name]').forEach(function (el) {
      el.textContent = resolved.item.name;
    });
    var descEl = document.getElementById('landPrimaryDesc');
    if (descEl && resolved.key === 'home4uLand') {
      descEl.textContent = 'NTTデータグループが20年以上運営する老舗の土地活用一括比較サービス。大手ハウスメーカーから最大7社へ無料で一括プラン請求できます。';
    }
  }

  function initLandFilter() {
    var card = document.getElementById('landFilterCard');
    var reasonEl = document.getElementById('landFilterReason');
    if (!card || !reasonEl) return;

    var inputs = card.querySelectorAll('input[type="checkbox"]');
    function updateReason() {
      var checked = [];
      inputs.forEach(function (inp) { if (inp.checked) checked.push(inp.value); });
      if (checked.indexOf('parking') !== -1 && checked.indexOf('tax') !== -1) {
        reasonEl.textContent = '初期費用を抑えた駐車場案と、固定資産税対策になる賃貸建築案の両方を並べて無料比較できる窓口が最適です。';
      } else if (checked.indexOf('parking') !== -1) {
        reasonEl.textContent = 'アパート一辺倒にならず、駐車場・戸建賃貸・トランクルームなど初期費用を抑えた活用案までまとめて比較できます。';
      } else if (checked.indexOf('major') !== -1) {
        reasonEl.textContent = '厳選された大手ハウスメーカーや実績豊富な企業へ、1回の入力でまとめて無料プラン請求できる窓口が安心です。';
      } else if (checked.indexOf('tax') !== -1) {
        reasonEl.textContent = '相続後の固定資産税・相続税対策を踏まえた収支計画書を複数社から取り寄せて比較できます。';
      } else {
        reasonEl.textContent = '土地の条件に合わせたオリジナル活用プランと収支計画書を、複数社から無料でまとめて比較できます。';
      }
    }
    inputs.forEach(function (inp) { inp.addEventListener('change', updateReason); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncLandVariantCopy();
    initLandFilter();
  });
})();
