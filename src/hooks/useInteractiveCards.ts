import { useEffect } from "react";

/**
 * 3D Perspective Tilt and Holographic Spotlight Engine:
 * 1. Tracks cursor coordinates within the card (--cmx, --cmy)
 * 2. Dynamically calculates rotateX and rotateY (-6.5deg to +6.5deg) based on distance from center
 * 3. Applies border beam glow follow effect
 * 4. Resets card orientation smoothly on mouseleave
 */
export function useInteractiveCards() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }

    let currentCard: HTMLElement | null = null;
    let rafId = 0;
    let lastTarget: HTMLElement | null = null;
    let lastClientX = 0;
    let lastClientY = 0;

    const resetCurrentCard = () => {
      if (currentCard) {
        currentCard.style.setProperty("--rx", "0deg");
        currentCard.style.setProperty("--ry", "0deg");
        currentCard = null;
      }
    };

    const processMouseMove = () => {
      rafId = 0;
      const target = lastTarget;
      if (!target) return;

      const card = target.closest<HTMLElement>(".interactive-card");

      if (currentCard && currentCard !== card) {
        resetCurrentCard();
      }

      if (!card) return;

      currentCard = card;
      const rect = card.getBoundingClientRect();
      const x = lastClientX - rect.left;
      const y = lastClientY - rect.top;

      if (window.innerWidth <= 640) {
        card.style.setProperty("--cmx", `${x}px`);
        card.style.setProperty("--cmy", `${y}px`);
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        return;
      }

      // 3D Tilt calculation based on cursor offset from card center (desktop)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / Math.max(centerX, 1)) * 6.5;
      const rotateX = -((y - centerY) / Math.max(centerY, 1)) * 6.5;

      card.style.setProperty("--cmx", `${x}px`);
      card.style.setProperty("--cmy", `${y}px`);
      card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
      card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastTarget = e.target as HTMLElement | null;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(processMouseMove);
      }
    };

    const handleMouseLeave = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTarget = null;
      resetCurrentCard();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleMouseLeave);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      resetCurrentCard();
    };
  }, []);
}
