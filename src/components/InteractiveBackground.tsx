import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  alpha: number;
  pulsePhase: number;
  pulseSpeed: number;
  isAccent: boolean;
}

interface DataPacket {
  fromIndex: number;
  toIndex: number;
  progress: number;
  speed: number;
}

export const InteractiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates
    let mouseX = -1000;
    let mouseY = -1000;
    let targetGlowX = width / 2;
    let targetGlowY = height / 2;
    let currentGlowX = width / 2;
    let currentGlowY = height / 2;

    // Density based on screen size
    const particleCount = width < 768 ? 28 : width < 1280 ? 45 : 65;
    const connectionDistance = width < 768 ? 95 : 130;
    const mouseConnectionDistance = 160;

    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const isAccent = Math.random() < 0.25;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: isAccent ? Math.random() * 1.5 + 2.0 : Math.random() * 1.2 + 1.2,
        baseRadius: isAccent ? 2.5 : 1.5,
        alpha: isAccent ? 0.75 : 0.35,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        isAccent,
      });
    }

    // Dynamic data packets traveling between connected nodes
    const packets: DataPacket[] = [];
    const maxPackets = 8;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      targetGlowX = e.clientX;
      targetGlowY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    let isDocumentVisible = !document.hidden;
    const handleVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Scroll-driven camera warp/zoom physics
    let scrollZoom = 0;
    let targetScrollZoom = 0;
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollY;
      targetScrollZoom = Math.max(-12, Math.min(12, deltaY * 0.15));
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const render = () => {
      if (!isDocumentVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Smooth glow follower
      currentGlowX += (targetGlowX - currentGlowX) * 0.06;
      currentGlowY += (targetGlowY - currentGlowY) * 0.06;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentGlowX - 250}px, ${currentGlowY - 250}px, 0)`;
      }

      // Update and draw particles with scroll zoom expansion
      scrollZoom += (targetScrollZoom - scrollZoom) * 0.12;
      targetScrollZoom *= 0.88;
      const centerX = width / 2;
      const centerY = height / 2;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Motion physics + camera scroll-zoom drift
        p.x += p.vx;
        p.y += p.vy;

        if (Math.abs(scrollZoom) > 0.05) {
          const dxCenter = p.x - centerX;
          const dyCenter = p.y - centerY;
          p.x += (dxCenter / (width * 0.5)) * scrollZoom * 0.85;
          p.y += (dyCenter / (height * 0.5)) * scrollZoom * 0.85;
        }

        // Pulse
        p.pulsePhase += p.pulseSpeed;
        const pulse = Math.sin(p.pulsePhase);
        p.radius = p.baseRadius + pulse * 0.6;

        // Screen boundary wrap
        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;

        // Mouse proximity gentle attraction
        const dxMouse = mouseX - p.x;
        const dyMouse = mouseY - p.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

        if (distMouse < mouseConnectionDistance) {
          const force = (1 - distMouse / mouseConnectionDistance) * 0.035;
          p.x += dxMouse * force;
          p.y += dyMouse * force;
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.isAccent) {
          ctx.fillStyle = `rgba(197, 244, 103, ${0.45 + pulse * 0.25})`;
          ctx.shadowColor = '#C5F467';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = `rgba(160, 170, 167, ${p.alpha})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;

        // Connections to other particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const lineAlpha = (1 - dist / connectionDistance) * (p.isAccent || p2.isAccent ? 0.28 : 0.12);

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.isAccent || p2.isAccent
              ? `rgba(197, 244, 103, ${lineAlpha})`
              : `rgba(42, 51, 53, ${lineAlpha * 1.5})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();

            // Random chance to spawn a data packet along this active connection
            if (packets.length < maxPackets && Math.random() < 0.0012) {
              packets.push({
                fromIndex: i,
                toIndex: j,
                progress: 0,
                speed: 0.015 + Math.random() * 0.02,
              });
            }
          }
        }

        // Connection to cursor if nearby
        if (distMouse < mouseConnectionDistance) {
          const mouseLineAlpha = (1 - distMouse / mouseConnectionDistance) * 0.35;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = `rgba(197, 244, 103, ${mouseLineAlpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      // Update & draw dynamic data packets traveling along network lines
      for (let k = packets.length - 1; k >= 0; k--) {
        const pkt = packets[k];
        pkt.progress += pkt.speed;

        const pA = particles[pkt.fromIndex];
        const pB = particles[pkt.toIndex];

        if (!pA || !pB || pkt.progress >= 1) {
          packets.splice(k, 1);
          continue;
        }

        const pktX = pA.x + (pB.x - pA.x) * pkt.progress;
        const pktY = pA.y + (pB.y - pA.y) * pkt.progress;

        ctx.beginPath();
        ctx.arc(pktX, pktY, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = '#C5F467';
        ctx.shadowColor = '#C5F467';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Dynamic Cursor Reactive Ambient Glow */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-accent/[0.045] blur-3xl pointer-events-none will-change-transform transition-opacity duration-700"
      />

      {/* Interactive Constellation / Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Cybernetic Radial Grid Accent (Depth Layer) */}
      <div className="absolute inset-0 bg-radial-grid opacity-20 pointer-events-none" />
    </div>
  );
};
