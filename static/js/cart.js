document.addEventListener('DOMContentLoaded', () => {
    // State Management
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // UI Elements
    const cartTrigger = document.getElementById('cart-trigger-btn');
    const closeCartBtn = document.getElementById('close-cart');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Search Elements
    const searchTrigger = document.getElementById('search-trigger');
    const closeSearch = document.getElementById('close-search');
    const searchOverlay = document.getElementById('search-overlay');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    // Drawer Logic
    function openCart() {
        cartOverlay.classList.add('active');
        cartDrawer.classList.add('active');
    }

    function closeCart() {
        cartOverlay.classList.remove('active');
        cartDrawer.classList.remove('active');
    }

    if (cartTrigger) cartTrigger.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            window.location.href = '/checkout';
        });
    }

    // Cart Logic
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function renderCart() {
        let total = 0;
        let count = 0;
        let html = '';

        if (cart.length === 0) {
            html = '<p class="empty-cart-msg">Your cart is currently empty.</p>';
        } else {
            cart.forEach(item => {
                total += item.price * item.qty;
                count += item.qty;
                html += `
                    <div class="cart-item">
                        <img loading="lazy" src="${item.image}" alt="${item.name}" class="cart-item-img">
                        <div class="cart-item-details">
                            <h4 class="cart-item-title">${item.name} (${item.size})</h4>
                            <span class="cart-item-price">Rs. ${item.price.toLocaleString()}</span>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
                                <div class="cart-qty-control">
                                    <button class="cart-qty-btn" onclick="updateQty('${item.cartItemId}', -1)">-</button>
                                    <span style="font-size: 13px; font-weight: 500;">${item.qty}</span>
                                    <button class="cart-qty-btn" onclick="updateQty('${item.cartItemId}', 1)">+</button>
                                </div>
                                <button class="cart-item-remove" onclick="removeFromCart('${item.cartItemId}')">Remove</button>
                            </div>
                        </div>
                    </div>
                `;
            });
        }

        if (cartItemsContainer) cartItemsContainer.innerHTML = html;
        if (cartTotalPrice) cartTotalPrice.innerText = `Rs. ${total.toLocaleString()}`;
        if (cartCount) cartCount.innerText = count;
    }

    window.addToCart = function(productId, size = '50 ML', qty = 1, btn = null) {
        if (btn) {
            const originalText = btn.innerHTML;
            btn.classList.add('btn-loading');
            btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-spin" style="animation: spin 1s linear infinite;"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';
            
            setTimeout(() => {
                btn.classList.remove('btn-loading');
                btn.innerHTML = 'Added! ✓';
                processCartAdd(productId, size, qty);
                setTimeout(() => { btn.innerHTML = originalText; }, 2000);
            }, 600);
        } else {
            processCartAdd(productId, size, qty);
        }
    }

    function processCartAdd(productId, size, qty) {
        const p = window.ALL_PRODUCTS.find(x => x.id === productId);
        if (!p) return;
        
        let price = p.price;
        if (size === '100 ML' && p.price100) {
            price = p.price100;
        } else if (size === '50 ML' && p.price50) {
            price = p.price50;
        } else if (size === '5ML' && p.price50) {
            price = p.price50;
        }
        
        const cartItemId = `${productId}-${size}`;
        const existing = cart.find(x => x.cartItemId === cartItemId);
        
        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({
                id: p.id,
                cartItemId: cartItemId,
                name: p.name,
                size: size,
                price: price,
                image: "/static/" + p.image,
                qty: qty
            });
        }
        
        saveCart();
        renderCart();
        openCart();
    }

    window.buyNow = function(productId, size = '50 ML', qty = 1) {
        const p = window.ALL_PRODUCTS.find(x => x.id === productId);
        if (!p) return;
        
        let price = p.price;
        if (size === '100 ML' && p.price100) {
            price = p.price100;
        } else if (size === '50 ML' && p.price50) {
            price = p.price50;
        }
        
        const cartItemId = `${productId}-${size}`;
        const existing = cart.find(x => x.cartItemId === cartItemId);
        
        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({
                id: p.id,
                cartItemId: cartItemId,
                name: p.name,
                size: size,
                price: price,
                image: "/static/" + p.image,
                qty: qty
            });
        }
        
        saveCart();
        window.location.href = '/checkout';
    }

    window.updateQty = function(cartItemId, delta) {
        const item = cart.find(x => x.cartItemId === cartItemId);
        if (item) {
            item.qty += delta;
            if (item.qty <= 0) {
                cart = cart.filter(x => x.cartItemId !== cartItemId);
            }
            saveCart();
            renderCart();
        }
    }

    window.removeFromCart = function(cartItemId) {
        cart = cart.filter(x => x.cartItemId !== cartItemId);
        saveCart();
        renderCart();
    }

    // Initialize Cart
    renderCart();


    // Search Logic
    if (searchTrigger) {
        searchTrigger.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            if(searchInput) searchInput.focus();
        });
    }

    if (closeSearch) {
        closeSearch.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });
    }

    if (searchOverlay) {
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) searchOverlay.classList.remove('active');
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (!query) {
                searchResults.innerHTML = '';
                return;
            }

            const results = window.ALL_PRODUCTS.filter(p => {
                return p.name.toLowerCase().includes(query) || 
                       p.category.toLowerCase().includes(query) ||
                       (p.description && p.description.toLowerCase().includes(query));
            }).slice(0, 5); // Limit to 5 results

            if (results.length === 0) {
                searchResults.innerHTML = '<div style="padding: 10px;">No products found.</div>';
                return;
            }

            let html = '';
            results.forEach(p => {
                html += `
                    <div class="search-result-item" onclick="window.location.href='/product/${p.id}'">
                        <img loading="lazy" src="/static/${p.image}" alt="${p.name}" class="search-result-img">
                        <div>
                            <div style="font-weight: 600; font-size: 14px;">${p.name}</div>
                            <div style="font-size: 12px; color: var(--color-text-secondary);">${p.category}</div>
                        </div>
                    </div>
                `;
            });
            searchResults.innerHTML = html;
        });
    }
});
