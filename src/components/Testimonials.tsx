import { Star, CheckCircle, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-luxury-cream py-20 md:py-32 relative overflow-hidden border-b border-luxury-black/10">
      
      {/* Decorative quotes background watermark */}
      <div className="absolute top-10 right-10 text-gold-600/5 opacity-45 pointer-events-none">
        <Quote className="w-48 h-48 rotate-180" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-sans text-[10px] md:text-xs tracking-[0.4em] text-gold-600 uppercase font-medium">
            Verifying Our Sillage & Quality
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-luxury-black tracking-wide mt-3 mb-5 font-semibold">
            The Circle's Whispers
          </h2>
          <div className="h-[1px] w-12 bg-gold-600 mx-auto my-6" />
          <p className="font-sans text-xs md:text-sm text-luxury-black/70 leading-relaxed max-w-2xl mx-auto">
            Read authentic reflections from connoisseurs and everyday enthusiasts across Pakistan who
            have experienced the performance, depth, and luxury of Fragrance Loft.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white border border-luxury-black/10 p-8 flex flex-col justify-between relative hover:border-luxury-black/30 hover:shadow-md transition-all duration-300"
              id={`review-card-${testimonial.id}`}
            >
              <div>
                {/* Five Stars Row */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-600 stroke-gold-600" />
                  ))}
                </div>

                {/* Quote copy */}
                <blockquote className="font-sans text-xs md:text-sm text-luxury-black/85 leading-relaxed tracking-wide mb-8 italic">
                  "{testimonial.review}"
                </blockquote>
              </div>

              {/* Bottom reviewer details */}
              <div className="flex items-center justify-between pt-6 border-t border-luxury-black/10">
                <div>
                  <h4 className="font-serif text-sm text-luxury-black font-medium tracking-wide">
                    {testimonial.name}
                  </h4>
                  <p className="font-sans text-[10px] text-luxury-black/45 tracking-wider uppercase mt-1">
                    Verified Connoisseur • {testimonial.location}
                  </p>
                </div>

                {testimonial.verified && (
                  <div className="flex items-center gap-1 bg-gold-600/5 border border-gold-600/20 py-1 px-2.5">
                    <CheckCircle className="w-3 h-3 text-gold-700" />
                    <span className="text-[8px] font-sans text-gold-700 tracking-widest uppercase font-bold">
                      Verified
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Local Stat callout banner */}
        <div className="mt-20 text-center border-t border-luxury-black/10 pt-12 flex flex-col sm:flex-row justify-center items-center gap-8 md:gap-16">
          <div>
            <span className="block font-serif text-4xl text-luxury-black font-bold tracking-tight">10,000+</span>
            <span className="text-[10px] uppercase tracking-widest text-luxury-black/40 font-sans font-semibold">Bottles Shipped in Pakistan</span>
          </div>
          <div className="hidden sm:block h-8 w-[1px] bg-luxury-black/10" />
          <div>
            <span className="block font-serif text-4xl text-luxury-black font-bold tracking-tight">4.9★</span>
            <span className="text-[10px] uppercase tracking-widest text-luxury-black/40 font-sans font-semibold">Average Customer Rating</span>
          </div>
          <div className="hidden sm:block h-8 w-[1px] bg-luxury-black/10" />
          <div>
            <span className="block font-serif text-4xl text-luxury-black font-bold tracking-tight">94%</span>
            <span className="text-[10px] uppercase tracking-widest text-luxury-black/40 font-sans font-semibold">Repurchase Intent Ratio</span>
          </div>
        </div>

      </div>
    </section>
  );
}
