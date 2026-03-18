import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, X, Heart, Star, Lock, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

gsap.registerPlugin(ScrollTrigger);

interface Location {
  id: string;
  name: string;
  x: number;
  y: number;
  icon: string;
  memory: string;
  image: string;
  description: string;
}

const locations: Location[] = [
  {
    id: 'castle',
    name: 'Royal Castle',
    x: 50,
    y: 25,
    icon: '🏰',
    memory: 'Where our story began, beneath the moonlit towers. You smiled, and the stars seemed to shine brighter.',
    image: '/gallery-ballroom.jpg',
    description: 'The heart of the kingdom',
  },
  {
    id: 'forest',
    name: 'Enchanted Forest',
    x: 20,
    y: 45,
    icon: '🌲',
    memory: 'We walked hand in hand through the whispering trees, sharing secrets only the forest knows.',
    image: '/gallery-forest.jpg',
    description: 'Where magic dwells',
  },
  {
    id: 'river',
    name: 'Crystal River',
    x: 75,
    y: 55,
    icon: '💧',
    memory: 'By the gentle waters, we made wishes on floating petals, dreaming of forever together.',
    image: '/gallery-garden.jpg',
    description: 'Flowing with love',
  },
  {
    id: 'tower',
    name: 'Starlight Tower',
    x: 80,
    y: 20,
    icon: '⭐',
    memory: 'From the highest tower, we counted stars and named them after our dreams.',
    image: '/gallery-portrait.jpg',
    description: 'Touching the sky',
  },
  {
    id: 'garden',
    name: 'Rose Garden',
    x: 30,
    y: 70,
    icon: '🌹',
    memory: 'Among the blooming roses, I realized that you are the most beautiful flower of all.',
    image: '/gallery-garden.jpg',
    description: 'Where love blooms',
  },
];

interface LoveJourneyMapProps {
  onAllVisited: () => void;
}

const LoveJourneyMap = ({ onAllVisited }: LoveJourneyMapProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [visitedLocations, setVisitedLocations] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      return JSON.parse(localStorage.getItem('visitedLocations') || '[]');
    }
    return [];
  });
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [showCompletion, setShowCompletion] = useState(false);

  // Save visited locations to localStorage
  useEffect(() => {
    localStorage.setItem('visitedLocations', JSON.stringify(visitedLocations));
    
    if (visitedLocations.length === locations.length && !showCompletion) {
      setShowCompletion(true);
      onAllVisited();
      confetti({
        particleCount: 200,
        spread: 120,
        origin: { y: 0.5 },
        colors: ['#fbbf24', '#ec4899', '#4f46e5', '#fcd34d'],
      });
    }
  }, [visitedLocations, onAllVisited, showCompletion]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Map entrance animation
      gsap.fromTo(
        mapRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Location pins stagger animation
      const pins = mapRef.current?.querySelectorAll('.location-pin');
      if (pins) {
        gsap.fromTo(
          pins,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'back.out(1.7)',
            delay: 0.5,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleLocationClick = (location: Location) => {
    setSelectedLocation(location);
    
    if (!visitedLocations.includes(location.id)) {
      setVisitedLocations([...visitedLocations, location.id]);
    }
  };

  const progress = (visitedLocations.length / locations.length) * 100;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-royal-purple/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-romantic-pink/15 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <MapPin className="w-6 h-6 text-gold" />
            <span className="font-cinzel text-gold text-sm tracking-widest uppercase">Our Adventure</span>
            <MapPin className="w-6 h-6 text-gold" />
          </div>
          <h2 className="font-cinzel-decorative text-3xl md:text-5xl text-white mb-4">
            Love <span className="text-gold text-glow-gold">Journey Map</span>
          </h2>
          <p className="font-crimson text-text-muted text-lg max-w-2xl mx-auto">
            Click on each location to discover our magical memories
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 max-w-md mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="font-cinzel text-gold text-sm">Journey Progress</span>
            <span className="font-cinzel text-gold text-sm">{visitedLocations.length}/{locations.length}</span>
          </div>
          <div className="h-3 bg-medieval-purple/50 rounded-full overflow-hidden border border-gold/30">
            <div
              className="h-full bg-gradient-to-r from-royal-purple via-romantic-pink to-gold transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Map Container */}
        <div
          ref={mapRef}
          className="relative w-full aspect-[16/10] bg-gradient-to-br from-medieval-light-purple/30 to-medieval-purple/50 rounded-3xl border-4 border-gold/30 overflow-hidden shadow-2xl"
        >
          {/* Map Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#fbbf24" strokeWidth="0.5"/>
              </pattern>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>

          {/* Decorative Map Elements */}
          <div className="absolute top-4 left-4 text-4xl opacity-20">🌲</div>
          <div className="absolute top-8 right-12 text-3xl opacity-20">⛰️</div>
          <div className="absolute bottom-12 left-8 text-3xl opacity-20">🌊</div>
          <div className="absolute bottom-8 right-8 text-4xl opacity-20">🏔️</div>

          {/* Path connecting locations */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.5" />
                <stop offset="50%" stopColor="#ec4899" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            <path
              d={`M ${locations[0].x}% ${locations[0].y}% Q 35% 35% ${locations[1].x}% ${locations[1].y}% T ${locations[4].x}% ${locations[4].y}% T ${locations[2].x}% ${locations[2].y}% T ${locations[3].x}% ${locations[3].y}%`}
              fill="none"
              stroke="url(#pathGradient)"
              strokeWidth="3"
              strokeDasharray="8 4"
              className="animate-pulse"
            />
          </svg>

          {/* Location Pins */}
          {locations.map((location) => {
            const isVisited = visitedLocations.includes(location.id);
            return (
              <button
                key={location.id}
                onClick={() => handleLocationClick(location)}
                className={`location-pin absolute transform -translate-x-1/2 -translate-y-1/2 group transition-all duration-300 ${
                  isVisited ? 'z-20' : 'z-10'
                }`}
                style={{ left: `${location.x}%`, top: `${location.y}%` }}
              >
                {/* Glow effect for visited */}
                {isVisited && (
                  <div className="absolute inset-0 bg-gold/30 blur-xl rounded-full animate-pulse" />
                )}
                
                {/* Pin */}
                <div className={`relative flex flex-col items-center transition-transform duration-300 group-hover:scale-110 ${
                  isVisited ? 'animate-bounce' : ''
                }`}>
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl border-4 transition-all duration-300 ${
                    isVisited
                      ? 'bg-gold border-gold-light shadow-glow-gold'
                      : 'bg-medieval-purple border-gold/50 hover:border-gold'
                  }`}>
                    {location.icon}
                  </div>
                  
                  {/* Label */}
                  <div className={`mt-2 px-3 py-1 rounded-full text-xs font-cinzel whitespace-nowrap transition-all duration-300 ${
                    isVisited
                      ? 'bg-gold text-medieval-dark'
                      : 'bg-medieval-dark/80 text-text-light'
                  }`}>
                    {location.name}
                  </div>

                  {/* Visited indicator */}
                  {isVisited && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}

                  {/* Lock indicator */}
                  {!isVisited && visitedLocations.length < locations.indexOf(location) && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-medieval-dark rounded-full flex items-center justify-center border border-gold/30">
                      <Lock className="w-3 h-3 text-gold" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}

          {/* Floating decorations */}
          <div className="absolute top-1/3 left-1/4 text-2xl animate-float opacity-30">✨</div>
          <div className="absolute bottom-1/3 right-1/3 text-2xl animate-float opacity-30" style={{ animationDelay: '1s' }}>🦋</div>
          <div className="absolute top-1/2 right-1/4 text-xl animate-float opacity-30" style={{ animationDelay: '2s' }}>🌸</div>
        </div>

        {/* Completion Message */}
        {showCompletion && (
          <div className="mt-8 text-center animate-bounce-in">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-royal-purple to-romantic-pink px-6 py-3 rounded-full">
              <Star className="w-6 h-6 text-gold fill-gold" />
              <span className="font-cinzel text-white">All locations discovered! The grand finale awaits!</span>
              <Star className="w-6 h-6 text-gold fill-gold" />
            </div>
          </div>
        )}
      </div>

      {/* Location Popup Modal */}
      {selectedLocation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedLocation(null)}
        >
          <div
            className="relative max-w-md w-full mx-4 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sparkles background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="absolute text-gold animate-twinkle"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.2}s`,
                  }}
                >
                  ✨
                </div>
              ))}
            </div>

            {/* Card */}
            <div className="relative bg-gradient-to-br from-medieval-light-purple to-medieval-purple rounded-2xl p-1 border-2 border-gold/50 shadow-2xl">
              <div className="bg-medieval-dark rounded-xl overflow-hidden">
                {/* Image */}
                <div className="relative h-48">
                  <img
                    src={selectedLocation.image}
                    alt={selectedLocation.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-medieval-dark via-transparent to-transparent" />
                  
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedLocation(null)}
                    className="absolute top-3 right-3 w-8 h-8 bg-medieval-dark/80 rounded-full flex items-center justify-center text-text-light hover:text-gold transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Title overlay */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="font-cinzel-decorative text-2xl text-gold text-glow-gold">
                      {selectedLocation.name}
                    </h3>
                    <p className="font-crimson text-text-muted text-sm">
                      {selectedLocation.description}
                    </p>
                  </div>
                </div>

                {/* Memory content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink" />
                    <span className="font-cinzel text-gold text-sm">A Special Memory</span>
                  </div>
                  
                  <p className="font-crimson text-text-light text-lg leading-relaxed italic">
                    &ldquo;{selectedLocation.memory}&rdquo;
                  </p>

                  {/* Floating hearts decoration */}
                  <div className="flex justify-center gap-2 mt-6">
                    {[...Array(5)].map((_, i) => (
                      <Heart
                        key={i}
                        className="w-4 h-4 text-romantic-pink fill-romantic-pink animate-heartbeat"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LoveJourneyMap;
