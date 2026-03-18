import { useEffect, useRef } from 'react';

interface TrailParticle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  life: number;
  type: 'heart' | 'sparkle' | 'star';
}

const CursorTrail = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<TrailParticle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number | null>(null);
  const lastSpawnRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };

      // Spawn particles based on movement
      const now = Date.now();
      if (now - lastSpawnRef.current > 50) {
        const types: ('heart' | 'sparkle' | 'star')[] = ['heart', 'sparkle', 'star'];
        particlesRef.current.push({
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 8 + 4,
          opacity: 1,
          life: 1,
          type: types[Math.floor(Math.random() * types.length)],
        });
        lastSpawnRef.current = now;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(0, -size / 2);
      ctx.bezierCurveTo(size / 2, -size, size, -size / 2, 0, size);
      ctx.bezierCurveTo(-size, -size / 2, -size / 2, -size, 0, -size / 2);
      ctx.closePath();
      ctx.fillStyle = `rgba(236, 72, 153, ${opacity})`;
      ctx.fill();
      ctx.restore();
    };

    const drawSparkle = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 4);
        ctx.moveTo(0, -size);
        ctx.lineTo(0, size);
        ctx.moveTo(-size, 0);
        ctx.lineTo(size, 0);
      }
      ctx.strokeStyle = `rgba(251, 191, 36, ${opacity})`;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    };

    const drawStar = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(Math.cos((18 + i * 72) * Math.PI / 180) * size,
                   -Math.sin((18 + i * 72) * Math.PI / 180) * size);
        ctx.lineTo(Math.cos((54 + i * 72) * Math.PI / 180) * (size / 2),
                   -Math.sin((54 + i * 72) * Math.PI / 180) * (size / 2));
      }
      ctx.closePath();
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.life -= 0.02;
        particle.opacity = particle.life;
        particle.y -= 0.5; // Float upward

        if (particle.life <= 0) return false;

        switch (particle.type) {
          case 'heart':
            drawHeart(ctx, particle.x, particle.y, particle.size, particle.opacity);
            break;
          case 'sparkle':
            drawSparkle(ctx, particle.x, particle.y, particle.size, particle.opacity);
            break;
          case 'star':
            drawStar(ctx, particle.x, particle.y, particle.size, particle.opacity);
            break;
        }

        return true;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[100]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default CursorTrail;
