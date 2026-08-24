import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERFUMES } from '../data';
import { Perfume } from '../types';
import ProductCard from './ProductCard';

interface FeaturedCollectionProps {
  onAddToCart: (perfume: Perfume, size: number) => void;
  onQuickView: (perfume: Perfume) => void;
}

type FilterCategory = 'all' | 'oriental' | 'floral' | 'fresh' | 'woody';

export default function FeaturedCollection({ onAddToCart, onQuickView }: FeaturedCollectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');

  const filteredPerfumes = activeFilter === 'all'
    ? PERFUMES
    : PERFUMES.filter(p => p.category === activeFilter);

  const filters: { value: FilterCategory; label: string }[] = [
    { value: 'all', label: 'All Creations' },
    { value: 'oriental', label: 'Oriental & Amber' },
    { value: 'floral', label: 'Floral & Chambeli' },
    { value: 'fresh', label: 'Fresh & Aquatic' },
    { value: 'woody', label: 'Woody & Chinar' }
  ];

  return (
    <section id="featured-perfumes" className="bg-luxury-cream py-20 md:py-32 border-b border-luxury-black/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-[10px] md:text-xs tracking-[0.4em] text-gold-600 uppercase font-medium">
            Explore Curated Collections
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-luxury-black tracking-wide mt-3 mb-5 font-semibold">
            Olfactory Masterpieces
          </h2>
          <div className="h-[1px] w-12 bg-gold-600 mx-auto my-6" />
          <p className="font-sans text-xs md:text-sm text-luxury-black/70 leading-relaxed max-w-2xl mx-auto">
            Each formula is an original narrative written in scent, combining the finest local materials
            of Pakistan with exotic elements sourced from premium global partners.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4 mb-16 border-b border-luxury-black/10 pb-6">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`font-sans text-[10px] md:text-xs tracking-widest uppercase py-2.5 px-4 md:px-6 transition-all duration-300 border cursor-pointer ${
                activeFilter === filter.value
                  ? 'border-luxury-black bg-luxury-black text-white font-semibold'
                  : 'border-transparent text-luxury-black/60 hover:text-luxury-black'
              }`}
              id={`filter-tab-${filter.value}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Grid display of perfumes */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredPerfumes.map((perfume) => (
              <motion.div
                key={perfume.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <ProductCard
                  perfume={perfume}
                  onAddToCart={onAddToCart}
                  onQuickView={onQuickView}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
