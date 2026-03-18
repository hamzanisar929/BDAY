import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

interface DayNightToggleProps {
  isDarkMode: boolean;
  onToggle: () => void;
}

const DayNightToggle = ({ isDarkMode, onToggle }: DayNightToggleProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggle = () => {
    setIsAnimating(true);
    onToggle();
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <button
      onClick={handleToggle}
      className={`fixed top-24 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 ${
        isDarkMode
          ? 'bg-medieval-purple border-2 border-gold/50 shadow-glow-gold'
          : 'bg-sky-300 border-2 border-yellow-400 shadow-lg'
      }`}
      title={isDarkMode ? 'Switch to Day Mode' : 'Switch to Night Mode'}
    >
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-full">
        {/* Sun */}
        <Sun
          className={`absolute w-7 h-7 text-yellow-500 transition-all duration-500 ${
            isDarkMode
              ? 'opacity-0 rotate-90 scale-0'
              : 'opacity-100 rotate-0 scale-100'
          }`}
        />
        
        {/* Moon */}
        <Moon
          className={`absolute w-7 h-7 text-gold transition-all duration-500 ${
            isDarkMode
              ? 'opacity-100 rotate-0 scale-100'
              : 'opacity-0 -rotate-90 scale-0'
          }`}
        />

        {/* Sparkles for day mode */}
        {!isDarkMode && (
          <>
            <span className="absolute top-1 right-2 text-yellow-400 text-xs animate-twinkle">✨</span>
            <span className="absolute bottom-2 left-2 text-yellow-400 text-xs animate-twinkle" style={{ animationDelay: '0.3s' }}>✨</span>
          </>
        )}

        {/* Stars for night mode */}
        {isDarkMode && (
          <>
            <span className="absolute top-1 right-2 text-white text-xs animate-twinkle">⭐</span>
            <span className="absolute bottom-2 left-2 text-white text-xs animate-twinkle" style={{ animationDelay: '0.3s' }}>⭐</span>
          </>
        )}
      </div>

      {/* Ripple effect on click */}
      {isAnimating && (
        <span className="absolute inset-0 rounded-full border-2 border-gold animate-ping opacity-50" />
      )}
    </button>
  );
};

export default DayNightToggle;
