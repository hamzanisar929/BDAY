import { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element with a medieval-style ambient track
    // Using a royalty-free medieval/fantasy music URL
    audioRef.current = new Audio(
      "../../public/The Stranglers Golden Brown (But its the best part looped).mp3",
    );
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying && !isMuted) {
        audioRef.current.play().catch(() => {
          // Auto-play was blocked
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, isMuted]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    setShowTooltip(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <div className="relative">
        {/* Tooltip */}
        {showTooltip && (
          <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-medieval-purple/90 backdrop-blur-sm rounded-lg border border-gold/30 whitespace-nowrap animate-fade-in">
            <p className="font-crimson text-text-light text-sm">
              {isPlaying
                ? "Click to pause music"
                : "Click for magical ambiance"}
            </p>
          </div>
        )}

        {/* Player controls */}
        <div className="flex items-center gap-2 bg-medieval-purple/80 backdrop-blur-md rounded-full p-2 border border-gold/30 shadow-lg">
          <button
            onClick={togglePlay}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              isPlaying
                ? "bg-gold text-medieval-dark animate-pulse-glow"
                : "bg-royal-purple text-white hover:bg-royal-purple-light"
            }`}
          >
            <Music className="w-5 h-5" />
          </button>

          {isPlaying && (
            <button
              onClick={toggleMute}
              className="w-8 h-8 rounded-full flex items-center justify-center text-text-light hover:text-gold transition-colors"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          )}

          {/* Visualizer bars when playing */}
          {isPlaying && !isMuted && (
            <div className="flex items-end gap-0.5 h-4 px-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-gold rounded-full animate-pulse"
                  style={{
                    height: `${20 + Math.random() * 60}%`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: `${0.5 + Math.random() * 0.5}s`,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Playing indicator */}
        {isPlaying && !isMuted && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
        )}
      </div>
    </div>
  );
};

export default MusicPlayer;
