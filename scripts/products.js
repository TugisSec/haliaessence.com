// HALIA ESSENCE - Product Data and Management

// Product Data
const products = [
    {
        id: 1,
        name: "Midnight Essence",
        category: "oriental",
        price: "₱499",
        image: "images/products.png",
        notes: "Top: Bergamot, Pink Pepper | Heart: Rose, Jasmine | Base: Oud, Sandalwood",
        description: "A captivating oriental fragrance that embodies the mystery and allure of midnight. Rich oud and sandalwood create a lasting impression of sophistication and elegance."
    },
    {
        id: 2,
        name: "Garden of Dreams",
        category: "floral",
        price: "₱499",
        image: "images/products.png",
        notes: "Top: Peony, Lily of the Valley | Heart: Rose Petals, Magnolia | Base: White Musk, Cedar",
        description: "A dreamy floral bouquet that captures the essence of a blooming garden at dawn. Delicate yet complex, perfect for the romantic at heart."
    },
    {
        id: 3,
        name: "Urban Legend",
        category: "fresh",
        price: "₱499",
        image: "images/products.png",
        notes: "Top: Grapefruit, Mint | Heart: Sea Salt, Juniper | Base: Ambergris, Driftwood",
        description: "A modern fresh fragrance inspired by city life and ocean breezes. Clean and invigorating with an unexpected depth that evolves throughout the day."
    },
    {
        id: 4,
        name: "Velvet Noir",
        category: "woody",
        price: "₱499",
        image: "images/products.png",
        notes: "Top: Black Pepper, Cardamom | Heart: Violet, Iris | Base: Black Vanilla, Ebony Wood",
        description: "A sophisticated woody fragrance with a dark, mysterious character. The interplay of spices and precious woods creates an unforgettable signature scent."
    },
    {
        id: 5,
        name: "Golden Hour",
        category: "oriental",
        price: "₱499",
        image: "images/products.png",
        notes: "Top: Saffron, Orange Blossom | Heart: Turkish Rose, Cinnamon | Base: Amber, Vanilla",
        description: "Inspired by the magical golden hour, this warm oriental fragrance captures the beauty of sunset with rich amber and precious saffron."
    },
    {
        id: 6,
        name: "Crystal Waters",
        category: "fresh",
        price: "₱499",
        image: "images/products.png",
        notes: "Top: Cucumber, Water Lily | Heart: Marine Accord, Green Leaves | Base: Transparent Musk, Crystalline",
        description: "A pure, crystalline fragrance that evokes pristine waters and morning dew. Light and refreshing with an ethereal quality that feels effortlessly elegant."
    },
    {
        id: 7,
        name: "Rose Imperial",
        category: "floral",
        price: "₱499",
        image: "images/products.png",
        notes: "Top: Damask Rose, Pink Pepper | Heart: Bulgarian Rose, Peony | Base: Sandalwood, Musk",
        description: "The crown jewel of our floral collection, featuring the finest Bulgarian roses. A regal and timeless fragrance that embodies pure luxury and femininity."
    },
    {
        id: 8,
        name: "Smoky Legends",
        category: "woody",
        price: "₱499",
        image: "images/products.png",
        notes: "Top: Incense, Black Tea | Heart: Tobacco Leaves, Leather | Base: Patchouli, Vetiver",
        description: "An intense woody fragrance with smoky, mysterious depths. Perfect for those who appreciate bold, distinctive scents that leave a lasting impression."
    }
];

// Product rendering and filtering functions
class ProductManager {
    constructor() {
        this.allProducts = products;
        this.filteredProducts = products;
        this.currentFilter = 'all';
        
        // WAIT for DOM to be ready before initializing
        this.waitForDOM();
    }

    waitForDOM() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            // DOM is already ready
            setTimeout(() => this.init(), 10);
        }
    }

    init() {
        console.log('ProductManager initializing...');
        console.log('Products to render:', this.filteredProducts.length);
        
        // Check if product grid exists
        const productGrid = document.getElementById('productGrid');
        console.log('Product grid found:', !!productGrid);
        
        if (productGrid) {
            this.renderProducts();
            this.setupEventListeners();
            console.log('ProductManager initialized successfully');
        } else {
            console.error('Product grid not found, retrying...');
            setTimeout(() => this.init(), 100);
        }
    }

    renderProducts() {
        const productGrid = document.getElementById('productGrid');
        if (!productGrid) {
            console.error('Product grid not found during render');
            return;
        }

        console.log('Rendering', this.filteredProducts.length, 'products...');
        
        // Clear existing products
        productGrid.innerHTML = '';

        // Create and append product cards
        this.filteredProducts.forEach((product, index) => {
            const productCard = this.createProductCard(product, index);
            productGrid.appendChild(productCard);
            console.log('Added product:', product.name);
        });

        // Add animation delay for staggered effect
        const cards = productGrid.querySelectorAll('.product-card');
        console.log('Product cards created:', cards.length);
        
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('fade-in');
        });
        
        console.log('Products rendered successfully');
    }

    createProductCard(product, index) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.category = product.category;
        card.dataset.productId = product.id;
        
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" onerror="console.log('Image failed to load: ${product.image}')">
            </div>
            <div class="product-info">
                <div class="product-category">${this.formatCategory(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${product.price}</div>
                <div class="product-notes">${this.truncateNotes(product.notes)}</div>
            </div>
        `;

        // Add click event for modal
        card.addEventListener('click', () => {
            console.log('Product clicked:', product.name);
            this.openProductModal(product);
        });

        return card;
    }

    formatCategory(category) {
        return category.charAt(0).toUpperCase() + category.slice(1);
    }

    truncateNotes(notes) {
        const topNotes = notes.split('|')[0].trim();
        return topNotes.length > 40 ? topNotes.substring(0, 37) + '...' : topNotes;
    }

    filterProducts(category) {
        console.log('Filtering products by category:', category);
        this.currentFilter = category;
        
        if (category === 'all') {
            this.filteredProducts = this.allProducts;
        } else {
            this.filteredProducts = this.allProducts.filter(product => 
                product.category === category
            );
        }

        this.renderProducts();
        this.updateFilterButtons();
    }

    updateFilterButtons() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === this.currentFilter) {
                btn.classList.add('active');
            }
        });
    }

    setupEventListeners() {
        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        console.log('Filter buttons found:', filterButtons.length);
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                console.log('Filter clicked:', category);
                this.filterProducts(category);
            });
        });
    }

    openProductModal(product) {
        const modal = document.getElementById('productModal');
        const modalImage = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        const modalCategory = document.getElementById('modalCategory');
        const modalPrice = document.getElementById('modalPrice');
        const modalNotes = document.getElementById('modalNotes');
        const modalDescription = document.getElementById('modalDescription');

        if (modal && modalImage && modalTitle && modalCategory && modalPrice && modalNotes && modalDescription) {
            modalImage.src = product.image;
            modalImage.alt = product.name;
            modalTitle.textContent = product.name;
            modalCategory.textContent = this.formatCategory(product.category);
            modalPrice.textContent = product.price;
            modalNotes.innerHTML = `<strong>Fragrance Notes:</strong><br>${product.notes}`;
            modalDescription.textContent = product.description;

            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';

            console.log('Modal opened for:', product.name);
        }
    }

    closeProductModal() {
        const modal = document.getElementById('productModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
            console.log('Modal closed');
        }
    }

    getProductById(id) {
        return this.allProducts.find(product => product.id === parseInt(id));
    }

    getProductsByCategory(category) {
        return this.allProducts.filter(product => product.category === category);
    }

    searchProducts(query) {
        const searchTerm = query.toLowerCase();
        return this.allProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.notes.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }

    getRandomProducts(count = 3) {
        const shuffled = [...this.allProducts].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }
}

// ENHANCED INITIALIZATION - Multiple Attempts
function initializeProducts() {
    console.log('Initializing products...');
    
    // Check if product grid exists
    const productGrid = document.getElementById('productGrid');
    if (productGrid) {
        console.log('Product grid found, creating ProductManager');
        window.productManager = new ProductManager();
        return true;
    } else {
        console.log('Product grid not found yet');
        return false;
    }
}

// Try multiple initialization methods
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded');
    
    if (!initializeProducts()) {
        // If first attempt failed, try again after delay
        setTimeout(() => {
            console.log('Retrying product initialization...');
            initializeProducts();
        }, 100);
    }

    // Modal close functionality
    const modal = document.getElementById('productModal');
    const modalClose = document.getElementById('modalClose');

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            if (window.productManager) {
                window.productManager.closeProductModal();
            }
        });
    }

    if (modal) {
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal && window.productManager) {
                window.productManager.closeProductModal();
            }
        });

        // Close modal with escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'block' && window.productManager) {
                window.productManager.closeProductModal();
            }
        });
    }
});

// Backup initialization on window load
window.addEventListener('load', function() {
    console.log('Window loaded');
    if (!window.productManager) {
        console.log('Backup product initialization...');
        initializeProducts();
    }
});

// Force products to show after page is fully loaded
setTimeout(() => {
    console.log('Force render products after timeout');
    if (window.productManager) {
        window.productManager.renderProducts();
    } else {
        initializeProducts();
    }
}, 500);

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ProductManager, products };
}
