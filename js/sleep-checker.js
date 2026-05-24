/* ========================================
   SLEEP CHECKER.JS - Sapehèra Bukhur
   Sleep Quality Assessment Logic
   ======================================== */

const sleepCheckerData = {
    form: null,
    results: {
        score: 0,
        category: '',
        recommendations: []
    }
};

// Initialize Sleep Checker
function initSleepChecker() {
    sleepCheckerData.form = document.getElementById('sleepCheckerForm');
    if (!sleepCheckerData.form) return;

    sleepCheckerData.form.addEventListener('submit', handleSubmit);
    
    // Add real-time visual feedback
    const sliderInput = document.getElementById('stressLevel');
    if (sliderInput) {
        const display = document.getElementById('stressValue');
        sliderInput.addEventListener('input', (e) => {
            if (display) display.textContent = e.target.value;
        });
    }
}

// Handle form submission
function handleSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        sleepDuration: document.querySelector('input[name="sleepDuration"]:checked')?.value,
        wakeFrequency: document.querySelector('input[name="wakeFrequency"]:checked')?.value,
        stressLevel: parseInt(document.getElementById('stressLevel')?.value || 0),
        smokeSensitivity: document.querySelector('input[name="smokeSensitivity"]:checked')?.value,
        priority: document.querySelector('input[name="priority"]:checked')?.value,
        fragrance: document.querySelector('input[name="fragrance"]:checked')?.value,
        purpose: document.querySelector('input[name="purpose"]:checked')?.value
    };
    
    // Validate
    if (!isFormComplete(formData)) {
        BukhurUtils.showNotification('Please complete all questions', 'error');
        return;
    }
    
    // Calculate score
    const score = calculateScore(formData);
    
    // Get recommendations
    const recommendations = getRecommendations(formData, score);
    
    // Display results
    displayResults(score, recommendations);
    
    // Save to localStorage (optional)
    saveResults(formData, score, recommendations);
}

// Check if form is complete
function isFormComplete(data) {
    return data.sleepDuration && data.wakeFrequency && 
           data.stressLevel !== null && data.smokeSensitivity &&
           data.priority && data.fragrance && data.purpose;
}

// Calculate sleep quality score
function calculateScore(data) {
    let score = 0;
    
    // Sleep duration (0-4 points)
    if (data.sleepDuration === 'short') score += 4;
    else if (data.sleepDuration === 'medium') score += 2;
    else score += 0;
    
    // Wake frequency (0-4 points)
    if (data.wakeFrequency === 'often') score += 4;
    else if (data.wakeFrequency === 'sometimes') score += 2;
    else score += 0;
    
    // Stress level (0-4 points)
    if (data.stressLevel >= 8) score += 4;
    else if (data.stressLevel >= 5) score += 2;
    else score += 0;
    
    return score;
}

// Get sleep category
function getSleepCategory(score) {
    if (score <= 4) return { name: 'mild', label: 'Good Sleep Quality', color: '#81C784' };
    if (score <= 8) return { name: 'moderate', label: 'Moderate Sleep Issues', color: '#FDD835' };
    return { name: 'severe', label: 'Needs Attention', color: '#EF5350' };
}

// Get product recommendations based on preferences
function getRecommendations(data, score) {
    const recommendations = [];
    
    // Product recommendation logic based on preferences
    let primaryProduct = null;
    let secondaryProduct = null;
    let thirdProduct = null;
    
    // Priority-based primary recommendation
    if (data.priority === 'sleep') {
        // Lavender is best for sleep
        primaryProduct = products.find(p => p.name === 'Sapehèra Bukhur Lavender');
        if (primaryProduct) {
            recommendations.push({
                product: primaryProduct,
                matchPercentage: 95,
                reason: 'Best for quality sleep support and relaxation'
            });
        }
    } else if (data.priority === 'relax') {
        // Lavender for deep relaxation
        primaryProduct = products.find(p => p.name === 'Sapehèra Bukhur Lavender');
        if (primaryProduct) {
            recommendations.push({
                product: primaryProduct,
                matchPercentage: 93,
                reason: 'Ideal for deep relaxation, calming the mind, and stress relief'
            });
        }
    } else if (data.priority === 'freshness') {
        // Orange Leaf for freshness
        primaryProduct = products.find(p => p.name === 'Sapehèra Bukhur Orange Leaf');
        if (primaryProduct) {
            recommendations.push({
                product: primaryProduct,
                matchPercentage: 91,
                reason: 'Provides refreshing room atmosphere'
            });
        }
    } else if (data.priority === 'mosquito') {
        // Turmeric or Lavender for mosquito repellent
        primaryProduct = products.find(p => p.name === 'Sapehèra Bukhur Turmeric');
        if (primaryProduct) {
            recommendations.push({
                product: primaryProduct,
                matchPercentage: 90,
                reason: 'Natural mosquito repellent with health benefits'
            });
        }
    }
    
    // Fragrance-based secondary recommendation (if not already added)
    const fragranceMap = {
        'floral': 'Sapehèra Bukhur Lavender',
        'citrus': 'Sapehèra Bukhur Orange Leaf',
        'herbal': 'Sapehèra Bukhur Turmeric'
    };
    
    const fragranceProduct = products.find(p => p.name === fragranceMap[data.fragrance]);
    if (fragranceProduct && !recommendations.find(r => r.product.id === fragranceProduct.id)) {
        recommendations.push({
            product: fragranceProduct,
            matchPercentage: 88,
            reason: 'Matches your aroma preference perfectly'
        });
    }
    
    // Fill remaining slots with other suitable products
    products.forEach(product => {
        if (recommendations.length < 3 && !recommendations.find(r => r.product.id === product.id)) {
            recommendations.push({
                product: product,
                matchPercentage: 80,
                reason: 'Great alternative option for your needs'
            });
        }
    });
    
    return recommendations.slice(0, 3);
}

// Display results
function displayResults(score, recommendations) {
    const category = getSleepCategory(score);
    const resultsSection = document.getElementById('resultsSection');
    
    if (!resultsSection) return;
    
    // Build results HTML
    const resultsHTML = `
        <div class="score-display">
            <div class="score-circle ${category.name}">
                <div class="score-number">${score}</div>
                <div class="score-label">${category.label}</div>
            </div>
        </div>
        
        <div class="result-description">
            <p>${getDescriptionForCategory(category.name, score)}</p>
        </div>
        
        <div class="recommended-products">
            <h3>Recommended Products For You</h3>
            <div class="recommended-grid">
                ${recommendations.map(rec => `
                    <div class="recommended-card">
                        <span class="match-percentage">${rec.matchPercentage}% Match</span>
                        <h4>${rec.product.name}</h4>
                        <p>${rec.reason}</p>
                        <p style="color: var(--text-light); font-size: 0.875rem; margin-top: 0.5rem;">
                            ${rec.product.description}
                        </p>
                        <div style="margin-top: 1rem;">
                            <a href="shop.html" class="btn btn-primary btn-small">
                                Order Now
                            </a>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div style="text-align: center; margin-top: 2rem;">
            <a href="shop.html" class="btn btn-primary btn-large">Shop All Products</a>
            <button class="btn btn-secondary btn-large" onclick="resetChecker()">Try Again</button>
        </div>
    `;
    
    resultsSection.innerHTML = resultsHTML;
    resultsSection.classList.remove('hidden');
    
    // Scroll to results
    BukhurUtils.scrollToElement(resultsSection, 100);
}

// Get description for category
function getDescriptionForCategory(category, score) {
    const descriptions = {
        mild: `Good news! Your sleep quality is quite good (score: ${score}/12). Sapehèra Bukhur aromatherapy can help maintain and improve your sleep quality. Use regularly for an optimal relaxation experience.`,
        moderate: `Your sleep quality needs some attention (score: ${score}/12). Our Sapehèra Bukhur aromatherapy can help improve your sleep patterns with calming aromas. Try using it regularly before bedtime.`,
        severe: `Your sleep quality requires serious attention (score: ${score}/12). We recommend using Sapehèra Bukhur aromatherapy to aid relaxation. If problems persist, consult with a healthcare professional.`
    };
    return descriptions[category];
}

// Save results to localStorage
function saveResults(formData, score, recommendations) {
    const results = {
        date: new Date().toISOString(),
        formData: formData,
        score: score,
        category: getSleepCategory(score),
        recommendations: recommendations.map(r => ({
            productId: r.product.id,
            productName: r.product.name,
            matchPercentage: r.matchPercentage,
            reason: r.reason
        }))
    };
    
    // Save to history
    const history = BukhurUtils.getFromStorage('sleepCheckerHistory') || [];
    history.unshift(results);
    
    // Keep only last 10 results
    if (history.length > 10) history.pop();
    
    BukhurUtils.saveToStorage('sleepCheckerHistory', history);
    BukhurUtils.saveToStorage('lastSleepCheck', results);
}

// Reset checker
function resetChecker() {
    const form = document.getElementById('sleepCheckerForm');
    const resultsSection = document.getElementById('resultsSection');
    
    if (form) form.reset();
    if (resultsSection) resultsSection.classList.add('hidden');
    
    // Reset slider value display
    const stressValue = document.getElementById('stressValue');
    if (stressValue) stressValue.textContent = '5';
    
    // Scroll to top of form
    BukhurUtils.scrollToElement(form, 100);
}

// Show product detail (opens modal from produk.js)
function showProductDetail(productId) {
    if (typeof openProductDetail === 'function') {
        openProductDetail(productId);
    } else {
        // Fallback: redirect to products page
        window.location.href = `produk.html#product-${productId}`;
    }
}

// Load last results (optional feature)
function loadLastResults() {
    const lastCheck = BukhurUtils.getFromStorage('lastSleepCheck');
    if (!lastCheck) return null;
    
    return lastCheck;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initSleepChecker();
    console.log('Sleep Checker Initialized ✓');
});

// Export functions
window.initSleepChecker = initSleepChecker;
window.resetChecker = resetChecker;
window.showProductDetail = showProductDetail;
window.loadLastResults = loadLastResults;
