/* ========================================
   SHOP.JS - Sapehèra Bukhur
   E-commerce Shopping Cart Logic
   ======================================== */

// Shopping cart state
const cart = {
    items: [],
    total: 0,
    
    // Initialize cart from localStorage
    init() {
        const savedCart = BukhurUtils.getFromStorage('bukhurCart');
        if (savedCart) {
            this.items = savedCart.items || [];
            this.total = savedCart.total || 0;
        }
        this.render();
    },
    
    // Add item to cart
    add(productId, quantity = 1) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        const existingItem = this.items.find(item => item.productId === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                image: product.image
            });
        }
        
        this.updateTotal();
        this.save();
        this.render();
        
        BukhurUtils.showNotification(`${product.name} added to cart!`, 'success');
    },
    
    // Remove item from cart
    remove(productId) {
        this.items = this.items.filter(item => item.productId !== productId);
        this.updateTotal();
        this.save();
        this.render();
    },
    
    // Update quantity
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.productId === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.updateTotal();
            this.save();
            this.render();
        }
    },
    
    // Calculate total
    updateTotal() {
        this.total = this.items.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);
    },
    
    // Save to localStorage
    save() {
        BukhurUtils.saveToStorage('bukhurCart', {
            items: this.items,
            total: this.total
        });
    },
    
    // Clear cart
    clear() {
        this.items = [];
        this.total = 0;
        this.save();
        this.render();
    },
    
    // Render cart
    render() {
        const cartItemsContainer = document.getElementById('cartItems');
        const cartTotalElement = document.getElementById('cartTotal');
        const cartSubtotalElement = document.getElementById('cartSubtotal');
        const checkoutBtn = document.getElementById('checkoutBtn');
        const cartCountElements = document.querySelectorAll('.cart-count');
        
        if (cartItemsContainer) {
            if (this.items.length === 0) {
                cartItemsContainer.innerHTML = '<p class="empty-cart">Cart is empty. Choose products on the left!</p>';
            } else {
                cartItemsContainer.innerHTML = this.items.map(item => `
                    <div class="cart-item">
                        <div class="cart-item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">${BukhurUtils.formatCurrency(item.price)}</div>
                            <div class="cart-item-quantity">
                                <button class="cart-item-qty-btn" onclick="cart.updateQuantity(${item.productId}, ${item.quantity - 1})">−</button>
                                <span>${item.quantity}</span>
                                <button class="cart-item-qty-btn" onclick="cart.updateQuantity(${item.productId}, ${item.quantity + 1})">+</button>
                            </div>
                        </div>
                        <div>
                            <div class="cart-item-total">${BukhurUtils.formatCurrency(item.price * item.quantity)}</div>
                            <div class="cart-item-remove" onclick="cart.remove(${item.productId})">×</div>
                        </div>
                    </div>
                `).join('');
            }
        }
        
        if (cartTotalElement) {
            cartTotalElement.textContent = BukhurUtils.formatCurrency(this.total);
        }
        
        if (cartSubtotalElement) {
            cartSubtotalElement.textContent = BukhurUtils.formatCurrency(this.total);
        }
        
        // Enable/disable checkout button
        if (checkoutBtn) {
            if (this.items.length > 0) {
                checkoutBtn.disabled = false;
                checkoutBtn.style.opacity = '1';
                checkoutBtn.style.cursor = 'pointer';
            } else {
                checkoutBtn.disabled = true;
                checkoutBtn.style.opacity = '0.5';
                checkoutBtn.style.cursor = 'not-allowed';
            }
        }
        
        // Update cart count badges
        const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElements.forEach(el => {
            el.textContent = totalItems;
            el.style.display = totalItems > 0 ? 'block' : 'none';
        });
    }
};

// Initialize shop page
function initShop() {
    // Render products in shop
    const shopGrid = document.getElementById('shopProductsGrid');
    if (shopGrid) {
        shopGrid.innerHTML = products.map(product => `
            <div class="shop-product-item reveal-fade reveal-delay-${product.id}">
                <div class="shop-product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="shop-product-info">
                    <h4>${product.name}</h4>
                    <div class="shop-product-price">${BukhurUtils.formatCurrency(product.price)}</div>
                    <p class="shop-product-description">${product.description}</p>
                </div>
                <div class="shop-product-actions">
                    <div class="qty-selector">
                        <button onclick="adjustQty(${product.id}, -1)">-</button>
                        <span class="qty-display" id="qty-${product.id}">0</span>
                        <button onclick="adjustQty(${product.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Initialize cart
    cart.init();
    
    // Purpose selection
    const purposeRadios = document.querySelectorAll('input[name="purpose"]');
    const eventPackage = document.getElementById('eventPackage');
    
    purposeRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'event' && eventPackage) {
                eventPackage.classList.remove('hidden');
            } else if (eventPackage) {
                eventPackage.classList.add('hidden');
            }
        });
    });
}

// Adjust quantity in shop
function adjustQty(productId, change) {
    const qtyDisplay = document.getElementById(`qty-${productId}`);
    if (!qtyDisplay) return;
    
    let currentQty = parseInt(qtyDisplay.textContent);
    let newQty = Math.max(0, currentQty + change);
    
    qtyDisplay.textContent = newQty;
    
    // Update cart
    if (newQty === 0) {
        cart.remove(productId);
    } else {
        const existingItem = cart.items.find(item => item.productId === productId);
        if (existingItem) {
            cart.updateQuantity(productId, newQty);
        } else if (newQty > 0) {
            cart.add(productId, newQty);
        }
    }
}

// Checkout process
function proceedToCheckout() {
    if (cart.items.length === 0) {
        BukhurUtils.showNotification('Your cart is empty!', 'error');
        return;
    }
    
    // Get shipping info
    const name = document.getElementById('customerName')?.value;
    const phone = document.getElementById('customerPhone')?.value;
    const address = document.getElementById('customerAddress')?.value;
    
    if (!name || !phone || !address) {
        BukhurUtils.showNotification('Please complete shipping information', 'error');
        return;
    }
    
    // Create order summary
    const orderData = {
        items: cart.items,
        total: cart.total,
        customer: { name, phone, address },
        date: new Date().toISOString()
    };
    
    // Save order to history
    const orderHistory = BukhurUtils.getFromStorage('orderHistory') || [];
    orderHistory.unshift(orderData);
    BukhurUtils.saveToStorage('orderHistory', orderHistory);
    
    // Show success message
    BukhurUtils.showNotification('Order created successfully! Please continue to marketplace.', 'success');
    
    // Could redirect to WhatsApp or marketplace here
    // For now, just clear cart
    setTimeout(() => {
        cart.clear();
    }, 2000);
}

// Checkout to marketplace
function checkoutToMarketplace(platform) {
    if (cart.items.length === 0) {
        BukhurUtils.showNotification('Your cart is empty!', 'error');
        return;
    }
    
    // Create order message
    let message = `Hello, I would like to order:\n\n`;
    cart.items.forEach(item => {
        message += `${item.quantity}x ${item.name} (${BukhurUtils.formatCurrency(item.price)})\n`;
    });
    message += `\nTotal: ${BukhurUtils.formatCurrency(cart.total)}`;
    
    const encodedMessage = encodeURIComponent(message);
    
    // Platform URLs (placeholder - replace with actual marketplace links)
    const urls = {
        tokopedia: `https://www.tokopedia.com/bukhur-gomaya`,
        shopee: `https://shopee.co.id/bukhur_gomaya`,
        whatsapp: `https://wa.me/6281234567890?text=${encodedMessage}`,
        instagram: `https://instagram.com/bukhurgomaya`
    };
    
    if (urls[platform]) {
        window.open(urls[platform], '_blank');
    }
}

// Apply promo code
function applyPromoCode() {
    const promoInput = document.getElementById('promoCode');
    if (!promoInput) return;
    
    const code = promoInput.value.trim().toUpperCase();
    
    // Simple promo validation
    const promoCodes = {
        'BUKHUR2024': { discount: 10, type: 'percentage' },
        'WELCOME10': { discount: 10, type: 'percentage' },
        'FREESHIP': { discount: 0, type: 'freeship' }
    };
    
    if (promoCodes[code]) {
        const promo = promoCodes[code];
        BukhurUtils.showNotification(`Promo ${code} applied successfully!`, 'success');
        // Apply discount logic here
    } else {
        BukhurUtils.showNotification('Invalid promo code', 'error');
    }
}

// Render shop products
function renderShopProducts() {
    const grid = document.getElementById('shopProductGrid');
    if (!grid) return;
    
    grid.innerHTML = products.map(product => `
        <div class="shop-product-card">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <span class="product-category-badge">${product.category}</span>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description-short">${product.description}</p>
                <div class="product-meta">
                    <span class="product-weight">${product.weight}</span>
                    <span class="product-price">${BukhurUtils.formatCurrency(product.price)}</span>
                </div>
                <div class="product-actions">
                    <div class="quantity-selector">
                        <button class="qty-btn" onclick="adjustShopQty(${product.id}, -1)">−</button>
                        <span class="qty-display" id="shop-qty-${product.id}">0</span>
                        <button class="qty-btn" onclick="adjustShopQty(${product.id}, 1)">+</button>
                    </div>
                    <button class="btn btn-primary btn-small" onclick="addToCartFromShop(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Adjust quantity in shop display
function adjustShopQty(productId, change) {
    const qtyDisplay = document.getElementById(`shop-qty-${productId}`);
    if (!qtyDisplay) return;
    
    let currentQty = parseInt(qtyDisplay.textContent);
    let newQty = Math.max(0, currentQty + change);
    
    qtyDisplay.textContent = newQty;
}

// Add to cart from shop
function addToCartFromShop(productId) {
    const qtyDisplay = document.getElementById(`shop-qty-${productId}`);
    if (!qtyDisplay) return;
    
    const quantity = parseInt(qtyDisplay.textContent);
    
    if (quantity === 0) {
        BukhurUtils.showNotification('Please select quantity first', 'error');
        return;
    }
    
    cart.add(productId, quantity);
    
    // Reset quantity display
    qtyDisplay.textContent = '0';
}

// Show marketplace options
function showMarketplaceOptions() {
    const options = document.getElementById('marketplaceOptions');
    if (options) {
        options.style.display = options.style.display === 'none' ? 'block' : 'none';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('shopProductGrid')) {
        cart.init();
        renderShopProducts();
        console.log('Shop Initialized ✓');
    } else {
        // Just initialize cart for other pages
        cart.init();
    }
});

// Export
window.cart = cart;
window.adjustShopQty = adjustShopQty;
window.addToCartFromShop = addToCartFromShop;
window.proceedToCheckout = proceedToCheckout;
window.checkoutToMarketplace = checkoutToMarketplace;
window.applyPromoCode = applyPromoCode;
window.showMarketplaceOptions = showMarketplaceOptions;
