// Blog Data Generation Algorithm
const categories = ['Travel', 'Nature', 'Technology', 'Food', 'Lifestyle', 'Adventure', 'Photography', 'Business'];

const mockTitles = [
    "Exploring the Hidden Gems", "The Rise of Artificial Intelligence", "Minimalist Living for Beginners",
    "Top 10 Street Foods", "A Guide to Landscape Photography", "Startups to Watch in 2026",
    "Into the Wild Adventure", "Ultimate Travel Itinerary", "Nature's Best Kept Secrets",
    "Mastering Modern Development"
];

const mockDescriptions = [
    "Discover the most incredible and untouched places on the earth. This guide takes you through paths less traveled to find genuine adventure.",
    "Technology is moving at a breakneck pace. Here is what you need to know about the latest advancements and what the future holds.",
    "Learn how simplifying your life can bring more joy, focus, and productivity to your everyday routine with these simple steps.",
    "A journey through flavors and spices. We review some of the most vibrant culinary experiences around the globe.",
    "Capturing light and emotion is an art. Read our top tips for elevating your photography game to the next level."
];

const blogs = [];
// Generate exactly 40 blogs syncing with generate-blogs.js properties
for (let i = 1; i <= 40; i++) {
    const catIndex = i % categories.length;
    const cat = categories[catIndex];
    const title = mockTitles[i % mockTitles.length] + ` - Vol ${i}`;
    
    // Fallback Image handling using .webp modern formats natively for speed
    const picsumUrl = `https://picsum.photos/seed/${i * 42}/600/400.webp`;

    // It's critical the dates match or look real, but as it's mocked dynamically, we'll keep it randomized.
    blogs.push({
        id: i,
        title: title,
        description: mockDescriptions[i % mockDescriptions.length],
        category: cat,
        image: picsumUrl,
        date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}),
        link: `blog${i}.html`
    });
}

// State
let currentItems = 6;
let filteredBlogs = [...blogs];

// DOM Elements
const blogGrid = document.getElementById('blog-grid');
const featuredGrid = document.getElementById('featured-grid');
const searchInput = document.getElementById('search-input');
const categoryBtns = document.querySelectorAll('#category-filters button');
const loadMoreBtn = document.getElementById('load-more');
const themeToggle = document.getElementById('theme-toggle');
const backToTopBtn = document.getElementById('back-to-top');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

// Shared Renderer
function renderBlogsGrid(targetGrid, items) {
    targetGrid.innerHTML = '';
    
    if (items.length === 0) {
        targetGrid.innerHTML = '<p style="text-align:center; grid-column: 1/-1; padding: 3rem;">No articles match your search criteria.</p>';
        return;
    }

    items.forEach((blog, index) => {
        const delay = (index % 6) * 0.1;
        const card = document.createElement('div');
        card.className = 'card';
        card.style.animationDelay = `${delay}s`;
        
        card.innerHTML = `
            <div class="card-img-container">
                <a href="${blog.link}" tabindex="-1" aria-hidden="true">
                    <img data-src="${blog.image}" alt="" class="card-img lazy" src="data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==">
                </a>
            </div>
            <div class="card-content">
                <span class="card-tag">${blog.category}</span>
                <a href="${blog.link}" tabindex="-1" aria-hidden="true" style="text-decoration:none;"><h3 class="card-title">${blog.title}</h3></a>
                <p class="card-description card-desc">${blog.description}</p>
                <div class="card-footer">
                    <span style="font-size: 0.85rem; color: var(--secondary-text)">${blog.date}</span>
                    <a href="${blog.link}" class="read-more" aria-label="Read full article: ${blog.title}">Read More →</a>
                </div>
            </div>
        `;
        targetGrid.appendChild(card);
    });

    initLazyLoading();
}

// Tiny DOM helpers and rAF animation utility (no jQuery required)
function $(sel, ctx = document) { return ctx.querySelector(sel); }
function $$(sel, ctx = document) { return Array.from((ctx || document).querySelectorAll(sel)); }
function on(el, evt, selectorOrHandler, handler) {
    if (typeof selectorOrHandler === 'function') {
        el.addEventListener(evt, selectorOrHandler);
    } else {
        el.addEventListener(evt, function(e) {
            if (e.target.matches(selectorOrHandler)) handler.call(e.target, e);
        });
    }
}

function animate({duration = 400, timing = t => t, draw}) {
    const start = performance.now();
    function frame(time) {
        let timeFraction = (time - start) / duration;
        if (timeFraction > 1) timeFraction = 1;
        const progress = timing(timeFraction);
        draw(progress);
        if (timeFraction < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

function renderCardsList() {
    if (!blogGrid) return;

    const itemsToShow = filteredBlogs.slice(0, currentItems);
    renderBlogsGrid(blogGrid, itemsToShow);

    if (loadMoreBtn) {
        if (currentItems >= filteredBlogs.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
            loadMoreBtn.textContent = `Load More Stories (${filteredBlogs.length - currentItems} articles remaining)`;
        }
    }
}

// Logic for initial page setups
function initializePage() {
    // 1. Featured Homepage layout
    if (featuredGrid) {
        // Just slice the first 3
        renderBlogsGrid(featuredGrid, blogs.slice(0, 3));
    }
    
    // 2. Blog Listing layout
    if (blogGrid) {
        renderCardsList();
    }
}

// Optimization: Intersection Observer for Lazy Loading 
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('.lazy');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    const card = img.closest('.card');
                    if (card && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                        card.style.opacity = 0;
                        card.style.transform = 'translateY(20px)';
                        animate({
                            duration: 480,
                            timing: easeOutCubic,
                            draw: (p) => {
                                card.style.opacity = p;
                                card.style.transform = `translateY(${(1 - p) * 20}px)`;
                            }
                        });
                    }
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '0px 0px 120px 0px', threshold: 0.01 });

        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            const card = img.closest('.card');
            if (card) card.style.opacity = 1;
        });
    }
}

// Search & Filter
function handleFilter() {
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const activeCategoryBtn = document.querySelector('.categories button.active');
    const activeCategory = activeCategoryBtn ? activeCategoryBtn.dataset.cat.toLowerCase() : 'all';
    
    filteredBlogs = blogs.filter(blog => {
        const matchesSearch = blog.title.toLowerCase().includes(searchTerm) || blog.description.toLowerCase().includes(searchTerm);
        const matchesCat = activeCategory === 'all' || blog.category.toLowerCase() === activeCategory;
        return matchesSearch && matchesCat;
    });
    
    currentItems = 6;
    renderCardsList();
}

if (searchInput) {
    searchInput.addEventListener('input', handleFilter);
}

if (categoryBtns) {
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            handleFilter();
        });
    });
}

if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        currentItems += 6;
        renderCardsList();
    });
}

// Mobile menu toggle
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// Dark mode management
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if(themeToggle) themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
    if(themeToggle) themeToggle.textContent = '☀️';
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeToggle.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.textContent = '☀️';
        }
    });
}

// Back to top behavior
let ticking = false;
window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
    if (window.scrollY > 500) {
        if (backToTopBtn) backToTopBtn.classList.add('visible');
    } else {
        if (backToTopBtn) backToTopBtn.classList.remove('visible');
    }
        ticking = false;
    });
}, { passive: true });

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Start
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
} else {
    initializePage();
}
