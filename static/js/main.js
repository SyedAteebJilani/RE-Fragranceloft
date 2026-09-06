document.addEventListener('DOMContentLoaded', () => {
    
    function renderCards(containerId, filteredProducts) {
        const container = document.getElementById(containerId);
        if (!container) return;

        // Make sure it uses the product grid CSS class
        container.className = 'product-grid';

        if (!filteredProducts || filteredProducts.length === 0) {
            container.innerHTML = '<div class="empty-products-msg" style="grid-column: 1 / -1; text-align: center;"><p>No products found.</p></div>';
            return;
        }

        let html = '';
        filteredProducts.forEach(p => {
            const price50 = p.price50 || p.price || 0;
            const price100 = p.price100 || (price50 + 2000);

            html += `
<div class="product-card">
    <div class="product-img-wrapper">
        <span class="discount-badge">-20%</span>
        <a href="/product/${p.id}">
            <img loading="lazy" src="/static/${p.image}" alt="${p.name}" class="product-img">
        </a>
    </div>
    <div class="product-info">
        <h3 class="product-title">${p.name}</h3>
        <p class="product-price">Rs. ${price50.toLocaleString()} /5ML - Rs. ${price100.toLocaleString()} /100ML</p>
    </div>
    <div class="product-actions">
        <button class="btn-add-cart-sleek" onclick="window.addToCart('${p.id}', '5ML', 1, this)">Add to Cart</button>
    </div>
</div>
            `;
        });
        container.innerHTML = html;
    }

    const allProducts = window.ALL_PRODUCTS || [];

    // Homepage - Featured Products Logic
    const featuredContainer = document.getElementById('featured-products-grid');
    if (featuredContainer) {
        let currentFilter = 'Best Selling';
        
        function updateFeatured() {
            const filterValue = currentFilter.toLowerCase();
            let filtered = allProducts.filter(p => p.category && p.category.toLowerCase().includes(filterValue));
            
            if (filtered.length === 0) {
                filtered = allProducts.slice(0, 5); // fallback so grid never goes empty
            }
            renderCards('featured-products-grid', filtered);
        }

        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                tabBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                currentFilter = e.target.getAttribute('data-filter');
                updateFeatured();
            });
        });

        updateFeatured();
    }

    // Category Pages Logic
    const categoryContainer = document.getElementById('category-product-grid');
    if (categoryContainer) {
        const category = categoryContainer.getAttribute('data-category');
        
        function updateCategory() {
            let filtered = [...window.ALL_PRODUCTS];
            const pageCategory = categoryContainer.getAttribute('data-category'); // 'male', 'female', 'unisex'

            // 1. Filter by Page Gender
            if (pageCategory) {
                filtered = filtered.filter(p => p.gender && p.gender.toLowerCase() === pageCategory.toLowerCase());
            }

            // 2. Advanced Filters
            document.querySelectorAll('.advanced-filter').forEach(select => {
                const type = select.getAttribute('data-type');
                const value = select.value.toLowerCase();
                if (value !== 'all') {
                    if (type === 'category') {
                        filtered = filtered.filter(p => p.category && p.category.toLowerCase().includes(value));
                    } else if (type === 'occasion') {
                        filtered = filtered.filter(p => p.occasion && p.occasion.toLowerCase().includes(value));
                    } else if (type === 'season') {
                        filtered = filtered.filter(p => p.season && p.season.toLowerCase().includes(value));
                    }
                }
            });

            // 3. Sorting
            const sortSelect = document.getElementById('sort-select');
            if (sortSelect) {
                const sortVal = sortSelect.value;
                if (sortVal === 'price-low') {
                    filtered.sort((a, b) => (a.price50 || a.price) - (b.price50 || b.price));
                } else if (sortVal === 'price-high') {
                    filtered.sort((a, b) => (b.price50 || b.price) - (a.price50 || a.price));
                } else if (sortVal === 'alpha-asc') {
                    filtered.sort((a, b) => a.name.localeCompare(b.name));
                } else if (sortVal === 'alpha-desc') {
                    filtered.sort((a, b) => b.name.localeCompare(a.name));
                }
            }

            renderCards('category-product-grid', filtered);
        }

        document.querySelectorAll('.advanced-filter').forEach(select => {
            select.addEventListener('change', updateCategory);
        });

        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', updateCategory);
        }

        updateCategory();
    }


    // Announcement Bar Logic
    const announcementText = document.getElementById('announcement-text');
    if (announcementText) {
        const messages = [
            "Free Delivery on Orders Above Rs. 5,000",
            "Complimentary Gift Packaging",
            "Redefining Pakistani Luxury"
        ];
        let messageIndex = 0;
        setInterval(() => {
            announcementText.style.opacity = 0;
            setTimeout(() => {
                messageIndex = (messageIndex + 1) % messages.length;
                announcementText.innerText = messages[messageIndex];
                announcementText.style.opacity = 1;
            }, 500);
        }, 4000);
        announcementText.style.transition = 'opacity 0.5s ease-in-out';
    }

    // Auto-Hiding Navbar Logic
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('#header-wrapper');
        if (!navbar) return;
        const currentScroll = window.pageYOffset;
        if (currentScroll <= 0) {
            navbar.classList.remove('nav-hidden');
        } else if (currentScroll > lastScroll && currentScroll > 60) {
            navbar.classList.add('nav-hidden'); // Scrolling down
        } else {
            navbar.classList.remove('nav-hidden'); // Scrolling up
        }
        lastScroll = currentScroll;
    });

    // Mobile Menu Logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
    const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuDrawer.classList.add('active');
            mobileMenuOverlay.classList.add('active');
        });
    }

    if (closeMobileMenuBtn) {
        closeMobileMenuBtn.addEventListener('click', () => {
            mobileMenuDrawer.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
        });
    }

    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', () => {
            mobileMenuDrawer.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
        });
    }
});
