import React, { useState } from 'react';
import { Star, ShoppingBag, Eye, Award } from 'lucide-react';
import { Perfume } from '../types';

interface ProductCardProps {
  perfume: Perfume;
  onAddToCart: (perfume: Perfume, size: number) => void;
  onQuickView: (perfume: Perfume) => void;
}

export default function ProductCard({ perfume, onAddToCart, onQuickView }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<number>(perfume.sizeOptions[0] || 100);
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    onAddToCart(perfume, selectedSize);
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  return (
    <div
      className="group relative flex flex-col bg-white border border-luxury-black/10 rounded-none overflow-hidden transition-all duration-500 hover:border-luxury-black/30 hover:shadow-lg hover:shadow-luxury-black/5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id={`perfume-card-${perfume.id}`}
    >
      {/* Upper Image Section */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-luxury-cream">
        <img
          src={perfume.image}
          alt={`${perfume.name} Premium Perfume Bottle`}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Dark Vignette over image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 flex flex-col gap-1 sm:gap-2">
          <span className="bg-luxury-black text-white text-[8px] sm:text-[9px] font-sans tracking-widest uppercase py-1 px-2 sm:py-1.5 sm:px-3">
            {perfume.concentration}
          </span>
          {perfume.badge && (
            <span className="bg-gold-600 text-white text-[8px] sm:text-[9px] font-sans tracking-widest font-bold uppercase py-0.5 px-1.5 sm:py-1 sm:px-2">
              {perfume.badge}
            </span>
          )}
        </div>

        {/* Quick View Hover Button Overlay (Desktop / Hidden or Tap on Mobile) */}
        <div className="absolute inset-0 flex items-center justify-center bg-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => onQuickView(perfume)}
            className="flex items-center gap-2 bg-white text-luxury-black py-2.5 px-4 sm:py-3 sm:px-5 text-[10px] sm:text-xs font-sans font-bold tracking-wider uppercase shadow-xl hover:bg-gold-600 hover:text-white transition-colors duration-300 cursor-pointer"
            id={`quick-view-btn-${perfume.id}`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Discover Notes</span>
            <span className="xs:hidden">Notes</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Scent family + Rating row */}
          <div className="flex items-center justify-between mb-1.5 sm:mb-2">
            <span className="text-[8px] sm:text-[10px] font-sans tracking-widest uppercase text-gold-600 font-semibold truncate max-w-[70%]">
              {perfume.category}
            </span>
            <div className="flex items-center gap-0.5 sm:gap-1">
              <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-gold-600 stroke-gold-600" />
              <span className="text-[10px] sm:text-xs font-medium text-luxury-black font-sans">{perfume.rating}</span>
            </div>
          </div>

          {/* Title & subtitle */}
          <h3 className="font-serif text-sm sm:text-lg md:text-xl font-medium text-luxury-black tracking-wide group-hover:text-gold-600 transition-colors duration-300 line-clamp-1">
            {perfume.name}
          </h3>
          <p className="font-sans text-[9px] sm:text-[11px] text-luxury-black/50 tracking-wider uppercase mb-2 truncate">
            {perfume.subName}
          </p>

          {/* Olfactory Notes Preview (Minimal bullet list) */}
          <div className="border-t border-b border-luxury-black/10 py-2 my-2.5 text-[9px] sm:text-[11px] md:text-xs text-luxury-black/60 flex flex-col gap-0.5 sm:gap-1">
            <p className="line-clamp-2 italic text-[10px] sm:text-[11px] text-luxury-black/70">
              "{perfume.description.split('.')[0]}."
            </p>
            <p className="mt-0.5 text-[8px] sm:text-[10px] truncate">
              <span className="tracking-wider text-gold-600 font-semibold mr-1">Accords:</span>{' '}
              {perfume.topNotes[0]}, {perfume.heartNotes[0]}, {perfume.baseNotes[0]}
            </p>
          </div>
        </div>

        {/* Interactive Purchasing Drawer */}
        <div>
          {/* Size Selectors */}
          <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-1 xs:gap-0 mb-3">
            <span className="text-[8px] sm:text-[10px] text-luxury-black/40 font-sans tracking-widest uppercase">Volume</span>
            <div className="flex gap-1">
              {perfume.sizeOptions.map((size) => (
                <button
                  key={size}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(size);
                  }}
                  className={`text-[8px] sm:text-[10px] font-sans font-bold py-0.5 px-2 sm:py-1 sm:px-2.5 border transition-all duration-300 cursor-pointer ${
                    selectedSize === size
                      ? 'border-luxury-black bg-luxury-black text-white'
                      : 'border-luxury-black/10 text-luxury-black/60 hover:border-luxury-black/30'
                  }`}
                  id={`size-btn-${perfume.id}-${size}`}
                >
                  {size}ml
                </button>
              ))}
            </div>
          </div>

          {/* Pricing & Add to Bag */}
          <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 xs:gap-4 pt-2.5 border-t border-luxury-black/10">
            <div>
              <span className="text-[8px] sm:text-[10px] text-luxury-black/40 block font-sans tracking-wider uppercase leading-none">Price</span>
              <span className="text-xs sm:text-sm md:text-base font-semibold text-luxury-black font-sans">
                Rs. {perfume.price.toLocaleString()}
              </span>
            </div>

            <button
              onClick={handleAddClick}
              disabled={isAdding}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 sm:py-3 sm:px-3 text-[9px] sm:text-xs font-sans font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                isAdding
                  ? 'bg-emerald-700 text-white'
                  : 'bg-luxury-black text-white hover:bg-gold-600 hover:text-white transition-colors border border-transparent'
              }`}
              id={`add-to-bag-${perfume.id}`}
            >
              <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>{isAdding ? 'Added' : 'Add'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
