// ========================================
// FlavorFind - Premium Recipe Discovery
// Enhanced JavaScript with Modern Features
// ========================================

// API Key loaded from config.js (gitignored)
const API_KEY = typeof CONFIG !== 'undefined' ? CONFIG.API_KEY : '';
const BASE_URL = 'https://api.spoonacular.com/recipes';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');
const skeletonLoader = document.getElementById('skeletonLoader');
const resultsTitle = document.getElementById('resultsTitle');
const resultsCount = document.getElementById('resultsCount');
const categoryFilters = document.getElementById('categoryFilters');
const themeToggle = document.getElementById('themeToggle');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const loadMoreContainer = document.getElementById('loadMoreContainer');
const recipeModal = document.getElementById('recipeModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const particlesContainer = document.getElementById('particles');
const resultsSection = document.querySelector('.results-section');

// State
let currentOffset = 0;
let currentQuery = '';
let currentCategory = '';
let currentCuisine = '';
let isLoading = false;

// ========================================
// Initialize App
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    createParticles();
    loadTrendingRecipes();
    setupEventListeners();
});

// ========================================
// Event Listeners
// ========================================
function setupEventListeners() {
    // Search
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // Category Filters
    categoryFilters.addEventListener('click', handleCategoryClick);

    // Theme Toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Load More
    loadMoreBtn.addEventListener('click', loadMoreRecipes);

    // Modal
    modalClose.addEventListener('click', closeModal);
    recipeModal.addEventListener('click', (e) => {
        if (e.target === recipeModal) closeModal();
    });

    // Escape key closes modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

// ========================================
// Smooth Scroll to Results
// ========================================
function scrollToResults() {
    if (resultsSection) {
        const headerOffset = 100;
        const elementPosition = resultsSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// ========================================
// Theme Management
// ========================================
function initTheme() {
    const savedTheme = localStorage.getItem('flavorfind-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('flavorfind-theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

// ========================================
// Particles Background
// ========================================
function createParticles() {
    const colors = ['#FF6B35', '#2EC4B6', '#F7C59F'];

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.width = `${3 + Math.random() * 4}px`;
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }
}

// ========================================
// Search & Filtering
// ========================================
function handleSearch() {
    const query = searchInput.value.trim();
    if (!query) return;

    currentQuery = query;
    currentOffset = 0;

    // Detect cuisine from query for better results
    currentCuisine = detectCuisine(query);

    searchRecipes(query, currentCategory);
}

// Detect cuisine type from search query for global dish support
function detectCuisine(query) {
    const lowerQuery = query.toLowerCase();

    // Indian dishes
    const indianDishes = ['chole', 'bhature', 'biryani', 'tikka', 'masala', 'paneer', 'dal', 'dosa', 'idli',
        'samosa', 'pakora', 'naan', 'roti', 'paratha', 'korma', 'vindaloo', 'butter chicken', 'palak',
        'aloo', 'gobi', 'rajma', 'pulao', 'kheer', 'gulab jamun', 'jalebi', 'lassi', 'chana', 'puri',
        'halwa', 'rasam', 'uttapam', 'vada', 'pav bhaji', 'tandoori', 'kebab', 'seekh'];

    // Chinese dishes
    const chineseDishes = ['chow mein', 'fried rice', 'dim sum', 'dumpling', 'wonton', 'kung pao',
        'sweet and sour', 'spring roll', 'mapo tofu', 'peking duck', 'hot pot', 'szechuan', 'lo mein',
        'egg roll', 'general tso', 'orange chicken', 'mongolian', 'chopsuey'];

    // Mexican dishes
    const mexicanDishes = ['taco', 'burrito', 'enchilada', 'quesadilla', 'nachos', 'guacamole',
        'salsa', 'fajita', 'churros', 'tamale', 'tostada', 'chimichanga', 'carnitas', 'pozole'];

    // Italian dishes
    const italianDishes = ['pasta', 'pizza', 'lasagna', 'risotto', 'gnocchi', 'carbonara',
        'bolognese', 'pesto', 'bruschetta', 'tiramisu', 'gelato', 'ravioli', 'fettuccine',
        'spaghetti', 'margherita', 'calzone', 'antipasto', 'minestrone'];

    // Japanese dishes
    const japaneseDishes = ['sushi', 'ramen', 'tempura', 'teriyaki', 'miso', 'udon', 'sashimi',
        'onigiri', 'okonomiyaki', 'takoyaki', 'matcha', 'mochi', 'katsu', 'gyoza', 'edamame'];

    // Thai dishes
    const thaiDishes = ['pad thai', 'green curry', 'red curry', 'tom yum', 'satay', 'papaya salad',
        'massaman', 'basil chicken', 'thai iced tea', 'larb', 'som tam'];

    // Middle Eastern dishes
    const middleEasternDishes = ['hummus', 'falafel', 'shawarma', 'kebab', 'baklava', 'tabbouleh',
        'pita', 'baba ganoush', 'fattoush', 'kibbeh', 'dolma', 'tahini'];

    // Korean dishes
    const koreanDishes = ['kimchi', 'bibimbap', 'bulgogi', 'korean bbq', 'japchae', 'tteokbokki',
        'samgyeopsal', 'gimbap', 'sundubu', 'jjigae', 'banchan'];

    // Greek dishes
    const greekDishes = ['gyro', 'souvlaki', 'moussaka', 'tzatziki', 'spanakopita', 'baklava',
        'dolmades', 'greek salad', 'feta', 'pita'];

    // French dishes
    const frenchDishes = ['croissant', 'crepe', 'quiche', 'ratatouille', 'souffle', 'baguette',
        'eclair', 'macaron', 'coq au vin', 'bouillabaisse', 'crème brûlée'];

    if (indianDishes.some(dish => lowerQuery.includes(dish))) return 'indian';
    if (chineseDishes.some(dish => lowerQuery.includes(dish))) return 'chinese';
    if (mexicanDishes.some(dish => lowerQuery.includes(dish))) return 'mexican';
    if (italianDishes.some(dish => lowerQuery.includes(dish))) return 'italian';
    if (japaneseDishes.some(dish => lowerQuery.includes(dish))) return 'japanese';
    if (thaiDishes.some(dish => lowerQuery.includes(dish))) return 'thai';
    if (middleEasternDishes.some(dish => lowerQuery.includes(dish))) return 'middle eastern';
    if (koreanDishes.some(dish => lowerQuery.includes(dish))) return 'korean';
    if (greekDishes.some(dish => lowerQuery.includes(dish))) return 'greek';
    if (frenchDishes.some(dish => lowerQuery.includes(dish))) return 'french';

    return '';
}

function handleCategoryClick(e) {
    const chip = e.target.closest('.category-chip');
    if (!chip) return;

    // Update active state
    document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');

    currentCategory = chip.dataset.category;
    currentOffset = 0;

    if (currentQuery) {
        searchRecipes(currentQuery, currentCategory);
    } else {
        loadTrendingRecipes();
    }

    // Scroll to results
    setTimeout(scrollToResults, 300);
}

// ========================================
// API Calls - Enhanced for Global Cuisine
// ========================================
async function loadTrendingRecipes() {
    showLoading();
    resultsTitle.textContent = 'Trending Recipes';

    try {
        const dietParam = currentCategory === 'vegetarian' ? '&diet=vegetarian' : '';
        const typeParam = currentCategory && currentCategory !== 'vegetarian' && currentCategory !== 'quick'
            ? `&type=${currentCategory}`
            : '';
        const timeParam = currentCategory === 'quick' ? '&maxReadyTime=30' : '';

        const response = await fetch(
            `${BASE_URL}/random?apiKey=${API_KEY}&number=12${dietParam}${typeParam}${timeParam}`
        );

        if (!response.ok) throw new Error('Failed to fetch recipes');

        const data = await response.json();
        displayRecipes(data.recipes, false);
        resultsCount.textContent = `${data.recipes.length} recipes found`;
    } catch (error) {
        console.error('Error:', error);
        showError(error.message);
    }
}

async function searchRecipes(query, category = '') {
    if (isLoading) return;
    isLoading = true;
    showLoading();

    // Scroll to results section
    setTimeout(scrollToResults, 300);

    resultsTitle.textContent = `Results for "${query}"`;

    try {
        // Enhanced API parameters for global coverage
        let params = `&query=${encodeURIComponent(query)}&number=12&offset=${currentOffset}&addRecipeInformation=true&fillIngredients=true&instructionsRequired=false`;

        // Add cuisine parameter for better results of international dishes
        if (currentCuisine) {
            params += `&cuisine=${encodeURIComponent(currentCuisine)}`;
        }

        // Category filters
        if (category === 'vegetarian') {
            params += '&diet=vegetarian';
        } else if (category === 'quick') {
            params += '&maxReadyTime=30';
        } else if (category) {
            params += `&type=${category}`;
        }

        const response = await fetch(`${BASE_URL}/complexSearch?apiKey=${API_KEY}${params}`);

        if (!response.ok) throw new Error('Failed to fetch recipes');

        const data = await response.json();

        // If no results found with cuisine filter, try without it
        if (data.results.length === 0 && currentCuisine) {
            const fallbackParams = `&query=${encodeURIComponent(query)}&number=12&offset=${currentOffset}&addRecipeInformation=true`;
            const fallbackResponse = await fetch(`${BASE_URL}/complexSearch?apiKey=${API_KEY}${fallbackParams}`);

            if (fallbackResponse.ok) {
                const fallbackData = await fallbackResponse.json();
                displayRecipes(fallbackData.results, currentOffset > 0);
                resultsCount.textContent = `${fallbackData.totalResults} recipes found`;

                if (fallbackData.totalResults > currentOffset + 12) {
                    loadMoreContainer.style.display = 'block';
                } else {
                    loadMoreContainer.style.display = 'none';
                }
                return;
            }
        }

        displayRecipes(data.results, currentOffset > 0);
        resultsCount.textContent = `${data.totalResults} recipes found`;

        // Show/hide load more button
        if (data.totalResults > currentOffset + 12) {
            loadMoreContainer.style.display = 'block';
        } else {
            loadMoreContainer.style.display = 'none';
        }
    } catch (error) {
        console.error('Error:', error);
        showError(error.message);
    } finally {
        isLoading = false;
    }
}

async function loadMoreRecipes() {
    currentOffset += 12;
    await searchRecipes(currentQuery, currentCategory);
}

// ========================================
// Display Functions
// ========================================
function showLoading() {
    skeletonLoader.style.display = 'grid';
    if (currentOffset === 0) {
        resultsDiv.innerHTML = '';
    }
}

function hideLoading() {
    skeletonLoader.style.display = 'none';
}

function displayRecipes(recipes, append = false) {
    hideLoading();

    if (!recipes || recipes.length === 0) {
        if (!append) {
            resultsDiv.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <h3>No recipes found</h3>
                    <p>Try a different search term or category</p>
                </div>
            `;
        }
        loadMoreContainer.style.display = 'none';
        return;
    }

    const fragment = document.createDocumentFragment();

    recipes.forEach((recipe, index) => {
        const card = createRecipeCard(recipe, index);
        fragment.appendChild(card);
    });

    if (append) {
        resultsDiv.appendChild(fragment);
    } else {
        resultsDiv.innerHTML = '';
        resultsDiv.appendChild(fragment);
    }
}

function createRecipeCard(recipe, index) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.style.animationDelay = `${index * 0.08}s`;

    const cookTime = recipe.readyInMinutes || 'N/A';
    const servings = recipe.servings || 'N/A';
    const healthScore = recipe.healthScore ? Math.round(recipe.healthScore / 10) : null;

    // Get cuisine tags if available
    const cuisines = recipe.cuisines && recipe.cuisines.length > 0
        ? recipe.cuisines.slice(0, 2).join(', ')
        : '';

    card.innerHTML = `
        <div class="card-image">
            <img src="${recipe.image || 'https://via.placeholder.com/400x300?text=No+Image'}" alt="${recipe.title}" loading="lazy">
            <div class="card-overlay"></div>
            ${healthScore ? `
                <div class="card-badge">
                    <i class="fas fa-heart"></i>
                    ${healthScore}/10
                </div>
            ` : ''}
            ${cuisines ? `
                <div class="card-cuisine">
                    <i class="fas fa-globe"></i>
                    ${cuisines}
                </div>
            ` : ''}
        </div>
        <div class="card-content">
            <h3>${recipe.title}</h3>
            <div class="card-meta">
                <span><i class="fas fa-clock"></i> ${cookTime} min</span>
                <span><i class="fas fa-utensils"></i> ${servings} servings</span>
            </div>
            <a href="recipe.html?id=${recipe.id}" class="view-btn">
                View Recipe <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `;

    // Add click handler for quick preview modal
    card.querySelector('.card-image').addEventListener('click', () => {
        openRecipeModal(recipe);
    });

    return card;
}

// ========================================
// Share Functions
// ========================================
function shareRecipe(recipeId, title) {
    const recipeUrl = `${window.location.origin}${window.location.pathname.replace('index.html', '')}recipe.html?id=${recipeId}`;

    if (navigator.share) {
        navigator.share({
            title: title,
            text: `Check out this recipe: ${title}`,
            url: recipeUrl
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(recipeUrl).then(() => {
            showToast('Recipe link copied to clipboard!');
        }).catch(() => {
            showToast('Unable to copy link');
        });
    }
}

function showToast(message) {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => toast.classList.add('show'), 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ========================================
// Modal Functions
// ========================================
function openRecipeModal(recipe) {
    const healthScore = recipe.healthScore ? Math.round(recipe.healthScore / 10) : null;
    const cuisines = recipe.cuisines && recipe.cuisines.length > 0
        ? recipe.cuisines.join(', ')
        : 'Various';
    const diets = recipe.diets && recipe.diets.length > 0
        ? recipe.diets.join(', ')
        : '';

    modalBody.innerHTML = `
        <div style="position: relative;">
            <img src="${recipe.image || 'https://via.placeholder.com/800x400?text=No+Image'}" 
                 alt="${recipe.title}" 
                 style="width: 100%; height: 300px; object-fit: cover; border-radius: var(--radius-lg) var(--radius-lg) 0 0;">
        </div>
        <div style="padding: 2rem;">
            <h2 style="font-size: 1.75rem; margin-bottom: 1rem; color: var(--text-primary);">${recipe.title}</h2>
            
            <div style="display: flex; gap: 1.5rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
                <span style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-secondary);">
                    <i class="fas fa-clock" style="color: var(--primary);"></i>
                    ${recipe.readyInMinutes || 'N/A'} minutes
                </span>
                <span style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-secondary);">
                    <i class="fas fa-utensils" style="color: var(--primary);"></i>
                    ${recipe.servings || 'N/A'} servings
                </span>
                <span style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-secondary);">
                    <i class="fas fa-globe" style="color: var(--primary);"></i>
                    ${cuisines}
                </span>
                ${healthScore ? `
                    <span style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-secondary);">
                        <i class="fas fa-heart" style="color: var(--primary);"></i>
                        Health Score: ${healthScore}/10
                    </span>
                ` : ''}
            </div>
            
            ${diets ? `
                <div style="margin-bottom: 1.5rem;">
                    <span style="background: var(--bg-tertiary); padding: 0.5rem 1rem; border-radius: var(--radius-sm); color: var(--text-secondary); font-size: 0.9rem;">
                        <i class="fas fa-leaf" style="color: var(--accent);"></i> ${diets}
                    </span>
                </div>
            ` : ''}
            
            ${recipe.summary ? `
                <div style="color: var(--text-secondary); line-height: 1.7; margin-bottom: 1.5rem;">
                    ${recipe.summary.replace(/<[^>]*>/g, '').substring(0, 400)}...
                </div>
            ` : ''}
            
            <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                <a href="recipe.html?id=${recipe.id}" 
                   style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 1rem 2rem; background: var(--gradient-primary); color: white; text-decoration: none; border-radius: var(--radius-lg); font-weight: 600; transition: all 0.3s ease;">
                    <i class="fas fa-book-open"></i> View Full Recipe
                </a>
                <button onclick="shareRecipe(${recipe.id}, '${recipe.title.replace(/'/g, "\\'")}')"
                   style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 1rem 1.5rem; background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: var(--radius-lg); font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
                    <i class="fas fa-share-alt"></i> Share
                </button>
            </div>
        </div>
    `;

    recipeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    recipeModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ========================================
// Error Handling
// ========================================
function showError(message) {
    hideLoading();
    resultsDiv.innerHTML = `
        <div class="error-card">
            <i class="fas fa-exclamation-circle"></i>
            <h3>Oops! Something went wrong</h3>
            <p>${message || 'Please check your connection and try again.'}</p>
        </div>
    `;
    loadMoreContainer.style.display = 'none';
}
