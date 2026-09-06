/* ==========================================================================
   Fragrance Loft - For Unisex JavaScript Engine
   Features:
   - 10 Premium Unisex Perfumes Database (Accords, Notes, Ratings, and Brands)
   - Dual Size Configuration (50 ml / 100 ml) with Interactive Price Adjustments
   - Multi-Tier Filter System (Search, Brand, Fragrance Family, Price Cap, Sort)
   - Seamless LocalStorage Cart Sync (Integrates with Home/About React modules)
   - Multi-Step Checkout Drawer (Promo codes, Shipping details, Success animation)
   - IntersectionObserver animations & Mobile navigation drawers
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  /* ==========================================================================
     1. Perfume Database (Exactly 10 Masterpieces)
     ========================================================================== */
  const UNISEX_PERFUMES = [
    {
      id: 'oud-royale',
      name: 'Oud Royale',
      brand: 'Maison de Parfum',
      subName: 'Sovereign Wood',
      price50: 10500,
      price100: 14500,
      rating: 4.9,
      reviewsCount: 182,
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80',
      category: 'woody',
      concentration: 'Extrait de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Cambodian Oud', 'Damascus Rose', 'Cardamom'],
      heartNotes: ['Sandalwood', 'Patchouli', 'Saffron Thread'],
      baseNotes: ['Grey Ambergris', 'Madagascar Vanilla', 'White Musk'],
      description: 'A deep, majestic creation paying homage to royal eastern heritage. Pure Cambodian Oud is softened by the velvety caress of fresh Damascus Rose, leaving a trace of sweet ambergris and Madagascar vanilla that commands presence.',
      sillage: 'Heavy',
      longevity: '12+ Hours',
      badge: '15% OFF',
      discountRatio: 0.15
    },
    {
      id: 'santal-nectar',
      name: 'Santal Nectar',
      brand: 'Colish Pakistan',
      subName: 'Velvet Sandalwood',
      price50: 8200,
      price100: 11200,
      rating: 4.8,
      reviewsCount: 114,
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
      category: 'woody',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Australian Sandalwood', 'Cardamom Pods', 'Papyrus Accord'],
      heartNotes: ['Virginia Cedar', 'Cypress Wood', 'Leather Suede'],
      baseNotes: ['Warm Ambergris', 'Toasted Tonka', 'Fluid Musk'],
      description: 'A dry, creamy sandalwood fragrance wrapped in rich spices and subtle dry leather. Extremely comfort-driven and intimate, it acts as a smooth second skin that adapts beautifully throughout the day.',
      sillage: 'Moderate',
      longevity: '8-12 Hours',
      badge: '10% OFF',
      discountRatio: 0.10
    },
    {
      id: 'jasmine-imperial',
      name: 'Jasmine Imperial',
      brand: 'Boutique De Royal',
      subName: 'Courtyard Chambeli',
      price50: 6800,
      price100: 9800,
      rating: 4.9,
      reviewsCount: 96,
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80',
      category: 'floral',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Local Chambeli Jasmine', 'Neroli Essence', 'Citrus Bergamia'],
      heartNotes: ['Ylang-Ylang Petals', 'White Rose', 'Indian Tuberose'],
      baseNotes: ['Warm Sandalwood', 'Cedar Timber', 'Cashmeran Musk'],
      description: 'Captured in the crisp hours of monsoon dawn, Jasmine Imperial recreates the fragrance of ancient courtyard brick walls enveloped in blooming star jasmine. Combining pure local Chambeli with orange blossom.',
      sillage: 'Strong',
      longevity: '10+ Hours',
      badge: 'BEST SELLER',
      discountRatio: 0
    },
    {
      id: 'lahore-sillage',
      name: 'Lahore Sillage',
      brand: 'Fragrance Loft Atelier',
      subName: 'Kashmiri Saffron & Oud',
      price50: 10000,
      price100: 13000,
      rating: 5.0,
      reviewsCount: 215,
      image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80',
      category: 'oriental',
      concentration: 'Extrait de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Crimson Saffron', 'Black Pepper', 'Raspberry'],
      heartNotes: ['Cashmere Suede', 'Thyme', 'Jasmine Absolute'],
      baseNotes: ['Warm Ambergris', 'Cambodian Oud', 'Kashmiri Chinar Wood'],
      description: 'A sensory map of Lahore\'s historic courtyards in the evening breeze. Built on premium warm ambergris, cold black pepper, and precious Kashmiri saffron, this formulation lingers on skin for over 12 hours.',
      sillage: 'Heavy',
      longevity: '12+ Hours',
      badge: 'NEW RELEASE',
      discountRatio: 0
    },
    {
      id: 'karakoram-breeze',
      name: 'Karakoram Breeze',
      brand: 'Atelier de Jamil',
      subName: 'Alpine Wilderness',
      price50: 6400,
      price100: 8900,
      rating: 4.7,
      reviewsCount: 88,
      image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=600&q=80',
      category: 'fresh',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Glacier Air Accord', 'Ice Mint Leaf', 'Calabrian Bergamot'],
      heartNotes: ['Blue Vetiver', 'Juniper Berry', 'Wild Geranium'],
      baseNotes: ['Kashmir Cedarwood', 'Oakmoss Extract', 'Grey Musk'],
      description: 'An invigorating wind blowing across glaciers and ancient pine forests. Karakoram Breeze opens with a bracing breath of cold mountain air, bright bergamot, and iced mint, settling into an earthy green base.',
      sillage: 'Strong',
      longevity: '8-12 Hours',
      badge: 'LIMITED RELEASE',
      discountRatio: 0
    },
    {
      id: 'kashmir-saffron',
      name: 'Kashmir Saffron',
      brand: 'Maison de Parfum',
      subName: 'Suede & Amber Gold',
      price50: 12200,
      price100: 15200,
      rating: 4.9,
      reviewsCount: 142,
      image: 'https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&w=600&q=80',
      category: 'oriental',
      concentration: 'Extrait de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Kashmiri Saffron threads', 'Raspberry Blossom', 'Thyme'],
      heartNotes: ['Suede Leather', 'Olibanum Incense', 'Night Jasmine'],
      baseNotes: ['Golden Ambergris', 'Sandalwood', 'Patchouli Leaf'],
      description: 'A bold, smoky leather masterpiece. Opening with precious hand-picked crimson saffron and sweet raspberry, it transitions into a luxurious heart of fine suede and dry thyme. Smoky incense creates a golden, warm trail.',
      sillage: 'Heavy',
      longevity: '12+ Hours',
      badge: '20% OFF',
      discountRatio: 0.20
    },
    {
      id: 'ethereal-musk',
      name: 'Ethereal Musk',
      brand: 'Colish Pakistan',
      subName: 'Powdery White Petals',
      price50: 7500,
      price100: 10500,
      rating: 4.8,
      reviewsCount: 63,
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80',
      category: 'fresh',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['White Gardenia', 'Dewy Petals', 'Green Tea Buds'],
      heartNotes: ['Grandiflorum Jasmine', 'Creamy Iris Accord', 'Rice Powder'],
      baseNotes: ['White Musk Velvet', 'Sandalwood Oil', 'Vanilla Suede'],
      description: 'An elegant, clean powdery scent that wraps you like silk. Delicate dewy petals and gardenia blossom are supported by powdery rice accords, building an extremely comforting and intimate fragrance ideal for everyday elegance.',
      sillage: 'Intimate',
      longevity: '8 Hours',
      badge: 'CLEAN PROFILE',
      discountRatio: 0
    },
    {
      id: 'amber-absolute',
      name: 'Amber Absolute',
      brand: 'Boutique De Royal',
      subName: 'Syrupy Balsamic Amber',
      price50: 9800,
      price100: 12800,
      rating: 5.0,
      reviewsCount: 167,
      image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=600&q=80',
      category: 'oriental',
      concentration: 'Extrait de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Cinnamon Bark', 'Smoked Cardamom', 'Nutmeg Essence'],
      heartNotes: ['Warm Benzoin Resin', 'Earthy Patchouli', 'Labdanum'],
      baseNotes: ['Fossilized Ambergris', 'Toasted Tonka Bean', 'Rich Tobacco Leaf'],
      description: 'Warm, syrupy ambergris and sweet spices with benzoin balsamic resins. An opulent creation made for winter nights and prestigious events where presence is demanded and remembered.',
      sillage: 'Strong',
      longevity: '12+ Hours',
      badge: 'AWARD WINNER',
      discountRatio: 0
    },
    {
      id: 'citrus-gold',
      name: 'Citrus Gold',
      brand: 'Fragrance Loft Atelier',
      subName: 'Sparkling Blood Orange',
      price50: 8900,
      price100: 11900,
      rating: 4.8,
      reviewsCount: 74,
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
      category: 'citrus',
      concentration: 'Eau de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Sicilian Blood Orange', 'Pressed Bergamot', 'Lime Zest'],
      heartNotes: ['Bitter Neroli', 'Pink Peppercorn', 'Ginger Root'],
      baseNotes: ['White Vetiver', 'Amberwood', 'Chinar Leaves'],
      description: 'Vibrant blood orange, cold-pressed bergamot, and white vetiver. A sparkling, effervescent fragrance with a spicy, clean drydown that brings lasting fresh energy in hot weather climates.',
      sillage: 'Moderate',
      longevity: '8-10 Hours',
      badge: 'COMPLEX FRESHNESS',
      discountRatio: 0
    },
    {
      id: 'oud-infusion',
      name: 'Oud Infusion',
      brand: 'Scent You',
      subName: 'Smoky Amber Woods',
      price50: 13000,
      price100: 16500,
      rating: 4.9,
      reviewsCount: 112,
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80',
      category: 'woody',
      concentration: 'Extrait de Parfum',
      sizeOptions: [50, 100],
      topNotes: ['Cambodian Oud', 'Frankincense Mist', 'Dry Cedar Wood'],
      heartNotes: ['Sweet Tobacco Leaves', 'Cinnamon Bark', 'Leather Accord'],
      baseNotes: ['Sandalwood', 'Golden Amber', 'Sweet Vanilla Madagascar'],
      description: 'Rich, dry Cambodian oud blended with intense smoky tobacco leaves. Highly aromatic and robust, designed specifically for individuals seeking a powerful projection with woody balsamic undertones.',
      sillage: 'Heavy',
      longevity: '12+ Hours',
      badge: 'ELITE SELECTION',
      discountRatio: 0
    }
  ];

  /* ==========================================================================
     2. App State & Cart Configuration
     ========================================================================== */
  let cart = [];
  const activeSizes = {}; // Tracks selected size (50 or 100) for each product ID
  let appliedDiscount = 0; // 0.1 for 10%
  
  // Initialize default sizes for each product (default to 50 ml)
  UNISEX_PERFUMES.forEach(p => {
    activeSizes[p.id] = 50;
  });

  // Load Cart from localStorage on mount
  function loadCart() {
    const savedCart = localStorage.getItem('fragrance_loft_cart');
    if (savedCart) {
      try {
        cart = JSON.parse(savedCart);
      } catch (e) {
        console.error('Error reading cart from localStorage:', e);
        cart = [];
      }
    }
    updateCartDisplay();
  }

  // Save Cart to localStorage and update count
  function saveCart() {
    localStorage.setItem('fragrance_loft_cart', JSON.stringify(cart));
    // Trigger storage event for same-page listeners in iframe environment
    window.dispatchEvent(new Event('storage'));
    updateCartDisplay();
  }

  /* ==========================================================================
     3. DOM Elements Selector
     ========================================================================== */
  const productsGrid = document.getElementById('unisex-products-grid');
  const searchInput = document.getElementById('unisex-search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const brandSelect = document.getElementById('filter-brand-select');
  const familySelect = document.getElementById('filter-family-select');
  const priceSelect = document.getElementById('filter-price-select');
  const sortSelect = document.getElementById('sort-select');
  const resultsCount = document.getElementById('filter-results-count');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const noProductsMatch = document.getElementById('no-products-match');
  const noMatchResetBtn = document.getElementById('no-match-reset-btn');

  const navbarCartCount = document.getElementById('navbar-cart-count');
  const cartDrawerCount = document.getElementById('cart-drawer-count');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartTriggerBtn = document.getElementById('cart-trigger-btn');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartDiscount = document.getElementById('cart-discount');
  const cartTotalPrice = document.getElementById('cart-total-price');
  const promoRow = document.getElementById('promo-row');

  const promoCodeInput = document.getElementById('promo-code-input');
  const applyPromoBtn = document.getElementById('apply-promo-btn');
  const promoStatusMsg = document.getElementById('promo-status-msg');

  const checkoutSlideBtn = document.getElementById('checkout-slide-btn');
  const checkoutFormContainer = document.getElementById('checkout-form-container');
  const backToCartBtn = document.getElementById('back-to-cart-btn');
  const checkoutShippingForm = document.getElementById('checkout-shipping-form');
  const checkoutSuccessContainer = document.getElementById('checkout-success-container');
  const successCloseBtn = document.getElementById('success-close-btn');
  const finalCheckoutAmount = document.getElementById('final-checkout-amount');

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  /* ==========================================================================
     4. Dynamic Product Renderer
     ========================================================================== */
  function renderProducts(productsList) {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';

    if (productsList.length === 0) {
      noProductsMatch.classList.remove('hidden');
      productsGrid.classList.add('hidden');
      return;
    }

    noProductsMatch.classList.add('hidden');
    productsGrid.classList.remove('hidden');

    productsList.forEach((perfume, index) => {
      const activeSize = activeSizes[perfume.id] || 50;
      const basePrice = activeSize === 50 ? perfume.price50 : perfume.price100;
      
      // Calculate discount pricing
      const isDiscounted = perfume.discountRatio > 0;
      const currentPrice = isDiscounted ? Math.round(basePrice * (1 - perfume.discountRatio)) : basePrice;
      const oldPrice = basePrice;

      const productCard = document.createElement('div');
      // If full list of 10 is displayed, feature index 0 and 6 as wide cards for an elegant asymmetric bento layout
      const isFeaturedWide = (productsList.length === 10 && (index === 0 || index === 6));
      productCard.className = `product-card reveal-on-scroll${isFeaturedWide ? ' card-featured-wide' : ''}`;
      productCard.id = `perfume-${perfume.id}`;

      // Construct Accords / Description text
      const shortNotes = perfume.topNotes.slice(0, 2).join(', ') + ' & ' + perfume.baseNotes[0];

      productCard.innerHTML = `
        <div class="product-card-img-box">
          <img loading="lazy" src="${perfume.image}" alt="${perfume.name}" class="product-card-img" referrerPolicy="no-referrer">
          <div class="card-bg-overlay"></div>
          
          <div class="product-badges">
            <span class="badge-text badge-concentration">${perfume.concentration}</span>
            ${perfume.badge ? `<span class="badge-text badge-discount">${perfume.badge}</span>` : ''}
          </div>
        </div>

        <div class="product-card-info">
          <div class="card-category-row">
            <span class="card-category">${perfume.category}</span>
            <div class="card-rating-box">
              <i data-lucide="star" class="card-star"></i>
              <span class="card-rating">${perfume.rating}</span>
            </div>
          </div>

          <h3 class="card-name">${perfume.name}</h3>
          <span class="card-brand">${perfume.brand}</span>

          <div class="card-accords-box">
            <p class="card-quote">"${perfume.description}"</p>
            <p class="card-accords-text"><strong>Accords:</strong> ${shortNotes}</p>
          </div>

          <div class="card-size-row">
            <span class="card-size-label">Volume</span>
            <div class="card-size-options">
              <button class="size-btn ${activeSize === 50 ? 'active' : ''}" data-id="${perfume.id}" data-size="50">50 ml</button>
              <button class="size-btn ${activeSize === 100 ? 'active' : ''}" data-id="${perfume.id}" data-size="100">100 ml</button>
            </div>
          </div>

          <div class="card-purchase-row">
            <div class="card-price-container">
              <p class="card-price-label">Price</p>
              <p class="card-price">
                Rs. ${currentPrice.toLocaleString()}
                ${isDiscounted ? `<span class="card-price-original">Rs. ${oldPrice.toLocaleString()}</span>` : ''}
              </p>
            </div>
            <button class="card-add-btn add-to-cart-btn" data-id="${perfume.id}">
              <i data-lucide="shopping-bag" style="width: 13px; height: 13px;"></i>
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      `;

      productsGrid.appendChild(productCard);
    });

    // Re-initialize lucide icons inside generated elements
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
    // 1. Size Selection Toggle
    const sizeButtons = document.querySelectorAll('.size-btn');
    sizeButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const size = parseInt(e.currentTarget.getAttribute('data-size'));
        
        activeSizes[id] = size;
        
        // Retain the current search and filters, then refresh the grid
        filterAndSortProducts();
      });
    });

    // 2. Add to Cart Button Action
    const addButtons = document.querySelectorAll('.add-to-cart-btn');
    addButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        addToCart(id, btn);
      });
    });
  }

  // Attach listener to Spotlight Curation card
  const spotlightAddBtn = document.querySelector('.add-to-cart-trigger');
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
    let filtered = UNISEX_PERFUMES.filter(perfume => {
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
      resultsCount.innerText = `Showing ${filtered.length} of ${UNISEX_PERFUMES.length} masterpieces`;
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
    const perfume = UNISEX_PERFUMES.find(p => p.id === productId);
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
          <a href="#unisex-marketplace" class="btn btn-luxury" id="cart-empty-shop-btn">Browse Scents</a>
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
     10. Scroll & Reveal Transitions (Apple aesthetic)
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
  const sectionsToObserve = document.querySelectorAll('.philosophy-section, .guide-section, .help-section');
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
     11. Mobile Drawer Navigation Trigger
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
     12. Initializer Trigger Sequence
     ========================================================================== */
  loadCart();
  filterAndSortProducts();
  observeProducts();
});
