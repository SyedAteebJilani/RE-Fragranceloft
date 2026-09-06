/* ==========================================================================
   Fragrance Loft - For Women JavaScript Engine
   Features:
   - 10 Premium Women's Perfumes Database (Accords, Notes, Ratings, and Brands)
   - Dual Size Configuration (50 ml / 100 ml) with Interactive Price Adjustments
   - Multi-Tier Filter System (Search, Brand, Fragrance Family, Price Cap, Sort)
   - Seamless LocalStorage Cart Sync (Integrates with Home/About React modules)
   - Multi-Step Checkout Drawer (Promo codes, Shipping details, Success animation)
   - Fully interactive Apple-style Premium Carousel (Swipe support, Autoplay, Pause on Hover)
   - IntersectionObserver animations & Mobile navigation drawer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  /* ==========================================================================
     1. Women's Perfumes Database (Exactly 10 Masterpieces)
     ========================================================================== */
  const WOMEN_PERFUMES = [
    {
      id: 'rosa-damascena',
      name: 'Rosa Damascena',
      brand: 'Maison de Parfum',
      subName: 'Imperial Red Rose',
      price50: 9800,
      price100: 13800,
      rating: 4.9,
      reviewsCount: 198,
      image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=600&q=80',
      category: 'floral',
      concentration: 'Extrait de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Damask Rose', 'Turkish Delight Accord', 'Lychee Essence'],
      heartNotes: ['Saffron threads', 'Bulgarian Rose Absolute', 'Dewy Peony'],
      baseNotes: ['Grey Ambergris', 'Bourbon Vanilla Bean', 'Cashmere Musk'],
      description: 'An opulent, magnificent tribute to imperial fields of red roses in full bloom. Fresh dew-covered rose absolute blends with lychee and saffron, before settling into a spectacular, lingering drydown of pure vanilla, grey ambergris, and soft velvet cashmeran.',
      sillage: 'Heavy',
      longevity: '12+ Hours',
      badge: '15% OFF',
      discountRatio: 0.15
    },
    {
      id: 'chambeli-silk',
      name: 'Chambeli Silk',
      brand: 'Colish Pakistan',
      subName: 'White Velvet Jasmine',
      price50: 7500,
      price100: 10500,
      rating: 4.8,
      reviewsCount: 142,
      image: 'https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&w=600&q=80',
      category: 'floral',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Royal Chambeli Jasmine', 'White Gardenia', 'Citrus Bergamia'],
      heartNotes: ['Peach Nectar', 'Indian Tuberose', 'Lily of the Valley'],
      baseNotes: ['Clean White Musk', 'Sandalwood Paste', 'Creamy Amber'],
      description: 'The pure, dewy essence of royal Pakistani Chambeli blooming at twilight. Chambeli Silk encapsulates the velvety texture of jasmine petals floating on sweet peach nectar, grounded by a clean sandalwood and premium white musk foundation.',
      sillage: 'Strong',
      longevity: '10+ Hours',
      badge: '10% OFF',
      discountRatio: 0.10
    },
    {
      id: 'saffron-nectar',
      name: 'Saffron Nectar',
      brand: 'Boutique De Royal',
      subName: 'Golden Honey & Spice',
      price50: 8900,
      price100: 12400,
      rating: 4.9,
      reviewsCount: 106,
      image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=600&q=80',
      category: 'sweet',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Kashmiri Saffron', 'Pink Peppercorn', 'Bitter Almond'],
      heartNotes: ['Wild Mountain Honey', 'Damask Rose Petals', 'Jasmine'],
      baseNotes: ['Caramelized Benzoin', 'Madagascar Vanilla', 'Rich Amber'],
      description: 'A decadent gourmand masterpiece inspired by vintage honey liqueurs of the north. Rare Kashmiri saffron threads are drenched in thick mountain honey, layered over soft rose petals and warm, caramelized vanilla beans.',
      sillage: 'Heavy',
      longevity: '12+ Hours',
      badge: 'BEST SELLER',
      discountRatio: 0
    },
    {
      id: 'citrus-silk',
      name: 'Citrus Silk',
      brand: 'Fragrance Loft Atelier',
      subName: 'Zesty Bergamot & Praline',
      price50: 8200,
      price100: 11200,
      rating: 5.0,
      reviewsCount: 84,
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80',
      category: 'fruity',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Sweet Tangerine', 'Bergamot Zest', 'Red Berries'],
      heartNotes: ['French Praline', 'Sweet Almond Milk', 'Dewy Orchid'],
      baseNotes: ['White Ambergris', 'Cashmere Woods', 'Powdery Musk'],
      description: 'An elegant citrus-fruity composition featuring bright top notes of tangerine and zesty bergamot, beautifully smoothed by sweet praline, warm almond milk, and cashmeran woods. Perfect for an uplifting, sophisticated daytime trail.',
      sillage: 'Moderate',
      longevity: '8-10 Hours',
      badge: 'NEW RELEASE',
      discountRatio: 0
    },
    {
      id: 'amber-blush',
      name: 'Amber Blush',
      brand: 'Scent You',
      subName: 'Warm Rose & Golden Resin',
      price50: 6900,
      price100: 9500,
      rating: 4.7,
      reviewsCount: 118,
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80',
      category: 'oriental',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Pink Pepper', 'Red Currant', 'Saffron'],
      heartNotes: ['Centifolia Rose', 'Jasmine Absolute', 'Frankincense'],
      baseNotes: ['Lacquered Amber', 'Indian Patchouli', 'Vanilla Absolute'],
      description: 'A sensual, mysterious oriental composition highlighting Centifolia Rose wrapped in spicy pink pepper, and placed on a rich backdrop of warm lacquered amber resins and dark, complex patchouli leaf.',
      sillage: 'Strong',
      longevity: '10+ Hours',
      badge: 'SPECIAL PRICE',
      discountRatio: 0
    },
    {
      id: 'hunza-blossom',
      name: 'Hunza Blossom',
      brand: 'Atelier de Jamil',
      subName: 'Cherry Orchard & Musk',
      price50: 7200,
      price100: 9900,
      rating: 4.8,
      reviewsCount: 92,
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80',
      category: 'fruity',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Hunza Cherry Blossom', 'Wild Plum', 'Almond Bark'],
      heartNotes: ['Pink Peony', 'Dewy Freesia', 'Local Chambeli'],
      baseNotes: ['White Cedarwood', 'Grey Musk', 'Powdery Tonka'],
      description: 'Inspired by the springtime spectacle of blooming cherry orchards in the Hunza Valley. Opening with crisp wild plum and delicate cherry blossoms, before melting into a clean, powdery base of tonka and cedarwood.',
      sillage: 'Moderate',
      longevity: '8-12 Hours',
      badge: 'LIMITED EDITION',
      discountRatio: 0
    },
    {
      id: 'orchid-nuit',
      name: 'Orchid Nuit',
      brand: 'Maison de Parfum',
      subName: 'Midnight Black Orchid',
      price50: 11000,
      price100: 15000,
      rating: 4.9,
      reviewsCount: 164,
      image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80',
      category: 'oriental',
      concentration: 'Extrait de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Black Orchid', 'French Truffle Accord', 'Ylang-Ylang'],
      heartNotes: ['Black Plum', 'Rum Accord', 'Lotus Wood'],
      baseNotes: ['Smoky Vetiver', 'Sandalwood Paste', 'Patchouli', 'Incense'],
      description: 'A luxurious, dark, and highly seductive potion. Featuring thick midnight black orchid petals, dark chocolate truffles, and sweet plum, suspended on a rich foundation of smoky incense, amber, and aged vetiver.',
      sillage: 'Heavy',
      longevity: '12+ Hours',
      badge: 'ELITE CURATION',
      discountRatio: 0
    },
    {
      id: 'dewy-meadows',
      name: 'Dewy Meadows',
      brand: 'Colish Pakistan',
      subName: 'Crisp Petals & Rain',
      price50: 6400,
      price100: 8800,
      rating: 4.6,
      reviewsCount: 76,
      image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=600&q=80',
      category: 'fresh',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Rainwater Accord', 'Green Tea Leaf', 'Crisp Pear'],
      heartNotes: ['Lily of the Valley', 'White Violet', 'Dewy Rose'],
      baseNotes: ['White Cedarwood', 'Vetiver Root', 'Airy Musk'],
      description: 'The scent of clean, rain-kissed petals at sunrise. Dewy Meadows evokes green garden lawns and delicate lilies coated in freshwater drops, creating an exceptionally clean, refreshing aura ideal for summer months.',
      sillage: 'Moderate',
      longevity: '8-10 Hours',
      badge: 'SUMMER FAVORITE',
      discountRatio: 0
    },
    {
      id: 'vanilla-lace',
      name: 'Vanilla Lace',
      brand: 'Fragrance Loft Atelier',
      subName: 'Toasted Caramel & Vanilla',
      price50: 8500,
      price100: 11500,
      rating: 4.9,
      reviewsCount: 153,
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80',
      category: 'sweet',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Toasted Sugar', 'Vanilla Pod extract', 'Warm Milk'],
      heartNotes: ['Tonka Bean Absolute', 'White Orchid', 'Coconut Slices'],
      baseNotes: ['Sandalwood Paste', 'White Ambergris', 'Musk'],
      description: 'An elegant, cozy, and highly luxurious gourmand blend. Built around toasted caramel flakes, raw Madagascar vanilla pod paste, and coconut milk, this composition feels like a cashmere sweater on a cold winter evening.',
      sillage: 'Heavy',
      longevity: '12+ Hours',
      badge: 'TOP COMMENDED',
      discountRatio: 0
    },
    {
      id: 'gardenia-dream',
      name: 'Gardenia Dream',
      brand: 'Boutique De Royal',
      subName: 'Velvet Floral Cloud',
      price50: 7800,
      price100: 10800,
      rating: 4.8,
      reviewsCount: 112,
      image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=600&q=80',
      category: 'floral',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Velvet Gardenia', 'Indian Tuberose', 'Pear Nectar'],
      heartNotes: ['Frangipani Blossom', 'Local Jasmine Chambeli', 'Red Berries'],
      baseNotes: ['White Patchouli', 'Warm Cedar', 'Brown Sugar Accord'],
      description: 'A romantic, creamy floral composition reminiscent of palace gardens. Highlighting majestic white gardenia and rich tuberose, layered under sweet pear nectar and placed on a base of warm cedar and brown sugar.',
      sillage: 'Strong',
      longevity: '10+ Hours',
      badge: 'EXCLUSIVE',
      discountRatio: 0
    }
  ];

  /* ==========================================================================
     2. Document Element Selectors
     ========================================================================== */
  const productsGrid = document.getElementById('women-products-grid');
  const noProductsMatch = document.getElementById('no-products-match');
  const searchInput = document.getElementById('women-search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const brandSelect = document.getElementById('filter-brand-select');
  const familySelect = document.getElementById('filter-family-select');
  const priceSelect = document.getElementById('filter-price-select');
  const sortSelect = document.getElementById('sort-select');
  const resultsCount = document.getElementById('filter-results-count');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const noMatchResetBtn = document.getElementById('no-match-reset-btn');

  const navbarCartCount = document.getElementById('navbar-cart-count');
  const cartDrawerCount = document.getElementById('cart-drawer-count');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartTotalPrice = document.getElementById('cart-total-price');
  const finalCheckoutAmount = document.getElementById('final-checkout-amount');

  const promoCodeInput = document.getElementById('promo-code-input');
  const applyPromoBtn = document.getElementById('apply-promo-btn');
  const promoStatusMsg = document.getElementById('promo-status-msg');
  const promoRow = document.getElementById('promo-row');
  const cartDiscount = document.getElementById('cart-discount');

  const cartTriggerBtn = document.getElementById('cart-trigger-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');

  const checkoutSlideBtn = document.getElementById('checkout-slide-btn');
  const checkoutFormContainer = document.getElementById('checkout-form-container');
  const checkoutSuccessContainer = document.getElementById('checkout-success-container');
  const backToCartBtn = document.getElementById('back-to-cart-btn');
  const checkoutShippingForm = document.getElementById('checkout-shipping-form');
  const successCloseBtn = document.getElementById('success-close-btn');

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  // Spotlight add button
  const spotlightAddBtn = document.querySelector('.add-to-cart-trigger[data-id="rosa-damascena"]');

  /* ==========================================================================
     3. State Management (Cart & Active size configurations)
     ========================================================================== */
  let cart = [];
  let appliedDiscount = 0; // percentage
  let activeSizes = {}; // holds active bottle size (50 or 100) keyed by perfume ID

  // Read cart data on startup
  function loadCart() {
    const savedCart = localStorage.getItem('fragrance_loft_cart');
    if (savedCart) {
      try {
        cart = JSON.parse(savedCart);
      } catch (e) {
        cart = [];
      }
    }
    updateCartDisplay();
  }

  // Write cart data back to localstorage
  function saveCart() {
    localStorage.setItem('fragrance_loft_cart', JSON.stringify(cart));
    // Dispatch event to sync up across different pages
    window.dispatchEvent(new Event('storage'));
    updateCartDisplay();
  }

  /* ==========================================================================
     4. Dynamic Layout Renderer (Product cards)
     ========================================================================== */
  function renderProducts(productsList) {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';

    if (productsList.length === 0) {
      productsGrid.classList.add('hidden');
      noProductsMatch.classList.remove('hidden');
      return;
    }

    noProductsMatch.classList.add('hidden');
    productsGrid.classList.remove('hidden');

    productsList.forEach((perfume, index) => {
      const activeSize = activeSizes[perfume.id] || 50;
      const basePrice = activeSize === 50 ? perfume.price50 : perfume.price100;
      
      const currentPrice = perfume.discountRatio > 0 ? Math.round(basePrice * (1 - perfume.discountRatio)) : basePrice;
      const oldPrice = basePrice;

      const productCard = document.createElement('div');
      // If full list of 10 is displayed, feature index 0 and 6 as wide cards for an elegant asymmetric bento layout
      const isFeaturedWide = (productsList.length === 10 && (index === 0 || index === 6));
      productCard.className = `product-card reveal-on-scroll${isFeaturedWide ? ' card-featured-wide' : ''}`;
      productCard.id = `perfume-${perfume.id}`;

      // Construct Accords / Description text
      const accordsList = perfume.topNotes.slice(0, 2).concat(perfume.heartNotes[0]).join(', ');

      productCard.innerHTML = `
        <div class="product-card-img-box">
          <div class="product-badges">
            <span class="badge-text badge-concentration">${perfume.concentration}</span>
            ${perfume.badge && perfume.discountRatio > 0 ? `<span class="badge-text badge-discount">${perfume.badge}</span>` : ''}
          </div>
          <img loading="lazy" src="${perfume.image}" alt="${perfume.name}" class="product-card-img" referrerPolicy="no-referrer">
          <div class="card-bg-overlay"></div>
        </div>

        <div class="product-card-info">
          <div class="card-category-row">
            <span class="card-category">${perfume.category}</span>
            <div class="card-rating-box">
              <i data-lucide="star" class="star-icon"></i>
              <span class="rating-number">${perfume.rating}</span>
            </div>
          </div>

          <h3 class="card-name">${perfume.name}</h3>
          <p class="card-brand">${perfume.brand}</p>
          <p class="card-quote">"${perfume.description}"</p>

          <div class="card-accords-box">
            <span class="card-accords-label">Olfactory accords</span>
            <p class="card-accords-text">${accordsList}</p>
          </div>

          <div class="card-size-selector-row">
            <span class="size-label">Volume</span>
            <div class="size-btns-wrapper">
              <button class="size-toggle-btn ${activeSize === 50 ? 'active' : ''}" data-id="${perfume.id}" data-size="50">50 ml</button>
              <button class="size-toggle-btn ${activeSize === 100 ? 'active' : ''}" data-id="${perfume.id}" data-size="100">100 ml</button>
            </div>
          </div>

          <div class="card-action-row">
            <div class="card-pricing">
              ${perfume.discountRatio > 0 ? `<span class="price-old">Rs. ${oldPrice.toLocaleString()}</span>` : ''}
              <span class="price-current">Rs. ${currentPrice.toLocaleString()}</span>
            </div>
            <button class="btn-card-add add-to-cart-trigger" data-id="${perfume.id}">
              <i data-lucide="shopping-bag"></i>
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      `;

      productsGrid.appendChild(productCard);
    });

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    // Attach listeners to newly created card elements
    attachCardListeners();

    // Trigger intersection observer to fade in cards
    observeProducts();
  }

  // Attach interactive listeners inside each product card
  function attachCardListeners() {
    // 1. Size toggle adjustments
    const sizeBtns = document.querySelectorAll('.size-toggle-btn');
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.getAttribute('data-id');
        const size = parseInt(btn.getAttribute('data-size'));

        activeSizes[id] = size;

        // Re-render only this specific card's values for speed or re-apply filters if sorting depends on active price
        const sortOrder = sortSelect ? sortSelect.value : 'featured';
        if (sortOrder.includes('price')) {
          filterAndSortProducts(); // full sorting recalculation
        } else {
          // just update the card visually to prevent flickering
          const card = document.getElementById(`perfume-${id}`);
          if (card) {
            const perfumeItem = WOMEN_PERFUMES.find(p => p.id === id);
            if (perfumeItem) {
              const basePrice = size === 50 ? perfumeItem.price50 : perfumeItem.price100;
              const currentPrice = perfumeItem.discountRatio > 0 ? Math.round(basePrice * (1 - perfumeItem.discountRatio)) : basePrice;
              
              const oldPriceElm = card.querySelector('.price-old');
              if (oldPriceElm) oldPriceElm.innerText = `Rs. ${basePrice.toLocaleString()}`;

              const currentPriceElm = card.querySelector('.price-current');
              if (currentPriceElm) currentPriceElm.innerText = `Rs. ${currentPrice.toLocaleString()}`;

              const toggles = card.querySelectorAll('.size-toggle-btn');
              toggles.forEach(t => {
                if (parseInt(t.getAttribute('data-size')) === size) {
                  t.classList.add('active');
                } else {
                  t.classList.remove('active');
                }
              });
            }
          }
        }
      });
    });

    // 2. Add to cart action triggers
    const addBtns = document.querySelectorAll('.product-card .add-to-cart-trigger');
    addBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        addToCart(id, btn);
      });
    });
  }

  // Connect flagship spotlight card trigger
  if (spotlightAddBtn) {
    spotlightAddBtn.addEventListener('click', () => {
      const id = spotlightAddBtn.getAttribute('data-id');
      addToCart(id, spotlightAddBtn);
    });
  }

  /* ==========================================================================
     5. Advanced Search & Filtering Algorithm
     ========================================================================= */
  function filterAndSortProducts() {
    const searchText = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const brand = brandSelect ? brandSelect.value.toLowerCase() : 'all';
    const family = familySelect ? familySelect.value.toLowerCase() : 'all';
    const maxPrice = priceSelect ? priceSelect.value : 'all';
    const sort = sortSelect ? sortSelect.value : 'featured';

    // Show/hide Clear search btn
    if (searchText && clearSearchBtn) {
      clearSearchBtn.classList.remove('hidden');
    } else if (clearSearchBtn) {
      clearSearchBtn.classList.add('hidden');
    }

    // Show/hide Reset Filters button
    if ((searchText || brand !== 'all' || family !== 'all' || maxPrice !== 'all') && resetFiltersBtn) {
      resetFiltersBtn.classList.remove('hidden');
    } else if (resetFiltersBtn) {
      resetFiltersBtn.classList.add('hidden');
    }

    // Core Filtering Logic
    let filtered = WOMEN_PERFUMES.filter(perfume => {
      // 1. Search text matching (matches name, subName, notes, description, brand, family)
      let matchesSearch = true;
      if (searchText) {
        const nameMatch = perfume.name.toLowerCase().includes(searchText);
        const subMatch = perfume.subName.toLowerCase().includes(searchText);
        const brandMatch = perfume.brand.toLowerCase().includes(searchText);
        const notesMatch = perfume.topNotes.concat(perfume.heartNotes, perfume.baseNotes).some(n => n.toLowerCase().includes(searchText));
        const descMatch = perfume.description.toLowerCase().includes(searchText);
        matchesSearch = nameMatch || subMatch || brandMatch || notesMatch || descMatch;
      }

      // 2. House Brand Filter
      let matchesBrand = true;
      if (brand !== 'all') {
        matchesBrand = perfume.brand.toLowerCase() === brand;
      }

      // 3. Fragrance Family Filter
      let matchesFamily = true;
      if (family !== 'all') {
        matchesFamily = perfume.category.toLowerCase() === family;
      }

      // 4. Max Price Filter (evaluates selected volume price after discount ratio is subtracted)
      let matchesPrice = true;
      if (maxPrice !== 'all') {
        const activeSize = activeSizes[perfume.id] || 50;
        const rawPrice = activeSize === 50 ? perfume.price50 : perfume.price100;
        const currentPrice = perfume.discountRatio > 0 ? Math.round(rawPrice * (1 - perfume.discountRatio)) : rawPrice;
        matchesPrice = currentPrice <= parseInt(maxPrice);
      }

      return matchesSearch && matchesBrand && matchesFamily && matchesPrice;
    });

    // Core Sorting Logic
    if (sort === 'price-asc') {
      filtered.sort((a, b) => {
        const priceA = getCalculatedPrice(a);
        const priceB = getCalculatedPrice(b);
        return priceA - priceB;
      });
    } else if (sort === 'price-desc') {
      filtered.sort((a, b) => {
        const priceA = getCalculatedPrice(a);
        const priceB = getCalculatedPrice(b);
        return priceB - priceA;
      });
    } else if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else {
      // Default / Featured sort (preserves list ordering, but gives preference to Spotlight and flagships)
      filtered.sort((a, b) => {
        const premiumA = a.badge ? 1 : 0;
        const premiumB = b.badge ? 1 : 0;
        return premiumB - premiumA;
      });
    }

    // Update statistics display
    if (resultsCount) {
      resultsCount.innerText = `Showing ${filtered.length} of ${WOMEN_PERFUMES.length} masterpieces`;
    }

    // Render filtered collection
    renderProducts(filtered);
  }

  // Helper to extract correct active price of a perfume item for sorting
  function getCalculatedPrice(perfume) {
    const activeSize = activeSizes[perfume.id] || 50;
    const rawPrice = activeSize === 50 ? perfume.price50 : perfume.price100;
    return perfume.discountRatio > 0 ? Math.round(rawPrice * (1 - perfume.discountRatio)) : rawPrice;
  }

  // Clear or Reset Search Filters
  function resetAllFilters() {
    if (searchInput) searchInput.value = '';
    if (brandSelect) brandSelect.value = 'all';
    if (familySelect) familySelect.value = 'all';
    if (priceSelect) priceSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'featured';
    filterAndSortProducts();
  }

  if (searchInput) searchInput.addEventListener('input', filterAndSortProducts);
  if (clearSearchBtn) clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    filterAndSortProducts();
  });
  if (brandSelect) brandSelect.addEventListener('change', filterAndSortProducts);
  if (familySelect) familySelect.addEventListener('change', filterAndSortProducts);
  if (priceSelect) priceSelect.addEventListener('change', filterAndSortProducts);
  if (sortSelect) sortSelect.addEventListener('change', filterAndSortProducts);
  if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetAllFilters);
  if (noMatchResetBtn) noMatchResetBtn.addEventListener('click', resetAllFilters);

  /* ==========================================================================
     6. Shopping Cart & Drawer Management (Fully Interactive)
     ========================================================================== */
  
  // Add a product to cart database
  function addToCart(productId, clickedBtnElement) {
    const perfume = WOMEN_PERFUMES.find(p => p.id === productId);
    if (!perfume) return;

    const selectedVolume = activeSizes[productId] || 50;
    const basePrice = selectedVolume === 50 ? perfume.price50 : perfume.price100;
    const priceWithDiscount = perfume.discountRatio > 0 ? Math.round(basePrice * (1 - perfume.discountRatio)) : basePrice;

    // Check if item already exists in cart with this exact size
    const existingIndex = cart.findIndex(item => item.perfume.id === productId && item.selectedSize === selectedVolume);

    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      // Create a simplified copy of perfume structured matching App.tsx Perfume schema
      const cartPerfume = {
        id: perfume.id,
        name: perfume.name,
        subName: perfume.subName,
        price: priceWithDiscount, // Store the actual purchase price directly
        rating: perfume.rating,
        reviewsCount: perfume.reviewsCount,
        image: perfume.image,
        category: perfume.category,
        concentration: perfume.concentration,
        sizeOptions: perfume.sizeOptions,
        topNotes: perfume.topNotes,
        heartNotes: perfume.heartNotes,
        baseNotes: perfume.baseNotes,
        description: perfume.description,
        sillage: perfume.sillage,
        longevity: perfume.longevity
      };

      cart.push({
        perfume: cartPerfume,
        quantity: 1,
        selectedSize: selectedVolume
      });
    }

    // Save state and refresh drawer
    saveCart();

    // Trigger visual feedback on button
    if (clickedBtnElement) {
      const originalContent = clickedBtnElement.innerHTML;
      clickedBtnElement.innerHTML = `<i data-lucide="check" style="width: 13px; height: 13px;"></i> Added!`;
      clickedBtnElement.classList.add('added');
      if (typeof lucide !== 'undefined') lucide.createIcons();

      setTimeout(() => {
        clickedBtnElement.innerHTML = originalContent;
        clickedBtnElement.classList.remove('added');
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }, 1500);
    }

    // Open Cart Drawer automatically for premium UX
    setTimeout(() => {
      openCartDrawer();
    }, 400);
  }

  // Update navbar badge count and cart drawer layout
  function updateCartDisplay() {
    // Calculate total item quantity
    const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
    
    if (navbarCartCount) navbarCartCount.innerText = totalQty;
    if (cartDrawerCount) cartDrawerCount.innerText = `(${totalQty})`;

    // Empty state trigger
    if (cart.length === 0) {
      cartItemsList.innerHTML = `
        <div class="empty-cart-state">
          <i data-lucide="shopping-bag" class="empty-cart-icon"></i>
          <p class="empty-cart-text">Your luxury shopping bag is empty.</p>
          <a href="#women-marketplace" class="btn btn-luxury" id="cart-empty-shop-btn">Browse Scents</a>
        </div>
      `;
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
      
      const emptyBtn = document.getElementById('cart-empty-shop-btn');
      if (emptyBtn) {
        emptyBtn.addEventListener('click', closeCartDrawer);
      }

      // Hide checkout and reset totals
      if (cartSubtotal) cartSubtotal.innerText = 'Rs. 0';
      if (cartTotalPrice) cartTotalPrice.innerText = 'Rs. 0';
      if (promoRow) promoRow.classList.add('hidden');
      return;
    }

    // Render list items
    cartItemsList.innerHTML = '';
    cart.forEach((item, index) => {
      const itemRow = document.createElement('div');
      itemRow.className = 'cart-item-row';
      
      const subtotalPrice = item.perfume.price * item.quantity;

      itemRow.innerHTML = `
        <div class="cart-item-img-container">
          <img loading="lazy" src="${item.perfume.image}" alt="${item.perfume.name}" class="cart-item-img">
        </div>
        <div class="cart-item-details">
          <div class="cart-item-name-brand">
            <h4 class="cart-item-name">${item.perfume.name}</h4>
            <span class="cart-item-brand-size">${item.perfume.concentration} • ${item.selectedSize} ml</span>
          </div>

          <div class="cart-item-action-row">
            <div class="quantity-box">
              <button class="qty-btn qty-minus" data-index="${index}">-</button>
              <span class="qty-number">${item.quantity}</span>
              <button class="qty-btn qty-plus" data-index="${index}">+</button>
            </div>
            <span class="cart-item-price">Rs. ${subtotalPrice.toLocaleString()}</span>
            <button class="cart-item-remove-btn" data-index="${index}" aria-label="Remove item">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </div>
      `;

      cartItemsList.appendChild(itemRow);
    });

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    // Attach row quantity listeners
    attachCartRowListeners();

    // Calculate Pricing Summary
    const subtotal = cart.reduce((acc, item) => acc + item.perfume.price * item.quantity, 0);
    const discountAmount = Math.round(subtotal * appliedDiscount);
    const total = subtotal - discountAmount;

    if (cartSubtotal) cartSubtotal.innerText = `Rs. ${subtotal.toLocaleString()}`;
    
    if (appliedDiscount > 0) {
      if (promoRow) promoRow.classList.remove('hidden');
      if (cartDiscount) cartDiscount.innerText = `-Rs. ${discountAmount.toLocaleString()}`;
    } else {
      if (promoRow) promoRow.classList.add('hidden');
    }

    if (cartTotalPrice) cartTotalPrice.innerText = `Rs. ${total.toLocaleString()}`;
    if (finalCheckoutAmount) finalCheckoutAmount.innerText = total.toLocaleString();
  }

  // Attach quantity modify listeners to rendered cart items
  function attachCartRowListeners() {
    const minusBtns = document.querySelectorAll('.qty-minus');
    const plusBtns = document.querySelectorAll('.qty-plus');
    const removeBtns = document.querySelectorAll('.cart-item-remove-btn');

    minusBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'));
        if (cart[idx].quantity > 1) {
          cart[idx].quantity -= 1;
        } else {
          cart.splice(idx, 1);
        }
        saveCart();
      });
    });

    plusBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'));
        cart[idx].quantity += 1;
        saveCart();
      });
    });

    removeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'));
        cart.splice(idx, 1);
        saveCart();
      });
    });
  }

  /* ==========================================================================
     7. Cart Drawer Animation Triggers
     ========================================================================== */
  function openCartDrawer() {
    cartDrawer.classList.add('open');
    cartDrawerOverlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  }

  function closeCartDrawer() {
    cartDrawer.classList.remove('open');
    cartDrawerOverlay.classList.remove('open');
    checkoutFormContainer.classList.remove('open'); // close shipping slide if open
    checkoutSuccessContainer.classList.remove('open'); // close success slide if open
    document.body.style.overflow = ''; // Unlock background scroll
  }

  if (cartTriggerBtn) cartTriggerBtn.addEventListener('click', openCartDrawer);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
  if (cartDrawerOverlay) cartDrawerOverlay.addEventListener('click', closeCartDrawer);

  /* ==========================================================================
     8. Promo Code Engine
     ========================================================================== */
  if (applyPromoBtn) {
    applyPromoBtn.addEventListener('click', () => {
      const code = promoCodeInput.value.trim().toUpperCase();
      
      if (code === 'GUILD10') {
        appliedDiscount = 0.1;
        promoStatusMsg.innerText = 'Promo GUILD10 applied successfully! 10% discount deducted.';
        promoStatusMsg.className = 'promo-status success';
        updateCartDisplay();
      } else if (code === '') {
        promoStatusMsg.innerText = 'Please enter a coupon code.';
        promoStatusMsg.className = 'promo-status error';
      } else {
        promoStatusMsg.innerText = 'Invalid promo code. Use GUILD10 for 10% OFF.';
        promoStatusMsg.className = 'promo-status error';
      }
    });
  }

  /* ==========================================================================
     9. Checkout Shipping & Success slide-in
     ========================================================================== */
  if (checkoutSlideBtn) {
    checkoutSlideBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      checkoutFormContainer.classList.add('open');
    });
  }

  if (backToCartBtn) {
    backToCartBtn.addEventListener('click', () => {
      checkoutFormContainer.classList.remove('open');
    });
  }

  if (checkoutShippingForm) {
    checkoutShippingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Submit shipping details visual confirmation loading state
      const submitBtn = document.getElementById('submit-checkout-btn');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<div class="spinner" style="width:16px; height:16px; margin:0 auto; border-width:1.5px;"></div>`;
      submitBtn.disabled = true;

      setTimeout(() => {
        // Success panel trigger
        checkoutSuccessContainer.classList.add('open');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Reset state & empty Cart
        cart = [];
        localStorage.removeItem('fragrance_loft_cart');
        // Notify other tabs/iframes
        window.dispatchEvent(new Event('storage'));
        
        appliedDiscount = 0;
        if (promoCodeInput) promoCodeInput.value = '';
        if (promoStatusMsg) promoStatusMsg.innerText = '';
      }, 1500);
    });
  }

  if (successCloseBtn) {
    successCloseBtn.addEventListener('click', () => {
      closeCartDrawer();
      updateCartDisplay();
    });
  }

  /* ==========================================================================
     10. Immersive Apple-Style Hero Carousel Logic
     ========================================================================== */
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dots .dot');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  let currentSlide = 0;
  let autoplayInterval;
  const AUTOPLAY_DELAY = 5000; // 5 seconds per slide

  function showSlide(index) {
    if (slides.length === 0) return;
    
    // Boundary checks
    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }

    // Toggle slide visibility classes
    slides.forEach((slide, i) => {
      if (i === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Toggle dot activation states
    dots.forEach((dot, i) => {
      if (i === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoplay() {
    stopAutoplay(); // Clear existing
    autoplayInterval = setInterval(nextSlide, AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
    }
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Next / Prev button triggers
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
  }

  // Dots navigation triggers
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.getAttribute('data-index'));
      showSlide(index);
      resetAutoplay();
    });
  });

  // Autoplay control on interaction (Pause on Hover)
  const carouselContainer = document.getElementById('hero-carousel');
  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', stopAutoplay);
    carouselContainer.addEventListener('mouseleave', startAutoplay);

    // Swipe Support on Mobile (Request requirement)
    let startX = 0;
    carouselContainer.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    carouselContainer.addEventListener('touchend', (e) => {
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      // swipe threshold of 50px
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
        resetAutoplay();
      }
    }, { passive: true });
  }

  // Start carousel machine
  startAutoplay();

  /* ==========================================================================
     11. Scroll & Reveal Transitions (Apple aesthetic)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once revealed to maintain sleek lightweight footprint
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -40px 0px'
  });

  // Observe static scroll-trigger sections
  const sectionsToObserve = document.querySelectorAll('.editorial-section, .guide-section, .help-section');
  sectionsToObserve.forEach(sec => {
    sec.classList.add('reveal-on-scroll');
    revealObserver.observe(sec);
  });

  // Watch for dynamic product cards once rendered
  function observeProducts() {
    const cardElms = document.querySelectorAll('.product-card');
    cardElms.forEach(card => {
      revealObserver.observe(card);
    });
  }

  /* ==========================================================================
     12. Mobile Drawer Navigation Trigger
     ========================================================================== */
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
      const isOpen = mobileDrawer.classList.contains('open');
      
      const menuIcon = mobileMenuBtn.querySelector('.icon-menu');
      const closeIcon = mobileMenuBtn.querySelector('.icon-x') || mobileMenuBtn.querySelector('.icon-close');
      
      if (isOpen) {
        if (menuIcon) menuIcon.classList.add('hidden');
        if (closeIcon) closeIcon.classList.remove('hidden');
      } else {
        if (menuIcon) menuIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
      }
    });
  }

  // Close mobile menu drawer on clicking drawer links
  const mobileDrawerLinks = document.querySelectorAll('.mobile-nav-item');
  mobileDrawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer) mobileDrawer.classList.remove('open');
      const menuIcon = mobileMenuBtn?.querySelector('.icon-menu');
      const closeIcon = mobileMenuBtn?.querySelector('.icon-close');
      if (menuIcon) menuIcon.classList.remove('hidden');
      if (closeIcon) closeIcon.classList.add('hidden');
    });
  });

  // Synchronize cart across window storage changes (e.g. if updated on React home or about)
  window.addEventListener('storage', () => {
    const savedCart = localStorage.getItem('fragrance_loft_cart');
    if (savedCart) {
      try {
        cart = JSON.parse(savedCart);
      } catch (e) {
        cart = [];
      }
    } else {
      cart = [];
    }
    updateCartDisplay();
  });

  /* ==========================================================================
     13. Initializer Trigger Sequence
     ========================================================================== */
  loadCart();
  filterAndSortProducts();
  observeProducts();
});
