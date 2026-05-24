/* ========================================
   PRODUK.JS - Sapehèra Bukhur
   Product Data & Detail Modal
   ======================================== */

// Data 4 Products Sapehèra Bukhur
const products = [
    {
        id: 1,
        name: 'Sapehèra Bukhur Lavender',
        slug: 'bukhur-lavender',
        price: 25000,
        weight: '500 gram',
        image: 'assets/images/lavender.jpeg',
        description: 'Aromatherapy incense with pure lavender extract, helps relaxation and quality sleep.',
        category: 'floral',
        benefits: [
            'Helps calm the mind and reduce anxiety',
            'Supports better quality sleep',
            'Gentle and soothing floral aroma',
            'Naturally repels mosquitoes'
        ],
        ingredients: [
            'Fermented cow dung (local biomass)',
            'Quality wood powder',
            'Activated charcoal',
            'Tapioca flour (natural binder)',
            'Organic lavender flower extract',
            'Mineral water'
        ],
        usage: [
            'Prepare a heat-resistant container (ashtray or ceramic bowl)',
            'Place the incense in the container in an upright position',
            'Light the top end of the incense for 5-10 seconds',
            'Extinguish the flame by blowing gently',
            'Allow the aromatic smoke to spread',
            'Use in a well-ventilated room'
        ],
        safety: 'Keep out of reach of children. Do not leave burning incense unattended. Ensure the room has good ventilation.',
        faqs: [
            {
                question: 'How long does this incense burn?',
                answer: 'One stick of incense can burn for 45-60 minutes depending on room conditions.'
            },
            {
                question: 'Is it safe for pregnant women?',
                answer: 'Bukhur Lavender is safe to use, but it is best to consult a doctor first.'
            },
            {
                question: 'How many times a day can it be used?',
                answer: 'Recommended 1-2 times a day, especially before bedtime.'
            }
        ]
    },
    {
        id: 2,
        name: 'Sapehèra Bukhur Orange Leaf',
        slug: 'bukhur-daun-jeruk',
        price: 25000,
        weight: '500 gram',
        image: 'assets/images/jeruk.jpeg',
        description: 'Incense with fresh citrus leaf aroma, helps refresh the room and improve focus.',
        category: 'citrus',
        benefits: [
            'Fresh aroma that helps improve focus',
            'Helps eliminate unpleasant odors in the room',
            'Provides a calming and refreshing effect',
            'Effective as a natural mosquito repellent'
        ],
        ingredients: [
            'Fermented cow dung',
            'Selected wood powder',
            'Activated charcoal',
            'Tapioca flour',
            'Fresh citrus leaf extract',
            'Citrus essential oil',
            'Mineral water'
        ],
        usage: [
            'Place incense on a heat-resistant container',
            'Light the end of the incense for 5-10 seconds',
            'Extinguish the flame, let the aromatic smoke out',
            'Ideal for use in the morning or while working',
            'Ensure good room ventilation',
            'Keep away from flammable materials'
        ],
        safety: 'Store in a dry and cool place. Keep away from children. Use with supervision.',
        faqs: [
            {
                question: 'Is the aroma too strong?',
                answer: 'The citrus leaf aroma is quite fresh but not overpowering, suitable for workspaces.'
            },
            {
                question: 'Can it be used in the bedroom?',
                answer: 'Yes, it is very suitable for providing a fresh aroma in the bedroom.'
            }
        ]
    },
    {
        id: 3,
        name: 'Sapehèra Bukhur Turmeric',
        slug: 'bukhur-kunyit',
        price: 25000,
        weight: '500 gram',
        image: 'assets/images/kunyit.jpeg',
        description: 'Traditional incense with turmeric, has a distinctive aroma and soothing properties.',
        category: 'herbal',
        benefits: [
            'Warm and soothing aroma',
            'Helps create a spiritual atmosphere',
            'Indonesian archipelago aromatherapy tradition',
            'Helps reduce stress'
        ],
        ingredients: [
            'Organic cow dung',
            'Quality wood powder',
            'Activated charcoal',
            'Tapioca flour',
            'Organic turmeric powder',
            'Mineral water'
        ],
        usage: [
            'Prepare a heat-resistant container',
            'Light the end of the incense for 5-10 seconds',
            'Extinguish and let the smoke out',
            'Suitable for spiritual events or relaxation',
            'Use in a ventilated room',
            'Monitor during use'
        ],
        safety: 'This product contains natural turmeric. Avoid direct contact with sensitive skin. Keep away from children.',
        faqs: [
            {
                question: 'Does it leave yellow stains?',
                answer: 'Turmeric incense smoke does not leave stains. Safe for home interiors.'
            },
            {
                question: 'Suitable for what events?',
                answer: 'Very suitable for religious gatherings, meditation, yoga, or other spiritual events.'
            }
        ]
    }
];

// Get product by ID
function getProductById(id) {
    return products.find(p => p.id === parseInt(id));
}

// Get product by slug
function getProductBySlug(slug) {
    return products.find(p => p.slug === slug);
}

// Get products by category
function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
}

// Render product cards
function renderProductCards(productsToRender = products, containerId = 'productsGrid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = productsToRender.map(product => `
        <div class="product-card reveal-scale reveal-delay-${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-badge">Natural</span>
            </div>
            <div class="product-content">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-features">
                    <span class="product-feature-tag">🌿 Organic</span>
                    <span class="product-feature-tag">♻️ Eco-Friendly</span>
                    <span class="product-feature-tag">⏱️ 45-60 min</span>
                </div>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="product-price-label">${product.weight}</span>
                        <span class="product-price-amount">${BukhurUtils.formatCurrency(product.price)}</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="showProductDetail(${product.id})">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Show product detail modal
function showProductDetail(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const modalContent = `
        <div class="product-detail">
            <div class="product-detail-header">
                <div class="product-detail-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-detail-info">
                    <h2>${product.name}</h2>
                    <p>${product.description}</p>
                    <div class="product-price-large">${BukhurUtils.formatCurrency(product.price)}</div>
                    <p style="color: var(--text-light);">Per ${product.weight}</p>
                    <div class="product-meta">
                        <span class="badge badge-success">In Stock</span>
                        <span class="badge badge-info">${product.category}</span>
                    </div>
                    <div class="product-quantity">
                        <label>Quantity:</label>
                        <button class="qty-btn" onclick="changeQty(-1)">-</button>
                        <input type="number" class="qty-input" id="productQty" value="1" min="1" max="99">
                        <button class="qty-btn" onclick="changeQty(1)">+</button>
                    </div>
                    <button class="btn btn-primary btn-large" onclick="addToCartFromModal(${product.id})" style="width: 100%;">
                        Add to Cart
                    </button>
                </div>
            </div>
            
            <div class="product-tabs">
                <div class="tabs">
                    <button class="tab active" data-tab="benefits">Benefits</button>
                    <button class="tab" data-tab="ingredients">Ingredients</button>
                    <button class="tab" data-tab="usage">How to Use</button>
                    <button class="tab" data-tab="faq">FAQ</button>
                </div>
                
                <div id="benefits" class="tab-content product-tab-content active">
                    <h4>Benefits of ${product.name}</h4>
                    <ul class="benefits-list">
                        ${product.benefits.map(b => `<li>${b}</li>`).join('')}
                    </ul>
                </div>
                
                <div id="ingredients" class="tab-content product-tab-content">
                    <h4>Ingredient Composition</h4>
                    <ul class="ingredients-list">
                        ${product.ingredients.map(i => `<li>${i}</li>`).join('')}
                    </ul>
                </div>
                
                <div id="usage" class="tab-content product-tab-content">
                    <h4>Safe Usage Instructions</h4>
                    <ol class="usage-steps">
                        ${product.usage.map(u => `<li>${u}</li>`).join('')}
                    </ol>
                    <div class="safety-warning">
                        <strong>⚠️ Safety Warning:</strong><br>
                        ${product.safety}
                    </div>
                </div>
                
                <div id="faq" class="tab-content product-tab-content">
                    <h4>Frequently Asked Questions</h4>
                    <div class="faq-list">
                        ${product.faqs.map((faq, i) => `
                            <div class="accordion-item">
                                <button class="accordion-header">
                                    ${faq.question}
                                    <span class="accordion-icon">▼</span>
                                </button>
                                <div class="accordion-content">
                                    <div class="accordion-body">${faq.answer}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;

    // Create or update modal
    let modal = document.getElementById('productModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'productModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Detail Produk</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body" id="productModalBody"></div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    document.getElementById('productModalBody').innerHTML = modalContent;
    Modal.open('productModal');
    
    // Re-initialize tabs and accordions
    setTimeout(() => {
        initTabs();
        initAccordions();
    }, 100);
}

// Change quantity
function changeQty(change) {
    const input = document.getElementById('productQty');
    if (!input) return;
    
    let value = parseInt(input.value) + change;
    if (value < 1) value = 1;
    if (value > 99) value = 99;
    input.value = value;
}

// Add to cart (simple version)
function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) return;

    BukhurUtils.showNotification(`${product.name} ditambahkan ke keranjang!`, 'success');
}

function addToCartFromModal(productId) {
    const qtyInput = document.getElementById('productQty');
    const quantity = qtyInput ? parseInt(qtyInput.value) : 1;
    
    addToCart(productId, quantity);
    Modal.close('productModal');
}

// Filter products
function filterProducts(category) {
    const filteredProducts = getProductsByCategory(category);
    renderProductCards(filteredProducts);
    
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Export
window.products = products;
window.getProductById = getProductById;
window.showProductDetail = showProductDetail;
window.changeQty = changeQty;
window.addToCart = addToCart;
window.addToCartFromModal = addToCartFromModal;
window.filterProducts = filterProducts;
window.renderProductCards = renderProductCards;

console.log('Products Module Loaded ✓');
