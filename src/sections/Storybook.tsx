import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, ChevronLeft, ChevronRight, Flame } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface StoryPage {
  pageNumber: number;
  title: string;
  content: string;
  illustration: string;
}

const storyPages: StoryPage[] = [
  {
    pageNumber: 1,
    title: 'The Beginning',
    content: 'Once upon a time, in a kingdom far beyond the misty mountains, there lived a princess named Tehreem. Her beauty was legendary, her kindness unmatched, and her smile could melt the coldest winter.',
    illustration: '/gallery-portrait.jpg',
  },
  {
    pageNumber: 2,
    title: 'The Enchanted Garden',
    content: 'Every morning, Tehreem would walk through the royal gardens, where flowers bloomed in her honor and butterflies danced to her tune. The garden seemed to glow with magic whenever she was near.',
    illustration: '/gallery-garden.jpg',
  },
  {
    pageNumber: 3,
    title: 'A Starlit Promise',
    content: 'One magical night, beneath a sky full of twinkling stars, Tehreem made a wish upon the brightest star. She wished for a love as eternal as the stars themselves.',
    illustration: '/gallery-ballroom.jpg',
  },
  {
    pageNumber: 4,
    title: 'The Birthday Celebration',
    content: 'And so, on this special day, the entire kingdom gathers to celebrate the birth of their beloved princess. The castle shines with a thousand lights, and joy fills every heart.',
    illustration: '/gallery-celebration.jpg',
  },
  {
    pageNumber: 5,
    title: 'Happily Ever After',
    content: 'For in this magical kingdom, love conquers all, and Tehreem reigns as the queen of hearts. May her days be filled with joy, and may her dreams always come true.',
    illustration: '/story-princess.jpg',
  },
];

const Storybook = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bookRef.current,
        { opacity: 0, y: 80, rotateX: 15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goToPage = (direction: 'next' | 'prev') => {
    if (isFlipping) return;

    setIsFlipping(true);

    const pageElement = document.querySelector('.current-page');
    if (pageElement) {
      gsap.to(pageElement, {
        rotateY: direction === 'next' ? -180 : 180,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => {
          if (direction === 'next') {
            setCurrentPage((prev) => Math.min(prev + 1, storyPages.length - 1));
          } else {
            setCurrentPage((prev) => Math.max(prev - 1, 0));
          }
          gsap.set(pageElement, { rotateY: 0 });
          setIsFlipping(false);
        },
      });
    }
  };

  const currentStory = storyPages[currentPage];

  return (
    <section
      id="storybook"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Candle flicker effect background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] animate-pulse" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-yellow-500/10 rounded-full blur-[60px] animate-pulse" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-gold" />
            <span className="font-cinzel text-gold text-sm tracking-widest uppercase">Our Tale</span>
            <BookOpen className="w-6 h-6 text-gold" />
          </div>
          <h2 className="font-cinzel-decorative text-3xl md:text-5xl text-white mb-4">
            The <span className="text-gold text-glow-gold">Storybook</span>
          </h2>
          <p className="font-crimson text-text-muted text-lg max-w-2xl mx-auto">
            Turn the pages to read our magical story
          </p>
        </div>

        {/* Book Container */}
        <div
          ref={bookRef}
          className="relative perspective-1000"
        >
          {/* Book cover/frame */}
          <div className="relative bg-gradient-to-br from-[#3d2817] via-[#5c3d1e] to-[#3d2817] p-4 md:p-6 rounded-r-2xl rounded-l-lg shadow-2xl">
            {/* Leather texture effect */}
            <div 
              className="absolute inset-0 opacity-30 rounded-r-2xl rounded-l-lg"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              }}
            />

            {/* Decorative corners */}
            <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-gold/50 rounded-tl-lg" />
            <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-gold/50 rounded-tr-lg" />
            <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-gold/50 rounded-bl-lg" />
            <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-gold/50 rounded-br-lg" />

            {/* Book spine */}
            <div className="absolute left-0 top-4 bottom-4 w-4 bg-gradient-to-r from-[#2a1a0f] to-[#3d2817] rounded-l-lg shadow-inner" />

            {/* Page content */}
            <div className="relative bg-gradient-to-br from-[#f5e6d3] to-[#e8d4bc] rounded-lg min-h-[400px] md:min-h-[500px] overflow-hidden ml-4">
              {/* Parchment texture */}
              <div 
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Current page */}
              <div className="current-page relative h-full p-6 md:p-10 preserve-3d">
                {/* Page number */}
                <div className="absolute top-4 right-6 font-cinzel text-[#8b6914] text-sm">
                  Page {currentPage + 1} of {storyPages.length}
                </div>

                {/* Illustration */}
                <div className="relative h-40 md:h-56 mb-6 rounded-lg overflow-hidden border-4 border-[#d4c4a8] shadow-inner">
                  <img
                    src={currentStory.illustration}
                    alt={currentStory.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#f5e6d3]/50 to-transparent" />
                </div>

                {/* Title */}
                <h3 className="font-cinzel-decorative text-2xl md:text-3xl text-[#5c4033] text-center mb-4">
                  {currentStory.title}
                </h3>

                {/* Decorative line */}
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="h-px w-12 bg-[#b8956a]" />
                  <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
                  <div className="h-px w-12 bg-[#b8956a]" />
                </div>

                {/* Content */}
                <p className="font-crimson text-[#5c4033] text-lg leading-relaxed text-center max-w-lg mx-auto">
                  {currentStory.content}
                </p>

                {/* Page decorations */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {storyPages.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentPage ? 'bg-[#8b6914]' : 'bg-[#d4c4a8]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Page edge shadow */}
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#d4c4a8]/50 to-transparent" />
            </div>

            {/* Navigation buttons */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-10">
              <button
                onClick={() => goToPage('prev')}
                disabled={currentPage === 0 || isFlipping}
                className="w-12 h-12 rounded-full bg-medieval-dark/80 border-2 border-gold/50 flex items-center justify-center text-gold hover:bg-gold hover:text-medieval-dark transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => goToPage('next')}
                disabled={currentPage === storyPages.length - 1 || isFlipping}
                className="w-12 h-12 rounded-full bg-medieval-dark/80 border-2 border-gold/50 flex items-center justify-center text-gold hover:bg-gold hover:text-medieval-dark transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Candle decorations */}
            <div className="absolute -bottom-4 left-8 flex flex-col items-center">
              <div className="w-1 h-8 bg-orange-400 rounded-full animate-pulse" />
              <div className="w-4 h-8 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-t-sm" />
              <div className="w-6 h-3 bg-[#8b6914] rounded-full mt-0" />
            </div>
            <div className="absolute -bottom-4 right-8 flex flex-col items-center">
              <div className="w-1 h-8 bg-orange-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
              <div className="w-4 h-8 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-t-sm" />
              <div className="w-6 h-3 bg-[#8b6914] rounded-full mt-0" />
            </div>
          </div>

          {/* Floating sparkles */}
          <div className="absolute -top-4 left-1/4 text-gold animate-twinkle">✨</div>
          <div className="absolute -bottom-4 right-1/3 text-gold animate-twinkle" style={{ animationDelay: '0.5s' }}>✨</div>
        </div>
      </div>
    </section>
  );
};

export default Storybook;
