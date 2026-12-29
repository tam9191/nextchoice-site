/**
 * マンション投資ちゃん LP-2（Meta/SNS広告向け・JPリターンズ専任 漫画記事LP）制御
 * - 記事内の実績（入居率99.98%・仲介料0円等）と飛び先・社名を100% JPリターンズで統一
 *   （他社名にJP実績が誤表示される事故を構造的に排除・広告計測sidはad-tags.jsが自動付与）
 * - 悪化シナリオ通過後にのみスリム追従CTAを表示
 */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    // 悪化シナリオ（#stress-point）を通過した後にのみ追従CTA表示
    const sticky = document.getElementById("sb-sticky");
    const trigger = document.getElementById("stress-point");
    if (sticky && trigger) {
      const onScroll = () => {
        const rect = trigger.getBoundingClientRect();
        sticky.classList.toggle("is-visible", rect.bottom < window.innerHeight * 0.65);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  });
})();
