import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import confetti from 'canvas-confetti';
import './App.css';

// Import sections
import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import LoveJourneyMap from './sections/LoveJourneyMap';
import LoveLetters from './sections/LoveLetters';
import Storybook from './sections/Storybook';
import StorySection from './sections/StorySection';
import GallerySection from './sections/GallerySection';
import WishesSection from './sections/WishesSection';
import GamesSection from './sections/GamesSection';
import MemoryPuzzle from './sections/MemoryPuzzle';
import FooterSection from './sections/FooterSection';
import ParticleEffects from './sections/ParticleEffects';
import FlyingCreatures from './sections/FlyingCreatures';
import MusicPlayer from './sections/MusicPlayer';
import CursorTrail from './sections/CursorTrail';
import DayNightToggle from './sections/DayNightToggle';
import GrandFinale from './sections/GrandFinale';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showGrandFinale, setShowGrandFinale] = useState(false);
  const [allLocationsVisited, setAllLocationsVisited] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  // Handle scroll for parallax effects
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize GSAP ScrollTrigger animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section reveal animations
      const sections = gsap.utils.toArray<HTMLElement>('.reveal-section');
      
      sections.forEach((section) => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top 80%',
          end: 'top 20%',
          onEnter: () => {
            gsap.to(section, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
            });
          },
          once: true,
        });
        triggersRef.current.push(trigger);
      });

      // Parallax for background elements
      const parallaxElements = gsap.utils.toArray<HTMLElement>('.parallax-bg');
      parallaxElements.forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0.5');
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            gsap.set(el, {
              y: self.progress * 100 * speed,
            });
          },
        });
        triggersRef.current.push(trigger);
      });
    }, mainRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  // Secret key combination for Easter egg
  useEffect(() => {
    const keys: string[] = [];
    const secretCode = ['t', 'e', 'h', 'r', 'e', 'e', 'm'];
    
    const handleKeyDown = (e: KeyboardEvent) => {
      keys.push(e.key.toLowerCase());
      if (keys.length > secretCode.length) {
        keys.shift();
      }
      
      if (keys.join('') === secretCode.join('')) {
        setShowEasterEgg(true);
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 },
          colors: ['#fbbf24', '#ec4899', '#4f46e5', '#fcd34d'],
        });
        setTimeout(() => setShowEasterEgg(false), 5000);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Welcome confetti on load
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#fbbf24', '#ec4899', '#4f46e5'],
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Handle all locations visited
  const handleAllLocationsVisited = () => {
    setAllLocationsVisited(true);
    setTimeout(() => {
      setShowGrandFinale(true);
    }, 1500);
  };

  // Toggle day/night mode
  const toggleDayNight = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div 
      ref={mainRef} 
      className={`relative min-h-screen overflow-x-hidden transition-all duration-1000 ${
        isDarkMode 
          ? 'bg-medieval-dark' 
          : 'bg-gradient-to-b from-sky-200 via-pink-100 to-purple-200'
      }`}
    >
      {/* Background gradient overlay */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div 
          className={`absolute inset-0 transition-all duration-1000 ${
            isDarkMode 
              ? 'bg-gradient-to-b from-medieval-dark via-medieval-purple to-medieval-dark' 
              : 'bg-gradient-to-b from-sky-300/50 via-pink-200/50 to-purple-300/50'
          }`}
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        />
        <div className={`absolute inset-0 transition-opacity duration-1000 ${
          isDarkMode 
            ? 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-royal-purple/20 via-transparent to-transparent' 
            : 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-300/30 via-transparent to-transparent'
        }`} />
      </div>

      {/* Particle Effects */}
      <ParticleEffects />

      {/* Flying Creatures (Dragons/Birds) */}
      <FlyingCreatures />

      {/* Cursor Trail */}
      <CursorTrail />

      {/* Navigation */}
      <Navigation scrollY={scrollY} />

      {/* Day/Night Toggle */}
      <DayNightToggle isDarkMode={isDarkMode} onToggle={toggleDayNight} />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        
        {/* Love Journey Map - Main Feature */}
        <LoveJourneyMap onAllVisited={handleAllLocationsVisited} />
        
        {/* Love Letters Section */}
        <LoveLetters />
        
        {/* Storybook Section */}
        <Storybook />
        
        {/* Original Story Section */}
        <StorySection />
        
        {/* Gallery Section */}
        <GallerySection />
        
        {/* Wishes Section */}
        <WishesSection />
        
        {/* Games Section */}
        <GamesSection />
        
        {/* Memory Puzzle - Additional Game */}
        <section id="memory" className="py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-cinzel-decorative text-3xl md:text-5xl text-white mb-4">
                More <span className="text-gold text-glow-gold">Games</span>
              </h2>
            </div>
            <div className="max-w-md mx-auto">
              <MemoryPuzzle />
            </div>
          </div>
        </section>
        
        {/* Footer Section */}
        <FooterSection />
      </main>

      {/* Music Player */}
      <MusicPlayer />

      {/* Grand Finale Modal */}
      <GrandFinale 
        isOpen={showGrandFinale} 
        onClose={() => setShowGrandFinale(false)} 
      />

      {/* Easter Egg Modal */}
      {showEasterEgg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative bg-gradient-to-br from-royal-purple to-romantic-pink p-1 rounded-2xl animate-bounce-in">
            <div className="bg-medieval-dark rounded-2xl p-8 text-center max-w-md">
              <div className="text-6xl mb-4">👑</div>
              <h2 className="text-3xl font-cinzel-decorative text-gold mb-4 text-glow-gold">
                Secret Unlocked!
              </h2>
              <p className="text-text-light font-crimson text-lg">
                You discovered the royal secret code! Tehreem is truly the Queen of this magical kingdom!
              </p>
              <div className="mt-6 flex justify-center gap-2">
                <span className="text-4xl animate-heartbeat">💖</span>
                <span className="text-4xl animate-heartbeat" style={{ animationDelay: '0.2s' }}>👑</span>
                <span className="text-4xl animate-heartbeat" style={{ animationDelay: '0.4s' }}>💖</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hidden Easter Eggs */}
      {/* Hidden Crown Clickable */}
      <button
        onClick={() => {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#fbbf24', '#fcd34d'],
          });
        }}
        className="fixed bottom-4 right-4 z-40 text-2xl opacity-20 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
        title="Click for a surprise!"
      >
        👑
      </button>

      {/* Hidden Star */}
      <button
        onClick={() => {
          confetti({
            particleCount: 30,
            spread: 50,
            origin: { y: 0.3, x: 0.1 },
            colors: ['#ffffff', '#fcd34d'],
          });
        }}
        className="fixed top-1/3 left-4 z-40 text-xl opacity-10 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
        title="A hidden star!"
      >
        ⭐
      </button>

      {/* Hidden Tree */}
      <button
        onClick={() => {
          confetti({
            particleCount: 40,
            spread: 70,
            origin: { y: 0.7, x: 0.9 },
            colors: ['#22c55e', '#16a34a'],
          });
        }}
        className="fixed bottom-1/3 right-8 z-40 text-2xl opacity-10 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
        title="A magical tree!"
      >
        🌲
      </button>

      {/* Hidden Butterfly */}
      <button
        onClick={() => {
          confetti({
            particleCount: 35,
            spread: 60,
            origin: { y: 0.5, x: 0.5 },
            colors: ['#ec4899', '#fbbf24', '#4f46e5'],
          });
        }}
        className="fixed top-1/2 right-1/4 z-40 text-lg opacity-10 hover:opacity-100 transition-opacity duration-300 cursor-pointer animate-float"
        title="A fluttering butterfly!"
      >
        🦋
      </button>

      {/* All Locations Visited Indicator */}
      {allLocationsVisited && !showGrandFinale && (
        <button
          onClick={() => setShowGrandFinale(true)}
          className="fixed bottom-24 right-6 z-50 btn-royal animate-bounce flex items-center gap-2"
        >
          <span>🎉</span>
          <span className="font-cinzel">View Grand Finale!</span>
        </button>
      )}
    </div>
  );
}

export default App;
