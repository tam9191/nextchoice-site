/**
 * マンション投資ちゃん LP-B（Squad beyond 漫画記事LP・JPリターンズ専任）
 * - 記事読了率の軽量計測（50%・90%）
 * - 下部固定追従コンパクトCTAバーのスクロール表示制御
 */
(function () {
  let sent50 = false;
  let sent90 = false;
  const bar = document.getElementById("story-floating-cta");
  const finalSec = document.getElementById("final-cta-section");

  function onScroll() {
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
    if (bar) {
      const scrolledPastIntro = window.scrollY > 360;
      let nearFinal = false;
      if (finalSec) {
        const rect = finalSec.getBoundingClientRect();
        nearFinal = rect.top < window.innerHeight - 40 && rect.bottom > 60;
      }
      bar.classList.toggle("is-visible", scrolledPastIntro && !nearFinal);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("DOMContentLoaded", onScroll);
})();
