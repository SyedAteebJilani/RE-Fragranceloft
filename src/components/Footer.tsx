import { Globe, MapPin, Mail, Phone, Instagram, Facebook, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-black text-zinc-400 font-sans text-xs border-t border-luxury-black pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-zinc-900">
          
          {/* Col 1: Brand Info (4/12) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div>
              <span className="font-serif text-xl tracking-[0.2em] text-white uppercase font-bold">
                Fragrance Loft
              </span>
              <span className="block text-[9px] tracking-[0.35em] text-gold-500 font-sans uppercase mt-1">
                Maison de Parfum
              </span>
            </div>
            <p className="text-zinc-300 leading-relaxed pr-4">
              Providing luxury lovers of Pakistan with authentic, premium original fragrance profiles.
              Independently formulated to endure local climates, hand-bottled, and packaged to high-end global standards.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 text-zinc-300">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-gold-500 transition-colors py-1 cursor-pointer"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-gold-500 transition-colors py-1 cursor-pointer"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links (2/12) */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-[10px] tracking-widest text-white/95 uppercase font-bold mb-6">
              The House
            </h4>
            <ul className="space-y-3 font-medium uppercase tracking-wider text-[10px] text-zinc-300">
              <li>
                <a href="#featured-perfumes" className="hover:text-gold-500 transition-colors">
                  The Perfumes
                </a>
              </li>
              <li>
                <a href="#brand-story" className="hover:text-gold-500 transition-colors">
                  Heritage Story
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-gold-500 transition-colors">
                  Our Standards
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-gold-500 transition-colors">
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care (3/12) */}
          <div className="lg:col-span-3">
            <h4 className="font-sans text-[10px] tracking-widest text-white/95 uppercase font-bold mb-6">
              Assistance & Policy
            </h4>
            <ul className="space-y-3 font-medium uppercase tracking-wider text-[10px] text-zinc-300">
              <li>
                <a href="#shipping" className="hover:text-gold-500 transition-colors">
                  Overnight Delivery Policy
                </a>
              </li>
              <li>
                <a href="#returns" className="hover:text-gold-500 transition-colors">
                  Refunds & Exchange Guarantee
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-gold-500 transition-colors">
                  Sillage & Longevity Guide
                </a>
              </li>
              <li>
                <a href="#secure" className="hover:text-gold-500 transition-colors">
                  Verify Originality
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact details (3/12) */}
          <div className="lg:col-span-3 flex flex-col gap-4 text-zinc-300">
            <h4 className="font-sans text-[10px] tracking-widest text-white/95 uppercase font-bold mb-2">
              The Atelier Studio
            </h4>
            
            <div className="flex gap-2.5 items-start">
              <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
              <span>
                Suite 402, Block CC, Phase 6 DHA, <br />
                Lahore, Pakistan
              </span>
            </div>

            <div className="flex gap-2.5 items-center">
              <Mail className="w-4 h-4 text-gold-500 shrink-0" />
              <a href="mailto:support@fragranceloft.pk" className="hover:text-gold-500 transition-colors">
                support@fragranceloft.pk
              </a>
            </div>

            <div className="flex gap-2.5 items-center">
              <Phone className="w-4 h-4 text-gold-500 shrink-0" />
              <a href="tel:+923001234567" className="hover:text-gold-500 transition-colors font-sans font-semibold">
                +92 (300) 123-4567
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bottom Row */}
        <div className="pt-10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <span>© {new Date().getFullYear()} Fragrance Loft Pakistan. All Rights Reserved.</span>
            <div className="flex gap-4">
              <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
              <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            </div>
          </div>

          {/* Up arrow and Pay methods */}
          <div className="flex items-center gap-6">
            {/* Accepted Payments labels */}
            <div className="flex items-center gap-2.5 text-[9px] uppercase tracking-widest text-zinc-600 font-bold">
              <span>COD Accepted</span>
              <span>•</span>
              <span>Visa & MasterCard Secured</span>
            </div>

            <button
              onClick={scrollToTop}
              className="bg-[#111111] hover:bg-gold-600 hover:text-white text-zinc-400 w-9 h-9 flex items-center justify-center border border-zinc-800 transition-all cursor-pointer"
              aria-label="Scroll to top"
              id="footer-scroll-top-btn"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
