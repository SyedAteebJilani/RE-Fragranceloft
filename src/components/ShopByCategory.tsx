import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ShopByCategoryProps {
  onCategoryClick: (category: string) => void;
}

export default function ShopByCategory({ onCategoryClick }: ShopByCategoryProps) {
  const categories = [
    {
      id: 'men',
      title: 'For Men',
      subtitle: 'Bold Woods & Spiced Leathers',
      description: 'Designed for strong presence. Combining crisp alpine air, black suede, smoked cinnamon, and Kashmir cedar.',
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
      cta: 'Explore Masculine Extraits',
    },
    {
      id: 'women',
      title: 'For Women',
      subtitle: 'Chambeli & Soft Powdery Iris',
      description: 'Whispers of absolute grace. Centered around fresh Lahore jasmine, dewy gardenias, and velvety white musk.',
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
      cta: 'Explore Feminine Bouquets',
    },
    {
      id: 'unisex',
      title: 'Unisex Collection',
      subtitle: 'Royal Oud & Crimson Saffron',
      description: 'Shared olfactory signatures. Transcending boundaries with pure Cambodian resin, ambergris, and sweet saffron.',
      image: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
      cta: 'Explore Shared Narratives',
    },
  ];

  return (
    <section id="shop-by-category" className="bg-luxury-gray-light py-20 md:py-28 relative overflow-hidden border-b border-luxury-black/10">
      
      {/* Decorative floral line background element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-96 border-r border-gold-600/5 rounded-r-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-48 h-96 border-l border-gold-600/5 rounded-l-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-gold-600" />
            <span className="font-sans text-[10px] md:text-xs tracking-[0.4em] text-gold-700 uppercase font-medium">
              Curated Olfactory Realms
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-luxury-black tracking-wide font-semibold">
            Shop by Category
          </h2>
          <div className="h-[1px] w-12 bg-gold-600 mx-auto my-6" />
          <p className="font-sans text-xs md:text-sm text-luxury-black/70 leading-relaxed max-w-2xl mx-auto">
            Choose an olfactory universe tailored for individual narratives. Every category is designed 
            with distinct raw materials selected to respond to different personalities and climates.
          </p>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {categories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              onClick={() => onCategoryClick(category.id)}
              className="group relative flex flex-col justify-end aspect-[3/4] w-full overflow-hidden border border-luxury-black/10 shadow-md cursor-pointer"
              id={`category-card-${category.id}`}
            >
              {/* Background Distinct Imagery Direction */}
              <div className="absolute inset-0 bg-luxury-cream">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-[1.2s] cubic-bezier(0.25, 1, 0.5, 1) group-hover:scale-108"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Dynamic Overlay Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/50 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500" />

              {/* Fine gold border highlight on hover */}
              <div className="absolute inset-4 border border-gold-600/0 group-hover:border-gold-600/20 transition-all duration-500 pointer-events-none" />

              {/* Card Content Layer */}
              <div className="relative p-6 md:p-8 flex flex-col items-start z-10 text-left">
                {/* Accent Tag */}
                <span className="text-gold-400 text-[10px] uppercase tracking-[0.3em] font-semibold mb-2">
                  {category.subtitle}
                </span>

                {/* Main Heading */}
                <h3 className="font-serif text-2xl md:text-3xl text-white font-medium tracking-wide mb-3">
                  {category.title}
                </h3>

                {/* Description - Slides open gracefully on hover */}
                <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 ease-out overflow-hidden">
                  <p className="font-sans text-xs text-zinc-300 leading-relaxed mb-6 max-w-sm">
                    {category.description}
                  </p>
                </div>

                {/* Elegant CTA button */}
                <button
                  className="inline-flex items-center gap-2.5 border border-white/20 hover:border-gold-500/50 hover:bg-gold-600/10 text-white font-sans text-[10px] tracking-widest uppercase font-bold py-2.5 px-5 transition-all duration-300 cursor-pointer"
                  id={`category-btn-${category.id}`}
                >
                  <span>{category.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-400 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
