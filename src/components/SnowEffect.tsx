import { useEffect, useRef } from "react";

type FlakeKind = "far" | "mid" | "crystal";

interface AmbientFlake {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  vy: number;
  driftSpeed: number;
  driftAmp: number;
  phase: number;
  rotation: number;
  spin: number;
  kind: FlakeKind;
}

interface SplashFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  age: number;
  life: number;
  rotation: number;
  spin: number;
  isCrystal: boolean;
  color: string;
}

const MAX_SPLASH_PARTICLES = 180;
const SPLASH_COLORS = ["#ffffff", "#fff7ed", "#e0f2fe", "#ffd2a8"] as const;

function getAmbientCount(width: number, height: number): number {
  return Math.min(Math.max(Math.round((width * height) / 26000), 28), 75);
}

function createAmbientFlake(
  width: number,
  height: number,
  fromTop: boolean,
): AmbientFlake {
  const roll = Math.random();
  const kind: FlakeKind = roll < 0.45 ? "far" : roll < 0.8 ? "mid" : "crystal";

  if (kind === "far") {
    return {
      x: Math.random() * width,
      y: fromTop ? -6 - Math.random() * 24 : Math.random() * height,
      radius: 1.3 + Math.random() * 0.9,
      opacity: 0.22 + Math.random() * 0.13,
      vy: 0.45 + Math.random() * 0.4,
      driftSpeed: 0.008 + Math.random() * 0.01,
      driftAmp: 0.2 + Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
      rotation: 0,
      spin: 0,
      kind,
    };
  }

  if (kind === "mid") {
    return {
      x: Math.random() * width,
      y: fromTop ? -8 - Math.random() * 24 : Math.random() * height,
      radius: 2.3 + Math.random() * 1.3,
      opacity: 0.34 + Math.random() * 0.16,
      vy: 0.85 + Math.random() * 0.5,
      driftSpeed: 0.01 + Math.random() * 0.012,
      driftAmp: 0.3 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      rotation: 0,
      spin: 0,
      kind,
    };
  }

  return {
    x: Math.random() * width,
    y: fromTop ? -10 - Math.random() * 24 : Math.random() * height,
    radius: 4.0 + Math.random() * 2.0,
    opacity: 0.32 + Math.random() * 0.2,
    vy: 0.75 + Math.random() * 0.5,
    driftSpeed: 0.009 + Math.random() * 0.012,
    driftAmp: 0.32 + Math.random() * 0.35,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.018,
    kind,
  };
}

function drawSoftFlake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  alpha: number,
): void {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  grad.addColorStop(0, `rgba(255, 250, 245, ${alpha})`);
  grad.addColorStop(0.55, `rgba(255, 244, 232, ${alpha * 0.65})`);
  grad.addColorStop(1, "rgba(255, 244, 232, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
  alpha: number,
  color: string,
  lineWidth: number,
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";

  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    ctx.moveTo(0, 0);
    ctx.lineTo(cos * size, sin * size);

    const branchStart = size * 0.56;
    const branchLen = size * 0.36;
    const bx = cos * branchStart;
    const by = sin * branchStart;

    const leftAngle = angle - 0.55;
    ctx.moveTo(bx, by);
    ctx.lineTo(
      bx + Math.cos(leftAngle) * branchLen,
      by + Math.sin(leftAngle) * branchLen,
    );

    const rightAngle = angle + 0.55;
    ctx.moveTo(bx, by);
    ctx.lineTo(
      bx + Math.cos(rightAngle) * branchLen,
      by + Math.sin(rightAngle) * branchLen,
    );
  }
  ctx.stroke();
  ctx.restore();
}

export default function SnowEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let ambient: AmbientFlake[] = [];
    const splash: SplashFlake[] = [];
    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getAmbientCount(width, height);
      if (ambient.length < targetCount) {
        while (ambient.length < targetCount) {
          ambient.push(createAmbientFlake(width, height, false));
        }
      } else if (ambient.length > targetCount) {
        ambient = ambient.slice(0, targetCount);
      }
    };

    resize();

    const spawnSplash = (x: number, y: number) => {
      const count = 18;
      for (let i = 0; i < count; i++) {
        if (splash.length >= MAX_SPLASH_PARTICLES) {
          splash.shift();
        }
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.42;
        const speed = 1.9 + Math.random() * 3.4;
        const isCrystal = i < 11;
        splash.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: isCrystal
            ? 4.5 + Math.random() * 4.0
            : 2.0 + Math.random() * 1.5,
          opacity: 0.85 + Math.random() * 0.1,
          age: 0,
          life: 40 + Math.random() * 14,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.16,
          isCrystal,
          color: SPLASH_COLORS[i % SPLASH_COLORS.length],
        });
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      spawnSplash(e.clientX, e.clientY);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // 1. Multi-layer non-intrusive ambient snowfall
      for (let i = 0; i < ambient.length; i++) {
        const flake = ambient[i];
        flake.phase += flake.driftSpeed * dt;
        flake.x += Math.sin(flake.phase) * flake.driftAmp * dt;
        flake.y += flake.vy * dt;
        flake.rotation += flake.spin * dt;

        if (flake.y > height + 12) {
          ambient[i] = createAmbientFlake(width, height, true);
          continue;
        }
        if (flake.x < -12) flake.x = width + 12;
        if (flake.x > width + 12) flake.x = -12;

        if (flake.kind === "crystal") {
          drawCrystal(
            ctx,
            flake.x,
            flake.y,
            flake.radius,
            flake.rotation,
            flake.opacity,
            "#fff7ed",
            1.1,
          );
        } else if (flake.kind === "mid") {
          ctx.globalAlpha = 1;
          drawSoftFlake(ctx, flake.x, flake.y, flake.radius, flake.opacity);
        } else {
          ctx.globalAlpha = flake.opacity;
          ctx.fillStyle = "#fff7ed";
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Cursor click/tap snowflake splash particles
      const drag = Math.pow(0.94, dt);
      for (let i = splash.length - 1; i >= 0; i--) {
        const p = splash[i];
        p.age += dt;
        if (p.age >= p.life) {
          splash.splice(i, 1);
          continue;
        }

        p.vx *= drag;
        p.vy = p.vy * drag + 0.09 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.spin * dt;

        const progress = p.age / p.life;
        const alpha = p.opacity * Math.pow(1 - progress, 1.45);
        if (alpha <= 0.01) continue;

        if (p.isCrystal) {
          drawCrystal(ctx, p.x, p.y, p.size, p.rotation, alpha, p.color, 1.25);
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== 0) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (!document.hidden) {
      startLoop();
    }

    return () => {
      stopLoop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      ctx.clearRect(0, 0, width, height);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-snow-canvas="true"
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[55] select-none"
    />
  );
}
