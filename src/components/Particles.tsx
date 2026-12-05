import { useEffect, useRef } from 'react';

export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, raf = 0;
    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let pts: P[] = [];
    const resize = () => {
      const r = canvas.parentElement?.getBoundingClientRect();
      W = canvas.width = Math.max(1, Math.floor(r?.width || 300));
      H = canvas.height = Math.max(1, Math.floor(r?.height || 300));
      const count = Math.min(90, Math.floor((W * H) / 16000));
      pts = Array.from({ length: count }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.8 + 0.6 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = dx * dx + dy * dy;
          if (d < 12100) { ctx.strokeStyle = `rgba(45,212,191,${0.16 * (1 - d / 12100)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
        }
      }
      for (const p of pts) { ctx.fillStyle = 'rgba(153,246,228,.85)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
    };
    const step = () => {
      for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
      draw(); raf = requestAnimationFrame(step);
    };
    resize();
    window.addEventListener('resize', resize);
    if (reduced) draw(); else step();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas id="particles" ref={ref} aria-hidden="true" />;
}
