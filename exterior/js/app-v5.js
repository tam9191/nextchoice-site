/**
 * リフォームちゃん v5 連動スクリプト（案A記事LP・案B比較ランキングLP共通）
 * - 47都道府県タップ表を動的生成し、全県リンクへ A〜G バリアント対応の本番ASP URL＋sid刻印を付与
 * - 案Bの比較表1位・詳細カード1位の名称＆CTA文言を affiliates.js の現在バリアントへ完全同期
 */
(function () {
  'use strict';

  var REGIONS = [
    { name: '北海道・東北', prefs: ['北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県'] },
    { name: '関東', prefs: ['東京都', '神奈川県', '埼玉県', '千葉県', '茨城県', '栃木県', '群馬県'] },
    { name: '中部・北陸', prefs: ['愛知県', '静岡県', '岐阜県', '三重県', '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県'] },
    { name: '関西', prefs: ['大阪府', '兵庫県', '京都府', '滋賀県', '奈良県', '和歌山県'] },
    { name: '中国・四国', prefs: ['広島県', '岡山県', '山口県', '鳥取県', '島根県', '香川県', '愛媛県', '徳島県', '高知県'] },
    { name: '九州・沖縄', prefs: ['福岡県', '佐賀県', '長崎県', '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県'] }
  ];

  function renderPrefTable() {
    var tbody = document.getElementById('prefTableBody');
    if (!tbody) return;
    var html = REGIONS.map(function (reg) {
      var links = reg.prefs.map(function (p) {
        return '<a class="pref-link" href="#" data-offer="exterior_main" data-placement="pref_' + encodeURIComponent(p) + '">' + p + '</a>';
      }).join('');
      return '<tr><th>' + reg.name + '</th><td>' + links + '</td></tr>';
    }).join('');
    tbody.innerHTML = html;
  }

  function syncRankingVariant() {
    if (!window.LaneBTracking || typeof window.LaneBTracking.resolveOffer !== 'function') return;
    var ext1 = window.LaneBTracking.resolveOffer('exterior_main');
    var ext2 = window.LaneBTracking.resolveOffer('exterior_sub');
    var sol1 = window.LaneBTracking.resolveOffer('solar_main');

    // 1位と2位が重複した場合は別承認済み案件へ自動スワップ
    if (ext1 && ext2 && ext1.id === ext2.id && window.LANE_B_CONFIG && window.LANE_B_CONFIG.offerPool) {
      var alt = ext1.id === 'a8_nikka_reest'
        ? window.LANE_B_CONFIG.offerPool.a8_gaisou_hikaku
        : window.LANE_B_CONFIG.offerPool.a8_nikka_reest;
      if (alt) ext2 = alt;
    }

    document.querySelectorAll('[data-rank1-name]').forEach(function (el) {
      if (ext1 && ext1.shortName) el.textContent = ext1.shortName;
    });
    document.querySelectorAll('[data-rank2-name]').forEach(function (el) {
      if (ext2 && ext2.shortName) el.textContent = ext2.shortName;
    });
    document.querySelectorAll('[data-solar1-name]').forEach(function (el) {
      if (sol1 && sol1.shortName) el.textContent = sol1.shortName;
    });
  }

  function init() {
    renderPrefTable();
    syncRankingVariant();
    if (window.LaneBTracking && typeof window.LaneBTracking.hydrateOfferLinks === 'function') {
      window.LaneBTracking.hydrateOfferLinks();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
