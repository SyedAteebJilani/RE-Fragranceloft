import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0); // as ratio (e.g. 0.1 for 10%)
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  
  // Checkout States
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'success'>('cart');
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: 'Lahore',
    notes: '',
  });

  // Lock body scroll when cart drawer is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const subtotal = cartItems.reduce((acc, item) => acc + item.perfume.price * item.quantity, 0);
  const discountAmount = subtotal * appliedDiscount;
  const shippingFee = subtotal > 0 ? 0 : 0; // Free shipping banner
  const total = subtotal - discountAmount + shippingFee;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'GUILD10') {
      setAppliedDiscount(0.1);
      setPromoSuccess('Promo Code GUILD10 Applied! 10% discount subtracted.');
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try using GUILD10 from the Newsletter.');
      setPromoSuccess('');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingForm.fullName || !shippingForm.phone || !shippingForm.address) {
      alert('Please fill out all required fields to secure your overnight dispatch.');
      return;
    }
    
    setIsCheckoutLoading(true);
    // Simulate premium boutique order routing
    setTimeout(() => {
      setIsCheckoutLoading(false);
      setCheckoutStep('success');
    }, 2000);
  };

  const handleSuccessClose = () => {
    onClearCart();
    setCheckoutStep('cart');
    setAppliedDiscount(0);
    setPromoCode('');
    setPromoSuccess('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-luxury-black/70 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:max-w-md bg-zinc-950 shadow-2xl border-l border-zinc-900 flex flex-col justify-between overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-900 flex items-center justify-between bg-zinc-950/40">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-gold-400" />
                <span className="font-serif text-lg text-white font-medium tracking-wide">
                  Your Atelier Bag
                </span>
                {cartItems.length > 0 && (
                  <span className="bg-gold-900/40 text-gold-300 font-sans text-[10px] py-0.5 px-2 font-bold uppercase tracking-widest">
                    {cartItems.length} Scent{cartItems.length > 1 ? 's' : ''}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
                id="cart-drawer-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6">
              
              {checkoutStep === 'cart' && (
                <>
                  {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[60%] text-center p-4">
                      <div className="w-16 h-16 rounded-full border border-zinc-800 flex items-center justify-center mb-6">
                        <ShoppingBag className="w-6 h-6 text-zinc-600" />
                      </div>
                      <h4 className="font-serif text-lg text-white font-medium mb-2">Your bag is empty</h4>
                      <p className="font-sans text-xs text-zinc-500 max-w-xs leading-relaxed mb-8">
                        Explore our olfactory creations and select a formula to start your fragrance legacy.
                      </p>
                      <button
                        onClick={onClose}
                        className="bg-zinc-900 hover:bg-gold-400 hover:text-luxury-black text-gold-300 border border-gold-400/20 py-3.5 px-8 text-xs font-sans font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer"
                        id="cart-continue-browsing-btn"
                      >
                        Begin Exploring
                      </button>
                    </div>
                  ) : (
                    /* Cart list */
                    <div className="space-y-6">
                      {cartItems.map((item, index) => (
                        <div
                          key={`${item.perfume.id}-${item.selectedSize}`}
                          className="flex gap-4 pb-6 border-b border-zinc-900"
                        >
                          {/* Image */}
                          <div className="w-20 h-24 bg-zinc-900 overflow-hidden shrink-0 border border-zinc-900">
                            <img
                              src={item.perfume.image}
                              alt={item.perfume.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Details */}
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start">
                                <h4 className="font-serif text-sm text-white font-semibold leading-tight">
                                  {item.perfume.name}
                                </h4>
                                <button
                                  onClick={() => onRemoveItem(index)}
                                  className="text-zinc-600 hover:text-rose-400 transition-colors cursor-pointer"
                                  id={`remove-cart-item-${index}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <p className="text-[10px] font-sans text-zinc-500 tracking-wider uppercase mt-0.5">
                                {item.perfume.concentration} • {item.selectedSize}ml
                              </p>
                            </div>

                            {/* Quantity Controls & Price */}
                            <div className="flex justify-between items-center mt-2">
                              {/* Quantity selection */}
                              <div className="flex items-center border border-zinc-800">
                                <button
                                  onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                                  className="text-zinc-500 hover:text-white w-7 h-7 text-xs font-sans cursor-pointer"
                                  id={`qty-minus-${index}`}
                                >
                                  -
                                </button>
                                <span className="text-xs text-white font-semibold px-2 font-sans">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                                  className="text-zinc-500 hover:text-white w-7 h-7 text-xs font-sans cursor-pointer"
                                  id={`qty-plus-${index}`}
                                >
                                  +
                                </button>
                              </div>

                              {/* Price */}
                              <span className="text-xs font-bold text-white font-sans">
                                Rs. {(item.perfume.price * item.quantity).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Promo Codes Application */}
                      <div className="bg-zinc-950/40 border border-zinc-900 p-4 mt-6">
                        <span className="text-[10px] uppercase tracking-widest text-zinc-500 block font-bold mb-2">
                          Have a Guild Key? (Promo Code)
                        </span>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            placeholder="e.g. GUILD10"
                            className="flex-1 bg-zinc-950 border border-zinc-800 px-3 py-2 font-sans text-xs text-white uppercase tracking-widest focus:outline-none focus:border-zinc-700"
                            id="cart-promo-input"
                          />
                          <button
                            onClick={handleApplyPromo}
                            className="bg-zinc-900 border border-gold-400/20 text-gold-300 font-sans text-xs font-semibold py-2 px-4 uppercase tracking-widest hover:bg-gold-400 hover:text-luxury-black transition-colors duration-300 cursor-pointer"
                            id="cart-promo-apply-btn"
                          >
                            Apply
                          </button>
                        </div>
                        {promoError && (
                          <p className="text-[10px] text-rose-400 font-sans mt-2">{promoError}</p>
                        )}
                        {promoSuccess && (
                          <p className="text-[10px] text-emerald-400 font-sans mt-2">{promoSuccess}</p>
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Step 2: Shipping Form */}
              {checkoutStep === 'shipping' && (
                <form onSubmit={handleCheckoutSubmit} className="space-y-5">
                  <div className="border-b border-zinc-900 pb-3 mb-4">
                    <span className="text-[10px] text-gold-400 uppercase tracking-widest font-sans font-bold">Secure Dispatch</span>
                    <h3 className="font-serif text-lg text-white font-medium">Overnight Shipping Form</h3>
                    <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
                      Our products are hand-poured and packaged inside DHA Lahore, shipped via premium insured couriers with Cash-on-Delivery.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold font-sans">
                      Recipient Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={shippingForm.fullName}
                      onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                      placeholder="e.g., Hamza Malik"
                      className="bg-zinc-950 border border-zinc-800 p-3 text-xs text-white focus:outline-none focus:border-gold-400 transition-colors uppercase tracking-widest font-sans"
                      id="shipping-name-input"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold font-sans">
                      Mobile Number (For dispatch call) *
                    </label>
                    <input
                      required
                      type="tel"
                      value={shippingForm.phone}
                      onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                      placeholder="e.g., 03001234567"
                      className="bg-zinc-950 border border-zinc-800 p-3 text-xs text-white focus:outline-none focus:border-gold-400 transition-colors font-sans font-semibold"
                      id="shipping-phone-input"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold font-sans">
                      Destination City *
                    </label>
                    <select
                      value={shippingForm.city}
                      onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                      className="bg-zinc-950 border border-zinc-800 p-3 text-xs text-white focus:outline-none focus:border-gold-400 transition-colors uppercase tracking-widest font-sans cursor-pointer"
                      id="shipping-city-select"
                    >
                      <option value="Lahore">Lahore (Overnight)</option>
                      <option value="Karachi">Karachi (24-48 Hours)</option>
                      <option value="Islamabad">Islamabad (Overnight)</option>
                      <option value="Rawalpindi">Rawalpindi (Overnight)</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Sialkot">Sialkot</option>
                      <option value="Multan">Multan</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Quetta">Quetta</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold font-sans">
                      Full Courier Address *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={shippingForm.address}
                      onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                      placeholder="House No, Street, Phase / Block, Sector/Area"
                      className="bg-zinc-950 border border-zinc-800 p-3 text-xs text-white focus:outline-none focus:border-gold-400 transition-colors uppercase tracking-widest font-sans"
                      id="shipping-address-input"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold font-sans">
                      Special Delivery Instructions (Optional)
                    </label>
                    <input
                      type="text"
                      value={shippingForm.notes}
                      onChange={(e) => setShippingForm({ ...shippingForm, notes: e.target.value })}
                      placeholder="e.g. Call before coming, Deliver after 2PM"
                      className="bg-zinc-950 border border-zinc-800 p-3 text-xs text-white focus:outline-none focus:border-gold-400 transition-colors uppercase tracking-widest font-sans"
                      id="shipping-notes-input"
                    />
                  </div>

                  <div className="bg-zinc-900/40 border border-zinc-800 p-4 text-[11px] text-zinc-400 leading-relaxed font-sans flex gap-2">
                    <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0" />
                    <span>
                      Payment is strictly Cash-on-Delivery. You will pay the courier when your hand-polished luxury box is handed over. No advance cards required.
                    </span>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white px-4 text-xs font-sans font-bold tracking-widest uppercase transition-colors duration-300 cursor-pointer"
                      id="shipping-back-btn"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isCheckoutLoading}
                      className="flex-1 bg-gold-400 hover:bg-white text-luxury-black font-sans text-xs font-bold tracking-widest uppercase py-4 transition-colors duration-300 cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                      id="shipping-submit-btn"
                    >
                      {isCheckoutLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
                          <span>Routing Order...</span>
                        </>
                      ) : (
                        <>
                          <span>Place COD Order</span>
                          <Check className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Success Feedback */}
              {checkoutStep === 'success' && (
                <div className="flex flex-col items-center justify-center h-full text-center p-4 animate-scaleIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-950/60 border border-emerald-500 flex items-center justify-center mb-6">
                    <Check className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="font-serif text-2xl text-white font-medium mb-2">Order Confirmed</h3>
                  <p className="text-[10px] font-sans text-gold-400 tracking-[0.3em] uppercase font-bold mb-6">
                    Atelier Booking: #FL-2026-{(Math.floor(Math.random() * 9000) + 1000)}
                  </p>
                  
                  <div className="bg-zinc-950 border border-zinc-900 p-6 w-full text-left font-sans text-xs mb-8 space-y-3.5">
                    <div className="flex justify-between border-b border-zinc-900 pb-2 text-zinc-500 font-bold uppercase text-[9px] tracking-wider">
                      <span>Recipient</span>
                      <span className="text-white font-medium">{shippingForm.fullName}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-900 pb-2 text-zinc-500 font-bold uppercase text-[9px] tracking-wider">
                      <span>Destination</span>
                      <span className="text-white font-medium">{shippingForm.city}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-900 pb-2 text-zinc-500 font-bold uppercase text-[9px] tracking-wider">
                      <span>Scent Total</span>
                      <span className="text-white font-medium font-sans font-semibold">Rs. {total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-zinc-500 font-bold uppercase text-[9px] tracking-wider">
                      <span>Shipping Method</span>
                      <span className="text-emerald-400 font-semibold">Insured Overnight COD</span>
                    </div>
                  </div>

                  <p className="font-sans text-xs text-zinc-400 leading-relaxed mb-8">
                    Your formulation is being hand-cleaned, polished, and wrapped in DHA Lahore. A courier dispatch notification has been queued for your mobile number <span className="text-white font-semibold">{shippingForm.phone}</span>.
                  </p>

                  <button
                    onClick={handleSuccessClose}
                    className="w-full bg-gold-400 hover:bg-white text-luxury-black font-sans text-xs font-bold tracking-widest uppercase py-4 transition-colors duration-300 cursor-pointer shadow-lg"
                    id="success-close-btn"
                  >
                    Return to Atelier
                  </button>
                </div>
              )}

            </div>

            {/* Bottom calculation card (Visible only when in Cart step and there are items) */}
            {checkoutStep === 'cart' && cartItems.length > 0 && (
              <div className="p-6 border-t border-zinc-900 bg-zinc-950 space-y-4">
                <div className="space-y-2 text-xs font-sans text-zinc-400">
                  <div className="flex justify-between">
                    <span>Atelier Subtotal</span>
                    <span className="text-white font-semibold">Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-gold-400 font-medium">
                      <span>10% Guild Privilege</span>
                      <span>- Rs. {discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Nationwide Express shipping</span>
                    <span className="text-emerald-400 font-semibold uppercase tracking-wider text-[10px]">Complimentary</span>
                  </div>
                  <div className="h-[1px] bg-zinc-900 my-2" />
                  <div className="flex justify-between text-sm">
                    <span className="text-white uppercase tracking-widest text-[10px] font-bold">Total (COD Amount)</span>
                    <span className="text-gold-300 text-base font-bold font-sans">
                      Rs. {total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Checkout Trigger button */}
                <button
                  onClick={() => setCheckoutStep('shipping')}
                  className="w-full group flex items-center justify-center gap-2 bg-gold-400 hover:bg-white text-luxury-black font-sans text-xs font-bold tracking-widest uppercase py-4 shadow-lg transition-colors duration-300 cursor-pointer"
                  id="checkout-trigger-btn"
                >
                  <span>Checkout (Overnight Dispatch)</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
