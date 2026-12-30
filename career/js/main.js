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
      if (aff.themeColor && affId !== 'nursesenka') {
        a.style.background = 'linear-gradient(180deg, ' + (aff.ctaGradTop || aff.themeColor) + ' 0%, ' + aff.themeColor + ' 100%)';
        a.style.boxShadow = '0 5px 0 ' + (aff.themeDark || aff.themeColor);
      }
    });

    // バリアントごとにデザインアクセント（ブランドバー・FVピル・数値帯）も案件カラーへ連動
    if (aff.themeColor && affId !== 'nursesenka') {
      var bbar = document.querySelector('.brand-bar');
      if (bbar) bbar.style.borderBottomColor = aff.themeColor;
      document.querySelectorAll('.fv-pill').forEach(function (el) {
        el.style.borderColor = aff.themeColor;
        el.style.color = aff.themeDark || aff.themeColor;
        if (aff.themeSoft) el.style.background = aff.themeSoft;
      });
      var cMetrics = document.getElementById('clinicMetrics');
      if (cMetrics) cMetrics.style.background = aff.themeColor;
      document.querySelectorAll('.story-voice-card .sv-head').forEach(function (hd) {
        hd.style.background = aff.themeColor;
      });
    }

    if (aff.isDispatchMode) {
      setText('line1b', '私、正社員やめて長期派遣にしたら委員会も残業もゼロで毎週土日休みだよ〜✨');
      setText('line1c', 'それがね、高時給の派遣だと時給2,200円とか普通にあって手取りほぼ変わらないよｗ');
      setHtml('clinicMetrics',
        '<div class="cm-cell"><span class="cm-lbl">高時給例</span><span class="cm-val">2,200円〜</span></div>' +
        '<div class="cm-cell"><span class="cm-lbl">月収目安</span><span class="cm-val">35万円〜</span></div>' +
        '<div class="cm-cell"><span class="cm-lbl">働き方</span><span class="cm-val">日勤・派遣</span></div>'
      );
      setText('clinicFoot', '週4〜5日・残業なし契約／委員会ゼロ／更新も自由');

      var dispatchJobs = [
        { cat: '長期派遣・日勤クリニック', pay: '時給 2,200円〜', sub: '月収目安 35.2万円〜（週5日日勤）', cond: '残業なし契約／委員会ゼロ／更新自由' },
        { cat: '長期派遣・健診センター', pay: '時給 2,050円〜', sub: '月収目安 32.8万円〜（日祝休み）', cond: '8:30〜17:00定時／急変対応ほぼナシ' },
        { cat: '応援ナース・高時給日勤', pay: '時給 2,350円〜', sub: '月収目安 37.6万円〜（期間限定OK）', cond: '住居相談可／人間関係のしがらみゼロ' }
      ];
      dispatchJobs.forEach(function (dj, idx) {
        var slot = document.querySelector('[data-job-slot="' + idx + '"]');
        if (!slot) return;
        var c = slot.querySelector('.m-cat');
        var pb = slot.querySelector('.m-pay-big');
        var ps = slot.querySelector('.m-pay-sub');
        var cd = slot.querySelector('.m-cond');
        if (c) c.textContent = dj.cat;
        if (pb) pb.textContent = dj.pay;
        if (ps) ps.textContent = dj.sub;
        if (cd) cd.textContent = dj.cond;
      });

      // 利用者の声2件も派遣実績へ矛盾なく同期
      var voices = document.querySelectorAll('.story-voice-card');
      if (voices[0]) {
        var h0 = voices[0].querySelectorAll('.sv-head span');
        if (h0[1]) h0[1].textContent = '日勤長期派遣へ切替';
        var a0 = voices[0].querySelector('.sv-after');
        if (a0) a0.textContent = '時給2,200円で定時退社！';
        var t0 = voices[0].querySelector('.sv-text');
        if (t0) t0.innerHTML = '正社員をやめるのは少し不安だったけど、<span class="hl-y t-red">時給2,200円の日勤長期派遣で手取りほぼ維持＋委員会ゼロ！</span>契約書で残業なしが決まっているので毎日定時で帰れて最高です。';
      }
      if (voices[1]) {
        var h1 = voices[1].querySelectorAll('.sv-head span');
        if (h1[1]) h1[1].textContent = '応援・派遣ナースへ';
        var a1 = voices[1].querySelector('.sv-after');
        if (a1) a1.textContent = '週4日勤務・残業ゼロ！';
        var t1 = voices[1].querySelector('.sv-text');
        if (t1) t1.innerHTML = '病棟の人間関係に疲れて長期派遣へ。<span class="hl-y t-red">合わなければ更新しない選択ができる</span>だけで心がすごく軽くなりました。自分のペースで働けて推し活も満喫してます！';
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
