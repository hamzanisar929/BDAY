import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Sparkles, Heart, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const StorySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      if (headingRef.current) {
        const trigger = ScrollTrigger.create({
          trigger: headingRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              headingRef.current,
              { y: 50, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
            );
          },
          once: true,
        });
        triggersRef.current.push(trigger);
      }

      // Book 3D animation
      if (bookRef.current) {
        const trigger = ScrollTrigger.create({
          trigger: bookRef.current,
          start: 'top 75%',
          onEnter: () => {
            gsap.fromTo(
              bookRef.current,
              { rotateY: -90, opacity: 0 },
              { rotateY: 0, opacity: 1, duration: 1, ease: 'power3.out' }
            );
          },
          once: true,
        });
        triggersRef.current.push(trigger);

        // Floating animation
        gsap.to(bookRef.current, {
          y: -20,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Text paragraphs animation
      if (textRef.current) {
        const paragraphs = textRef.current.querySelectorAll('p');
        paragraphs.forEach((p, index) => {
          const trigger = ScrollTrigger.create({
            trigger: p,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(
                p,
                { x: index % 2 === 0 ? -50 : 50, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.8, delay: index * 0.1, ease: 'power3.out' }
              );
            },
            once: true,
          });
          triggersRef.current.push(trigger);
        });
      }
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  const storyParagraphs = [
    "In a kingdom far, far away, where stars dance in the twilight sky and magic flows through every flower petal, there lived a beautiful princess named Tehreem.",
    "Her kindness was known throughout the realm — from the highest towers of the castle to the deepest corners of the enchanted forest. Every creature, from the tiniest firefly to the mightiest dragon, adored her gentle spirit.",
    "On this special day, the entire kingdom gathered to celebrate the birth of their beloved queen. The castle bells rang with joy, colorful banners danced in the wind, and magical fireworks painted the night sky.",
    "The royal bakers prepared the most magnificent cake, adorned with golden roses and sparkling gems. The court musicians played melodies so sweet that even the birds stopped to listen.",
    "And so, dear Tehreem, as you celebrate another year of your magical journey, remember that you are the true queen of this kingdom — loved, cherished, and adored by all who know you.",
  ];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Decorative border */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-royal-purple/20 rounded-full blur-[80px]" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-romantic-pink/15 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-gold" />
            <span className="font-cinzel text-gold text-sm tracking-widest uppercase">The Royal Chronicle</span>
            <BookOpen className="w-6 h-6 text-gold" />
          </div>
          <h2
            ref={headingRef}
            className="font-cinzel-decorative text-3xl md:text-5xl text-white mb-4"
          >
            The Story of <span className="text-gold text-glow-gold">Queen Tehreem</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
            <Star className="w-4 h-4 text-gold" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Story Text */}
          <div ref={textRef} className="order-2 lg:order-1">
            <div className="relative bg-medieval-purple/50 backdrop-blur-sm rounded-2xl p-8 border border-gold/20">
              {/* Decorative corners */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-gold rounded-tl-lg" />
              <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-gold rounded-tr-lg" />
              <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-gold rounded-bl-lg" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-gold rounded-br-lg" />

              <div className="space-y-6">
                {storyParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="font-crimson text-lg text-text-light leading-relaxed"
                  >
                    {index === 0 && (
                      <span className="float-left text-5xl font-cinzel-decorative text-gold mr-3 mt-1">
                        O
                      </span>
                    )}
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Signature */}
              <div className="mt-8 pt-6 border-t border-gold/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink" />
                  <span className="font-cinzel text-gold text-sm">With Royal Love</span>
                </div>
                <Sparkles className="w-5 h-5 text-gold animate-twinkle" />
              </div>
            </div>
          </div>

          {/* Book/Image */}
          <div className="order-1 lg:order-2 flex justify-center perspective-1000">
            <div
              ref={bookRef}
              className="relative preserve-3d"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-royal-purple/40 blur-3xl rounded-full scale-110" />
              
              {/* Book frame */}
              <div className="relative bg-gradient-to-br from-medieval-light-purple to-medieval-purple p-2 rounded-xl border-2 border-gold/50 shadow-card-3d">
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src="/story-princess.jpg"
                    alt="Princess Tehreem reading a magical book"
                    className="w-full max-w-md h-auto object-cover"
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-medieval-dark/60 via-transparent to-transparent" />
                  
                  {/* Book title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="bg-medieval-dark/80 backdrop-blur-sm rounded-lg p-3 border border-gold/30">
                      <p className="font-cinzel text-gold text-sm text-center">The Royal Tale</p>
                      <p className="font-crimson text-text-muted text-xs text-center mt-1">Chapter 1: The Birthday Queen</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating decorations */}
              <div className="absolute -top-6 -right-6 text-4xl animate-float">
                ✨
              </div>
              <div className="absolute -bottom-4 -left-4 text-3xl animate-float" style={{ animationDelay: '1s' }}>
                🌹
              </div>
              <div className="absolute top-1/2 -right-8 text-2xl animate-float" style={{ animationDelay: '2s' }}>
                ⭐
              </div>
            </div>
          </div>
        </div>

        {/* Bottom quote */}
        <div className="mt-16 text-center">
          <blockquote className="relative inline-block">
            <span className="absolute -top-8 -left-8 text-6xl text-gold/30 font-cinzel-decorative">
              &ldquo;
            </span>
            <p className="font-cinzel text-xl md:text-2xl text-text-light italic">
              In a world of ordinary, she chose to be{' '}
              <span className="text-gold text-glow-gold">extraordinary</span>
            </p>
            <span className="absolute -bottom-12 -right-8 text-6xl text-gold/30 font-cinzel-decorative">
              &rdquo;
            </span>
          </blockquote>
        </div>
      </div>

      {/* Bottom border */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
    </section>
  );
};

export default StorySection;
