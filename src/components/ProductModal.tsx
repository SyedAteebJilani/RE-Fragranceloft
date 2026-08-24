import { useState } from 'react';
import { X, Star, ShoppingBag, Droplets, Clock, Flame, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Perfume } from '../types';

interface ProductModalProps {
  perfume: Perfume | null;
  onClose: () => void;
  onAddToCart: (perfume: Perfume, size: number) => void;
}

export default function ProductModal({ perfume, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<number>(100);
  const [isAdding, setIsAdding] = useState(false);

  // Sync state when perfume changes
  if (!perfume) return null;

  const handleAddClick = () => {
    setIsAdding(true);
    onAddToCart(perfume, selectedSize);
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-luxury-black/80 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-900 shadow-2xl rounded-none overflow-hidden z-10 grid grid-cols-1 md:grid-cols-12 max-h-[90vh] md:max-h-none overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-zinc-400 hover:text-white bg-luxury-black/60 p-2 border border-zinc-900 rounded-full cursor-pointer"
            id="quick-view-close-btn"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Perfume Image (5 columns) */}
          <div className="md:col-span-5 relative aspect-[3/4] md:aspect-auto md:min-h-[550px] bg-zinc-900">
            <img
              src={perfume.image}
              alt={perfume.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Soft dark vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
            
            {/* Specs badge bottom left */}
            <div className="absolute bottom-6 left-6 flex flex-col gap-1 text-white font-sans text-xs">
              <span className="text-[10px] text-gold-400 uppercase tracking-widest font-bold">Formulated In</span>
              <span className="text-sm font-semibold tracking-wide uppercase">{perfume.concentration}</span>
            </div>
          </div>

          {/* Right: Details (7 columns) */}
          <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between overflow-y-auto">
            <div>
              {/* Category */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold-400 font-bold font-sans">
                  {perfume.category} Olfactory Profile
                </span>
                <span className="text-zinc-600">•</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-gold-400 stroke-gold-400" />
                  <span className="text-xs text-white font-semibold font-sans">{perfume.rating}</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="font-serif text-2xl md:text-3.5xl text-white font-medium tracking-wide">
                {perfume.name}
              </h2>
              <p className="font-sans text-[11px] text-zinc-400 tracking-widest uppercase mt-0.5 mb-5">
                {perfume.subName}
              </p>

              {/* Description */}
              <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed tracking-wide mb-6">
                {perfume.description}
              </p>

              {/* Olfactory Pyramid (Top, Heart, Base Notes) */}
              <div className="bg-zinc-900/40 border border-zinc-900 p-5 space-y-4 mb-6">
                <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold border-b border-zinc-900 pb-2">
                  The Olfactory Pyramid
                </h4>
                
                <div className="grid grid-cols-3 gap-4 font-sans text-xs">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider text-gold-400/80 font-bold flex items-center gap-1">
                      <Droplets className="w-3 h-3 shrink-0" />
                      <span>Top Notes</span>
                    </span>
                    <ul className="text-zinc-300 text-[11px] leading-relaxed">
                      {perfume.topNotes.map((note) => <li key={note}>{note}</li>)}
                    </ul>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider text-gold-400/80 font-bold flex items-center gap-1">
                      <Flame className="w-3 h-3 shrink-0" />
                      <span>Heart Notes</span>
                    </span>
                    <ul className="text-zinc-300 text-[11px] leading-relaxed">
                      {perfume.heartNotes.map((note) => <li key={note}>{note}</li>)}
                    </ul>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider text-gold-400/80 font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3 shrink-0" />
                      <span>Base Notes</span>
                    </span>
                    <ul className="text-zinc-300 text-[11px] leading-relaxed">
                      {perfume.baseNotes.map((note) => <li key={note}>{note}</li>)}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Longevity & Sillage specs */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-zinc-900 py-4 mb-6">
                <div className="font-sans text-xs">
                  <span className="text-zinc-500 block uppercase tracking-wider text-[9px] font-bold">Projection (Sillage)</span>
                  <span className="text-white font-medium text-[11px]">{perfume.sillage} Trail</span>
                </div>
                <div className="font-sans text-xs">
                  <span className="text-zinc-500 block uppercase tracking-wider text-[9px] font-bold">Endurance (Longevity)</span>
                  <span className="text-white font-medium text-[11px]">{perfume.longevity} on Fabrics</span>
                </div>
              </div>
            </div>

            {/* Sizes & Purchase Triggers */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-sans font-bold">Select Size</span>
                <div className="flex gap-2">
                  {perfume.sizeOptions.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`text-xs font-sans font-bold py-1.5 px-4 border transition-all duration-300 cursor-pointer ${
                        selectedSize === size
                          ? 'border-gold-400 bg-gold-400 text-luxury-black'
                          : 'border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                      id={`modal-size-${perfume.id}-${size}`}
                    >
                      {size}ml
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-6 pt-4 border-t border-zinc-900">
                <div>
                  <span className="text-[10px] text-zinc-500 font-sans tracking-wider block uppercase">Price</span>
                  <span className="text-xl font-bold text-white font-sans">
                    Rs. {perfume.price.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={handleAddClick}
                  disabled={isAdding}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-xs font-sans font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-lg ${
                    isAdding
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gold-400 text-luxury-black hover:bg-white'
                  }`}
                  id={`modal-add-to-bag-${perfume.id}`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isAdding ? 'Added to Bag' : 'Add to Scent Bag'}</span>
                </button>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
