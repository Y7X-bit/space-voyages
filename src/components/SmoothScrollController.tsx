import { useEffect } from "react";

const SmoothScrollController = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let frameId = 0;
    let isAnimating = false;

    const clampTarget = () => {
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetY = Math.min(max, Math.max(0, targetY));
    };

    const tick = () => {
      const delta = targetY - currentY;
      currentY += delta * 0.12;

      if (Math.abs(delta) < 0.4) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        isAnimating = false;
        frameId = 0;
        return;
      }

      window.scrollTo(0, currentY);
      frameId = window.requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      if (isAnimating) return;
      isAnimating = true;
      frameId = window.requestAnimationFrame(tick);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      targetY += event.deltaY;
      clampTarget();
      startAnimation();
    };

    const onResize = () => clampTarget();
    const onScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return null;
};

export default SmoothScrollController;
