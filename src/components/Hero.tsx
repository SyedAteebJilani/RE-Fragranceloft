import { ArrowRight, ChevronDown, Award, Star, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-luxury-cream">
      {/* Background Image with Light Vignette Overlay for Contrast & Accessibility */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury Perfume Atelier Background"
          className="w-full h-full object-cover object-center opacity-25 scale-105 animate-subtleZoom"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to merge image with the light luxury cream canvas */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-cream via-luxury-cream/90 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center text-luxury-black flex flex-col items-center">
        {/* Small Golden Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex items-center gap-2 mb-6"
        >
          <span className="h-[1px] w-6 bg-gold-600" />
          <span className="font-sans text-[10px] md:text-xs tracking-[0.4em] text-gold-700 uppercase font-medium">
            Pakistan's Premier Haute Parfumerie
          </span>
          <span className="h-[1px] w-6 bg-gold-600" />
        </motion.div>

        {/* Cinematic Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-6xl md:text-8xl tracking-tight leading-[1.1] mb-6 font-semibold text-luxury-black"
        >
          Scents that Breathe <br />
          <span className="font-accent italic font-light text-gold-600">Pure Royalty</span>
        </motion.h1>

        {/* Detailed Supportive Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
          className="font-sans text-sm md:text-lg text-luxury-black/70 font-light max-w-2xl leading-relaxed tracking-wide mb-10"
        >
          Redesigning the perfume landscape of Pakistan with premium, long-lasting original formulation
          Extraits de Parfum. Hand-bottled and encased in luxury velvet drawer-boxes.
        </motion.p>

        {/* Action Button & Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center gap-8 w-full"
        >
          {/* Main CTA */}
          <button
            onClick={onExploreClick}
            className="group relative inline-flex items-center gap-3 bg-luxury-black text-white font-sans text-xs md:text-sm font-semibold tracking-widest uppercase py-4 px-8 md:px-10 overflow-hidden hover:bg-gold-600 hover:text-white transition-all duration-500 cursor-pointer shadow-md"
            id="hero-cta-btn"
          >
            <span>Explore The Collection</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          {/* Quick Pillars/Specs */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-lg mt-8 pt-8 border-t border-luxury-black/10 w-full text-luxury-black/60">
            <div className="flex flex-col items-center gap-1">
              <Award className="w-4 h-4 text-gold-600 mb-1" />
              <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase text-luxury-black font-sans">
                100% Original
              </span>
              <span className="text-[8px] md:text-[9px] text-luxury-black/40">In-house Profiles</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Clock className="w-4 h-4 text-gold-600 mb-1" />
              <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase text-luxury-black font-sans">
                12h+ Sillage
              </span>
              <span className="text-[8px] md:text-[9px] text-luxury-black/40">Extrait Strength</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Star className="w-4 h-4 text-gold-600 mb-1" />
              <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase text-luxury-black font-sans">
                4.9★ Rated
              </span>
              <span className="text-[8px] md:text-[9px] text-luxury-black/40">Pakistani Customers</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 cursor-pointer" onClick={onExploreClick}>
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-luxury-black/40 animate-pulse">
          Scroll to discover
        </span>
        <ChevronDown className="w-4 h-4 text-gold-600 animate-bounce" />
      </div>
    </section>
  );
}
