import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { X, Heart, Sparkles, Crown, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GrandFinaleProps {
  isOpen: boolean;
  onClose: () => void;
}

const GrandFinale = ({ isOpen, onClose }: GrandFinaleProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const cakeRef = useRef<HTMLDivElement>(null);
  const [candlesLit, setCandlesLit] = useState(0);

  useEffect(() => {
    if (isOpen) {
      // Initial fireworks
      const fireworksInterval = setInterval(() => {
        confetti({
          particleCount: 100,
          spread: 120,
          origin: { x: Math.random(), y: Math.random() * 0.5 },
          colors: ['#fbbf24', '#ec4899', '#4f46e5', '#fcd34d', '#ffffff'],
          shapes: ['circle', 'star'],
        });
      }, 800);

      // Animate candles lighting up
      const candleTimer = setTimeout(() => {
        const interval = setInterval(() => {
          setCandlesLit((prev) => {
            if (prev >= 5) {
              clearInterval(interval);
              return 5;
            }
            return prev + 1;
          });
        }, 400);
      }, 1000);

      // Cake animation
      gsap.fromTo(
        cakeRef.current,
        { scale: 0, rotation: -10 },
        { scale: 1, rotation: 0, duration: 1, ease: 'elastic.out(1, 0.5)', delay: 0.5 }
      );

      return () => {
        clearInterval(fireworksInterval);
        clearTimeout(candleTimer);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-lg animate-fade-in overflow-auto py-8"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full mx-4 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-medieval-dark/80 rounded-full flex items-center justify-center text-text-light hover:text-gold transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Main content */}
        <div className="relative bg-gradient-to-br from-royal-purple via-medieval-purple to-romantic-pink p-1 rounded-3xl shadow-2xl">
          <div className="bg-medieval-dark rounded-3xl p-8 md:p-12 text-center overflow-hidden relative">
            {/* Background sparkles */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute text-gold animate-twinkle"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.1}s`,
                    fontSize: `${12 + Math.random() * 16}px`,
                  }}
                >
                  ✨
                </div>
              ))}
            </div>

            {/* Floating hearts */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(10)].map((_, i) => (
                <div
                  key={`heart-${i}`}
                  className="absolute text-romantic-pink animate-float"
                  style={{
                    left: `${Math.random() * 100}%`,
                    bottom: '-20px',
                    animationDelay: `${i * 0.5}s`,
                    animationDuration: `${4 + Math.random() * 3}s`,
                    fontSize: `${20 + Math.random() * 20}px`,
                    opacity: 0.6,
                  }}
                >
                  💖
                </div>
              ))}
            </div>

            {/* Crown */}
            <div className="relative inline-block mb-6">
              <Crown className="w-16 h-16 text-gold mx-auto animate-pulse-glow" />
              <Sparkles className="absolute -top-2 -right-4 w-6 h-6 text-gold animate-sparkle" />
              <Sparkles className="absolute -top-2 -left-4 w-6 h-6 text-gold animate-sparkle" style={{ animationDelay: '0.3s' }} />
            </div>

            {/* Title */}
            <h2 className="font-cinzel-decorative text-4xl md:text-6xl text-gold text-glow-gold mb-4">
              Happy Birthday
            </h2>
            <h3 className="font-cinzel-decorative text-3xl md:text-5xl text-romantic-pink text-glow-pink mb-8">
              Tehreem! 💖
            </h3>

            {/* Birthday Cake */}
            <div ref={cakeRef} className="relative inline-block mb-8">
              <div className="text-8xl md:text-9xl">🎂</div>
              
              {/* Candles */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="relative">
                    {candlesLit > i && (
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xl animate-flicker">
                        🔥
                      </div>
                    )}
                    <div className="w-2 h-6 bg-gradient-to-t from-red-500 to-red-300 rounded-t-sm" />
                  </div>
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="relative bg-medieval-purple/50 rounded-2xl p-6 mb-8 border border-gold/30">
              <p className="font-crimson text-xl md:text-2xl text-text-light leading-relaxed">
                &ldquo;You have completed the magical journey through our kingdom of love. 
                Each location holds a piece of my heart, and today, on your special day, 
                I give you all of it.&rdquo;
              </p>
              
              <div className="flex justify-center gap-2 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Heart
                    key={i}
                    className="w-6 h-6 text-romantic-pink fill-romantic-pink animate-heartbeat"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-medieval-purple/30 rounded-xl p-4">
                <Star className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="font-cinzel text-gold text-2xl">5</p>
                <p className="font-crimson text-text-muted text-sm">Locations</p>
              </div>
              <div className="bg-medieval-purple/30 rounded-xl p-4">
                <Heart className="w-8 h-8 text-romantic-pink mx-auto mb-2" />
                <p className="font-cinzel text-romantic-pink text-2xl">∞</p>
                <p className="font-crimson text-text-muted text-sm">Love</p>
              </div>
              <div className="bg-medieval-purple/30 rounded-xl p-4">
                <Sparkles className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="font-cinzel text-gold text-2xl">1</p>
                <p className="font-crimson text-text-muted text-sm">Special Day</p>
              </div>
            </div>

            {/* Final message */}
            <p className="font-cinzel text-gold text-lg">
              May all your dreams come true! 🌟
            </p>
          </div>
        </div>
      </div>

      {/* CSS for flicker animation */}
      <style>{`
        @keyframes flicker {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(0.95); }
        }
        .animate-flicker {
          animation: flicker 0.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default GrandFinale;
