"use client";

import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
}

const GRID_SPACING = 24;
const BASE_RADIUS = 1.15;
const MAX_RADIUS_BOOST = 0.95;
const INFLUENCE_RADIUS = 175;
const PUSH_STRENGTH = 3.5;
const LERP_FACTOR = 0.14;

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: Dot[] = [];
    let rafId = 0;
    let isRunning = false;

    // Raw pointer coordinates vs smoothly interpolated cursor state
    const target = { x: -9999, y: -9999, active: false };
    const current = { x: -9999, y: -9999, alpha: 0 };

    const startLoop = () => {
      if (reducedMotion || isRunning) return;
      isRunning = true;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const buildGrid = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const offsetX = (width % GRID_SPACING) / 2;
      const offsetY = (height % GRID_SPACING) / 2;

      for (let x = offsetX; x <= width; x += GRID_SPACING) {
        for (let y = offsetY; y <= height; y += GRID_SPACING) {
          dots.push({ x, y });
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly interpolate cursor position and fade intensity
      if (target.active) {
        if (current.x < -1000) {
          current.x = target.x;
          current.y = target.y;
        } else {
          current.x += (target.x - current.x) * LERP_FACTOR;
          current.y += (target.y - current.y) * LERP_FACTOR;
        }
        current.alpha += (1 - current.alpha) * 0.12;
      } else {
        current.alpha += (0 - current.alpha) * 0.08;
      }

      // Soft radial spotlight following the cursor
      if (current.alpha > 0.01) {
        const glow = ctx.createRadialGradient(
          current.x,
          current.y,
          0,
          current.x,
          current.y,
          INFLUENCE_RADIUS * 1.15
        );
        glow.addColorStop(0, `rgba(37, 99, 235, ${0.11 * current.alpha})`);
        glow.addColorStop(0.45, `rgba(59, 130, 246, ${0.045 * current.alpha})`);
        glow.addColorStop(1, "rgba(59, 130, 246, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      const radiusSq = INFLUENCE_RADIUS * INFLUENCE_RADIUS;

      // Base neutral dots
      ctx.fillStyle = "rgba(15, 45, 89, 0.13)";
      ctx.beginPath();

      const highlighted: Array<{
        x: number;
        y: number;
        r: number;
        t: number;
      }> = [];

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        if (current.alpha > 0.01) {
          const dx = dot.x - current.x;
          const dy = dot.y - current.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            const linear = 1 - dist / INFLUENCE_RADIUS;
            // Smooth cubic falloff
            const t = linear * linear * (3 - 2 * linear) * current.alpha;

            let drawX = dot.x;
            let drawY = dot.y;

            if (dist > 0.5) {
              const push = Math.sin(linear * Math.PI) * PUSH_STRENGTH * current.alpha;
              drawX += (dx / dist) * push;
              drawY += (dy / dist) * push;
            }

            highlighted.push({
              x: drawX,
              y: drawY,
              r: BASE_RADIUS + MAX_RADIUS_BOOST * t,
              t,
            });
            continue;
          }
        }

        ctx.moveTo(dot.x + BASE_RADIUS, dot.y);
        ctx.arc(dot.x, dot.y, BASE_RADIUS, 0, Math.PI * 2);
      }
      ctx.fill();

      // Highlighted blue dots within cursor radius
      for (let i = 0; i < highlighted.length; i++) {
        const h = highlighted[i];
        const alpha = 0.13 + h.t * 0.72;
        const r = Math.round(15 + h.t * 22); // #0f2d59 -> #2563eb
        const g = Math.round(45 + h.t * 54);
        const b = Math.round(89 + h.t * 146);

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        const targetAlpha = target.active ? 1 : 0;
        const settled =
          Math.abs(current.alpha - targetAlpha) < 0.005 &&
          (!target.active ||
            (Math.abs(target.x - current.x) < 0.05 &&
              Math.abs(target.y - current.y) < 0.05));

        if (settled) {
          isRunning = false;
        } else {
          rafId = window.requestAnimationFrame(drawFrame);
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      target.x = e.clientX;
      target.y = e.clientY;
      target.active = true;
      startLoop();
    };

    const handlePointerLeave = () => {
      target.active = false;
      startLoop();
    };

    const handleResize = () => {
      buildGrid();
      drawFrame();
    };

    buildGrid();
    drawFrame();

    window.addEventListener("resize", handleResize);
    if (!reducedMotion) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
      window.addEventListener("blur", handlePointerLeave);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Subtle ambient top-center blue glow */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, rgba(59, 130, 246, 0.04) 50%, transparent 75%)",
        }}
      />
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
