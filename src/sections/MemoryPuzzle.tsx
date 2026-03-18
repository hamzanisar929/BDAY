import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Trophy, RefreshCw, Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const emojis = ['💖', '🌹', '👑', '✨', '🦋', '🌙', '💎', '🏰'];

const MemoryPuzzle = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isGameComplete, setIsGameComplete] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const gameRef = useRef<HTMLDivElement>(null);

  const initializeGame = () => {
    const shuffledEmojis = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    
    setCards(shuffledEmojis);
    setFlippedCards([]);
    setMoves(0);
    setIsGameComplete(false);
    setIsPlaying(true);
  };

  const handleCardClick = (id: number) => {
    if (!isPlaying || flippedCards.length >= 2) return;
    
    const card = cards.find((c) => c.id === id);
    if (!card || card.isFlipped || card.isMatched) return;

    const newFlippedCards = [...flippedCards, id];
    setFlippedCards(newFlippedCards);

    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFlipped: true } : c))
    );

    if (newFlippedCards.length === 2) {
      setMoves((m) => m + 1);
      
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      if (firstCard?.emoji === secondCard?.emoji) {
        // Match found
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId
                ? { ...c, isMatched: true }
                : c
            )
          );
          setFlippedCards([]);
          
          // Small celebration
          confetti({
            particleCount: 30,
            spread: 50,
            origin: { y: 0.6 },
            colors: ['#fbbf24', '#ec4899'],
          });
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  // Check for game completion
  useEffect(() => {
    if (cards.length > 0 && cards.every((c) => c.isMatched)) {
      setIsGameComplete(true);
      setTimeout(() => {
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 },
          colors: ['#fbbf24', '#ec4899', '#4f46e5', '#fcd34d'],
        });
      }, 500);
    }
  }, [cards]);

  // Entrance animation
  useEffect(() => {
    if (gameRef.current && isPlaying) {
      gsap.fromTo(
        gameRef.current.querySelectorAll('.memory-card'),
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'back.out(1.7)',
        }
      );
    }
  }, [isPlaying]);

  return (
    <div className="bg-medieval-purple/50 backdrop-blur-sm rounded-2xl p-6 border border-gold/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-cinzel text-gold text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-romantic-pink" />
          Memory of Love
        </h3>
        <div className="flex items-center gap-4">
          {isPlaying && (
            <div className="font-cinzel text-gold text-sm">
              Moves: <span className="text-lg">{moves}</span>
            </div>
          )}
          {!isPlaying ? (
            <button
              onClick={initializeGame}
              className="btn-royal text-sm py-2 px-4"
            >
              Play
            </button>
          ) : (
            <button
              onClick={initializeGame}
              className="px-4 py-2 rounded-full border border-gold/50 text-gold hover:bg-gold/10 transition-colors text-sm font-cinzel flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Restart
            </button>
          )}
        </div>
      </div>

      {!isPlaying ? (
        <div className="h-80 flex flex-col items-center justify-center bg-medieval-dark/30 rounded-xl">
          <div className="text-6xl mb-4 animate-float">🧩</div>
          <p className="font-crimson text-text-light text-center px-4">
            Match the pairs to reveal hidden love messages!
          </p>
        </div>
      ) : isGameComplete ? (
        <div className="h-80 flex flex-col items-center justify-center bg-medieval-dark/30 rounded-xl animate-bounce-in">
          <Trophy className="w-16 h-16 text-gold mb-4" />
          <h4 className="font-cinzel-decorative text-2xl text-gold mb-2">
            Puzzle Complete!
          </h4>
          <p className="font-crimson text-text-light text-center px-4 mb-4">
            You completed the puzzle in {moves} moves!
          </p>
          <div className="flex gap-2">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className="w-6 h-6 text-romantic-pink fill-romantic-pink animate-heartbeat"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
          <button
            onClick={initializeGame}
            className="btn-royal mt-6 flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Play Again
          </button>
        </div>
      ) : (
        <div
          ref={gameRef}
          className="grid grid-cols-4 gap-3"
        >
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              disabled={card.isFlipped || card.isMatched || flippedCards.length >= 2}
              className={`memory-card aspect-square rounded-xl transition-all duration-500 transform-style-3d ${
                card.isMatched
                  ? 'bg-green-500/20 border-2 border-green-500'
                  : card.isFlipped
                  ? 'bg-royal-purple/40 border-2 border-gold'
                  : 'bg-medieval-dark/50 border-2 border-gold/30 hover:border-gold/60'
              }`}
            >
              <div className="w-full h-full flex items-center justify-center text-3xl">
                {card.isFlipped || card.isMatched ? (
                  <span className="animate-scale-in">{card.emoji}</span>
                ) : (
                  <span className="text-gold/30 text-2xl">?</span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      <p className="font-crimson text-text-muted text-sm mt-4 text-center">
        Find all matching pairs to complete the puzzle!
      </p>
    </div>
  );
};

export default MemoryPuzzle;
