'use client';

import { useEffect, useRef } from 'react';
import type { Environment, ParticleKind } from '@/lib/environments';

interface P {
  kind: ParticleKind;
  x: number; y: number; vx: number; vy: number;
  r: number; rot: number; vr: number; color: string; life: number; depth: number;
}

/** Lightweight canvas atmosphere: petals, bubbles, gold dust, leaves, smoke, embers. */
export function ParticleCanvas({ env, mouse }: { env: Environment; mouse: { current: { x: number; y: number } } }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const envRef = useRef(env);
  envRef.current = env;
  const parts = useRef<P[]>([]);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const spawn = (initial: boolean): P => {
      const e = envRef.current;
      const kind = e.particles[Math.floor(Math.random() * e.particles.length)];
      const depth = 0.4 + Math.random() * 1.2;
      const base: P = {
        kind, depth,
        x: Math.random() * w,
        y: initial ? Math.random() * h : kind === 'bubble' || kind === 'ember' || kind === 'smoke' ? h + 20 : -20,
        vx: (Math.random() - 0.5) * 0.4, vy: 0,
        r: 2, rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 0.03,
        color: e.particleColors[Math.floor(Math.random() * e.particleColors.length)],
        life: 1,
      };
      switch (kind) {
        case 'petal': base.r = 7 + Math.random() * 9; base.vy = 0.5 + Math.random() * 0.8; break;
        case 'leaf': base.r = 8 + Math.random() * 10; base.vy = 0.4 + Math.random() * 0.7; break;
        case 'bubble': base.r = 2 + Math.random() * 7; base.vy = -(0.4 + Math.random() * 0.9); break;
        case 'ember': base.r = 1 + Math.random() * 2.4; base.vy = -(0.3 + Math.random() * 0.8); break;
        case 'smoke': base.r = 60 + Math.random() * 90; base.vy = -(0.15 + Math.random() * 0.3); base.life = 0.5; break;
        default: base.r = 0.8 + Math.random() * 1.8; base.vy = (Math.random() - 0.5) * 0.25; break;
      }
      base.y = initial ? Math.random() * h : base.y;
      return base;
    };

    const target = () => (w < 700 ? 34 : 70);
    parts.current = Array.from({ length: target() }, () => spawn(true));

    const draw = (p: P, ox: number, oy: number) => {
      const x = p.x + ox * p.depth, y = p.y + oy * p.depth;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life)) * (p.kind === 'smoke' ? 0.09 : 0.85);
      ctx.fillStyle = p.color;
      if (p.kind === 'petal') {
        ctx.beginPath();
        ctx.moveTo(0, -p.r);
        ctx.bezierCurveTo(p.r * 0.9, -p.r * 0.6, p.r * 0.8, p.r * 0.7, 0, p.r);
        ctx.bezierCurveTo(-p.r * 0.8, p.r * 0.7, -p.r * 0.9, -p.r * 0.6, 0, -p.r);
        ctx.fill();
      } else if (p.kind === 'leaf') {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 0.38, p.r, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.lineTo(0, p.r); ctx.stroke();
      } else if (p.kind === 'bubble') {
        ctx.strokeStyle = p.color; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha *= 0.6; ctx.beginPath(); ctx.arc(-p.r * 0.35, -p.r * 0.35, p.r * 0.25, 0, Math.PI * 2); ctx.fill();
      } else if (p.kind === 'smoke') {
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.r);
        g.addColorStop(0, p.color); g.addColorStop(1, 'transparent');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.shadowColor = p.color; ctx.shadowBlur = p.kind === 'ember' ? 10 : 6;
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    };

    let t = 0;
    const tick = () => {
      t += 1;
      ctx.clearRect(0, 0, w, h);
      const ox = (mouse.current.x - 0.5) * -30, oy = (mouse.current.y - 0.5) * -20;
      const e = envRef.current;
      const ps = parts.current;
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        // particles from a previous environment fade out
        if (!e.particles.includes(p.kind) || !e.particleColors.includes(p.color)) p.life -= 0.02;
        p.x += p.vx + Math.sin((t + i * 40) / 90) * (p.kind === 'petal' || p.kind === 'leaf' ? 0.6 : 0.15);
        p.y += p.vy * p.depth;
        p.rot += p.vr;
        if (p.life <= 0 || p.y > h + 60 || p.y < -200 || p.x < -200 || p.x > w + 200) ps.splice(i, 1);
        else draw(p, ox, oy);
      }
      while (ps.length < target()) ps.push(spawn(false));
      raf = requestAnimationFrame(tick);
    };
    if (reduce) {
      parts.current.forEach((p) => draw(p, 0, 0));
    } else {
      raf = requestAnimationFrame(tick);
    }
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [mouse]);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}
