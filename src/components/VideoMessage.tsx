import { Card } from "@/components/ui/card";
import { Play, Heart, Pause, Volume2, VolumeX } from "lucide-react";
import ornamentImage from "@/assets/romantic-ornament.png";
import { useState, useRef } from "react";

const VideoMessage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section className="py-16 px-4 elegant-gradient">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-accent mb-4">
            A Special Message For You
          </h2>
          <p className="font-montserrat text-lg text-accent/80 max-w-2xl mx-auto">
            Play this, my love. It's from the bottom of my heart 💕
          </p>
        </div>

        <div className="relative overflow-hidden">
          {/* Decorative Ornaments */}
          <div 
            className="absolute -top-8 -left-8 w-24 h-24 opacity-30 pointer-events-none hidden md:block"
            style={{ backgroundImage: `url(${ornamentImage})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
          ></div>
          <div 
            className="absolute -top-8 -right-8 w-24 h-24 opacity-30 pointer-events-none hidden md:block transform scale-x-[-1]"
            style={{ backgroundImage: `url(${ornamentImage})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
          ></div>

          <Card className="overflow-hidden border-0 romantic-shadow">
            <div 
              className="relative bg-birthday-champagne"
              style={{ aspectRatio: '9/16' }} // 1080x1920 ratio (portrait)
              onMouseEnter={() => setShowControls(true)}
              onMouseLeave={() => setShowControls(false)}
            >
              {/* Video Player */}
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                poster="/Google-Noto-Emoji-Food-Drink-32421-birthday-cake.512.png" // Birthday cake as poster
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
              >
                <source src="/vid.MP4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Custom Video Cover Overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 bg-gradient-to-br from-birthday-pink/20 via-birthday-rose/30 to-birthday-burgundy/40 flex items-center justify-center">
                  <div className="text-center space-y-6">
                    {/* Birthday Cake Icon */}
                    <div className="w-24 h-24 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center mx-auto soft-shadow">
                      <img 
                        src="/Google-Noto-Emoji-Food-Drink-32421-birthday-cake.512.png" 
                        alt="Birthday Cake" 
                        className="w-16 h-16 object-contain"
                      />
                    </div>
                    
                    {/* Play Button */}
                    <div 
                      className="w-20 h-20 rounded-full birthday-gradient flex items-center justify-center mx-auto soft-shadow hover:scale-110 transition-transform duration-300 cursor-pointer group"
                      onClick={togglePlayPause}
                    >
                      <Play className="h-8 w-8 text-accent ml-1 group-hover:scale-110 transition-transform" fill="currentColor" />
                    </div>
                    
                    {/* Cover Text */}
                    <div className="space-y-2">
                      <p className="font-playfair text-2xl font-semibold text-white drop-shadow-lg">
                        A Special Message
                      </p>
                      <p className="font-montserrat text-white/90 text-lg">
                        Click to play your birthday surprise! 🎂
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Video Controls Overlay */}
              <div className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${
                showControls && isPlaying ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={togglePlayPause}
                    className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors duration-200 shadow-lg"
                  >
                    {isPlaying ? (
                      <Pause className="h-8 w-8 text-birthday-burgundy" />
                    ) : (
                      <Play className="h-8 w-8 text-birthday-burgundy ml-1" fill="currentColor" />
                    )}
                  </button>
                </div>
              </div>

              {/* Bottom Controls */}
              <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 transition-opacity duration-300 ${
                showControls && isPlaying ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={toggleMute}
                      className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors duration-200"
                    >
                      {isMuted ? (
                        <VolumeX className="h-5 w-5 text-white" />
                      ) : (
                        <Volume2 className="h-5 w-5 text-white" />
                      )}
                    </button>
                  </div>
                  
                  <div className="text-white">
                    <p className="font-montserrat text-sm font-medium">
                      Your Personal Video Message
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Bottom Message */}
          <div className="text-center mt-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-card/80 soft-shadow">
              <Heart className="h-4 w-4 text-birthday-rose animate-pulse" />
              <span className="font-montserrat text-sm text-accent/80 italic">
                "Words can't express how much you mean to me, but I'll try..."
              </span>
              <Heart className="h-4 w-4 text-birthday-rose animate-pulse" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default VideoMessage;