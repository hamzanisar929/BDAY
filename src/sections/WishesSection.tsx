import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Scroll, Heart, Sparkles, Send, Feather } from "lucide-react";
import confetti from "canvas-confetti";

gsap.registerPlugin(ScrollTrigger);

const WishesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [isUnfurled, setIsUnfurled] = useState(false);
  const [userWish, setUserWish] = useState("");
  const [wishes, setWishes] = useState([
    {
      name: "The Royal Court",
      message:
        "May your reign be long and filled with joy! Happy Birthday, Your Majesty! 👑",
    },
    {
      name: "The Castle Chefs",
      message: "Wishing you a year as sweet as our finest cakes! 🎂",
    },
    {
      name: "The Kingdom Knights",
      message:
        "We pledge our loyalty and wish you the happiest of birthdays! ⚔️",
    },
  ]);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      if (headingRef.current) {
        const trigger = ScrollTrigger.create({
          trigger: headingRef.current,
          start: "top 80%",
          onEnter: () => {
            gsap.fromTo(
              headingRef.current,
              { y: 50, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
            );
          },
          once: true,
        });
        triggersRef.current.push(trigger);
      }

      // Scroll unfurl animation
      if (scrollRef.current) {
        const trigger = ScrollTrigger.create({
          trigger: scrollRef.current,
          start: "top 70%",
          onEnter: () => {
            setIsUnfurled(true);
            gsap.fromTo(
              scrollRef.current,
              { scaleY: 0, opacity: 0 },
              {
                scaleY: 1,
                opacity: 1,
                duration: 1.2,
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
  }, []);

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (userWish.trim()) {
      setWishes([...wishes, { name: "A Royal Subject", message: userWish }]);
      setUserWish("");
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#fbbf24", "#ec4899", "#4f46e5"],
      });
    }
  };

  const birthdayMessage = `By Royal Decree,

On this most auspicious day, the entire kingdom gathers to celebrate the birth of our beloved Queen Tehreem.

May your path be lined with roses, your days filled with sunshine, and your nights illuminated by the stars themselves. May laughter echo through the halls of your heart, and may every dream you dare to dream take flight on wings of gold.

The dragons guard your sleep, the fairies bless your steps, and the magic of this realm flows through your veins.

Happy Birthday, Your Majesty. Long may you reign in our hearts.

With eternal devotion,
Your Loyal Subject: Enigjes`;

  return (
    <section
      id="wishes"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-romantic-pink/30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
              fontSize: `${20 + Math.random() * 30}px`,
            }}
          >
            💖
          </div>
        ))}
      </div>

      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-romantic-pink/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-royal-purple/20 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Scroll className="w-6 h-6 text-gold" />
            <span className="font-cinzel text-gold text-sm tracking-widest uppercase">
              Royal Messages
            </span>
            <Scroll className="w-6 h-6 text-gold" />
          </div>
          <h2 className="font-cinzel-decorative text-3xl md:text-5xl text-white mb-4">
            Birthday <span className="text-gold text-glow-gold">Wishes</span>
          </h2>
          <p className="font-crimson text-text-muted text-lg max-w-2xl mx-auto">
            Messages from throughout the kingdom
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Main Royal Scroll */}
          <div className="flex justify-center">
            <div
              ref={scrollRef}
              className="relative w-full max-w-lg origin-top"
              style={{
                transform: isUnfurled ? "scaleY(1)" : "scaleY(0)",
                opacity: isUnfurled ? 1 : 0,
              }}
            >
              {/* Scroll rollers */}
              <div className="absolute -top-4 left-0 right-0 h-8 bg-gradient-to-r from-amber-800 via-amber-600 to-amber-800 rounded-full shadow-lg z-10" />
              <div className="absolute -bottom-4 left-0 right-0 h-8 bg-gradient-to-r from-amber-800 via-amber-600 to-amber-800 rounded-full shadow-lg z-10" />

              {/* Parchment */}
              <div className="relative bg-gradient-to-b from-[#f5e6d3] via-[#e8d4bc] to-[#f5e6d3] rounded-lg overflow-hidden shadow-2xl">
                {/* Parchment texture overlay */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  }}
                />

                {/* Content */}
                <div className="relative p-8 md:p-12">
                  {/* Wax seal */}
                  <div className="absolute -top-2 right-8 w-16 h-16 bg-romantic-pink rounded-full shadow-lg flex items-center justify-center border-4 border-[#c41e3a] animate-pulse-glow-slow">
                    <span className="text-2xl">👑</span>
                  </div>

                  {/* Header */}
                  <div className="text-center mb-8">
                    <Feather className="w-8 h-8 text-amber-800 mx-auto mb-4" />
                    <h3 className="font-cinzel-decorative text-2xl text-amber-900">
                      A Royal Decree
                    </h3>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <div className="h-px w-12 bg-amber-800/30" />
                      <Sparkles className="w-4 h-4 text-amber-800/50" />
                      <div className="h-px w-12 bg-amber-800/30" />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="font-crimson text-amber-900 leading-relaxed whitespace-pre-line">
                    {birthdayMessage.split("\n").map((line, index) => (
                      <p
                        key={index}
                        className={line.trim() === "" ? "h-4" : "mb-4"}
                      >
                        {line}
                      </p>
                    ))}
                  </div>

                  {/* Footer decoration */}
                  <div className="mt-8 flex justify-center">
                    <div className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink" />
                      <span className="font-cinzel text-amber-800 text-sm">
                        Sealed with Love
                      </span>
                      <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink" />
                    </div>
                  </div>
                </div>

                {/* Decorative edges */}
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-amber-900/10 to-transparent" />
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-amber-900/10 to-transparent" />
              </div>
            </div>
          </div>

          {/* Wishes List & Form */}
          <div className="space-y-8">
            {/* Submit Wish Form */}
            <div className="bg-medieval-purple/50 backdrop-blur-sm rounded-2xl p-6 border border-gold/20">
              <h3 className="font-cinzel text-gold text-xl mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Send Your Wishes
              </h3>
              <form onSubmit={handleSubmitWish}>
                <textarea
                  value={userWish}
                  onChange={(e) => setUserWish(e.target.value)}
                  placeholder="Write your birthday wish for Tehreem..."
                  className="w-full bg-medieval-dark/50 border border-gold/30 rounded-lg p-4 text-text-light font-crimson placeholder:text-text-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all duration-300 resize-none"
                  rows={3}
                />
                <button
                  type="submit"
                  className="btn-royal w-full mt-4 flex items-center justify-center gap-2"
                  disabled={!userWish.trim()}
                >
                  <Send className="w-4 h-4" />
                  Send Wish
                </button>
              </form>
            </div>

            {/* Wishes from others */}
            <div className="space-y-4">
              <h3 className="font-cinzel text-gold text-lg flex items-center gap-2">
                <Heart className="w-5 h-5 text-romantic-pink" />
                Wishes from the Kingdom
              </h3>
              <div className="space-y-4 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                {wishes.map((wish, index) => (
                  <div
                    key={index}
                    className="bg-medieval-purple/30 backdrop-blur-sm rounded-xl p-4 border border-gold/10 hover:border-gold/30 transition-all duration-300 animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-royal-purple to-romantic-pink flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">🎭</span>
                      </div>
                      <div>
                        <p className="font-cinzel text-gold text-sm">
                          {wish.name}
                        </p>
                        <p className="font-crimson text-text-light mt-1">
                          {wish.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WishesSection;
