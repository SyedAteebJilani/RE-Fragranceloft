import { History, ShieldCheck, Heart } from 'lucide-react';

export default function BrandStory() {
  return (
    <section id="brand-story" className="bg-luxury-cream py-20 md:py-32 relative overflow-hidden border-b border-luxury-black/10">
      {/* Background Decorative Gold Foil Ring */}
      <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full border border-gold-600/10 -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] rounded-full border border-gold-600/10 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Images Grid */}
          <div className="lg:col-span-5 grid grid-cols-12 gap-4">
            <div className="col-span-12 relative aspect-[4/5] overflow-hidden border border-luxury-black/10">
              <img
                src="https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&w=800&q=80"
                alt="Formulating premium artisanal perfume profiles"
                className="w-full h-full object-cover filter brightness-95 hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-cream/40 to-transparent" />
            </div>
          </div>

          {/* Right Side: Copy & Accords */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="font-sans text-[10px] md:text-xs tracking-[0.4em] text-gold-600 uppercase font-medium">
              Scenting with Integrity Since 2021
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-luxury-black tracking-wide mt-3 mb-6 font-semibold">
              The Redesign of <br />
              <span className="font-accent italic font-light text-gold-600">Pakistani Perfumery</span>
            </h2>
            <div className="h-[1px] w-12 bg-gold-600 my-4" />

            <div className="space-y-6 font-sans text-xs md:text-sm text-luxury-black/70 leading-relaxed tracking-wide">
              <p>
                Fragrance Loft was born in Lahore from a clear, unapologetic vision: to stop the tide of low-quality copycat perfumes and establish a true House of Haute Parfumerie in Pakistan. 
              </p>
              <p>
                We believe perfume is not a mere accessory, but a silent language of confidence. We reject chemical accelerators and synthetic copies. Instead, we formulate real, complex fragrances in highly concentrated <span className="text-luxury-black font-semibold">Eau de Parfum (22% focus)</span> and <span className="text-luxury-black font-semibold">Extrait de Parfum (30% focus)</span> strengths that survive and flourish in our gorgeous, warm South Asian climate.
              </p>
              <p>
                From the sweet, fresh star jasmines of central Punjab to the smokey cedar timbers of Kashmir and the darkest resins of Cambodian Oud, we marry the local heritage of Pakistan with rare essential oils sourced from Grasse, France.
              </p>
            </div>

            {/* Three Pillars Infographics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-10 border-t border-luxury-black/10">
              <div className="flex gap-3 sm:flex-col sm:items-start">
                <History className="w-5 h-5 text-gold-600 shrink-0" />
                <div>
                  <h4 className="text-luxury-black font-sans text-xs font-semibold uppercase tracking-wider mb-1">
                    Authentic Heritage
                  </h4>
                  <p className="text-[11px] text-luxury-black/50 leading-relaxed font-sans">
                    Blending local flora and resins with international grade extracts.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 sm:flex-col sm:items-start">
                <ShieldCheck className="w-5 h-5 text-gold-600 shrink-0" />
                <div>
                  <h4 className="text-luxury-black font-sans text-xs font-semibold uppercase tracking-wider mb-1">
                    Cruelty-Free & Clean
                  </h4>
                  <p className="text-[11px] text-luxury-black/50 leading-relaxed font-sans">
                    Phthalate-free, non-toxic, and premium safe-to-wear ingredients.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 sm:flex-col sm:items-start">
                <Heart className="w-5 h-5 text-gold-600 shrink-0" />
                <div>
                  <h4 className="text-luxury-black font-sans text-xs font-semibold uppercase tracking-wider mb-1">
                    Bespoke Gifting
                  </h4>
                  <p className="text-[11px] text-luxury-black/50 leading-relaxed font-sans">
                    Arrives inside lacquered drawers lined with soft dark velvet.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
