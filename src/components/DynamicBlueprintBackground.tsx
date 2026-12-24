"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  crosshair: boolean;
}

export function DynamicBlueprintBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(false);

  useEffect(() => {
    isDarkRef.current = resolvedTheme === "dark";
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let nodes: NodePoint[] = [];
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const initNodes = () => {
      const count = width < 640 ? 24 : width < 1024 ? 38 : 52;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: idx % 5 === 0 ? 2.4 : 1.5,
        crosshair: idx % 9 === 0,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const dark = isDarkRef.current;
      const maxDist = width < 640 ? 125 : 165;
      const pointerDist = 190;

      const lineColor = dark ? "96, 165, 250" : "20, 40, 75";
      const nodeColor = dark ? "147, 197, 253" : "59, 110, 165";
      const lineMaxAlpha = dark ? 0.22 : 0.14;
      const pointerAlpha = dark ? 0.34 : 0.22;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        if (!prefersReduced) {
          a.x += a.vx;
          a.y += a.vy;

          if (a.x < -20) a.x = width + 20;
          if (a.x > width + 20) a.x = -20;
          if (a.y < -20) a.y = height + 20;
          if (a.y > height + 20) a.y = -20;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * lineMaxAlpha;
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < pointerDist) {
            const alpha = (1 - pdist / pointerDist) * pointerAlpha;
            ctx.strokeStyle = `rgba(${nodeColor}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = `rgba(${nodeColor}, ${dark ? 0.45 : 0.34})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        if (n.crosshair) {
          ctx.strokeStyle = `rgba(${nodeColor}, ${dark ? 0.32 : 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(n.x - 6, n.y);
          ctx.lineTo(n.x + 6, n.y);
          ctx.moveTo(n.x, n.y - 6);
          ctx.lineTo(n.x, n.y + 6);
          ctx.stroke();
        }
      }
    };

    const tick = () => {
      if (!document.hidden) {
        drawFrame();
      }
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    tick();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--bg-canvas)]"
    >
      {/* Subtle architectural blueprint hairlines */}
      <div className="blueprint-bg absolute inset-0 opacity-90" />

      {/* Drifting ambient light blooms */}
      <div className="ambient-orb-a absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-sky-400/12 blur-3xl dark:bg-blue-500/14" />
      <div className="ambient-orb-b absolute -bottom-28 right-0 h-[460px] w-[460px] rounded-full bg-indigo-400/10 blur-3xl dark:bg-cyan-500/12" />

      {/* Interactive live structural finite-element truss mesh */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
