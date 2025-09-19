import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Heart, MapPin, Coffee, Camera, Star, Sparkles } from "lucide-react";

const Timeline = () => {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  const timelineEvents = [
    {
      id: 1,
      title: "Our First Meeting",
      description: "The day our paths crossed and everything changed. I knew there was something special about you from that very first smile.",
      moment: "The moment our eyes first met",
      icon: Heart,
      color: "text-birthday-rose"
    },
    {
      id: 2,
      title: "Our First Date",
      description: "Nervous butterflies, endless conversations, and the beginning of something beautiful. Time felt like it stopped when I was with you.",
      moment: "That sweet first date butterflies",
      icon: Coffee,
      color: "text-birthday-burgundy"
    },
    {
      id: 3,
      title: "First Adventure Together",
      description: "Exploring new places, creating memories, and falling deeper with every step we took together.",
      moment: "Our first steps into adventure",
      icon: MapPin,
      color: "text-primary"
    },
    {
      id: 4,
      title: "Countless Beautiful Moments",
      description: "Every day with you brings new joy, laughter, and love. Each moment becomes a treasured memory in our story.",
      moment: "Every day since — pure magic",
      icon: Camera,
      color: "text-birthday-rose"
    },
    {
      id: 5,
      title: "Today - Your Special Day",
      description: "Celebrating the amazing person you are and looking forward to all the beautiful moments yet to come.",
      moment: "Today — celebrating you, my everything",
      icon: Star,
      color: "text-accent"
    }
  ];

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = parseInt(entry.target.getAttribute('data-id') || '0');
            setVisibleItems(prev => new Set([...prev, id]));
          }
        });
      },
      { threshold: 0.3 }
    );

    const elements = document.querySelectorAll('[data-timeline-item]');
    elements.forEach(el => observerRef.current?.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-accent mb-4">
            The Story of Us
          </h2>
          <p className="font-montserrat text-lg text-accent/80 max-w-2xl mx-auto">
            A timeline of love, laughter, and all the beautiful moments that brought us here
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-birthday-rose via-primary to-accent"></div>

          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const Icon = event.icon;
              const isEven = index % 2 === 0;
              const isVisible = visibleItems.has(event.id);

              return (
                <div
                  key={event.id}
                  data-id={event.id}
                  data-timeline-item
                  className={`relative flex items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Point */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                    <div className={`w-16 h-16 rounded-full birthday-gradient soft-shadow flex items-center justify-center transition-all duration-700 ${
                      isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-50'
                    }`}>
                      <Icon className={`h-6 w-6 ${event.color}`} />
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-5/12 ml-20 md:ml-0 ${
                    isEven ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}>
                    <Card className={`p-6 border-0 soft-shadow hover:romantic-shadow transition-all duration-700 ${
                      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                    }`}>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <Sparkles className="h-4 w-4 text-birthday-rose" />
                          <span className="font-montserrat text-sm font-medium text-primary">
                            {event.moment}
                          </span>
                        </div>
                        
                        <h3 className="font-playfair text-xl font-semibold text-accent">
                          {event.title}
                        </h3>
                        
                        <p className="font-montserrat text-accent/80 leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full birthday-gradient soft-shadow">
            <Heart className="h-5 w-5 text-accent animate-pulse" />
            <span className="font-montserrat text-accent font-medium">
              Our story continues...
            </span>
            <Heart className="h-5 w-5 text-accent animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;