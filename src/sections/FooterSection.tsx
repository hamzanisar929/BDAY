import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, Sparkles, Crown } from "lucide-react";
import confetti from "canvas-confetti";

gsap.registerPlugin(ScrollTrigger);

const FooterSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const castleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  // Fireworks animation
  const launchFireworks = useCallback(() => {
    const colors = ["#fbbf24", "#ec4899", "#4f46e5", "#fcd34d", "#ffffff"];

    // Multiple bursts
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        confetti({
          particleCount: 80,
          spread: 100,
          origin: {
            x: 0.2 + Math.random() * 0.6,
            y: 0.6 + Math.random() * 0.2,
          },
          colors: [colors[Math.floor(Math.random() * colors.length)]],
          shapes: ["circle", "star"],
          scalar: 1.2,
        });
      }, i * 300);
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Castle animation
      if (castleRef.current) {
        const trigger = ScrollTrigger.create({
          trigger: castleRef.current,
          start: "top 90%",
          onEnter: () => {
            gsap.fromTo(
              castleRef.current,
              { y: 100, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
                onComplete: launchFireworks,
              },
            );
          },
          once: true,
        });
        triggersRef.current.push(trigger);
      }

      // Content animation
      if (contentRef.current) {
        const trigger = ScrollTrigger.create({
          trigger: contentRef.current,
          start: "top 85%",
          onEnter: () => {
            gsap.fromTo(
              contentRef.current,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                delay: 0.3,
                ease: "power3.out",
              },
            );
          },
          once: true,
        });
        triggersRef.current.push(trigger);
      }
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, [launchFireworks]);

  // Canvas stars animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = 200;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    interface Star {
      x: number;
      y: number;
      size: number;
      opacity: number;
      speed: number;
    }

    const stars: Star[] = [];
    for (let i = 0; i < 100; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random(),
        speed: Math.random() * 0.02 + 0.01,
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        star.opacity += star.speed;
        if (star.opacity > 1 || star.opacity < 0.2) {
          star.speed = -star.speed;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <footer ref={sectionRef} className="relative pt-24 pb-8 overflow-hidden">
      {/* Star canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 right-0 h-48 pointer-events-none"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-medieval-dark via-medieval-purple/50 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Content */}
        <div ref={contentRef} className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Crown className="w-8 h-8 text-gold animate-pulse-glow" />
          </div>

          <h2 className="font-cinzel-decorative text-2xl md:text-4xl text-white mb-4">
            Thank You for Visiting{" "}
            <span className="text-gold text-glow-gold">
              Tehreem&apos;s Kingdom
            </span>
          </h2>

          <p className="font-crimson text-text-light text-lg max-w-2xl mx-auto mb-6">
            May your days be filled with magic, love, and endless joy. Long live
            the Queen!
          </p>

          <div className="flex items-center justify-center gap-4">
            <Heart className="w-6 h-6 text-romantic-pink fill-romantic-pink animate-heartbeat" />
            <span className="font-cinzel text-gold">
              Made with love for the Birthday Queen
            </span>
            <Heart
              className="w-6 h-6 text-romantic-pink fill-romantic-pink animate-heartbeat"
              style={{ animationDelay: "0.3s" }}
            />
          </div>

          <button
            onClick={launchFireworks}
            className="mt-8 btn-royal inline-flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Launch Celebration Fireworks
          </button>
        </div>

        {/* Castle Silhouette */}
        <div ref={castleRef} className="relative mt-16">
          <svg
            viewBox="0 0 1200 300"
            className="w-full h-auto"
            preserveAspectRatio="xMidYMax meet"
          >
            {/* Castle silhouette */}
            <defs>
              <linearGradient
                id="castleGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1a103c" />
                <stop offset="100%" stopColor="#0f0a1e" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Main castle structure */}
            <path
              d="M0,300 L0,200 L50,200 L50,150 L80,120 L80,200 L120,200 L120,100 L150,70 L150,200 L200,200 L200,80 L230,50 L230,200 L280,200 L280,120 L320,80 L320,200 L400,200 L400,60 L450,20 L450,200 L500,200 L500,100 L550,60 L550,200 L650,200 L650,80 L700,40 L700,200 L750,200 L750,120 L800,80 L800,200 L880,200 L880,60 L930,20 L930,200 L980,200 L980,100 L1030,60 L1030,200 L1100,200 L1100,150 L1150,150 L1150,200 L1200,200 L1200,300 Z"
              fill="url(#castleGradient)"
            />

            {/* Windows with glow */}
            <rect
              x="130"
              y="130"
              width="15"
              height="25"
              fill="#fbbf24"
              opacity="0.8"
              filter="url(#glow)"
            >
              <animate
                attributeName="opacity"
                values="0.8;0.4;0.8"
                dur="3s"
                repeatCount="indefinite"
              />
            </rect>
            <rect
              x="420"
              y="90"
              width="12"
              height="20"
              fill="#fbbf24"
              opacity="0.6"
              filter="url(#glow)"
            >
              <animate
                attributeName="opacity"
                values="0.6;0.3;0.6"
                dur="4s"
                repeatCount="indefinite"
              />
            </rect>
            <rect
              x="570"
              y="140"
              width="15"
              height="25"
              fill="#fbbf24"
              opacity="0.7"
              filter="url(#glow)"
            >
              <animate
                attributeName="opacity"
                values="0.7;0.5;0.7"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </rect>
            <rect
              x="720"
              y="100"
              width="12"
              height="20"
              fill="#fbbf24"
              opacity="0.5"
              filter="url(#glow)"
            >
              <animate
                attributeName="opacity"
                values="0.5;0.2;0.5"
                dur="3.5s"
                repeatCount="indefinite"
              />
            </rect>
            <rect
              x="950"
              y="130"
              width="15"
              height="25"
              fill="#fbbf24"
              opacity="0.7"
              filter="url(#glow)"
            >
              <animate
                attributeName="opacity"
                values="0.7;0.4;0.7"
                dur="2.8s"
                repeatCount="indefinite"
              />
            </rect>

            {/* Flags */}
            <path
              d="M150,70 L150,40 L180,55 L150,70"
              fill="#ec4899"
              opacity="0.8"
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0;0,3;0,0"
                dur="2s"
                repeatCount="indefinite"
              />
            </path>
            <path
              d="M450,20 L450,-10 L480,5 L450,20"
              fill="#4f46e5"
              opacity="0.8"
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0;0,2;0,0"
                dur="1.5s"
                repeatCount="indefinite"
              />
            </path>
            <path
              d="M700,40 L700,10 L730,25 L700,40"
              fill="#fbbf24"
              opacity="0.8"
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0;0,3;0,0"
                dur="2.2s"
                repeatCount="indefinite"
              />
            </path>
            <path
              d="M930,20 L930,-10 L960,5 L930,20"
              fill="#ec4899"
              opacity="0.8"
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0;0,2;0,0"
                dur="1.8s"
                repeatCount="indefinite"
              />
            </path>

            {/* Moon */}
            <circle
              cx="1000"
              cy="50"
              r="30"
              fill="#fcd34d"
              opacity="0.3"
              filter="url(#glow)"
            />
          </svg>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gold/20 text-center">
          <p className="font-crimson text-text-muted text-sm">
            &copy; {new Date().getFullYear()} Tehreem&apos;s Magical Kingdom.
            All rights reserved.
          </p>
          <p className="font-cinzel text-gold/50 text-xs mt-2">
            Crafted with magic and love by Enigjes (Enigjes Prod.)
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
