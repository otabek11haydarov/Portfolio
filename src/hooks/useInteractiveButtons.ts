import { useEffect } from "react";

/**
 * Global interactive button effects:
 * 1. Magnetic Pull & Cursor Spotlight (Radial Gradient follow)
 * 2. Diagonal Shimmer Sweep on hover
 * 3. 3D Press Scale depth on click
 * 4. Ripple Wave from click origin
 * 5. Neon 8-Particle Burst explosion
 */
export function useInteractiveButtons() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }

    let currentBtn: HTMLElement | null = null;
    let rafId = 0;
    let lastTarget: HTMLElement | null = null;
    let lastClientX = 0;
    let lastClientY = 0;

    const resetCurrentButton = () => {
      if (currentBtn) {
        currentBtn.style.setProperty("--tx", "0px");
        currentBtn.style.setProperty("--ty", "0px");
        currentBtn = null;
      }
    };

    const processMouseMove = () => {
      rafId = 0;
      const target = lastTarget;
      if (!target) return;

      const btn = target.closest<HTMLElement>(
        ".btn-interactive:not(:disabled)",
      );

      if (currentBtn && currentBtn !== btn) {
        resetCurrentButton();
      }

      if (!btn) return;

      currentBtn = btn;
      const rect = btn.getBoundingClientRect();
      const x = lastClientX - rect.left;
      const y = lastClientY - rect.top;

      // Magnetic pull (markazdan og'ish)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const deltaX = ((x - centerX) / Math.max(centerX, 1)) * 4.5;
      const deltaY = ((y - centerY) / Math.max(centerY, 1)) * 3.5;

      btn.style.setProperty("--mx", `${x}px`);
      btn.style.setProperty("--my", `${y}px`);
      btn.style.setProperty("--tx", `${deltaX.toFixed(2)}px`);
      btn.style.setProperty("--ty", `${deltaY.toFixed(2)}px`);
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
      resetCurrentButton();
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const btn = target.closest<HTMLElement>(
        ".btn-interactive:not(:disabled)",
      );
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const clickX = e.clientX ? e.clientX - rect.left : rect.width / 2;
      const clickY = e.clientY ? e.clientY - rect.top : rect.height / 2;

      // Clear any previous ripple waves inside this button
      btn.querySelectorAll(".btn-ripple-wave").forEach((el) => el.remove());

      // 1. Ripple to'lqini
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height) * 1.2;
      ripple.className = "btn-ripple-wave";
      ripple.style.position = "absolute";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${clickX}px`;
      ripple.style.top = `${clickY}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 620);

      // 2. 8 ta Neon zarracha portlashi (Particle Burst)
      if (e.clientX && e.clientY) {
        const palette = ["#f07f3c", "#ffd2a8", "#ea580c", "#f59e0b", "#fb923c"];
        for (let i = 0; i < 8; i++) {
          const p = document.createElement("span");
          p.className = "btn-burst-particle";
          const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.4 - 0.2);
          const dist = 26 + Math.random() * 28;
          p.style.left = `${e.clientX}px`;
          p.style.top = `${e.clientY}px`;
          p.style.backgroundColor = palette[i % palette.length];
          p.style.boxShadow = `0 0 10px ${palette[i % palette.length]}`;
          p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
          p.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
          document.body.appendChild(p);
          setTimeout(() => p.remove(), 660);
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleMouseLeave);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleMouseLeave);
      window.removeEventListener("click", handleClick);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      resetCurrentButton();
    };
  }, []);
}
