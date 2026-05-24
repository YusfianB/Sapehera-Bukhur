/* ========================================
   CHATBOT.JS - SapehèraBot
   Keyword-based Chat Assistant
   ======================================== */

const SapehèraBot = {
    isOpen: false,
    chatHistory: [],
    
    // Knowledge base with keyword matching
    knowledge: {
        greeting: {
            keywords: ['halo', 'hai', 'hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'excuse me'],
            responses: [
                'Hello! I\'m SapehèraBot 🌿 Your virtual assistant for Sapehèra Bukhur. How can I help you?',
                'Hi! Welcome to Sapehèra Bukhur. How can I assist you today?',
                'Hello! Nice to meet you. Want to know about our products or have any questions?'
            ]
        },
        product: {
            keywords: ['product', 'products', 'type', 'variant', 'variants', 'kind', 'what do you have', 'what products'],
            responses: [
                'We have 3 aromatherapy bukhur variants:\n\n🌸 Lavender Bukhur - for quality sleep\n🍊 Orange Leaf Bukhur - natural freshness\n🌿 Turmeric Bukhur - traditional calming\n\nAll variants Rp 25,000 per 500 grams. Want to know more details?'
            ]
        },
        lavender: {
            keywords: ['lavender', 'sleep', 'insomnia', 'can\'t sleep', 'sleeping'],
            responses: [
                'Lavender Bukhur is perfect for helping you sleep! 😴\n\nBenefits:\n✓ Calms the mind\n✓ Reduces anxiety\n✓ Supports quality sleep\n✓ Gentle floral aroma\n\nPrice: Rp 25,000 / 500 grams\n\nWant to order?'
            ]
        },
        jeruk: {
            keywords: ['orange', 'citrus', 'fresh', 'freshness', 'focus', 'concentration'],
            responses: [
                'Orange Leaf Bukhur provides maximum freshness! 🍊\n\nBenefits:\n✓ Increases focus\n✓ Eliminates bad odors\n✓ Refreshes the room\n✓ Natural mosquito repellent\n\nPrice: Rp 25,000 / 500 grams'
            ]
        },
        kunyit: {
            keywords: ['turmeric', 'traditional', 'spiritual', 'religious', 'prayer'],
            responses: [
                'Turmeric Bukhur is our traditional choice! 🌿\n\nBenefits:\n✓ Warm calming aroma\n✓ Perfect for spiritual events\n✓ Traditional Indonesian aromatherapy\n✓ Reduces stress\n\nPrice: Rp 25,000 / 500 grams\n\nPopular for prayers and meditation!'
            ]
        price: {
            keywords: ['price', 'cost', 'how much', 'expensive', 'shipping cost'],
            responses: [
                'All variants have the same price: Rp 25,000 per 500 grams 💰\n\nShipping costs depend on your location. You can check on our marketplace or contact us via WhatsApp for more details!'
            ]
        },
        usage: {
            keywords: ['how to use', 'how to', 'usage', 'instructions', 'use'],
            responses: [
                'How to use Bukhur safely:\n\n1️⃣ Prepare a heat-resistant container\n2️⃣ Place the bukhur upright\n3️⃣ Light the top end for 5-10 seconds\n4️⃣ Extinguish the flame, let the smoke come out\n5️⃣ Enjoy the aroma!\n\n⚠️ Important: Use in a well-ventilated room, do not leave unattended!'
            ]
        },
        safety: {
            keywords: ['safe', 'safety', 'danger', 'dangerous', 'pregnant', 'children', 'kids'],
            responses: [
                'Sapehèra Bukhur Safety:\n\n✓ 100% natural ingredients\n✓ No harmful chemicals\n✓ Quality tested\n\n⚠️ Caution:\n• Keep away from children\n• Do not leave unattended\n• Use in ventilated rooms\n• Pregnant women: consult doctor first\n\nUse according to instructions for optimal results!'
            ]
        },
        order: {
            keywords: ['buy', 'order', 'purchase', 'checkout', 'shop', 'shopping'],
            responses: [
                'How to order Sapehèra Bukhur:\n\n🛒 Via Website: Click "Shop Now"\n📱 WhatsApp: 0812-3456-7890\n🏪 Marketplace:\n   • Tokopedia\n   • Shopee\n\nYou can also go directly to our Shop page to order easily! 😊'
            ]
        },
        shipping: {
            keywords: ['ship', 'shipping', 'delivery', 'courier', 'send'],
            responses: [
                'Sapehèra Bukhur Shipping:\n\n📦 We ship throughout Indonesia!\n🚚 Partners: JNE, J&T, SiCepat\n⏱️ Estimate: 2-5 working days\n💰 Shipping cost depends on location\n\nOrders above a certain amount get FREE SHIPPING! Contact us for promo info 😊'
            ]
        },
        return: {
            keywords: ['return', 'refund', 'damaged', 'complaint', 'not satisfied'],
            responses: [
                'Sapehèra Bukhur Return Policy:\n\n✓ 100% money-back guarantee if product is damaged\n✓ Return within 7 days after receipt\n✓ Items must be in sealed condition\n\nFor complaints or returns:\n📱 WA: 0812-3456-7890\n📧 Email: support@sapeherabukhur.com\n\nYour satisfaction is our priority! 💚'
            ]
        },
        refill: {
            keywords: ['refill', 'repeat', 'subscription', 'member', 'loyalty'],
            responses: [
                'Sapehèra Bukhur Refill Program:\n\n🔄 Loyal customer? Get benefits:\n  • Special member discounts\n  • Priority shipping\n  • Bonus points\n  • Periodic free shipping\n\nRegister as a member via WhatsApp or our website! The more you buy, the more you save! 😊'
            ]
        },
        recommendation: {
            keywords: ['recommend', 'recommendation', 'suggest', 'suggestion', 'which', 'best', 'choose'],
            responses: [
                'Bukhur recommendations based on your needs:\n\n💤 Can\'t sleep? → Lavender\n💡 Need focus? → Orange Leaf\n🙏 Calming & Meditation? → Turmeric\n\nWant to try our Sleep Checker? Free assessment for personalized recommendations! 🌸'
            ]
        },
        about: {
            keywords: ['about', 'story', 'history', 'company', 'bukhur gomayan'],
            responses: [
                'About Sapehèra Bukhur 🌿\n\nWe are an eco-heritage aromatherapy brand from Madura that:\n\n✓ Made by local women artisans\n✓ Uses sustainable local biomass\n✓ Combines tradition & innovation\n✓ Environmentally friendly\n\nOur mission: Bringing natural relaxation while empowering the community! 💚'
            ]
        },
        contact: {
            keywords: ['contact', 'reach', 'call', 'phone', 'email', 'message'],
            responses: [
                'Contact Sapehèra Bukhur:\n\n📱 WhatsApp: 0812-3456-7890\n📧 Email: hello@sapeherabukhur.com\n📍 Instagram: @sapehera.bukhur\n🌐 Website: www.sapeherabukhur.com\n\nOperating hours: 09:00 - 21:00 WIB\n\nWe\'re ready to help you! 😊'
            ]
        }
    },
    
    // Initialize chatbot
    init() {
        this.createChatUI();
        this.loadHistory();
    },
    
    // Create chat UI
    createChatUI() {
        const chatHTML = `
            <div id="gomayaBot" class="chatbot-container">
                <button id="chatbotToggle" class="chatbot-toggle" aria-label="Chat with SapehèraBot">
                    <span class="chat-icon">💬</span>
                    <span class="close-icon">✕</span>
                </button>
                <div id="chatbotWindow" class="chatbot-window">
                    <div class="chatbot-header">
                        <div class="chatbot-avatar">🌿</div>
                        <div>
                            <div class="chatbot-title">SapehèraBot</div>
                            <div class="chatbot-status">Online</div>
                        </div>
                        <button class="chatbot-minimize" onclick="SapehèraBot.toggle()">−</button>
                    </div>
                    <div id="chatbotMessages" class="chatbot-messages"></div>
                    <div class="chatbot-input-area">
                        <input type="text" id="chatbotInput" class="chatbot-input" 
                               placeholder="Type your question..." 
                               onkeypress="if(event.key==='Enter') SapehèraBot.sendMessage()">
                        <button class="chatbot-send" onclick="SapehèraBot.sendMessage()">Send</button>
                    </div>
                    <div class="chatbot-suggestions">
                        <button onclick="SapehèraBot.quickReply('Show products')">🛍️ Products</button>
                        <button onclick="SapehèraBot.quickReply('How to use')">ℹ️ How to Use</button>
                        <button onclick="SapehèraBot.quickReply('Recommendation')">⭐ Recommendations</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', chatHTML);
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = this.getStyles();
        document.head.appendChild(style);
        
        // Event listeners
        document.getElementById('chatbotToggle').addEventListener('click', () => this.toggle());
        
        // Show welcome message
        setTimeout(() => this.addBotMessage('Hello! I\'m SapehèraBot 🌿 How can I help you?'), 500);
    },
    
    // Toggle chatbot
    toggle() {
        this.isOpen = !this.isOpen;
        const window = document.getElementById('chatbotWindow');
        const toggle = document.getElementById('chatbotToggle');
        
        if (this.isOpen) {
            window.classList.add('active');
            toggle.classList.add('active');
        } else {
            window.classList.remove('active');
            toggle.classList.remove('active');
        }
    },
    
    // Send message
    sendMessage() {
        const input = document.getElementById('chatbotInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        this.addUserMessage(message);
        input.value = '';
        
        // Get bot response
        setTimeout(() => {
            const response = this.getResponse(message);
            this.addBotMessage(response);
        }, 500);
    },
    
    // Quick reply
    quickReply(message) {
        const input = document.getElementById('chatbotInput');
        input.value = message;
        this.sendMessage();
    },
    
    // Add user message
    addUserMessage(message) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const messageEl = document.createElement('div');
        messageEl.className = 'chat-message user-message';
        messageEl.textContent = message;
        messagesContainer.appendChild(messageEl);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        this.chatHistory.push({ type: 'user', message, time: new Date() });
        this.saveHistory();
    },
    
    // Add bot message
    addBotMessage(message) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const messageEl = document.createElement('div');
        messageEl.className = 'chat-message bot-message';
        messageEl.innerHTML = message.replace(/\n/g, '<br>');
        messagesContainer.appendChild(messageEl);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        this.chatHistory.push({ type: 'bot', message, time: new Date() });
        this.saveHistory();
    },
    
    // Get response based on keywords
    getResponse(userMessage) {
        const messageLower = userMessage.toLowerCase();
        
        // Check each knowledge category
        for (const [category, data] of Object.entries(this.knowledge)) {
            for (const keyword of data.keywords) {
                if (messageLower.includes(keyword)) {
                    const responses = data.responses;
                    return responses[Math.floor(Math.random() * responses.length)];
                }
            }
        }
        
        // Default response
        return 'Sorry, I don\'t quite understand your question 😅\n\nTry asking about:\n• Our products\n• How to use\n• Prices\n• How to order\n\nOr contact our team via WhatsApp: 0812-3456-7890';
    },
    
    // Save history
    saveHistory() {
        BukhurUtils.saveToStorage('chatHistory', this.chatHistory.slice(-50));
    },
    
    // Load history
    loadHistory() {
        const saved = BukhurUtils.getFromStorage('chatHistory');
        if (saved) this.chatHistory = saved;
    },
    
    // Get styles
    getStyles() {
        return `
            .chatbot-container { position: fixed; bottom: 20px; right: 20px; z-index: 9999; }
            .chatbot-toggle { width: 60px; height: 60px; border-radius: 50%; background: var(--primary-green); 
                color: white; border: none; cursor: pointer; box-shadow: var(--shadow-lg); 
                transition: all 0.3s ease; position: relative; }
            .chatbot-toggle:hover { transform: scale(1.1); }
            .chatbot-toggle .close-icon { display: none; }
            .chatbot-toggle.active .chat-icon { display: none; }
            .chatbot-toggle.active .close-icon { display: block; }
            .chatbot-toggle .chat-icon, .chatbot-toggle .close-icon { font-size: 1.75rem; }
            
            .chatbot-window { position: absolute; bottom: 80px; right: 0; width: 380px; height: 550px; 
                background: white; border-radius: 16px; box-shadow: var(--shadow-lg); 
                display: none; flex-direction: column; overflow: hidden; }
            .chatbot-window.active { display: flex; animation: slideUp 0.3s ease; }
            
            .chatbot-header { background: var(--primary-green); color: white; padding: 1rem; 
                display: flex; align-items: center; gap: 0.75rem; }
            .chatbot-avatar { width: 40px; height: 40px; background: white; border-radius: 50%; 
                display: flex; align-items: center; justify-content: center; font-size: 1.5rem; }
            .chatbot-title { font-weight: 600; font-size: 1.125rem; }
            .chatbot-status { font-size: 0.75rem; opacity: 0.9; }
            .chatbot-minimize { margin-left: auto; background: none; border: none; color: white; 
                font-size: 1.5rem; cursor: pointer; width: 32px; height: 32px; }
            
            .chatbot-messages { flex: 1; overflow-y: auto; padding: 1rem; display: flex; 
                flex-direction: column; gap: 0.75rem; background: #f5f5f5; }
            .chat-message { padding: 0.75rem 1rem; border-radius: 12px; max-width: 80%; 
                line-height: 1.5; animation: fadeIn 0.3s ease; }
            .user-message { background: var(--primary-green); color: white; 
                margin-left: auto; border-bottom-right-radius: 4px; }
            .bot-message { background: white; color: var(--text-primary); 
                border-bottom-left-radius: 4px; box-shadow: var(--shadow-sm); }
            
            .chatbot-input-area { padding: 1rem; background: white; border-top: 1px solid #e0e0e0;
                display: flex; gap: 0.5rem; }
            .chatbot-input { flex: 1; padding: 0.75rem; border: 2px solid #e0e0e0; 
                border-radius: 24px; font-size: 0.875rem; outline: none; }
            .chatbot-input:focus { border-color: var(--primary-green); }
            .chatbot-send { background: var(--primary-green); color: white; border: none; 
                padding: 0.75rem 1.5rem; border-radius: 24px; cursor: pointer; font-weight: 600; }
            
            .chatbot-suggestions { padding: 0.5rem 1rem 1rem; display: flex; gap: 0.5rem; 
                flex-wrap: wrap; background: white; border-top: 1px solid #e0e0e0; }
            .chatbot-suggestions button { padding: 0.5rem 0.75rem; background: var(--bg-green-subtle); 
                border: 1px solid var(--primary-green-lighter); border-radius: 16px; 
                font-size: 0.75rem; cursor: pointer; transition: all 0.2s; }
            .chatbot-suggestions button:hover { background: var(--primary-green-lighter); }
            
            @media (max-width: 480px) {
                .chatbot-window { width: calc(100vw - 40px); max-width: 380px; }
            }
        `;
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    SapehèraBot.init();
    console.log('SapehèraBot Initialized ✓');
});

// Export
window.SapehèraBot = SapehèraBot;
