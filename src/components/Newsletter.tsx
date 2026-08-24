import React, { useState } from 'react';
import { Send, CheckCircle, Sparkles, AlertCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please provide a structured email address.');
      return;
    }

    setError('');
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <section id="newsletter" className="bg-luxury-cream py-20 md:py-32 relative overflow-hidden border-b border-luxury-black/10">
      
      {/* Background soft golden radial aura */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-t from-gold-600/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
        
        {/* Crest Motif */}
        <div className="mx-auto w-12 h-12 flex items-center justify-center border border-gold-600/30 rounded-full mb-6">
          <Sparkles className="w-5 h-5 text-gold-600" />
        </div>

        <span className="font-sans text-[10px] md:text-xs tracking-[0.4em] text-gold-600 uppercase font-medium">
          The Private Reserve Club
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-luxury-black tracking-wide mt-3 mb-6 font-semibold">
          Join The Fragrance Loft Guild
        </h2>
        
        <p className="font-sans text-xs md:text-sm text-luxury-black/70 leading-relaxed max-w-xl mx-auto mb-10">
          Subscribe to enter our inner circle. Guild members receive early-access keys to our limited
          seasonal Extraits, back-in-stock alerts, and <span className="text-luxury-black font-semibold">10% complimentary discount</span> on their inaugural order.
        </p>

        {/* Form area */}
        <div className="max-w-md mx-auto">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-2 border border-luxury-black/10 bg-white p-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-transparent px-4 py-3.5 font-sans text-xs text-luxury-black focus:outline-none placeholder-luxury-black/30 uppercase tracking-widest text-center sm:text-left"
                  id="newsletter-email-input"
                />
                <button
                  type="submit"
                  className="bg-luxury-black hover:bg-gold-600 text-white font-sans text-xs font-bold tracking-widest uppercase py-3 px-8 transition-colors duration-300 cursor-pointer flex items-center justify-center gap-2"
                  id="newsletter-submit-btn"
                >
                  <span>Request Access</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Error Display */}
              {error && (
                <div className="flex items-center gap-2 text-rose-700 justify-center text-xs font-sans mt-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </form>
          ) : (
            /* Premium Success Feedback */
            <div className="bg-white border border-gold-600/30 p-6 flex flex-col items-center gap-3 animate-scaleIn">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
              <h4 className="font-serif text-lg text-luxury-black font-medium">Welcome to the Atelier Guild</h4>
              <p className="font-sans text-[11px] text-luxury-black/70 max-w-sm leading-relaxed">
                We have dispatched a welcome key to your inbox. Use code <span className="text-gold-600 font-bold tracking-widest">GUILD10</span> at checkout to apply your complimentary 10% privilege.
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
