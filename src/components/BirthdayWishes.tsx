import { Card } from "@/components/ui/card";
import { Heart, Sparkles, Gift } from "lucide-react";
import ornamentImage from "@/assets/romantic-ornament.png";

const BirthdayWishes = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-accent mb-4">
            My Wish For You
          </h2>
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Sparkles className="h-5 w-5 text-birthday-rose" />
            <span className="font-montserrat text-lg text-accent/80">
              On your special day and always
            </span>
            <Sparkles className="h-5 w-5 text-birthday-rose" />
          </div>
        </div>

        <div className="relative">
          {/* Decorative Corner Ornaments */}
          <div 
            className="absolute -top-6 -left-6 w-16 h-16 opacity-20 pointer-events-none"
            style={{ backgroundImage: `url(${ornamentImage})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
          ></div>
          <div 
            className="absolute -top-6 -right-6 w-16 h-16 opacity-20 pointer-events-none transform scale-x-[-1]"
            style={{ backgroundImage: `url(${ornamentImage})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
          ></div>
          <div 
            className="absolute -bottom-6 -left-6 w-16 h-16 opacity-20 pointer-events-none transform scale-y-[-1]"
            style={{ backgroundImage: `url(${ornamentImage})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
          ></div>
          <div 
            className="absolute -bottom-6 -right-6 w-16 h-16 opacity-20 pointer-events-none transform scale-[-1]"
            style={{ backgroundImage: `url(${ornamentImage})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
          ></div>

          <Card className="border-0 elegant-shadow overflow-hidden">
            <div className="birthday-gradient p-1">
              <div className="bg-card rounded-lg p-8 md:p-12">
                <div className="space-y-8">
                  {/* Main Message */}
                  <div className="text-center space-y-6">
                    <div className="flex items-center justify-center space-x-3 mb-6">
                      <Heart className="h-6 w-6 text-birthday-rose" />
                      <span className="font-playfair text-2xl font-semibold text-accent">
                        Happy 22nd Birthday, My Love
                      </span>
                      <Heart className="h-6 w-6 text-birthday-rose" />
                    </div>

                    <div className="prose prose-lg max-w-none">
                      <p className="font-montserrat text-lg leading-relaxed text-accent/90 mb-6">
                        <strong className="text-primary">My Dearest Dinda Ashilah Putri Kusnan,</strong>
                      </p>

                      <div className="space-y-4 text-accent/80">
                        <p className="font-montserrat leading-relaxed">
                          Today marks another beautiful year of your incredible journey, and I feel so blessed to be part of your story. As you turn 22, I want you to know that you bring so much light, love, and joy into my world that I can't imagine life without you.
                        </p>

                        <p className="font-montserrat leading-relaxed">
                          Your smile brightens my darkest days, your laugh is my favorite melody, and your love is the greatest gift I've ever received. You inspire me to be better every single day, and I'm endlessly grateful for the love we share.
                        </p>

                        <p className="font-montserrat leading-relaxed">
                          On this special day, I wish for all your dreams to come true, for happiness to follow you wherever you go, and for our love to continue growing stronger with each passing day. May this new year of your life be filled with adventures, achievements, and beautiful moments that take your breath away.
                        </p>

                        <p className="font-montserrat leading-relaxed font-medium text-primary">
                          Thank you for being the most amazing partner, friend, and love of my life. Here's to celebrating you today and loving you always. Happy Birthday, my beautiful Ashilah! 🎉💕
                        </p>
                      </div>

                      <div className="mt-8 text-right">
                        <p className="font-playfair text-lg italic text-accent">
                          With all my love,
                        </p>
                        <p className="font-playfair text-xl font-semibold text-primary mt-2">
                          Daivan & Milo 💝
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Birthday Wishes Icons */}
                  <div className="flex items-center justify-center space-x-8 pt-6 border-t border-accent/10">
                    <div className="text-center">
                      <Gift className="h-8 w-8 text-birthday-rose mx-auto mb-2" />
                      <p className="font-montserrat text-xs text-accent/60">Endless Surprises</p>
                    </div>
                    <div className="text-center">
                      <Heart className="h-8 w-8 text-primary mx-auto mb-2" />
                      <p className="font-montserrat text-xs text-accent/60">Forever Love</p>
                    </div>
                    <div className="text-center">
                      <Sparkles className="h-8 w-8 text-birthday-burgundy mx-auto mb-2" />
                      <p className="font-montserrat text-xs text-accent/60">Magical Moments</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="inline-block px-6 py-3 rounded-full birthday-gradient soft-shadow">
            <p className="font-montserrat text-accent font-medium">
              ✨ The best is yet to come, my love ✨
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BirthdayWishes;