/**
 * 図面ちゃん（注文住宅・間取り）専用UIスクリプト
 * - A〜Gバリアント切替時の社名・説明文の完全同期（kufuIetate / townlifeHouse / lifullSumai / home4uHouse）
 * - 3タップ建物予算めやすチェッカー
 */
(function () {
  'use strict';

  var HOUSE_COPY = {
    kufuIetate: {
      tblDesc: '中立アドバイザーへ予算整理・建築会社選びをオンラインで無料相談したい人',
      cardDesc: '「展示場へ行く前に中立のプロへ予算と工務店選びを相談したい」方に人気。営業トークに流されず、希望エリアと予算に合う建築会社を厳選比較できます。'
    },
    townlifeHouse: {
      tblDesc: '自宅にいながら複数社のオリジナル間取り・資金計画書を比較したい人',
      cardDesc: '自宅から希望条件を伝えるだけで、大手ハウスメーカーから地元優良工務店までオリジナル間取り・見積もり・資金計画を無料で比較できます。'
    },
    lifullSumai: {
      tblDesc: '中立アドバイザーへ何度でも無料で家づくりの基礎から相談したい人',
      cardDesc: 'LIFULL HOME\'S 住まいの窓口は、中立のハウジングアドバイザーが希望条件の整理から建築会社の紹介・お断り調整まで無料でサポートします。'
    },
    home4uHouse: {
      tblDesc: 'NTTデータグループ運営の安心窓口で複数社を比較相談したい人',
      cardDesc: 'NTTデータグループが運営する注文住宅比較窓口。専門アドバイザーのオンライン無料相談とお断り代行で安心してハウスメーカーを比べられます。'
    }
  };

  function syncHouseVariantCopy() {
    if (!window.LaneCTracking || typeof window.LaneCTracking.resolveAffiliateItem !== 'function') return;
    var params = window.LaneCTracking.saveTrackingParams();
    var resolved = window.LaneCTracking.resolveAffiliateItem('townlifeHouse', params, 'top_cta');
    if (!resolved || !resolved.item) return;

    document.querySelectorAll('[data-house-primary-name]').forEach(function (el) {
      el.textContent = resolved.item.name;
    });
    var copy = HOUSE_COPY[resolved.key];
    if (copy) {
      var tblEl = document.getElementById('houseTblDesc1');
      var cardEl = document.getElementById('housePrimaryDesc');
      if (tblEl) tblEl.textContent = copy.tblDesc;
      if (cardEl) cardEl.textContent = copy.cardDesc;
    }
  }

  function initMiniSim() {
    var root = document.getElementById('madoriMiniSim');
    var out = document.getElementById('madoriSimOut');
    if (!root || !out) return;
    var state = { tsubo: 30, type: '2f' };

    var MODELS = {
      '25_2f': { label: '25坪・2階建ての建物総額めやす', range: '2,000万〜2,600万円', diff: '約250万〜350万円' },
      '30_2f': { label: '30坪・2階建ての建物総額めやす', range: '2,400万〜3,100万円', diff: '約300万〜420万円' },
      '35_2f': { label: '35坪・2階建ての建物総額めやす', range: '2,800万〜3,600万円', diff: '約350万〜480万円' },
      '25_hiraya': { label: '25坪・平屋の建物総額めやす', range: '2,200万〜2,900万円', diff: '約280万〜370万円' },
      '30_hiraya': { label: '30坪・平屋の建物総額めやす', range: '2,650万〜3,450万円', diff: '約330万〜450万円' },
      '35_hiraya': { label: '35坪・平屋の建物総額めやす', range: '3,100万〜4,000万円', diff: '約380万〜520万円' }
    };

    function render() {
      var m = MODELS[state.tsubo + '_' + state.type] || MODELS['30_2f'];
      out.innerHTML =
        '<div class="so-label">' + m.label + '</div>' +
        '<div class="so-price"><strong>' + m.range + '</strong></div>' +
        '<div class="so-diff">複数社比較による価格差目安：<strong>' + m.diff + '</strong></div>';
    }

    root.querySelectorAll('.sim-btn[data-tsubo]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.tsubo = Number(b.getAttribute('data-tsubo'));
        root.querySelectorAll('.sim-btn[data-tsubo]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        render();
      });
    });
    root.querySelectorAll('.sim-btn[data-type]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.type = b.getAttribute('data-type');
        root.querySelectorAll('.sim-btn[data-type]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        render();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncHouseVariantCopy();
    initMiniSim();
  });
})();
