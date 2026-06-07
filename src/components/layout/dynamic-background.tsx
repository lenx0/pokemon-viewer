"use client";

import { useEffect, useRef } from "react";

/**
 * Futuristic background: drifting particle field on a canvas, layered over
 * animated aurora gradient blobs and a faint masked grid. Pointer movement
 * gently parallaxes the particles. Honors prefers-reduced-motion.
 */
export function DynamicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    type P = { x: number; y: number; vx: number; vy: number; r: number; hue: number; a: number };
    let particles: P[] = [];

    function build() {
      w = canvas!.clientWidth;
      h = canvas!.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(110, Math.floor((w * h) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 2.2 + 0.6,
        hue: 220 + Math.random() * 120,
        a: Math.random() * 0.5 + 0.2,
      }));
    }

    function frame() {
      ctx!.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      const ox = (pointer.x - 0.5) * 40;
      const oy = (pointer.y - 0.5) * 40;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        const px = p.x + ox * (p.r / 3);
        const py = p.y + oy * (p.r / 3);

        ctx!.beginPath();
        ctx!.arc(px, py, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `hsla(${p.hue}, 90%, 70%, ${p.a})`;
        ctx!.shadowBlur = 12;
        ctx!.shadowColor = `hsla(${p.hue}, 90%, 65%, ${p.a})`;
        ctx!.fill();

        // link nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 12000) {
            ctx!.beginPath();
            ctx!.moveTo(px, py);
            ctx!.lineTo(q.x + ox * (q.r / 3), q.y + oy * (q.r / 3));
            ctx!.strokeStyle = `hsla(250, 90%, 70%, ${0.06 * (1 - dist / 12000)})`;
            ctx!.lineWidth = 1;
            ctx!.shadowBlur = 0;
            ctx!.stroke();
          }
        }
      }
      raf = requestAnimationFrame(frame);
    }

    function onResize() {
      build();
    }
    function onPointer(e: PointerEvent) {
      pointer.tx = e.clientX / window.innerWidth;
      pointer.ty = e.clientY / window.innerHeight;
    }

    build();
    if (!reduced) {
      raf = requestAnimationFrame(frame);
      window.addEventListener("pointermove", onPointer);
    } else {
      // static single paint
      frame();
      cancelAnimationFrame(raf);
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
      {/* Aurora blobs */}
      <div className="absolute -left-32 -top-40 h-[42rem] w-[42rem] rounded-full bg-violet-600/30 blur-[120px] animate-float-slow" />
      <div className="absolute right-[-12rem] top-10 h-[38rem] w-[38rem] rounded-full bg-sky-500/25 blur-[120px] animate-float" />
      <div className="absolute bottom-[-16rem] left-1/3 h-[40rem] w-[40rem] rounded-full bg-fuchsia-500/20 blur-[130px] animate-float-slow" />
      <div className="absolute left-1/2 top-1/3 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[110px] animate-pulse-glow" />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Masked grid + vignette */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,var(--bg)_100%)]" />
    </div>
  );
}
