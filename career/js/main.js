/**
 * ひるナース｜ストーリーLP バリアント文脈自動同期＆モザイク求人スワイプ制御
 */
(function () {
  'use strict';

  function syncVariantStory() {
    var cfg = window.NURSE_GUIDE_CONFIG || {};
    var tr = window.NurseGuideTracking;
    if (!tr || typeof tr.getActiveVariant !== 'function') return;
    var vKey = tr.getActiveVariant();
    if (!vKey || !cfg.abVariants || !cfg.abVariants[vKey]) return;

    var affId = tr.resolveAffId('nursesenka', 'rank1_main');
    var aff = cfg.affiliates && cfg.affiliates[affId];
    if (!aff) return;

    var setHtml = function (id, val) { var el = document.getElementById(id); if (el && val) el.innerHTML = val; };
    var setText = function (id, val) { var el = document.getElementById(id); if (el && val) el.textContent = val; };

    setText('fvKicker', aff.fvKicker);
    setHtml('fvBigNum', aff.fvBigNumHtml);
    setText('fvSubLine', aff.fvSubLine);
    setHtml('fvPhotoCopy', aff.fvPhotoCopyHtml);
    setText('fvPrText', 'PR：' + aff.name);
    setText('storyServiceName', aff.name);

    var pillsEl = document.getElementById('fvPills');
    if (pillsEl && aff.fvPills) {
      pillsEl.innerHTML = aff.fvPills.map(function (p) { return '<span class="fv-pill">' + p + '</span>'; }).join('');
    }

    document.querySelectorAll('a[data-placement="rank1_main"], a[data-placement="bottom_rank1"]').forEach(function (a) {
      var main = a.querySelector('.cta-solid-main');
      if (main) main.textContent = aff.ctaText + ' ▶';
    });

    if (aff.isDispatchMode) {
      setText('line1b', '私、正社員やめて長期派遣にしたら委員会も残業もゼロで毎週土日休みだよ〜✨');
      setText('line1c', 'それがね、高時給の派遣だと時給2,200円とか普通にあって手取りほぼ変わらないよｗ');
      setHtml('clinicMetrics',
        '<div class="cm-cell"><span class="cm-lbl">高時給例</span><span class="cm-val">2,200円〜</span></div>' +
        '<div class="cm-cell"><span class="cm-lbl">月収目安</span><span class="cm-val">35万円〜</span></div>' +
        '<div class="cm-cell"><span class="cm-lbl">働き方</span><span class="cm-val">日勤・派遣</span></div>'
      );
      setText('clinicFoot', '週4〜5日・残業なし契約／委員会ゼロ／更新も自由');

      var slot0 = document.querySelector('[data-job-slot="0"]');
      if (slot0) {
        var c0 = slot0.querySelector('.m-cat');
        var pb = slot0.querySelector('.m-pay-big');
        var ps = slot0.querySelector('.m-pay-sub');
        var cd = slot0.querySelector('.m-cond');
        if (c0) c0.textContent = '長期派遣・日勤クリニック';
        if (pb) pb.textContent = '時給 2,200円〜';
        if (ps) ps.textContent = '月収目安 35.2万円〜（週5日日勤）';
        if (cd) cd.textContent = '残業なし契約／委員会ゼロ／更新自由';
      }
    }

    var syncAlt = function (rowId, origAffId, placement) {
      var row = document.getElementById(rowId);
      if (!row) return;
      var effId = tr.resolveAffId(origAffId, placement);
      var aObj = cfg.affiliates && cfg.affiliates[effId];
      if (!aObj) return;
      var nm = row.querySelector('.alt-name');
      var ds = row.querySelector('.alt-desc');
      var btn = row.querySelector('a.alt-btn');
      if (nm) nm.textContent = aObj.name;
      if (ds) ds.textContent = aObj.subName;
      if (btn) {
        btn.setAttribute('href', tr.buildTrackedUrl(aObj.url, origAffId, placement, ''));
        btn.textContent = '詳細を見る ▶';
        if (aObj.themeColor) btn.style.background = aObj.themeColor;
      }
    };
    syncAlt('rank2', 'levwell', 'rank2_main');
    syncAlt('rank3', 'supernurse', 'rank3_main');
  }

  function initMosaicSwipe() {
    var track = document.getElementById('mosaicTrack');
    var dots = document.querySelectorAll('#swipeDots .swipe-dot');
    if (!track || !dots.length) return;
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-idx') || '0', 10);
        var card = track.querySelectorAll('.m-sheet')[idx];
        if (card) track.scrollTo({ left: card.offsetLeft - 14, behavior: 'smooth' });
      });
    });
    track.addEventListener('scroll', function () {
      var card = track.querySelector('.m-sheet');
      if (!card) return;
      var idx = Math.round(track.scrollLeft / (card.offsetWidth + 10));
      dots.forEach(function (d, i) { d.classList.toggle('is-active', i === idx); });
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncVariantStory();
    initMosaicSwipe();
  });
})();
