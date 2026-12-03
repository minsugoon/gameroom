import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isGold: boolean;
  alpha: number;
}

export const StrategicBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let outerAngle = 0;
    let innerAngle = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const createParticles = (w: number, h: number): Particle[] => {
      const targetCount = Math.min(72, Math.max(30, Math.floor((w * h) / 24000)));
      const list: Particle[] = [];
      for (let i = 0; i < targetCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 6 + Math.random() * 10; // px per second: slow, deliberate drift
        const isGold = i < Math.round(targetCount * 0.15); // 15% muted gold particles
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: isGold ? 1.2 + Math.random() * 0.7 : 0.9 + Math.random() * 0.8,
          isGold,
          alpha: isGold ? 0.38 + Math.random() * 0.25 : 0.24 + Math.random() * 0.24,
        });
      }
      return list;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawBackground = () => {
      ctx.fillStyle = '#090a0f';
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxRadius = Math.hypot(cx, cy);

      const vignette = ctx.createRadialGradient(cx, cy, maxRadius * 0.04, cx, cy, maxRadius);
      vignette.addColorStop(0, 'rgba(22, 27, 42, 0.42)');
      vignette.addColorStop(0.45, 'rgba(13, 15, 24, 0.22)');
      vignette.addColorStop(1, 'rgba(4, 5, 8, 0.72)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    };

    const drawSacredGeometry = () => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const minDim = Math.min(width, height);
      const outerRadius = Math.max(150, Math.min(340, minDim * 0.34));
      const innerRadius = outerRadius * 0.72;

      // Barely visible crosshair grid
      ctx.save();
      ctx.strokeStyle = 'rgba(165, 178, 198, 0.045)';
      ctx.lineWidth = 1;

      const gridStep = 72;
      ctx.beginPath();
      for (let x = cx % gridStep; x < width; x += gridStep) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = cy % gridStep; y < height; y += gridStep) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Primary center crosshairs
      ctx.strokeStyle = 'rgba(180, 192, 210, 0.08)';
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, height);
      ctx.moveTo(0, cy);
      ctx.lineTo(width, cy);
      ctx.stroke();

      // Subtle crosshair ticks around center
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.14)';
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy);
      ctx.lineTo(cx + 10, cy);
      ctx.moveTo(cx, cy - 10);
      ctx.lineTo(cx, cy + 10);
      ctx.stroke();
      ctx.restore();

      // Outer concentric dashed ring (cool slate/silver, rotating clockwise)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(outerAngle);
      ctx.strokeStyle = 'rgba(176, 188, 208, 0.16)';
      ctx.lineWidth = 1;
      ctx.setLineDash([8, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, outerRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Inner concentric dashed ring (muted gold, rotating counter-clockwise)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(innerAngle);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.28)';
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, innerRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const drawNeuralParticles = (dt: number) => {
      const maxDist = 140;
      const maxDistSq = maxDist * maxDist;

      // Update positions
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;

        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;
      }

      // Draw faint silver/gray connections
      ctx.lineWidth = 0.65;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const ratio = 1 - Math.sqrt(distSq) / maxDist;
            const lineAlpha = ratio * 0.14;
            ctx.strokeStyle = `rgba(176, 186, 204, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw microscopic nodes (85% cool slate/silver, 15% muted gold)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = p.isGold
          ? `rgba(212, 175, 55, ${p.alpha})`
          : `rgba(186, 196, 212, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      outerAngle += 0.038 * dt;
      innerAngle -= 0.052 * dt;

      drawBackground();
      drawSacredGeometry();
      drawNeuralParticles(prefersReducedMotion ? 0 : dt);

      if (!prefersReducedMotion && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && !prefersReducedMotion) {
        lastTime = performance.now();
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    resize();
    renderFrame(performance.now());

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  );
};
