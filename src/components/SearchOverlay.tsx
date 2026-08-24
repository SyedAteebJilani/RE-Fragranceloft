import { useState, useEffect } from 'react';
import { X, Search, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERFUMES } from '../data';
import { Perfume } from '../types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPerfume: (perfume: Perfume) => void;
}

export default function SearchOverlay({ isOpen, onClose, onSelectPerfume }: SearchOverlayProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Lock body scroll when search overlay is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const filtered = PERFUMES.filter((perfume) => {
    const query = searchQuery.toLowerCase();
    return (
      perfume.name.toLowerCase().includes(query) ||
      perfume.subName.toLowerCase().includes(query) ||
      perfume.category.toLowerCase().includes(query) ||
      perfume.description.toLowerCase().includes(query) ||
      perfume.topNotes.some(n => n.toLowerCase().includes(query)) ||
      perfume.heartNotes.some(n => n.toLowerCase().includes(query)) ||
      perfume.baseNotes.some(n => n.toLowerCase().includes(query))
    );
  });

  const popularSearches = ['Oud', 'Chambeli', 'Jasmine', 'Fresh', 'Karakoram', 'Suede'];

  const handleSelect = (perfume: Perfume) => {
    onSelectPerfume(perfume);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-luxury-black/95 backdrop-blur-md flex flex-col pt-[15vh] px-6 md:px-12"
        >
          {/* Close button top right */}
          <button
            onClick={onClose}
            className="absolute top-8 right-8 text-zinc-400 hover:text-white bg-zinc-900/60 p-3 border border-zinc-900 rounded-full cursor-pointer"
            id="search-overlay-close-btn"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-2xl mx-auto w-full space-y-10">
            {/* Input container */}
            <div className="border-b border-zinc-800 pb-3 flex items-center gap-3">
              <Search className="w-6 h-6 text-gold-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What scent profiles do you seek? (e.g., Oud, Rose, Citrus...)"
                className="bg-transparent w-full font-serif text-lg md:text-2xl text-white placeholder-zinc-700 focus:outline-none uppercase tracking-widest"
                id="search-query-input"
              />
            </div>

            {/* Popular Searches */}
            {searchQuery === '' && (
              <div className="space-y-4 animate-scaleIn">
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold block">
                  Connoisseur Recommendations
                </span>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="bg-zinc-900 hover:bg-gold-400 hover:text-luxury-black text-zinc-400 border border-zinc-800/80 px-4 py-2 text-xs font-sans font-semibold tracking-wider uppercase transition-colors duration-300 cursor-pointer"
                      id={`popular-search-btn-${term}`}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Live Search Results */}
            {searchQuery !== '' && (
              <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                    Matching Formulations ({filtered.length})
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                </div>

                {filtered.length === 0 ? (
                  <div className="text-center py-10 text-zinc-500 text-xs font-sans uppercase tracking-widest leading-relaxed">
                    No matching formulas found in our reserve. <br />
                    Try searching for <span className="text-gold-300">"Oud"</span>, <span className="text-gold-300">"Jasmine"</span> or <span className="text-gold-300">"Wood"</span>.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filtered.map((perfume) => (
                      <div
                        key={perfume.id}
                        onClick={() => handleSelect(perfume)}
                        className="flex items-center gap-4 p-3 bg-zinc-900/30 border border-zinc-900 hover:border-gold-400/30 cursor-pointer transition-all duration-300 group"
                        id={`search-result-${perfume.id}`}
                      >
                        {/* Image */}
                        <div className="w-12 h-14 bg-zinc-900 shrink-0 border border-zinc-900 overflow-hidden">
                          <img
                            src={perfume.image}
                            alt={perfume.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Title details */}
                        <div className="flex-1">
                          <h4 className="font-serif text-sm text-white group-hover:text-gold-300 transition-colors duration-300 font-semibold">
                            {perfume.name}
                          </h4>
                          <p className="font-sans text-[10px] text-zinc-500 tracking-wider uppercase">
                            {perfume.concentration} • {perfume.category}
                          </p>
                        </div>

                        {/* Arrow Action */}
                        <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
