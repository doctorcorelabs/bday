import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Heart, Calendar } from "lucide-react";

// Resolve image URLs from the `foto` folder at project root
const foto1 = new URL("../../foto/foto1.jpg", import.meta.url).href;
const foto2 = new URL("../../foto/foto2.jpg", import.meta.url).href;
const foto3 = new URL("../../foto/foto3.jpg", import.meta.url).href;
const foto4 = new URL("../../foto/foto4.jpg", import.meta.url).href;

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  // Use only 4 real photos from user's `foto` folder
  const photos = [
    {
      id: 1,
      src: foto1,
      caption: "Our lovely moment",
      date: "",
      alt: "Photo 1"
    },
    {
      id: 2,
      src: foto2,
      caption: "Sweet memory together",
      date: "",
      alt: "Photo 2"
    },
    {
      id: 3,
      src: foto3,
      caption: "Your beautiful smile",
      date: "",
      alt: "Photo 3"
    },
    {
      id: 4,
      src: foto4,
      caption: "Unforgettable day",
      date: "",
      alt: "Photo 4"
    }
  ];

  return (
    <section id="gallery" className="py-16 px-4 elegant-gradient">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-accent mb-4">
            A Journey Through Our Memories
          </h2>
          <p className="font-montserrat text-lg text-accent/80 max-w-2xl mx-auto">
            Every photo tells a story, every moment holds a piece of our hearts
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {photos.map((photo, index) => (
            <Dialog key={photo.id}>
              <DialogTrigger asChild>
                <Card 
                  className={`group cursor-pointer overflow-hidden border-0 soft-shadow hover:romantic-shadow transition-all duration-500 hover:scale-105 fade-in-up stagger-${Math.min(index + 1, 5)}`}
                  onClick={() => setSelectedPhoto(photo.id)}
                >
                  <div className="relative aspect-square">
                    {/* Actual photo */}
                    <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4 text-accent-foreground w-full">
                        <p className="font-montserrat text-sm font-medium mb-1">
                          {photo.caption}
                        </p>
                        {photo.date && (
                          <div className="flex items-center text-xs opacity-80">
                            <Calendar className="h-3 w-3 mr-1" />
                            {photo.date}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </DialogTrigger>
              
              <DialogContent className="max-w-4xl border-0">
                <div className="space-y-4">
                  <div className="aspect-video bg-birthday-champagne rounded-lg overflow-hidden">
                    <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-center">
                    <p className="font-playfair text-xl font-semibold text-accent mb-1">
                      {photo.caption}
                    </p>
                    {photo.date && (
                      <div className="flex items-center justify-center text-accent/60">
                        <Calendar className="h-4 w-4 mr-2" />
                        {photo.date}
                      </div>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="font-montserrat text-accent/60 italic">
            "Every picture with you becomes my favorite memory" 💕
          </p>
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;