import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShopByCategory from './components/ShopByCategory';
import FeaturedCollection from './components/FeaturedCollection';
import BrandStory from './components/BrandStory';
import BestSellers from './components/BestSellers';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import SearchOverlay from './components/SearchOverlay';
import { Perfume, CartItem } from './types';

export default function App() {
  // Cart & Interaction states
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewPerfume, setQuickViewPerfume] = useState<Perfume | null>(null);

  // Sync cart state with localStorage across sessions and tabs
  useEffect(() => {
    const saved = localStorage.getItem('fragrance_loft_cart');
    if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing cart from localStorage:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('fragrance_loft_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('fragrance_loft_cart');
      if (saved) {
        try {
          setCartItems(JSON.parse(saved));
        } catch (e) {
          console.error(e);
        }
      } else {
        setCartItems([]);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Section Refs for premium anchor scrolling
  const productsRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const whyUsRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);

  // Smooth Scroll Anchor Handlers
  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Cart operations
  const handleAddToCart = (perfume: Perfume, size: number) => {
    setCartItems((prevItems) => {
      const existingIdx = prevItems.findIndex(
        (item) => item.perfume.id === perfume.id && item.selectedSize === size
      );

      if (existingIdx > -1) {
        const updated = [...prevItems];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prevItems, { perfume, selectedSize: size, quantity: 1 }];
      }
    });

    // Automatically trigger cart drawer slide-in for instant user feedback
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index: number, quantity: number) => {
    if (quantity < 1) return;
    setCartItems((prevItems) => {
      const updated = [...prevItems];
      updated[index].quantity = quantity;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prevItems) => prevItems.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="bg-luxury-cream min-h-screen text-luxury-black selection:bg-luxury-black selection:text-luxury-cream font-sans antialiased overflow-x-hidden">
      
      {/* Immersive Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onCartClick={() => setIsCartOpen(true)}
        onSearchClick={() => setIsSearchOpen(true)}
        onProductsClick={() => scrollToSection(productsRef)}
        onStoryClick={() => scrollToSection(storyRef)}
        onWhyUsClick={() => scrollToSection(whyUsRef)}
        onReviewsClick={() => scrollToSection(reviewsRef)}
      />

      {/* Hero Header Presentation */}
      <Hero onExploreClick={() => scrollToSection(productsRef)} />

      {/* Shop by Category Segment */}
      <ShopByCategory
        onCategoryClick={(category) => {
          if (category === 'unisex') {
            window.location.href = '/unisex.html';
          } else if (category === 'women') {
            window.location.href = '/women.html';
          } else if (category === 'men') {
            window.location.href = '/men.html';
          } else {
            scrollToSection(productsRef);
          }
        }}
      />

      {/* Best Sellers (Spotlit section) */}
      <BestSellers
        onAddToCart={handleAddToCart}
        onQuickView={(perfume) => setQuickViewPerfume(perfume)}
      />

      {/* Featured Collection Section (Anchor target) */}
      <div ref={productsRef}>
        <FeaturedCollection
          onAddToCart={handleAddToCart}
          onQuickView={(perfume) => setQuickViewPerfume(perfume)}
        />
      </div>

      {/* Brand Heritage & Story Section (Anchor target) */}
      <div ref={storyRef}>
        <BrandStory />
      </div>

      {/* Brand Pillars & Package Visualizer (Anchor target) */}
      <div ref={whyUsRef}>
        <WhyChooseUs />
      </div>

      {/* Verified Reviews / Testimonials (Anchor target) */}
      <div ref={reviewsRef}>
        <Testimonials />
      </div>

      {/* The Guild Club Invitation */}
      <Newsletter />

      {/* Footer Content */}
      <Footer />

      {/* Sidebar Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Quick Olfactory Notes Discovery Modal */}
      <ProductModal
        perfume={quickViewPerfume}
        onClose={() => setQuickViewPerfume(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectPerfume={(perfume) => setQuickViewPerfume(perfume)}
      />
    </div>
  );
}
