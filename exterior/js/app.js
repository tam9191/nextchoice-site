/**
 * リフォームちゃん（レーンB）
 * - ヌリカエ型8地方タップ診断パネル（即時地域別相場・補助金目安切替）
 * - A〜Gバリアント連動時の比較一覧表＆詳細カード社名同期
 */
(function () {
  'use strict';

  var REGION_DATA = {
    hokkaido_tohoku: {
      name: '北海道・東北エリア',
      paintRange: '65万〜105万円',
      subsidy: '10万〜90万円目安',
      note: '寒冷地向けの耐候・断熱塗装や融雪・蓄電池支援を実施する自治体が多いエリアです。着工前申請と2〜3社比較が重要です。'
    },
    kanto: {
      name: '関東エリア（東京・神奈川・埼玉・千葉ほか）',
      paintRange: '70万〜115万円',
      subsidy: '10万〜120万円超',
      note: '東京都のクール・ネット東京をはじめ、市区町村の遮熱塗装助成や蓄電池補助が手厚いエリアです。着工前の申請と2〜3社比較が鉄則です。'
    },
    hokuriku: {
      name: '北陸・甲信越エリア',
      paintRange: '65万〜105万円',
      subsidy: '10万〜85万円目安',
      note: '積雪や寒暖差に強い塗料選びと、住宅省エネ・蓄電池補助の併用で長期のメンテナンス費を抑えやすいエリアです。'
    },
    tokai: {
      name: '東海エリア（愛知・静岡・岐阜・三重）',
      paintRange: '65万〜105万円',
      subsidy: '10万〜100万円目安',
      note: '日照条件が良く太陽光・蓄電池の電気代削減メリットが出やすいエリア。外壁塗装と足場を1回にまとめる家庭が増えています。'
    },
    kansai: {
      name: '関西エリア（大阪・兵庫・京都・奈良ほか）',
      paintRange: '65万〜110万円',
      subsidy: '10万〜100万円目安',
      note: '施工店の競争が激しく、1社即決と2〜3社相見積もりで30万円以上の差がつきやすいエリアです。'
    },
    chugoku: {
      name: '中国エリア（広島・岡山・山口ほか）',
      paintRange: '60万〜100万円',
      subsidy: '10万〜85万円目安',
      note: '晴天率が高く太陽光発電と蓄電池の相性が良い地域が多く、屋根・外壁メンテナンスとの同時比較が効果的です。'
    },
    shikoku: {
      name: '四国エリア（香川・愛媛・徳島・高知）',
      paintRange: '60万〜100万円',
      subsidy: '10万〜85万円目安',
      note: '台風・塩害対策の高耐久塗料と、停電対策の蓄電池をセットで比較する戸建てオーナーが増えています。'
    },
    kyushu: {
      name: '九州・沖縄エリア（福岡・熊本・鹿児島ほか）',
      paintRange: '60万〜105万円',
      subsidy: '10万〜95万円目安',
      note: '強い紫外線・台風への耐候塗料と、日照量を活かした太陽光・蓄電池の同時比較で光熱費と修繕費の両方を抑えられます。'
    }
  };

  function syncVariantCards() {
    if (!window.LaneBTracking || typeof window.LaneBTracking.resolveOffer !== 'function') return;
    var ext = window.LaneBTracking.resolveOffer('exterior_main');
    var sol = window.LaneBTracking.resolveOffer('solar_main');
    if (ext && ext.shortName) {
      var tblExt = document.getElementById('tblExtName');
      var cardExt = document.getElementById('cardExtName');
      if (tblExt) tblExt.textContent = ext.shortName;
      if (cardExt) cardExt.textContent = ext.shortName;
    }
    if (sol && sol.shortName) {
      var tblSol = document.getElementById('tblSolarName');
      var cardSol = document.getElementById('cardSolarName');
      if (tblSol) tblSol.textContent = sol.shortName;
      if (cardSol) cardSol.textContent = sol.shortName;
    }
    if (window.LaneBTracking.getActiveVariant && window.LaneBTracking.getActiveVariant()) {
      document.querySelectorAll('tr[data-sub-row]').forEach(function (tr) {
        tr.hidden = true;
      });
    }
  }

  function initRegionPanel() {
    var grid = document.getElementById('regionGrid');
    if (!grid) return;
    var areaEl = document.getElementById('rrAreaName');
    var paintEl = document.getElementById('rrPaintRange');
    var subEl = document.getElementById('rrSubsidy');
    var noteEl = document.getElementById('rrNote');

    grid.querySelectorAll('.region-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-region');
        var data = REGION_DATA[key];
        if (!data) return;

        grid.querySelectorAll('.region-btn').forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (areaEl) areaEl.textContent = data.name;
        if (paintEl) paintEl.textContent = data.paintRange;
        if (subEl) subEl.textContent = data.subsidy;
        if (noteEl) noteEl.textContent = data.note;

        var res = document.getElementById('regionResult');
        if (res && res.scrollIntoView) {
          res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncVariantCards();
    initRegionPanel();
  });
})();
