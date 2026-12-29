/**
 * マンション投資ちゃん LP-B（Squad beyond 漫画記事LP・JPリターンズ専任）
 * すべてのCTAリンクと計測サブID（sid）は ad-tags.js が自動で JPリターンズA8リンクへ刻印します。
 */
(function () {
  // 記事読了率の軽量計測（50%・90%）
  let sent50 = false;
  let sent90 = false;
  window.addEventListener("scroll", function () {
    const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const pct = (window.scrollY / docH) * 100;
    if (!sent50 && pct >= 50) {
      sent50 = true;
      if (window.AssetNaviTracking) window.AssetNaviTracking.emitEvent("StoryScroll50", {});
    }
    if (!sent90 && pct >= 90) {
      sent90 = true;
      if (window.AssetNaviTracking) window.AssetNaviTracking.emitEvent("StoryScroll90", {});
    }
  }, { passive: true });
})();
