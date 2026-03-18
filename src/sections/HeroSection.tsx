import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Sparkles, ChevronDown } from 'lucide-react';
import confetti from 'canvas-confetti';

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const crownRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    const ctx = gsap.context(() => {
      // Crown animation
      gsap.fromTo(
        crownRef.current,
        { scale: 0, rotation: -180, opacity: 0 },
        { 
          scale: 1, 
          rotation: 0, 
          opacity: 1, 
          duration: 1.2, 
          ease: 'elastic.out(1, 0.5)',
          delay: 0.3 
        }
      );

      // Title animation - word by word
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll('.word');
        gsap.fromTo(
          words,
          { y: 100, opacity: 0, rotateX: 45 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.6,
          }
        );
      }

      // Subtitle typewriter effect
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, delay: 1.2, ease: 'power2.out' }
        );
      }

      // Buttons animation
      if (buttonsRef.current) {
        const buttons = buttonsRef.current.querySelectorAll('button');
        gsap.fromTo(
          buttons,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'back.out(1.7)',
            delay: 1.5,
          }
        );
      }

      // Crown floating animation
      gsap.to(crownRef.current, {
        y: -15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Crown glow pulse
      const crownGlow = crownRef.current?.querySelector('.crown-glow');
      if (crownGlow) {
        gsap.to(crownGlow, {
          opacity: 0.6,
          scale: 1.2,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const triggerSparkles = () => {
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.4 },
      colors: ['#fbbf24', '#fcd34d', '#ec4899', '#4f46e5'],
      shapes: ['circle', 'star'],
    });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated background stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={`heart-${i}`}
            className="absolute text-romantic-pink animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-50px',
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
              fontSize: `${16 + Math.random() * 24}px`,
              opacity: 0.6,
            }}
          >
            💖
          </div>
        ))}
      </div>

      {/* Aurora effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-royal-purple/30 rounded-full blur-[100px] animate-pulse-glow-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-romantic-pink/20 rounded-full blur-[80px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-gold/20 rounded-full blur-[60px] animate-pulse-glow-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Crown */}
        <div
          ref={crownRef}
          className="relative inline-block mb-6 cursor-pointer"
          onClick={triggerSparkles}
        >
          <div className="crown-glow absolute inset-0 bg-gold/50 blur-2xl rounded-full scale-150" />
          <span className="relative text-7xl md:text-8xl lg:text-9xl filter drop-shadow-[0_0_30px_rgba(251,191,36,0.8)]">
            👑
          </span>
          <Sparkles className="absolute -top-4 -right-4 w-8 h-8 text-gold animate-sparkle" />
          <Sparkles className="absolute -bottom-2 -left-6 w-6 h-6 text-gold animate-sparkle" style={{ animationDelay: '0.5s' }} />
        </div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="font-cinzel-decorative text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 perspective-1000"
        >
          <span className="word inline-block">Happy</span>{' '}
          <span className="word inline-block text-gold text-glow-gold">Birthday</span>{' '}
          <span className="word inline-block text-romantic-pink text-glow-pink">Tehreem</span>
          <span className="word inline-block text-gold">!</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-crimson text-xl md:text-2xl text-text-light mb-10 max-w-2xl mx-auto"
        >
          Welcome to Your Magical Kingdom
          <span className="block text-lg text-text-muted mt-2">
            Where dreams come true and every moment sparkles with joy
          </span>
        </p>

        {/* CTA Buttons */}
        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollToSection('#story')}
            className="btn-royal flex items-center gap-2 group"
          >
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Explore the Magic
          </button>
          <button
            onClick={() => scrollToSection('#wishes')}
            className="relative px-8 py-4 rounded-full font-cinzel font-semibold text-gold border-2 border-gold hover:bg-gold hover:text-medieval-dark transition-all duration-300 hover:scale-105"
          >
            Send Wishes
          </button>
        </div>

        {/* Decorative elements */}
        <div className="mt-16 flex justify-center gap-8 opacity-60">
          <span className="text-4xl animate-float" style={{ animationDelay: '0s' }}>🌹</span>
          <span className="text-4xl animate-float" style={{ animationDelay: '0.5s' }}>✨</span>
          <span className="text-4xl animate-float" style={{ animationDelay: '1s' }}>🏰</span>
          <span className="text-4xl animate-float" style={{ animationDelay: '1.5s' }}>✨</span>
          <span className="text-4xl animate-float" style={{ animationDelay: '2s' }}>🌹</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <button
          onClick={() => scrollToSection('#story')}
          className="flex flex-col items-center text-text-muted hover:text-gold transition-colors duration-300 group"
        >
          <span className="font-cinzel text-sm mb-2">Scroll to begin</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </button>
      </div>

      {/* Side decorations */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden lg:block">
        <div className="flex flex-col gap-4 opacity-40">
          <span className="text-2xl animate-twinkle">⭐</span>
          <span className="text-2xl animate-twinkle" style={{ animationDelay: '0.5s' }}>🌙</span>
          <span className="text-2xl animate-twinkle" style={{ animationDelay: '1s' }}>⭐</span>
        </div>
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden lg:block">
        <div className="flex flex-col gap-4 opacity-40">
          <span className="text-2xl animate-twinkle" style={{ animationDelay: '0.3s' }}>🌙</span>
          <span className="text-2xl animate-twinkle" style={{ animationDelay: '0.8s' }}>⭐</span>
          <span className="text-2xl animate-twinkle" style={{ animationDelay: '1.3s' }}>🌙</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
