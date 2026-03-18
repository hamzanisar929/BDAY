import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Gamepad2, Flower2, Shield, Trophy, RefreshCw, Heart, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

gsap.registerPlugin(ScrollTrigger);

// Love messages that appear when catching roses
const loveMessages = [
  "You caught my heart! 💖",
  "A rose for my love! 🌹",
  "Every rose reminds me of you! ✨",
  "Your beauty outshines all roses! 💕",
  "Catching love, one rose at a time! 💝",
  "You are my forever rose! 🌹",
  "My heart blooms for you! 💗",
  "A token of my endless love! 💞",
];

// Catch the Rose Game
const CatchTheRoseGame = () => {
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [roses, setRoses] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [basketX, setBasketX] = useState(50);
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const roseIdRef = useRef(0);
  const messageTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setRoses([]);
    spawnRoses();
  };

  const spawnRoses = () => {
    const spawnInterval = setInterval(() => {
      if (!isPlaying) {
        clearInterval(spawnInterval);
        return;
      }
      setRoses((prev) => [
        ...prev,
        { id: roseIdRef.current++, x: Math.random() * 90 + 5, y: 0 },
      ]);
    }, 1500);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!gameAreaRef.current || !isPlaying) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(5, Math.min(85, x)));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!gameAreaRef.current || !isPlaying) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(5, Math.min(85, x)));
  };

  useEffect(() => {
    if (!isPlaying) return;

    const gameLoop = () => {
      setRoses((prevRoses) => {
        const updatedRoses = prevRoses
          .map((rose) => ({ ...rose, y: rose.y + 1.5 }))
          .filter((rose) => {
            // Check collision with basket
            if (rose.y >= 85 && rose.y <= 95 && Math.abs(rose.x - basketX) < 10) {
              setScore((s) => s + 10);
              
              // Show love message
              const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];
              setCurrentMessage(randomMessage);
              
              // Clear previous timeout
              if (messageTimeoutRef.current) {
                clearTimeout(messageTimeoutRef.current);
              }
              
              // Hide message after 2 seconds
              messageTimeoutRef.current = setTimeout(() => {
                setCurrentMessage(null);
              }, 2000);
              
              confetti({
                particleCount: 20,
                spread: 30,
                origin: { y: 0.7, x: rose.x / 100 },
                colors: ['#ec4899', '#fbbf24'],
              });
              return false;
            }
            return rose.y < 100;
          });
        return updatedRoses;
      });

      animationRef.current = requestAnimationFrame(gameLoop);
    };

    animationRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (messageTimeoutRef.current) {
        clearTimeout(messageTimeoutRef.current);
      }
    };
  }, [isPlaying, basketX]);

  return (
    <div className="bg-medieval-purple/50 backdrop-blur-sm rounded-2xl p-6 border border-gold/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-cinzel text-gold text-xl flex items-center gap-2">
          <Flower2 className="w-5 h-5 text-romantic-pink" />
          Catch the Rose
        </h3>
        <div className="flex items-center gap-4">
          <div className="font-cinzel text-gold">
            Score: <span className="text-2xl">{score}</span>
          </div>
          {!isPlaying && (
            <button
              onClick={startGame}
              className="btn-royal text-sm py-2 px-4 flex items-center gap-2"
            >
              <Gamepad2 className="w-4 h-4" />
              Play
            </button>
          )}
          {isPlaying && (
            <button
              onClick={() => setIsPlaying(false)}
              className="px-4 py-2 rounded-full border border-gold/50 text-gold hover:bg-gold/10 transition-colors text-sm font-cinzel"
            >
              Stop
            </button>
          )}
        </div>
      </div>

      <div
        ref={gameAreaRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative h-64 bg-gradient-to-b from-medieval-dark/50 to-medieval-purple/30 rounded-xl overflow-hidden cursor-none touch-none"
      >
        {!isPlaying ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Flower2 className="w-16 h-16 text-romantic-pink mb-4 animate-float" />
            <p className="font-crimson text-text-light text-center px-4">
              Move your mouse or finger to catch the falling roses!
            </p>
          </div>
        ) : (
          <>
            {/* Falling roses */}
            {roses.map((rose) => (
              <div
                key={rose.id}
                className="absolute text-3xl transition-none"
                style={{
                  left: `${rose.x}%`,
                  top: `${rose.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                🌹
              </div>
            ))}

            {/* Basket */}
            <div
              className="absolute bottom-4 text-4xl transition-all duration-75"
              style={{
                left: `${basketX}%`,
                transform: 'translateX(-50%)',
              }}
            >
              🧺
            </div>

            {/* Love Message Popup */}
            {currentMessage && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-romantic-pink to-royal-purple px-6 py-3 rounded-full shadow-lg animate-bounce-in z-10">
                <p className="font-cinzel text-white text-sm whitespace-nowrap">{currentMessage}</p>
              </div>
            )}
          </>
        )}

        {/* Decorative elements */}
        <div className="absolute top-4 left-4 text-2xl opacity-30">✨</div>
        <div className="absolute top-4 right-4 text-2xl opacity-30">🌸</div>
      </div>

      <p className="font-crimson text-text-muted text-sm mt-4 text-center">
        Catch as many roses as you can! Each rose is worth 10 points.
      </p>
    </div>
  );
};

// Knight's Quiz Game
const KnightsQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const questions = [
    {
      question: 'What is Tehreem\'s royal title in this kingdom?',
      options: ['Princess', 'Queen', 'Duchess', 'Empress'],
      correct: 1,
    },
    {
      question: 'What color is Tehreem\'s royal gown?',
      options: ['Red', 'Blue', 'Lavender', 'Green'],
      correct: 2,
    },
    {
      question: 'What magical creature guards the castle?',
      options: ['Dragon', 'Phoenix', 'Unicorn', 'Griffin'],
      correct: 0,
    },
    {
      question: 'What is the kingdom\'s favorite flower?',
      options: ['Lily', 'Rose', 'Tulip', 'Sunflower'],
      correct: 1,
    },
    {
      question: 'What color represents royalty in this kingdom?',
      options: ['Red', 'Gold', 'Purple', 'Silver'],
      correct: 2,
    },
  ];

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    setIsAnswered(true);

    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#fbbf24', '#4f46e5'],
      });
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        setShowResult(true);
        if (score + (index === questions[currentQuestion].correct ? 1 : 0) >= 4) {
          confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#fbbf24', '#ec4899', '#4f46e5'],
          });
        }
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="bg-medieval-purple/50 backdrop-blur-sm rounded-2xl p-6 border border-gold/20 text-center">
        <Trophy className={`w-16 h-16 mx-auto mb-4 ${percentage >= 80 ? 'text-gold' : 'text-text-muted'}`} />
        <h3 className="font-cinzel-decorative text-2xl text-gold mb-2">
          {percentage >= 80 ? 'Noble Knight!' : percentage >= 60 ? 'Brave Squire!' : 'Keep Training!'}
        </h3>
        <p className="font-crimson text-text-light mb-4">
          You scored {score} out of {questions.length}
        </p>
        <div className="flex justify-center gap-2 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-8 h-8 ${i < score ? 'text-gold fill-gold' : 'text-text-muted'}`}
            />
          ))}
        </div>
        <button
          onClick={resetQuiz}
          className="btn-royal flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-4 h-4" />
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="bg-medieval-purple/50 backdrop-blur-sm rounded-2xl p-6 border border-gold/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-cinzel text-gold text-xl flex items-center gap-2">
          <Shield className="w-5 h-5 text-royal-purple" />
          Knight&apos;s Quiz
        </h3>
        <div className="font-cinzel text-gold text-sm">
          Question {currentQuestion + 1}/{questions.length}
        </div>
      </div>

      <div className="mb-6">
        <div className="h-2 bg-medieval-dark rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-royal-purple to-gold transition-all duration-500"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <p className="font-crimson text-text-light text-lg mb-6">
        {questions[currentQuestion].question}
      </p>

      <div className="space-y-3">
        {questions[currentQuestion].options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(index)}
            disabled={isAnswered}
            className={`w-full p-4 rounded-xl border-2 text-left font-crimson transition-all duration-300 ${
              isAnswered
                ? index === questions[currentQuestion].correct
                  ? 'border-green-500 bg-green-500/20'
                  : index === selectedAnswer
                  ? 'border-red-500 bg-red-500/20'
                  : 'border-gold/20 opacity-50'
                : 'border-gold/30 hover:border-gold hover:bg-gold/10'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-medieval-dark flex items-center justify-center font-cinzel text-gold text-sm">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="text-text-light">{option}</span>
              {isAnswered && index === questions[currentQuestion].correct && (
                <span className="ml-auto text-green-500">✓</span>
              )}
              {isAnswered && index === selectedAnswer && index !== questions[currentQuestion].correct && (
                <span className="ml-auto text-red-500">✗</span>
              )}
            </div>
          </button>
        ))}
      </div>

      <p className="font-crimson text-text-muted text-sm mt-4 text-center">
        Test your knowledge of the kingdom!
      </p>
    </div>
  );
};

const GamesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        const trigger = ScrollTrigger.create({
          trigger: headingRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              headingRef.current,
              { y: 60, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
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

  return (
    <section
      id="games"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-royal-purple/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-gold/10 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gamepad2 className="w-6 h-6 text-gold" />
            <span className="font-cinzel text-gold text-sm tracking-widest uppercase">Royal Entertainment</span>
            <Gamepad2 className="w-6 h-6 text-gold" />
          </div>
          <h2 className="font-cinzel-decorative text-3xl md:text-5xl text-white mb-4">
            Play <span className="text-gold text-glow-gold">Magical Games</span>
          </h2>
          <p className="font-crimson text-text-muted text-lg max-w-2xl mx-auto">
            Fun challenges fit for royalty
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          <CatchTheRoseGame />
          <KnightsQuiz />
        </div>

        {/* Decorative footer */}
        <div className="mt-16 flex justify-center items-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/50" />
          <Heart className="w-5 h-5 text-romantic-pink animate-heartbeat" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/50" />
        </div>
      </div>
    </section>
  );
};

export default GamesSection;
