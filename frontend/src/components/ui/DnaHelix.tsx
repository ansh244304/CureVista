import { useEffect, useRef } from "react";

type DnaHelixProps = {
  className?: string;
};

type Vec3 = { x: number; y: number; z: number };

type Drawable = {
  z: number;
  draw: (ctx: CanvasRenderingContext2D) => void;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const rotateX = (p: Vec3, angle: number): Vec3 => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
};

const rotateZ = (p: Vec3, angle: number): Vec3 => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z };
};

const rotateY = (p: Vec3, angle: number): Vec3 => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
};

export default function DnaHelix({ className = "" }: DnaHelixProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const strandA = styles.getPropertyValue("--color-brand-600").trim() || "#0d9488";
    const strandB = "#1e4e68";
    const rungColor = "#5fbdb1";

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mediaQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let running = false;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rotation = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let tiltX = 0;
    let tiltY = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (time: number, animate: boolean) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (width === 0 || height === 0) return;

      if (animate) {
        rotation = time * 0.00035;
      }

      tiltX = lerp(tiltX, targetTiltX, 0.06);
      tiltY = lerp(tiltY, targetTiltY, 0.06);

      const cx = width * 0.54;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.17;
      const length = Math.min(height * 0.78, 440);
      const turns = 2.2;
      const points = 28;
      const stepY = length / (points - 1);
      const startY = -length / 2;
      const baseTilt = (30 * Math.PI) / 180;
      const perspective = Math.min(width, height) * 1.7;

      const drawables: Drawable[] = [];

      const project = (p: Vec3) => {
        let v = { ...p };
        v = rotateY(v, rotation);
        v = rotateZ(v, baseTilt);
        v = rotateX(v, tiltX);
        v = rotateY(v, tiltY);
        const scale = perspective / (perspective - v.z);
        return {
          x: cx + v.x * scale,
          y: cy + v.y * scale,
          z: v.z,
          scale,
        };
      };

      for (let i = 0; i < points; i++) {
        const t = (i / (points - 1)) * Math.PI * 2 * turns;
        const y = startY + i * stepY;
        const a: Vec3 = { x: Math.cos(t) * radius, y, z: Math.sin(t) * radius };
        const b: Vec3 = { x: Math.cos(t + Math.PI) * radius, y, z: Math.sin(t + Math.PI) * radius };

        const pa = project(a);
        const pb = project(b);
        const depthA = (pa.z / radius + 1) / 2;
        const depthB = (pb.z / radius + 1) / 2;

        const rungAlpha = 0.16 + ((depthA + depthB) / 2) * 0.32;
        const rungWidth = 1 + ((depthA + depthB) / 2) * 0.8;
        drawables.push({
          z: (pa.z + pb.z) / 2,
          draw: (context) => {
            context.strokeStyle = rungColor;
            context.globalAlpha = rungAlpha;
            context.lineWidth = rungWidth;
            context.beginPath();
            context.moveTo(pa.x, pa.y);
            context.lineTo(pb.x, pb.y);
            context.stroke();
            context.globalAlpha = 1;
          },
        });

        const makeSphere = (p: typeof pa, color: string, depth: number) => {
          const r = (2.2 + depth * 3.1) * clamp(p.scale, 0.75, 1.35);
          const alpha = 0.34 + depth * 0.62;
          drawables.push({
            z: p.z,
            draw: (context) => {
              context.globalAlpha = alpha;
              context.fillStyle = color;
              context.beginPath();
              context.arc(p.x, p.y, r, 0, Math.PI * 2);
              context.fill();

              context.globalAlpha = alpha * 0.32;
              context.fillStyle = "#ffffff";
              context.beginPath();
              context.arc(p.x - r * 0.28, p.y - r * 0.28, Math.max(0.6, r * 0.35), 0, Math.PI * 2);
              context.fill();
              context.globalAlpha = 1;
            },
          });
        };

        makeSphere(pa, strandA, depthA);
        makeSphere(pb, strandB, depthB);
      }

      drawables.sort((a, b) => a.z - b.z);
      for (const item of drawables) item.draw(ctx);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(rafId);
    };

    const frame = (time: number) => {
      if (!running) return;
      drawFrame(time, true);
      rafId = requestAnimationFrame(frame);
    };

    const renderStill = () => {
      drawFrame(0, false);
    };

    const start = () => {
      if (running || reducedMotion || !isVisible || !isTabVisible) return;
      running = true;
      rafId = requestAnimationFrame(frame);
    };

    const sync = () => {
      if (reducedMotion || !isVisible || !isTabVisible) {
        stop();
        renderStill();
      } else {
        start();
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;
      targetTiltY = clamp(nx * 0.35, -0.35, 0.35);
      targetTiltX = clamp(-ny * 0.2, -0.2, 0.2);
      if (reducedMotion) renderStill();
    };

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      sync();
    };

    const handleMotionChange = () => {
      reducedMotion = mediaQuery.matches;
      sync();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        sync();
      },
      { threshold: 0.1 }
    );

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!running) renderStill();
    });

    resize();
    observer.observe(canvas);
    resizeObserver.observe(canvas);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleMotionChange);
    } else {
      mediaQuery.addListener(handleMotionChange);
    }

    sync();

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", handleMotionChange);
      } else {
        mediaQuery.removeListener(handleMotionChange);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`.trim()}
    />
  );
}
