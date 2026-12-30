/**
 * ひるナース｜ストーリーLP バリアント文脈自動同期（/career/d/ の正社員残骸ゼロ完全派遣化含む）＆モザイク求人スワイプ制御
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

    // バリアントごとにデザインアクセント（ブランドバー・FVピル・追従バー）も案件カラーへ連動
    if (aff.themeColor && affId !== 'nursesenka') {
      var bbar = document.querySelector('.brand-bar');
      if (bbar) bbar.style.borderBottomColor = aff.themeColor;
      document.querySelectorAll('.fv-pill').forEach(function (el) {
        el.style.borderColor = aff.themeColor;
        el.style.color = aff.themeDark || aff.themeColor;
        if (aff.themeSoft) el.style.background = aff.themeSoft;
      });
      document.querySelectorAll('.story-voice-card .sv-head').forEach(function (hd) {
        if (aff.themeSoft) hd.style.background = aff.themeSoft;
        hd.style.color = aff.themeDark || aff.themeColor;
      });
    }

    // 【長期派遣モード（/career/d/ ＝ スーパーナース）】正社員残骸7箇所を1文字残らず一掃し純粋な長期派遣専用LPへ切替
    if (aff.isDispatchMode) {
      document.body.classList.add('dispatch-theme');
      document.title = 'ひるナース｜時給2,400円×残業ゼロ契約！正社員に縛られない日勤長期派遣・応援ナース実践記';
      setText('brandSubLabel', '日勤長期派遣・応援ナース専用ガイド');

      var heroImg = document.getElementById('fvHeroImg');
      if (heroImg) {
        heroImg.src = heroImg.src.replace(/fv-mag-nurse\.jpg/, 'fv-dispatch-nurse.jpg');
        heroImg.alt = '定時退勤後にオープンカフェでリラックスする長期派遣ナース';
      }

      setHtml('meIntroBubble', '<span class="t-red">夜勤5回に委員会・研究まで持ち帰り…</span><br>正社員の人間関係も限界なんだけど😭');
      setHtml('storyLeadP', 'そんな病棟帰りの夜、インスタを見てたら<br>看護学校の同期が<span class="t-pink">定時あがりでカフェ巡りや旅行</span>を楽しんでて…<br>思わずLINEしちゃったんです。');
      setText('line1b', '私、正社員を一旦やめて週4〜5日の日勤長期派遣にしたら、委員会もサービス残業もゼロになったよ〜✨');
      setText('line1c', 'それがね、長期派遣だと時給2,300〜2,400円とか普通にあって、夜勤なしでも月収35〜38万円くらい届くから手取りほぼ変わらないよ😂');
      setText('showcaseIntroP', '同期が切り替えた「日勤長期派遣」の条件に衝撃…');

      setHtml('clinicMetrics',
        '<div class="cm-cell"><span class="cm-lbl">派遣時給目安</span><span class="cm-val">2,200〜2,600円</span></div>' +
        '<div class="cm-cell"><span class="cm-lbl">月収目安</span><span class="cm-val">35〜42万円</span></div>' +
        '<div class="cm-cell"><span class="cm-lbl">委員会・残業</span><span class="cm-val">契約でゼロ</span></div>'
      );
      setText('clinicFoot', '週3〜5日の長期派遣（2ヶ月〜）／雇用契約書で残業なし明記');
      setHtml('shockHeadline', '委員会と残業で削られてた私には、<br>「正社員を一旦休む」って目からウロコ！');

      // 3大ルート枠も長期派遣・応援ナース専用3スタイルへ完全置換
      setText('routesBadge', '週3〜5日長期派遣・応援ナース専門');
      setHtml('routesTitle', '正社員のしがらみをリセットできる<br>「高時給派遣3つの働き方」');
      setHtml('routeCards',
        '<div class="route-card route-card--3">' +
          '<div class="rc-top"><span class="rc-tag">スタイル① クリニック外来</span><span class="rc-pay">時給2,300〜2,500円</span></div>' +
          '<p class="rc-name">週4〜5日・残業ゼロ契約の長期派遣（月収36〜40万円）</p>' +
          '<ul class="rc-specs"><li>委員会・勉強会・リーダー業務・持ち帰り仕事が一切なし</li><li>雇用契約書で勤務時間が決まるため定時ピタ退勤しやすい</li></ul>' +
        '</div>' +
        '<div class="route-card route-card--2">' +
          '<div class="rc-top"><span class="rc-tag">スタイル② 健診・デイ派遣</span><span class="rc-pay">時給2,050〜2,350円</span></div>' +
          '<p class="rc-name">週3〜5日・急変ストレスほぼなしの穏やか日勤派遣</p>' +
          '<ul class="rc-specs"><li>採血・バイタル測定中心でブランク明けや体力温存に人気</li><li>人間関係が合わなければ契約満了で気持ちよく次へ移れる</li></ul>' +
        '</div>' +
        '<div class="route-card route-card--1">' +
          '<div class="rc-top"><span class="rc-tag">スタイル③ 期間限定・応援</span><span class="rc-pay">月収42〜45万円目安</span></div>' +
          '<p class="rc-name">3〜6ヶ月集中でガッツリ貯める高収入・応援ナース</p>' +
          '<ul class="rc-specs"><li>都市圏・北海道・沖縄など家具家電付き寮完備の応援枠が充実</li><li>満了後にまとまった長期旅行や自分の時間を確保する人も多数</li></ul>' +
        '</div>'
      );

      setText('swipeHeadText', '＼実際の非公開「長期派遣・応援枠」を覗き見／');

      // モザイク求人の透け文字（.m-fake-rows）まで正社員美容残骸を100%排除！
      var dispatchJobs = [
        {
          cat: '長期派遣・健診センター',
          tag: '週4〜5日枠の例',
          fake: '一般財団法人 〇〇総合健診クリニック（3ヶ月更新・長期派遣）<br>最寄駅：〇〇駅 徒歩4分／採血・計測メイン・委員会なし',
          pay: '時給 2,300円〜',
          sub: '月収目安 36.8万円〜（週5日日勤・地域目安 時給 2,050円〜）',
          cond: '8:30〜17:00定時／残業なし契約／日祝固定休み'
        },
        {
          cat: '長期派遣・クリニック外来',
          tag: '残業ゼロ契約の例',
          fake: '医療法人 〇〇内科・皮膚科クリニック（週3〜5日・長期派遣）<br>最寄駅：〇〇駅 徒歩3分／委員会・勉強会なし・定時退勤',
          pay: '時給 2,400円〜',
          sub: '月収目安 38.4万円〜（週5日日勤・地域目安 時給 2,200円〜）',
          cond: '9:00〜18:00／雇用契約書で残業ゼロ明記／更新自由'
        },
        {
          cat: '期間限定・応援ナース',
          tag: '高収入3〜6ヶ月の例',
          fake: '医療法人 〇〇病院・クリニック応援ナース枠（3〜6ヶ月契約）<br>家具家電付き寮・赴任旅費支給相談可／期間満了で更新自由',
          pay: '月収 45.0万円〜',
          sub: '高時給換算 時給 2,350円〜2,600円（3〜6ヶ月期間限定OK）',
          cond: '日勤専従相談可／人間関係のしがらみゼロ／寮相談OK'
        }
      ];
      dispatchJobs.forEach(function (dj, idx) {
        var slot = document.querySelector('[data-job-slot="' + idx + '"]');
        if (!slot) return;
        var c = slot.querySelector('.m-cat');
        var tg = slot.querySelector('.m-sec-tag');
        var fk = slot.querySelector('.m-fake-rows');
        var pb = slot.querySelector('.m-pay-big');
        var ps = slot.querySelector('.m-pay-sub');
        var cd = slot.querySelector('.m-cond');
        if (c) c.textContent = dj.cat;
        if (tg) tg.textContent = dj.tag;
        if (fk) fk.innerHTML = dj.fake;
        if (pb) pb.textContent = dj.pay;
        if (ps) ps.textContent = dj.sub;
        if (cd) cd.textContent = dj.cond;
      });

      // 最大否認条件（1日単発バイトのみ希望は対象外）フィルターを表示
      setText('midCtaMicro', '＼ 週3〜5日の長期派遣・応援ナース非公開枠をチェック ／');
      setText('midCtaTop', '創業30年超・登録14万人超・利用無料');
      setText('botCtaMicro', '＼ 委員会・残業ゼロの日勤長期派遣枠を無料で覗く ／');
      setText('botCtaTop', '週3〜5日長期派遣・応援ナース対象（完全無料）');
      var midFilter = document.getElementById('midDispatchFilter');
      var botFilter = document.getElementById('botDispatchFilter');
      if (midFilter) midFilter.hidden = false;
      if (botFilter) botFilter.hidden = false;

      // 利用者の声2件も派遣実績へ完全同期
      setText('voiceHeading', '＼ 長期派遣へ切り替えた看護師のリアルな声 ／');
      var voices = document.querySelectorAll('.story-voice-card');
      if (voices[0]) {
        var h0 = voices[0].querySelectorAll('.sv-head span');
        if (h0[1]) h0[1].textContent = '日勤長期派遣へ切替';
        var a0 = voices[0].querySelector('.sv-after');
        if (a0) a0.textContent = '時給2,400円で定時退勤！';
        var t0 = voices[0].querySelector('.sv-text');
        if (t0) t0.innerHTML = '正社員を離れるのは最初不安だったけど、<span class="hl-y t-red">時給2,400円の日勤長期派遣で手取りほぼ維持＋委員会も持ち帰りもゼロ！</span>雇用契約書で残業なしが決まっているので毎日定時で帰れて最高です。';
      }
      if (voices[1]) {
        var h1 = voices[1].querySelectorAll('.sv-head span');
        if (h1[1]) h1[1].textContent = '応援・長期派遣ナースへ';
        var a1 = voices[1].querySelector('.sv-after');
        if (a1) a1.textContent = '人間関係リセット＆週4日！';
        var t1 = voices[1].querySelector('.sv-text');
        if (t1) t1.innerHTML = '病棟の人間関係に疲れて長期派遣へ。<span class="hl-y t-red">もし合わなくても契約期間で区切れる安心感</span>があるだけで心がすごく軽くなりました。社会保険も入れて自分のペースで働けています！';
      }

      // LINEトーク②・非公開理由・6チップ・コツ・FAQの正社員残骸（内定・書類添削・3〜6ヶ月等）を完全一掃
      setText('line2a', 'でもさ、派遣会社って登録した瞬間から夜勤明けに鬼電きたりしない？それ一番しんどいんだけど💦');
      setText('line2b', 'そこ大事だよね！スーパーナースは創業30年超の老舗だから無理な押し付けもないし、登録後の本人確認・希望ヒアリング電話（数分）のあとはマイページやLINE・メール中心で派遣枠を見比べられてラクだったよ😊');
      setText('line2c', '最初の本人確認電話のあとは自分のペースで派遣枠を選べるんだ！委員会も残業もないなら今すぐ枠を見てみたい✨');
      setHtml('phoneFlowNote',
        '📞 <strong>登録後のスムーズなご案内ステップ：</strong><br>' +
        'Web登録後の<strong>初回本人確認・資格確認のお電話（数分）</strong>で「週3〜5日の日勤長期派遣（または応援ナース）希望」とお伝えいただくと、一般非公開の高時給派遣枠を優先案内してもらえます（※1日単発バイトのみご希望の方は対象外です）。'
      );
      setText('secretTitle', 'なぜ「高時給×残業ゼロ」の長期派遣枠は表に出ないの？');
      setHtml('secretList',
        '<li>時給2,300円超×日勤のみの好条件枠は公開すると<span class="t-red">すぐ枠が埋まってしまう</span>から</li>' +
        '<li>クリニック・健診施設が<span class="hl-y">創業30年超の老舗・スーパーナースへ優先依頼</span>するから</li>' +
        '<li>登録して本人確認を済ませた方に<span class="t-red">新着の非公開派遣枠から順番に案内</span>される仕組みだから！</li>'
      );
      setHtml('supportLeadP', 'しかも、派遣ならではの面倒な手続きは<br><span class="hl-y t-red">専任コーディネーターにお任せで完全無料！</span>');
      setHtml('supportChips',
        '<span class="sp-chip">✓ 高時給の日勤長期派遣枠</span>' +
        '<span class="sp-chip">✓ 残業・業務範囲を書面明記</span>' +
        '<span class="sp-chip">✓ 社会保険・有給制度完備</span>' +
        '<span class="sp-chip">✓ 職場見学も担当者が同行</span>' +
        '<span class="sp-chip">✓ 更新も満了も自分で選べる</span>' +
        '<span class="sp-chip">✓ 紹介予定派遣・応援枠も豊富</span>'
      );
      setText('weekCompareHead', '正社員から日勤長期派遣に変えた1週間');
      setHtml('weekBeforeCol',
        '<span class="wc-tag wc-tag--b">病棟正社員時代</span><br>' +
        '・夜勤＋委員会で休日消滅<br>' +
        '・派閥や人間関係で胃痛<br>' +
        '・残業続きで20時過ぎ帰宅'
      );
      setHtml('weekAfterCol',
        '<span class="wc-tag wc-tag--a">長期派遣シフト後</span><br>' +
        '・委員会も残業もゼロに<br>' +
        '・週3〜5日で休日を確保<br>' +
        '・高時給で手取りも維持'
      );
      setHtml('tipStripBox',
        '💡 <strong>人気の長期派遣枠を押さえるコツ：</strong>今の職場の退職日が確定していなくても、<span class="hl-y">「1〜3ヶ月後スタート希望（週3〜5日の長期派遣）」</span>として先に無料登録＆本人確認を済ませておくと、残業ゼロの高時給日勤枠が空いた瞬間に優先案内を受けられます◎'
      );
      setHtml('faqItem2',
        '<p class="faq-q">Q. 1日だけの単発バイトでも登録できますか？</p>' +
        '<p class="faq-a">A. 本ページでご案内している非公開枠サポートは「週3〜5日の長期派遣（2ヶ月以上）・紹介予定派遣・期間限定の応援ナース」をご希望の正看護師・准看護師の方が対象となります（1日単発バイトのみご希望の方は対象外です）。</p>'
      );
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
        btn.setAttribute('data-aff-id', effId);
        btn.setAttribute('href', tr.buildTrackedUrl(aObj.url, origAffId, placement, ''));
        btn.textContent = '詳細を見る ▶';
        if (aObj.themeColor) btn.style.background = aObj.themeColor;
      }
    };
    syncAlt('rank2', 'levwell', 'rank2_main');
    syncAlt('rank3', 'supernurse', 'rank3_main');

    if (typeof tr.bindAffiliateLinks === 'function') {
      tr.bindAffiliateLinks();
    }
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

  function initStickyBar() {
    var bar = document.getElementById('stickyCtaBar');
    if (!bar) return;
    var toggle = function () {
      var sy = window.pageYOffset || document.documentElement.scrollTop || 0;
      bar.classList.toggle('is-visible', sy > 240);
    };
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncVariantStory();
    initMosaicSwipe();
    initStickyBar();
  });
})();
