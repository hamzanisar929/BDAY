import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Scroll, X, Feather, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Letter {
  id: number;
  title: string;
  content: string;
  signature: string;
}

const letters: Letter[] = [
  {
    id: 1,
    title: 'My Dearest Tehreem',
    content: `From the moment I met you, my world transformed into something magical. Your smile brightens even the darkest days, and your laughter is the sweetest melody I've ever heard.

Every day with you feels like a page from a fairytale. You are my princess, my queen, my everything.

On this special day, I want you to know that you are loved beyond measure. May your birthday be as wonderful as you are.`,
    signature: 'With all my love, forever and always',
  },
  {
    id: 2,
    title: 'To My Birthday Queen',
    content: `In this magical kingdom we've built together, you reign supreme. Your kindness touches every heart, your beauty outshines the stars, and your love fills my soul with joy.

Today, the entire realm celebrates the gift of you. The birds sing sweeter, the flowers bloom brighter, and the stars twinkle with extra magic.

Happy Birthday to the most amazing person in my world.`,
    signature: 'Your devoted knight',
  },
  {
    id: 3,
    title: 'A Wish Upon a Star',
    content: `Last night, I wished upon the brightest star for your happiness. I wished for your dreams to come true, for your heart to always be full of joy, and for our love to grow stronger with each passing day.

You are the magic in my life, the reason I believe in fairytales. Every moment with you is a treasure I hold dear.

May this birthday bring you all the love and happiness you deserve.`,
    signature: 'Forever yours',
  },
];

const LoveLetters = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const typingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.letter-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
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

  // Typewriter effect
  useEffect(() => {
    if (selectedLetter && isTyping) {
      let index = 0;
      const text = selectedLetter.content;
      
      typingRef.current = setInterval(() => {
        if (index <= text.length) {
          setDisplayedText(text.slice(0, index));
          index++;
        } else {
          if (typingRef.current) {
            clearInterval(typingRef.current);
          }
          setIsTyping(false);
        }
      }, 30);

      return () => {
        if (typingRef.current) {
          clearInterval(typingRef.current);
        }
      };
    }
  }, [selectedLetter, isTyping]);

  const handleOpenLetter = (letter: Letter) => {
    setSelectedLetter(letter);
    setDisplayedText('');
    setIsTyping(true);
  };

  const handleCloseLetter = () => {
    if (typingRef.current) {
      clearInterval(typingRef.current);
    }
    setSelectedLetter(null);
    setDisplayedText('');
    setIsTyping(false);
  };

  return (
    <section
      id="letters"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-romantic-pink/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-gold/10 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Scroll className="w-6 h-6 text-gold" />
            <span className="font-cinzel text-gold text-sm tracking-widest uppercase">Written with Love</span>
            <Scroll className="w-6 h-6 text-gold" />
          </div>
          <h2 className="font-cinzel-decorative text-3xl md:text-5xl text-white mb-4">
            Love <span className="text-gold text-glow-gold">Letters</span>
          </h2>
          <p className="font-crimson text-text-muted text-lg max-w-2xl mx-auto">
            Click on a scroll to unveil a heartfelt message
          </p>
        </div>

        {/* Letters Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {letters.map((letter, index) => (
            <button
              key={letter.id}
              onClick={() => handleOpenLetter(letter)}
              className="letter-card group relative"
            >
              {/* Scroll visual */}
              <div className="relative bg-gradient-to-b from-[#e8d4bc] to-[#d4c4a8] rounded-lg p-6 border-2 border-[#b8956a] shadow-xl transition-all duration-500 group-hover:shadow-glow-gold group-hover:scale-105">
                {/* Parchment texture */}
                <div 
                  className="absolute inset-0 opacity-30 rounded-lg"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                  }}
                />

                {/* Scroll rollers */}
                <div className="absolute -top-3 left-4 right-4 h-6 bg-gradient-to-r from-[#8b6914] via-[#d4a574] to-[#8b6914] rounded-full shadow-md" />
                <div className="absolute -bottom-3 left-4 right-4 h-6 bg-gradient-to-r from-[#8b6914] via-[#d4a574] to-[#8b6914] rounded-full shadow-md" />

                {/* Content */}
                <div className="relative py-8">
                  <div className="flex justify-center mb-4">
                    <Feather className="w-10 h-10 text-[#8b6914] group-hover:text-romantic-pink transition-colors duration-300" />
                  </div>
                  
                  <h3 className="font-cinzel text-[#5c4033] text-lg text-center mb-2">
                    Letter {index + 1}
                  </h3>
                  
                  <p className="font-crimson text-[#8b6914] text-sm text-center italic">
                    {letter.title}
                  </p>

                  {/* Seal */}
                  <div className="flex justify-center mt-4">
                    <div className="w-12 h-12 rounded-full bg-romantic-pink/20 border-2 border-romantic-pink/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Heart className="w-6 h-6 text-romantic-pink fill-romantic-pink" />
                    </div>
                  </div>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              </div>

              {/* Floating animation */}
              <div 
                className="absolute -top-2 left-1/2 -translate-x-1/2 text-gold opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                ✨
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Letter Modal */}
      {selectedLetter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in p-4"
          onClick={handleCloseLetter}
        >
          <div
            className="relative max-w-2xl w-full animate-unfurl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Parchment scroll */}
            <div className="relative bg-gradient-to-b from-[#f5e6d3] via-[#e8d4bc] to-[#f5e6d3] rounded-lg shadow-2xl overflow-hidden">
              {/* Top roller */}
              <div className="absolute -top-4 left-0 right-0 h-8 bg-gradient-to-r from-[#8b6914] via-[#d4a574] to-[#8b6914] rounded-full shadow-lg z-10" />
              
              {/* Bottom roller */}
              <div className="absolute -bottom-4 left-0 right-0 h-8 bg-gradient-to-r from-[#8b6914] via-[#d4a574] to-[#8b6914] rounded-full shadow-lg z-10" />

              {/* Close button */}
              <button
                onClick={handleCloseLetter}
                className="absolute top-4 right-4 z-20 w-8 h-8 bg-[#8b6914]/20 rounded-full flex items-center justify-center text-[#5c4033] hover:bg-[#8b6914]/40 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="relative p-8 md:p-12 pt-12">
                {/* Parchment texture */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                  }}
                />

                <div className="relative">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <Feather className="w-8 h-8 text-[#8b6914] mx-auto mb-4" />
                    <h3 className="font-cinzel-decorative text-2xl md:text-3xl text-[#5c4033]">
                      {selectedLetter.title}
                    </h3>
                    <div className="flex items-center justify-center gap-3 mt-3">
                      <div className="h-px w-16 bg-[#b8956a]" />
                      <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink" />
                      <div className="h-px w-16 bg-[#b8956a]" />
                    </div>
                  </div>

                  {/* Letter content with typewriter effect */}
                  <div className="font-crimson text-[#5c4033] text-lg leading-relaxed whitespace-pre-line min-h-[200px]">
                    {displayedText}
                    {isTyping && (
                      <span className="inline-block w-0.5 h-5 bg-[#8b6914] ml-1 animate-pulse" />
                    )}
                  </div>

                  {/* Signature */}
                  {!isTyping && displayedText === selectedLetter.content && (
                    <div className="mt-8 pt-6 border-t border-[#b8956a]/30 text-center animate-fade-in">
                      <p className="font-cinzel text-[#8b6914] italic">
                        {selectedLetter.signature}
                      </p>
                      <div className="flex justify-center gap-1 mt-3">
                        {[...Array(5)].map((_, i) => (
                          <Heart
                            key={i}
                            className="w-4 h-4 text-romantic-pink fill-romantic-pink animate-heartbeat"
                            style={{ animationDelay: `${i * 0.1}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Decorative edges */}
              <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-[#8b6914]/10 to-transparent" />
              <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-[#8b6914]/10 to-transparent" />
            </div>

            {/* Floating hearts */}
            <div className="absolute -top-8 left-1/4 text-romantic-pink animate-float">
              <Heart className="w-6 h-6 fill-romantic-pink" />
            </div>
            <div className="absolute -bottom-8 right-1/4 text-romantic-pink animate-float" style={{ animationDelay: '0.5s' }}>
              <Heart className="w-6 h-6 fill-romantic-pink" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LoveLetters;
