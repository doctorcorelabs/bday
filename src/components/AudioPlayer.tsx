import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // URL musik - menggunakan file yang sudah ada
  const musicUrl = "/music.mp3.mp3"; // File musik yang sudah ada di public

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Coba auto play segera setelah component mount
    const tryAutoPlay = () => {
      if (!hasUserInteracted) {
        audio.play().then(() => {
          setIsPlaying(true);
          setIsLoading(false);
          console.log("Music started playing automatically");
        }).catch((error) => {
          console.log("Auto play blocked:", error);
          setIsLoading(false);
          setError("Click to play music");
          // Coba lagi setelah user berinteraksi dengan halaman
          document.addEventListener('click', () => {
            if (!hasUserInteracted) {
              setHasUserInteracted(true);
              setError(null);
              audio.play().then(() => {
                setIsPlaying(true);
                console.log("Music started after user interaction");
              }).catch(console.error);
            }
          }, { once: true });
        });
      }
    };

    const handleCanPlay = () => {
      tryAutoPlay();
    };

    const handlePlay = () => {
      setIsPlaying(true);
      setIsLoading(false);
      setError(null);
    };
    const handlePause = () => setIsPlaying(false);
    const handleError = () => {
      setError("Music file not found");
      setIsLoading(false);
    };

    // Coba auto play setelah audio loaded
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("loadeddata", tryAutoPlay);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("error", handleError);

    // Coba auto play setelah delay singkat
    const timeoutId = setTimeout(tryAutoPlay, 1000);

    return () => {
      clearTimeout(timeoutId);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("loadeddata", tryAutoPlay);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("error", handleError);
    };
  }, [hasUserInteracted]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    setHasUserInteracted(true);

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(console.error);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-white/20">
        <Button
          onClick={togglePlayPause}
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 hover:bg-birthday-pink/20"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="h-4 w-4 border-2 border-birthday-burgundy border-t-transparent rounded-full animate-spin" />
          ) : isPlaying ? (
            <Pause className="h-4 w-4 text-birthday-burgundy" />
          ) : (
            <Play className="h-4 w-4 text-birthday-burgundy" />
          )}
        </Button>
        
        <Button
          onClick={toggleMute}
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 hover:bg-birthday-pink/20"
          disabled={isLoading}
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4 text-birthday-burgundy" />
          ) : (
            <Volume2 className="h-4 w-4 text-birthday-burgundy" />
          )}
        </Button>
        
        {error && (
          <span className="text-xs text-red-500 font-medium">
            {error}
          </span>
        )}
      </div>
      
      <audio
        ref={audioRef}
        src={musicUrl}
        loop
        preload="auto"
        autoPlay
        muted={false}
        className="hidden"
      />
    </div>
  );
};

export default AudioPlayer;
