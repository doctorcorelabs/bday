import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 px-4 accent-gradient">
      <div className="max-w-4xl mx-auto text-center">
        <div className="space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <Heart className="h-5 w-5 text-accent-foreground animate-pulse" />
            <span className="font-playfair text-lg font-medium text-accent-foreground">
              Made with love, for the one I love
            </span>
            <Heart className="h-5 w-5 text-accent-foreground animate-pulse" />
          </div>
          
          <p className="font-montserrat text-sm text-accent-foreground/80">
            Created especially for Dinda Ashilah Putri Kusnan's 22nd Birthday
          </p>
          
          <div className="pt-4 border-t border-accent-foreground/20">
            <p className="font-montserrat text-xs text-accent-foreground/60">
              September 20, 2025 • A day to remember forever
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;