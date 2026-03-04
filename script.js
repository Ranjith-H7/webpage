/**
 * HDPE Pipes Product Landing Page - JavaScript
 * Contains all interactive functionality
 */

// ============================================
// DROPDOWN NAVIGATION
// ============================================

/**
 * Toggles dropdown menu visibility on click
 * @param {Event} e - Click event
 */
function toggleDropdown(e) {
    e.preventDefault();
    const dropdown = e.target.closest('.click-dropdown');
    dropdown.classList.toggle('active');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.click-dropdown')) {
        document.querySelectorAll('.click-dropdown').forEach(d => d.classList.remove('active'));
    }
});

// ============================================
// IMAGE CAROUSEL WITH ZOOM
// ============================================

/**
 * Initializes image carousel with zoom functionality
 */
function initImageCarousel() {
    const mainImage = document.querySelector('.product-image');
    const smallBoxes = document.querySelectorAll('.small-box');
    const leftDiv = document.querySelector('.left-div');
    
    // Sample images for carousel (using same image for demo)
    const images = [
        'img/leftimage.webp',
        'img/leftimage.webp',
        'img/leftimage.webp',
        'img/leftimage.webp',
        'img/leftimage.webp',
        'img/leftimage.webp'
    ];
    
    // Create zoom preview container
    const zoomPreview = document.createElement('div');
    zoomPreview.className = 'zoom-preview';
    zoomPreview.innerHTML = '<img src="" alt="Zoomed Preview">';
    leftDiv.appendChild(zoomPreview);
    
    const zoomImg = zoomPreview.querySelector('img');
    
    // Set initial images for small boxes
    smallBoxes.forEach((box, index) => {
        box.style.backgroundImage = `url(${images[index]})`;
        box.style.backgroundSize = 'cover';
        box.style.backgroundPosition = 'center';
        box.setAttribute('data-index', index);
        
        // Click to change main image
        box.addEventListener('click', function() {
            mainImage.src = images[index];
            smallBoxes.forEach(b => b.classList.remove('active'));
            box.classList.add('active');
        });
        
        // Hover to show zoom preview
        box.addEventListener('mouseenter', function() {
            zoomImg.src = images[index];
            zoomPreview.classList.add('visible');
        });
        
        box.addEventListener('mouseleave', function() {
            zoomPreview.classList.remove('visible');
        });
    });
    
    // Main image zoom on hover
    mainImage.addEventListener('mouseenter', function() {
        mainImage.classList.add('zoomed');
    });
    
    mainImage.addEventListener('mouseleave', function() {
        mainImage.classList.remove('zoomed');
    });
    
    // Mouse move for zoom effect on main image
    mainImage.addEventListener('mousemove', function(e) {
        const rect = mainImage.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mainImage.style.transformOrigin = `${x}% ${y}%`;
    });
    
    // Set first box as active
    if (smallBoxes.length > 0) {
        smallBoxes[0].classList.add('active');
    }
}

// ============================================
// FAQ ACCORDION
// ============================================

/**
 * Toggles FAQ item open/closed state
 * @param {HTMLElement} element - The clicked FAQ question element
 */
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ============================================
// APPLICATIONS SLIDER
// ============================================

let currentSlide = 0;

/**
 * Slides the applications carousel in the specified direction
 * @param {number} direction - 1 for next, -1 for previous
 */
function slideApplications(direction) {
    const track = document.querySelector('.applications-track');
    const cards = document.querySelectorAll('.application-card');
    
    if (!track || cards.length === 0) return;
    
    const cardWidth = cards[0].offsetWidth + 16; // card width + gap
    const maxSlide = cards.length - Math.floor(track.parentElement.offsetWidth / cardWidth);
    
    currentSlide += direction;
    if (currentSlide < 0) currentSlide = 0;
    if (currentSlide > maxSlide) currentSlide = maxSlide;
    
    track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
}

// ============================================
// PROCESS TABS
// ============================================

/**
 * Switches between process tabs
 * @param {HTMLElement} element - The clicked tab element
 * @param {number} index - Tab index
 */
function switchTab(element, index) {
    document.querySelectorAll('.process-tab').forEach(tab => tab.classList.remove('active'));
    element.classList.add('active');
}

/**
 * Slides the process image carousel
 * @param {number} direction - 1 for next, -1 for previous
 */
function slideProcess(direction) {
    // Placeholder for process image navigation
}

// ============================================
// MODAL FUNCTIONS
// ============================================

/**
 * Opens a modal by ID
 * @param {string} modalId - The ID of the modal to open
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Closes a modal by ID
 * @param {string} modalId - The ID of the modal to close
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on backdrop click
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});

// ============================================
// FORM HANDLING
// ============================================

/**
 * Handles form submissions
 */
function initFormHandlers() {
    // Callback form submission
    const callbackForm = document.querySelector('#callbackModal .modal-form');
    if (callbackForm) {
        callbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you! We will call you back shortly.');
            closeModal('callbackModal');
            this.reset();
        });
    }
    
    // Catalogue form submission
    const catalogueForm = document.querySelector('#catalogueModal .modal-form');
    if (catalogueForm) {
        catalogueForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you! The catalogue will be sent to your email.');
            closeModal('catalogueModal');
            this.reset();
        });
    }
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize all functionality when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize image carousel with zoom
    initImageCarousel();
    
    // Initialize form handlers
    initFormHandlers();
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
