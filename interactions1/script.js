// Navigation state
let currentPage = 'pg1';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if there's a hash in the URL
    const hash = window.location.hash.substring(1);
    if (hash && ['pg1', 'pg2', 'pg3'].includes(hash)) {
        navigateToPage(hash);
    } else {
        updateActiveButton('pg1');
    }
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function(event) {
        if (event.state && event.state.page) {
            showPage(event.state.page);
        }
    });
    
    // Add initial state to history
    history.replaceState({ page: currentPage }, '', '#' + currentPage);
});

// Main navigation function
function navigateToPage(pageId) {
    // Prevent default link behavior
    event.preventDefault();
    
    if (currentPage === pageId) {
        return; // Already on this page
    }
    
    // Update history
    history.pushState({ page: pageId }, '', '#' + pageId);
    
    // Show the page
    showPage(pageId);
}

// Show page function
function showPage(pageId) {
    // Hide current page
    const currentPageElement = document.getElementById(currentPage);
    if (currentPageElement) {
        currentPageElement.classList.remove('active');
    }
    
    // Show new page
    const newPageElement = document.getElementById(pageId);
    if (newPageElement) {
        newPageElement.classList.add('active');
    }
    
    // Update current page
    currentPage = pageId;
    
    // Update navigation buttons
    updateActiveButton(pageId);
    
    // Log page view (for analytics or debugging)
    console.log('Navigated to:', pageId);
}

// Update active navigation button
function updateActiveButton(pageId) {
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(button => {
        if (button.getAttribute('data-page') === pageId) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    const pages = ['pg1', 'pg2', 'pg3'];
    const currentIndex = pages.indexOf(currentPage);
    
    // Arrow right or down - next page
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        const nextIndex = (currentIndex + 1) % pages.length;
        navigateToPage(pages[nextIndex]);
    }
    
    // Arrow left or up - previous page
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        const prevIndex = (currentIndex - 1 + pages.length) % pages.length;
        navigateToPage(pages[prevIndex]);
    }
    
    // Number keys 1, 2, 3
    if (event.key >= '1' && event.key <= '3') {
        event.preventDefault();
        const pageIndex = parseInt(event.key) - 1;
        navigateToPage(pages[pageIndex]);
    }
});

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', function(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const pages = ['pg1', 'pg2', 'pg3'];
    const currentIndex = pages.indexOf(currentPage);
    
    // Swipe left - next page
    if (touchStartX - touchEndX > swipeThreshold) {
        const nextIndex = (currentIndex + 1) % pages.length;
        navigateToPage(pages[nextIndex]);
    }
    
    // Swipe right - previous page
    if (touchEndX - touchStartX > swipeThreshold) {
        const prevIndex = (currentIndex - 1 + pages.length) % pages.length;
        navigateToPage(pages[prevIndex]);
    }
}

// Animation helpers
function fadeTransition(fromPage, toPage) {
    // Add more complex transitions here if needed
    fromPage.style.transition = 'opacity 0.5s ease-in-out';
    toPage.style.transition = 'opacity 0.5s ease-in-out';
}

// Preload images for smooth transitions
function preloadImages() {
    const images = [
        'https://www.figma.com/api/mcp/asset/f10c6bb7-2adf-46b3-89d8-f30ebe0dc674',
        'https://www.figma.com/api/mcp/asset/711c209a-9297-44a9-8496-2c4f5d9a2dd5',
        'https://www.figma.com/api/mcp/asset/0ea87c61-5600-4a36-944a-9bd67a1ea6d6'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Call preload on page load
preloadImages();
