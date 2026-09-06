import { Award, Package, ShieldCheck, Truck, Droplets } from 'lucide-react';
import { PILLARS } from '../data';

export default function WhyChooseUs() {
  const icons = [
    <Award className="w-8 h-8 text-gold-600 shrink-0" />,
    <Droplets className="w-8 h-8 text-gold-600 shrink-0" />,
    <Package className="w-8 h-8 text-gold-600 shrink-0" />,
    <Truck className="w-8 h-8 text-gold-600 shrink-0" />
  ];

  return (
    <section id="why-choose-us" className="bg-luxury-gray-light py-20 md:py-32 relative overflow-hidden border-b border-luxury-black/10">
      
      {/* Visual background lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-sans text-[10px] md:text-xs tracking-[0.4em] text-gold-600 uppercase font-medium">
            Setting the Standard of Premium
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-luxury-black tracking-wide mt-3 mb-5 font-semibold">
            Uncompromising Excellence
          </h2>
          <div className="h-[1px] w-12 bg-gold-600 mx-auto my-6" />
          <p className="font-sans text-xs md:text-sm text-luxury-black/70 leading-relaxed max-w-2xl mx-auto">
            We are dedicated to proving that high-end, luxury fragrance design can be proudly and perfectly
            executed right here in Pakistan. Here is why Fragrance Loft is an investment in your signature.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar, index) => {
            // Map anchor IDs for footer links to respective cards
            let anchorId = `pillar-card-${index}`;
            if (index === 0) anchorId = "secure"; // Verify Originality
            if (index === 3) anchorId = "shipping"; // Overnight Delivery Policy

            return (
              <div
                key={index}
                className="group bg-white border border-luxury-black/10 p-8 flex flex-col justify-between transition-all duration-500 hover:border-luxury-black/30 hover:shadow-md"
                id={anchorId}
              >
                <div>
                  {/* Icon Container */}
                  <div className="mb-6 bg-luxury-cream w-14 h-14 flex items-center justify-center border border-luxury-black/5 group-hover:border-gold-600/20 transition-colors duration-500">
                    {icons[index]}
                  </div>
                  
                  <h3 className="font-serif text-lg text-luxury-black font-medium tracking-wide mb-3 group-hover:text-gold-600 transition-colors duration-300">
                    {pillar.title}
                  </h3>
                </div>
                
                <p className="font-sans text-xs text-luxury-black/60 leading-relaxed mt-2 tracking-wide">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Immersive Package Callout Box */}
        <div id="returns" className="mt-20 bg-white border border-luxury-black/10 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-600" />
              <span className="font-sans text-[10px] tracking-widest uppercase text-gold-600 font-semibold">The Unboxing Masterpiece</span>
            </div>
            <h3 className="font-serif text-2xl md:text-3.5xl text-luxury-black tracking-wide font-medium">
              Designed For Sophisticated Gifting
            </h3>
            <p className="font-sans text-xs md:text-sm text-luxury-black/70 leading-relaxed mt-4 tracking-wide">
              Every Fragrance Loft perfume arrives housed in a heavy, matte-black rigid box with custom drawer-pull sliders. Inside, your perfume is cushioned by matching plush dark velvet to prevent light degradation and movement during transit. Perfect for birthdays, weddings, or personal milestones.
            </p>
          </div>

          <div className="lg:col-span-5 relative aspect-[16/10] overflow-hidden border border-luxury-black/10">
            <img
              src="https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
              alt="Bespoke luxury black gift boxes with gold lettering"
              className="w-full h-full object-cover filter brightness-95 hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-cream/40 to-transparent" />
          </div>
        </div>

      </div>
    </section>
  );
}
