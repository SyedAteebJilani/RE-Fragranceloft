import { Star, Shield, Award, Sparkles } from 'lucide-react';
import { PERFUMES } from '../data';
import { Perfume } from '../types';
import ProductCard from './ProductCard';

interface BestSellersProps {
  onAddToCart: (perfume: Perfume, size: number) => void;
  onQuickView: (perfume: Perfume) => void;
}

export default function BestSellers({ onAddToCart, onQuickView }: BestSellersProps) {
  // Select top 3 perfumes as best sellers
  const bestSellers = PERFUMES.filter((_, idx) => idx === 0 || idx === 1 || idx === 3);

  return (
    <section id="best-sellers" className="bg-luxury-gray-light py-20 md:py-32 relative overflow-hidden border-b border-luxury-black/10">
      
      {/* Background radial gradient spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-gradient-to-b from-gold-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Section Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-gold-600" />
              <span className="font-sans text-[10px] md:text-xs tracking-[0.4em] text-gold-700 uppercase font-medium">
                The Crown Jewels of Our Collection
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl text-luxury-black tracking-wide font-semibold">
              Fragrance Loft Best Sellers
            </h2>
            <p className="font-sans text-xs md:text-sm text-luxury-black/70 leading-relaxed mt-4 max-w-2xl">
              These three hand-poured Extraits represent our most requested creations. Revered for their
              immense sillage, complex transition notes, and 12-hour plus endurance on garments.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <div className="inline-flex items-center gap-3 bg-white/70 border border-luxury-black/10 py-3 px-6 text-luxury-black rounded-none">
              <Award className="w-5 h-5 text-gold-600 shrink-0" />
              <div className="text-left font-sans">
                <p className="text-[10px] uppercase tracking-widest text-luxury-black/40 font-bold">Guaranteed</p>
                <p className="text-xs text-luxury-black font-medium">100% Original Formula</p>
              </div>
            </div>
          </div>
        </div>

        {/* Spotlit Grid of Best Sellers */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 md:gap-10">
          {bestSellers.map((perfume) => (
            <div key={perfume.id} className="relative">
              {/* Highlight background tag for best seller */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 bg-luxury-black text-white font-sans text-[8px] font-bold tracking-[0.25em] uppercase py-1.5 px-4 shadow-md">
                Best Seller Spot
              </div>
              
              <ProductCard
                perfume={perfume}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
