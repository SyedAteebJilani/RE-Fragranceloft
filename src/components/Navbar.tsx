import { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X, Globe, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onSearchClick: () => void;
  onStoryClick: () => void;
  onProductsClick: () => void;
  onWhyUsClick: () => void;
  onReviewsClick: () => void;
}

export default function Navbar({
  cartCount,
  onCartClick,
  onSearchClick,
  onStoryClick,
  onProductsClick,
  onWhyUsClick,
  onReviewsClick,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-luxury-black text-[10px] md:text-xs text-gold-200 py-2 px-4 text-center font-sans tracking-widest uppercase border-b border-gold-900/20 flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-gold-400" />
        Redefining Pakistani Niche perfumery • Complimentary Shipping Nationwide
      </div>

      <header
        id="luxury-header"
        className={`sticky top-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-luxury-cream/95 backdrop-blur-md py-4 shadow-sm border-b border-luxury-black/10'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Left: Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 font-sans text-[11px] tracking-[0.2em] text-luxury-black/60 uppercase">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="relative py-1 hover:text-luxury-black transition-colors duration-300 cursor-pointer after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-luxury-black after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              Home
            </button>
            <button
              onClick={() => window.location.href = '/about.html'}
              className="relative py-1 hover:text-luxury-black transition-colors duration-300 cursor-pointer after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-luxury-black after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              About Us
            </button>
            <button
              onClick={() => window.location.href = '/unisex.html'}
              className="relative py-1 hover:text-luxury-black transition-colors duration-300 cursor-pointer after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-luxury-black after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              For Unisex
            </button>
            <button
              onClick={() => window.location.href = '/women.html'}
              className="relative py-1 hover:text-luxury-black transition-colors duration-300 cursor-pointer after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-luxury-black after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              For Women
            </button>
            <button
              onClick={() => window.location.href = '/men.html'}
              className="relative py-1 hover:text-luxury-black transition-colors duration-300 cursor-pointer after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-luxury-black after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              For Men
            </button>
            <button
              onClick={() => {
                const footer = document.getElementById('newsletter') || document.getElementById('footer');
                footer?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="relative py-1 hover:text-luxury-black transition-colors duration-300 cursor-pointer after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-luxury-black after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              Contact Us
            </button>
          </nav>

          {/* Mobile Menu Icon (Left) */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden text-luxury-black/80 hover:text-luxury-black transition-colors cursor-pointer"
            aria-label="Open Menu"
            id="mobile-menu-open-btn"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Center: Brand Logo */}
          <div className="text-center">
            <a href="/" className="group flex flex-col items-center">
              <span className="font-serif text-lg md:text-2xl tracking-[0.25em] text-luxury-black group-hover:text-gold-600 transition-colors duration-500 uppercase font-semibold">
                Fragrance Loft
              </span>
              <span className="text-[8px] md:text-[10px] tracking-[0.4em] text-gold-600/80 font-sans uppercase">
                Maison de Parfum
              </span>
            </a>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4 md:gap-6 text-luxury-black/80">
            {/* Country indicator */}
            <div className="hidden sm:flex items-center gap-1.5 text-[10px] tracking-wider text-luxury-black/50 font-sans">
              <Globe className="w-3.5 h-3.5 text-luxury-black/45" />
              <span>PKR (Rs.)</span>
            </div>

            <button
              onClick={onSearchClick}
              className="hover:text-luxury-black transition-colors duration-300 py-1 cursor-pointer"
              aria-label="Search Fragrances"
              id="search-trigger-btn"
            >
              <Search className="w-4 h-4 md:w-5 h-5" />
            </button>

            <button
              onClick={onCartClick}
              className="relative hover:text-luxury-black transition-colors duration-300 py-1 cursor-pointer"
              aria-label="Shopping Cart"
              id="cart-trigger-btn"
            >
              <ShoppingBag className="w-4 h-4 md:w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-luxury-black text-luxury-cream font-sans text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-luxury-cream animate-scaleIn">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-luxury-black/95 backdrop-blur-lg flex flex-col justify-between p-8"
          >
            <div>
              {/* Header inside drawer */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-6 mb-8">
                <span className="font-serif text-lg tracking-[0.2em] text-white uppercase font-semibold">
                  Fragrance Loft
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  id="mobile-menu-close-btn"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-5 font-serif text-2xl text-white">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left hover:text-gold-300 transition-colors py-2 border-b border-zinc-900"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.location.href = '/about.html';
                  }}
                  className="text-left hover:text-gold-300 transition-colors py-2 border-b border-zinc-900"
                >
                  About Us
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.location.href = '/unisex.html';
                  }}
                  className="text-left hover:text-gold-300 transition-colors py-2 border-b border-zinc-900"
                >
                  For Unisex
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.location.href = '/women.html';
                  }}
                  className="text-left hover:text-gold-300 transition-colors py-2 border-b border-zinc-900"
                >
                  For Women
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.location.href = '/men.html';
                  }}
                  className="text-left hover:text-gold-300 transition-colors py-2 border-b border-zinc-900"
                >
                  For Men
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    const footer = document.getElementById('newsletter') || document.getElementById('footer');
                    footer?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-left hover:text-gold-300 transition-colors py-2 border-b border-zinc-900"
                >
                  Contact Us
                </button>
              </div>
            </div>

            {/* Bottom info */}
            <div className="border-t border-zinc-800 pt-6 font-sans text-xs text-zinc-500 tracking-wider">
              <p className="text-gold-300 mb-2 font-medium">Free Overnight Delivery Across Pakistan</p>
              <p>Contact: support@fragranceloft.pk</p>
              <p>Phone: +92 300 1234567</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
