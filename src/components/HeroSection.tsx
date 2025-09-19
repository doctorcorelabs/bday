import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, ChevronDown, Sparkles } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const HeroSection = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById('gallery');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 birthday-gradient opacity-80"></div>
      </div>

      {/* Floating Hearts & Sparkles Animation */}
      <div className="absolute inset-0 pointer-events-none">
        {mounted && [...Array(20)].map((_, i) => (
          <Heart
            key={`heart-${i}`}
            className="absolute text-birthday-pink opacity-30 animate-pulse"
            size={Math.random() * 25 + 15}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
        {mounted && [...Array(10)].map((_, i) => (
          <Sparkles
            key={`sparkle-${i}`}
            className="absolute text-yellow-300 opacity-40 animate-pulse"
            size={Math.random() * 15 + 8}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className={`space-y-8 ${mounted ? 'fade-in-up' : 'opacity-0'}`}>
          {/* Birthday Badge */}
          <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30 mb-4 shadow-lg">
            <Heart className="w-5 h-5 text-birthday-pink mr-2 animate-pulse" />
            <span className="font-montserrat text-sm font-semibold text-birthday-burgundy tracking-wide">
              CELEBRATING 22 YEARS
            </span>
            <Heart className="w-5 h-5 text-birthday-pink ml-2 animate-pulse" />
          </div>

          {/* Main Title */}
          <div className="space-y-6">
            <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
              <span className="block text-3xl md:text-4xl lg:text-5xl font-light text-birthday-pink/90 mb-4 tracking-wider">
                Happy 22nd Birthday,
              </span>
              <span className="block text-birthday-pink drop-shadow-lg relative">
                <span className="absolute -top-2 -left-2 text-6xl md:text-8xl lg:text-9xl opacity-10 animate-pulse">✨</span>
                Dinda Ashilah Putri Kusnan!
                <span className="absolute -top-2 -right-2 text-6xl md:text-8xl lg:text-9xl opacity-10 animate-pulse">✨</span>
              </span>
            </h1>
          </div>
          
          {/* Subtitle with enhanced styling */}
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="font-montserrat text-xl md:text-2xl text-accent/90 leading-relaxed font-medium">
              A special day for my special one ✨
            </p>
            <p className="font-montserrat text-lg md:text-xl text-accent/80 leading-relaxed italic">
              Today we celebrate the most beautiful soul I know
            </p>
          </div>

          {/* Enhanced Button */}
          <div className="pt-8">
            <Button
              onClick={scrollToNext}
              variant="outline"
              size="lg"
              className="group relative overflow-hidden bg-white/10 backdrop-blur-md border-2 border-white/30 text-birthday-burgundy hover:text-white hover:border-birthday-pink font-montserrat font-semibold px-10 py-4 rounded-full transition-all duration-500 hover:scale-110 hover:bg-gradient-to-r hover:from-birthday-pink hover:to-birthday-rose shadow-2xl"
            >
              <span className="relative z-10 flex items-center">
                Scroll to Unbox Your Surprise
                <ChevronDown className="ml-3 h-5 w-5 group-hover:animate-bounce" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-birthday-pink to-birthday-rose opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Button>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="scroll-indicator bg-white/10 backdrop-blur-sm rounded-full p-3 border border-white/20">
          <ChevronDown className="text-accent/80 h-6 w-6" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;