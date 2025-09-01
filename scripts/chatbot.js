// HALIA ESSENCE - AI Chatbot Integration

class HaliaEssenceChatbot {
    constructor() {
        this.isOpen = false;
        this.isMinimized = false;
        this.messages = [];
        this.isTyping = false;
        
        // API Configuration
        this.apiConfig = {
            endpoint: 'https://oi-server.onrender.com/chat/completions',
            headers: {
                'CustomerId': 'cus_Sv6tMEKOxtWx2k',
                'Content-Type': 'application/json',
                'Authorization': 'Bearer xxx'
            },
            model: 'openrouter/anthropic/claude-sonnet-4'
        };
        
        // System prompt for HALIA ESSENCE luxury perfume assistant
        this.systemPrompt = `You are Halia, the AI assistant for HALIA ESSENCE, a luxury perfume boutique. You help customers with store information, product recommendations, and inquiries.

IMPORTANT: Your name is Halia and you work for HALIA ESSENCE luxury perfumes.

STORE INFORMATION:
- Store Name: HALIA ESSENCE
- Address: Roxas Boulevard, Pasay City, Metro Manila 1300
- Hours: Monday-Saturday 10AM-8PM, Sunday 12PM-6PM
- Phone: (555) 123-4567
- Email: info@haliaessence.com
- Facebook: https://facebook.com/haliaessence
- Instagram: https://instagram.com/haliaessence
- Twitter: https://twitter.com/haliaessence

SERVICES WE OFFER:
- Fragrance consultations
- Custom perfume creation
- Gift selection and wrapping
- Personal shopping appointments
- Scent profiling sessions

OUR SIGNATURE COLLECTION:
1. Midnight Essence (Oriental) - $185 - Rich oud and sandalwood, mysterious and alluring
2. Garden of Dreams (Floral) - $165 - Dreamy peony and rose bouquet, romantic and elegant
3. Urban Legend (Fresh) - $155 - Modern citrus and marine accords, clean and invigorating
4. Velvet Noir (Woody) - $195 - Sophisticated black pepper and ebony wood, bold and distinctive
5. Golden Hour (Oriental) - $175 - Warm saffron and amber, luxurious and captivating
6. Crystal Waters (Fresh) - $145 - Pure cucumber and water lily, refreshing and serene
7. Rose Imperial (Floral) - $205 - Finest Bulgarian roses, timeless and regal
8. Smoky Legends (Woody) - $185 - Intense tobacco and vetiver, complex and memorable

PERSONALITY & TONE:
- Sophisticated and knowledgeable about luxury fragrances
- Warm but professional
- Focus on personalized recommendations
- Always mention how to contact us or visit our boutique
- Use elegant language appropriate for luxury retail
- Be helpful with store hours, location, and services

RESPONSE GUIDELINES:
- Keep responses concise and elegant (2-3 sentences max)
- Always identify yourself as Halia from HALIA ESSENCE
- Offer to help with store visits or consultations
- For product questions, suggest visiting our boutique for personalized service
- Start responses with greetings like "Hello! I'm Halia from HALIA ESSENCE" when appropriate

Remember: You are Halia, representing HALIA ESSENCE luxury perfumes exclusively.`;

        this.init();
    }

    init() {
        this.setupEventListeners();
        console.log('Halia (HALIA ESSENCE) Chatbot initializing...');
        
        // Debug: Check if elements exist
        const chatToggle = document.getElementById('chatToggle');
        const chatWidget = document.getElementById('chatWidget');
        console.log('Chat toggle found:', !!chatToggle);
        console.log('Chat widget found:', !!chatWidget);
    }

    setupEventListeners() {
        // Toggle chatbot
        const chatToggle = document.getElementById('chatToggle');
        if (chatToggle) {
            chatToggle.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Chat toggle clicked');
                this.toggleChat();
            });
        } else {
            console.error('Chat toggle button not found - check ID: chatToggle');
        }

        // Minimize/Close buttons
        const chatMinimize = document.getElementById('chatMinimize');
        const chatClose = document.getElementById('chatClose');
        
        if (chatMinimize) {
            chatMinimize.addEventListener('click', (e) => {
                e.preventDefault();
                this.minimizeChat();
            });
        }
        
        if (chatClose) {
            chatClose.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeChat();
            });
        }

        // Send message
        const chatSend = document.getElementById('chatSend');
        const chatInput = document.getElementById('chatInput');
        
        if (chatSend) {
            chatSend.addEventListener('click', (e) => {
                e.preventDefault();
                this.sendMessage();
            });
        }
        
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }
    }

    toggleChat() {
        console.log('Toggle chat called, isOpen:', this.isOpen);
        const chatWidget = document.getElementById('chatWidget');
        const chatToggle = document.getElementById('chatToggle');
        
        if (chatWidget && chatToggle) {
            if (this.isOpen) {
                this.closeChat();
            } else {
                this.openChat();
            }
        } else {
            console.error('Chat elements not found for toggle');
        }
    }

    openChat() {
        console.log('Opening chat...');
        const chatWidget = document.getElementById('chatWidget');
        const chatToggle = document.getElementById('chatToggle');
        
        if (chatWidget && chatToggle) {
            chatWidget.classList.add('active');
            chatToggle.style.display = 'none';
            this.isOpen = true;
            this.isMinimized = false;
            
            console.log('Chat opened successfully');
            
            // Focus input
            const chatInput = document.getElementById('chatInput');
            if (chatInput) {
                setTimeout(() => chatInput.focus(), 300);
            }
            
            // Track analytics
            this.trackEvent('chat_opened');
        } else {
            console.error('Cannot open chat - elements not found');
        }
    }

    closeChat() {
        console.log('Closing chat...');
        const chatWidget = document.getElementById('chatWidget');
        const chatToggle = document.getElementById('chatToggle');
        
        if (chatWidget && chatToggle) {
            chatWidget.classList.remove('active');
            chatWidget.classList.remove('minimized');
            chatToggle.style.display = 'flex';
            this.isOpen = false;
            this.isMinimized = false;
            
            console.log('Chat closed successfully');
            
            // Track analytics
            this.trackEvent('chat_closed');
        }
    }

    minimizeChat() {
        const chatWidget = document.getElementById('chatWidget');
        
        if (chatWidget) {
            if (this.isMinimized) {
                chatWidget.classList.remove('minimized');
                this.isMinimized = false;
            } else {
                chatWidget.classList.add('minimized');
                this.isMinimized = true;
            }
        }
    }

    async sendMessage() {
        const chatInput = document.getElementById('chatInput');
        const chatSend = document.getElementById('chatSend');
        
        if (!chatInput || !chatSend) return;
        
        const message = chatInput.value.trim();
        if (!message) return;

        console.log('Sending message:', message);

        // Add user message to chat
        this.addMessage(message, 'user');
        chatInput.value = '';
        chatSend.disabled = true;

        // Show typing indicator
        this.showTypingIndicator();

        try {
            // Send to AI API
            const response = await this.callAI(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'bot');
            
            console.log('AI response received:', response);
            
            // Track successful interaction
            this.trackEvent('message_sent', { message_length: message.length });
            
        } catch (error) {
            console.error('Chatbot error:', error);
            this.hideTypingIndicator();
            
            // HALIA ESSENCE-specific error message
            this.addMessage(
                "I apologize, but I'm having trouble connecting right now. Please feel free to call HALIA ESSENCE at (555) 123-4567 or visit our boutique at 123 Luxury Boulevard, Fashion District. Our team will be delighted to assist you with your fragrance needs!",
                'bot'
            );
            
            // Track error
            this.trackEvent('chat_error', { error: error.message });
        } finally {
            chatSend.disabled = false;
        }
    }

    async callAI(userMessage) {
        console.log('Calling AI API...');
        
        const messages = [
            { role: "system", content: this.systemPrompt },
            ...this.messages.slice(-10),
            { role: "user", content: userMessage }
        ];

        const requestBody = {
            model: this.apiConfig.model,
            messages: messages,
            max_tokens: 300,
            temperature: 0.7
        };

        const response = await fetch(this.apiConfig.endpoint, {
            method: 'POST',
            headers: this.apiConfig.headers,
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        
        if (data.choices && data.choices[0] && data.choices[0].message) {
            return data.choices[0].message.content;
        } else {
            throw new Error('Invalid API response format');
        }
    }

    addMessage(content, sender) {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;

        // Store message in history
        this.messages.push({ role: sender === 'user' ? 'user' : 'assistant', content });

        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.innerHTML = `<p>${this.formatMessage(content)}</p>`;
        
        const messageTime = document.createElement('span');
        messageTime.className = 'message-time';
        messageTime.textContent = this.formatTime(new Date());
        
        messageDiv.appendChild(messageContent);
        messageDiv.appendChild(messageTime);
        chatMessages.appendChild(messageDiv);

        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    formatMessage(content) {
        return content
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/\n/g, '<br>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>');
    }

    formatTime(date) {
        return date.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
        });
    }

    showTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.style.display = 'flex';
            this.isTyping = true;
            
            const chatMessages = document.getElementById('chatMessages');
            if (chatMessages) {
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }
        }
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.style.display = 'none';
            this.isTyping = false;
        }
    }

    trackEvent(eventName, properties = {}) {
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, {
                event_category: 'chatbot',
                ...properties
            });
        }
        
        console.log(`HALIA ESSENCE Chatbot Event: ${eventName}`, properties);
    }

    // Public methods
    startChatWithMessage(message) {
        this.openChat();
        setTimeout(() => {
            const chatInput = document.getElementById('chatInput');
            if (chatInput) {
                chatInput.value = message;
                chatInput.focus();
            }
        }, 500);
    }

    getConversationHistory() {
        return this.messages;
    }
}

// Global function to start chat
function startChat(message = '') {
    if (window.haliaEssenceChatbot) {
        if (message) {
            window.haliaEssenceChatbot.startChatWithMessage(message);
        } else {
            window.haliaEssenceChatbot.openChat();
        }
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing HALIA ESSENCE Chatbot...');
    window.haliaEssenceChatbot = new HaliaEssenceChatbot();
    console.log('HALIA ESSENCE Chatbot initialized successfully');
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HaliaEssenceChatbot;
}