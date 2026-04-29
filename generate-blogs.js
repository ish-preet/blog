const fs = require('fs');
const categories = ['Travel', 'Nature', 'Technology', 'Food', 'Lifestyle', 'Adventure', 'Photography', 'Business'];
const mockTitles = ["Exploring the Hidden Gems", "The Rise of Artificial Intelligence", "Minimalist Living for Beginners", "Top 10 Street Foods", "A Guide to Landscape Photography", "Startups to Watch in 2026", "Into the Wild Adventure", "Ultimate Travel Itinerary", "Nature's Best Kept Secrets", "Mastering Modern Development"];

const mockDescriptions = [
    "Discover the most incredible and untouched places on the earth. This guide takes you through paths less traveled to find genuine adventure.",
    "Technology is moving at a breakneck pace. Here is what you need to know about the latest advancements and what the future holds.",
    "Learn how simplifying your life can bring more joy, focus, and productivity to your everyday routine with these simple steps.",
    "A journey through flavors and spices. We review some of the most vibrant culinary experiences around the globe.",
    "Capturing light and emotion is an art. Read our top tips for elevating your photography game to the next level."
];

for (let i = 1; i <= 40; i++) {
    const cat = categories[i % categories.length];
    const title = mockTitles[i % mockTitles.length] + ` - Vol ${i}`;
    const description = mockDescriptions[i % mockDescriptions.length];
    const prev = i > 1 ? `blog${i-1}.html` : '#';
    const next = i < 40 ? `blog${i+1}.html` : '#';
    const date = new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
    const image = `https://picsum.photos/seed/${i * 42}/1200/600.webp`;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${title} | Premium Blog">
    <title>${title} | WanderLuxe</title>
    <!-- Preload critical fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
    
    <link rel="stylesheet" href="dist/css/style.min.css">
    
    <!-- Critical CSS for Layout -->
    <style>
        :root {
            --bg-color: #ffffff;
            --text-color: #1a1a1a;
            --nav-bg: rgba(255, 255, 255, 0.95);
            --primary: #2563eb;
            --font-heading: 'Playfair Display', serif;
            --font-body: 'Inter', sans-serif;
            --border-radius: 16px;
            --border-color: #e2e8f0;
            --secondary-text: #64748b;
        }
        [data-theme="dark"] {
            --bg-color: #0f172a;
            --text-color: #f1f5f9;
            --nav-bg: rgba(15, 23, 42, 0.95);
            --border-color: #334155;
            --secondary-text: #94a3b8;
        }
        body { font-family: var(--font-body); background-color: var(--bg-color); color: var(--text-color); transition: background-color 0.3s; margin:0;}
        header { position: fixed; top: 0; width: 100%; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; z-index: 1000; background: var(--nav-bg); backdrop-filter: blur(10px); }
        .logo { font-family: var(--font-heading); font-size: 1.5rem; font-weight: 700; color: var(--text-color); text-decoration: none; }
        .mobile-menu-btn { display: block; border: none; background: none; font-size: 1.5rem; color: var(--text-color); cursor: pointer; }
        nav { display: none; }
        @media (min-width: 768px) {
            .mobile-menu-btn { display: none; }
            nav { display: flex; gap: 2rem; }
            nav a { color: var(--text-color); text-decoration: none; font-weight: 600; font-size: 0.95rem; }
        }
    </style>
</head>
<body>
    <header>
        <a href="index.html" class="logo">WanderLuxe.</a>
        <button class="mobile-menu-btn" aria-label="Menu" id="mobile-menu-btn">☰</button>
        <nav id="nav-links">
            <a href="index.html">Home</a>
            <a href="blogs.html">Blog</a>
            <a href="index.html#contact">Contact</a>
            <button id="theme-toggle" aria-label="Toggle Dark Mode">🌙</button>
        </nav>
    </header>

    <main class="container blog-detail-page" style="margin-top: 100px;">
        <a href="blogs.html" class="back-btn">← Back to all blogs</a>
        <h1 class="blog-detail-title">${title}</h1>
        <div class="blog-meta">
            <span class="author">By Jane Doe</span> &bull; 
            <span class="date">${date}</span> &bull;
            <span class="card-tag">${cat}</span>
        </div>
        
        <p class="blog-lead" style="font-size: 1.25rem; color: var(--secondary-text); margin-bottom: 2rem; max-width: 800px; margin-left: auto; margin-right: auto; line-height: 1.6;">${description}</p>
        
        <img src="${image}" alt="${title}" class="detail-img">
        
        <div class="blog-content">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            
            <p>Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam.</p>
            
            <p>Maecenas fermentum consequat mi. Donec fermentum. Pellentesque malesuada nulla a mi. Duis sapien sem, aliquet nec, commodo eget, consequat quis, neque. Aliquam faucibus, elit ut dictum aliquet, felis nisl adipiscing sapien, sed malesuada diam lacus eget erat. Cras mollis scelerisque nunc. Nullam arcu. Aliquam consequat. Curabitur augue lorem, dapibus quis, laoreet et, pretium ac, nisi. Aenean magna nisl, mollis quis, molestie eu, feugiat in, nisi.</p>
            
            <p>Aenean ut orci vel massa suscipit pulvinar. Nulla sollicitudin. Fusce varius, ligula non tempus aliquam, nunc turpis ullamcorper nibh, in tempus sapien eros vitae ligula. Pellentesque rhoncus nunc et augue. Integer id felis. Curabitur aliquet pellentesque diam. Integer quis metus vitae elit rhoncus. Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
        </div>

        <div class="detail-tags">
            <strong>Tags:</strong> <span>#${cat.toLowerCase()}</span> <span>#lifestyle</span> <span>#inspiration</span>
        </div>

        <div class="blog-navigation">
            ${i > 1 ? `<a href="${prev}" class="btn">← Previous Blog</a>` : `<span></span>`}
            ${i < 40 ? `<a href="${next}" class="btn">Next Blog →</a>` : `<span></span>`}
        </div>
    </main>

    <footer id="contact">
        <div class="footer-content container">
            <div class="footer-logo">WanderLuxe.</div>
            <div class="socials">
                <a href="#">Twitter</a>
                <a href="#">Instagram</a>
                <a href="#">LinkedIn</a>
            </div>
            <p>&copy; 2026 WanderLuxe. All rights reserved.</p>
        </div>
    </footer>

    <button id="back-to-top" aria-label="Back to top">↑</button>
    <script src="dist/js/script.min.js" defer></script>
</body>
</html>`;
    
    fs.writeFileSync(`blog${i}.html`, html);
}

console.log("Successfully generated all 40 blog detail pages.");
