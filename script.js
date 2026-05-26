// ============================================
// IMAGE GALLERY DATA
// ============================================

const galleryData = [
    {
        id: 1,
        title: 'Mountain Landscape',
        category: 'nature',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
        caption: 'A breathtaking mountain landscape with snow-capped peaks and clear blue skies.'
    },
    {
        id: 2,
        title: 'Modern Architecture',
        category: 'architecture',
        image: 'https://images.unsplash.com/photo-1479839672679-a46482602a48?w=500&h=500&fit=crop',
        caption: 'Contemporary architectural design showcasing modern building aesthetics.'
    },
    {
        id: 3,
        title: 'Wildlife Safari',
        category: 'animals',
        image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&h=500&fit=crop',
        caption: 'Majestic lions in their natural habitat during the African safari.'
    },
    {
        id: 4,
        title: 'Urban City Life',
        category: 'urban',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=500&fit=crop',
        caption: 'Vibrant city streets filled with lights, energy, and urban culture.'
    },
    {
        id: 5,
        title: 'Forest Path',
        category: 'nature',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop',
        caption: 'A serene path through ancient forest trees creating a mystical atmosphere.'
    },
    {
        id: 6,
        title: 'Skyscraper',
        category: 'architecture',
        image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=500&fit=crop',
        caption: 'Stunning skyscraper reaching toward the clouds in a modern metropolis.'
    },
    {
        id: 7,
        title: 'Flying Eagle',
        category: 'animals',
        image: 'https://images.unsplash.com/photo-1540573133985-87b6da476e1e?w=500&h=500&fit=crop',
        caption: 'A majestic eagle soaring through the sky with magnificent wings spread.'
    },
    {
        id: 8,
        title: 'Street Photography',
        category: 'urban',
        image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=500&h=500&fit=crop',
        caption: 'Candid moments captured on the bustling streets of the city.'
    },
    {
        id: 9,
        title: 'Ocean Sunset',
        category: 'nature',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=500&fit=crop',
        caption: 'Golden sunset reflecting off calm ocean waters creating a peaceful scene.'
    },
    {
        id: 10,
        title: 'Glass Building',
        category: 'architecture',
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=500&fit=crop',
        caption: 'Modern glass architecture creating intricate patterns and reflections.'
    },
    {
        id: 11,
        title: 'Butterfly Garden',
        category: 'animals',
        image: 'https://images.unsplash.com/photo-1526336024174-c27155ca26b2?w=500&h=500&fit=crop',
        caption: 'Colorful butterflies dancing among vibrant garden flowers.'
    },
    {
        id: 12,
        title: 'Night City Lights',
        category: 'urban',
        image: 'https://images.unsplash.com/photo-1449158908642-cf3b5d1efbdb?w=500&h=500&fit=crop',
        caption: 'Neon lights illuminating the night sky in a bustling downtown area.'
    }
];

// ============================================
// GALLERY STATE
// ============================================

let currentFilter = 'all';
let currentLightboxIndex = 0;
let filteredGallery = [];

// ============================================
// DOM ELEMENTS
// ============================================

const galleryGrid = document.querySelector('.gallery-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const loadingSpinner = document.getElementById('loadingSpinner');

// ============================================
// INITIALIZE GALLERY
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeGallery();
    setupEventListeners();
});

function initializeGallery() {
    filteredGallery = galleryData;
    renderGallery();
    hideLoadingSpinner();
}

function renderGallery() {
    galleryGrid.innerHTML = '';
    
    filteredGallery.forEach((item, index) => {
        const galleryItem = createGalleryItem(item, index);
        galleryGrid.appendChild(galleryItem);
    });

    // Add event listeners to newly created gallery items
    document.querySelectorAll('.gallery-item').forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });
}

function createGalleryItem(item, index) {
    const div = document.createElement('div');
    div.className = 'gallery-item';
    div.setAttribute('data-id', item.id);
    div.setAttribute('data-category', item.category);

    div.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="gallery-item-image" loading="lazy" />
        <div class="gallery-item-overlay">
            <h3 class="gallery-item-title">${item.title}</h3>
            <span class="gallery-item-category">${item.category}</span>
            <div class="gallery-item-icons">
                <button class="icon-btn" aria-label="View full image">
                    <i class="fas fa-expand"></i>
                </button>
                <button class="icon-btn" aria-label="Share image">
                    <i class="fas fa-share-alt"></i>
                </button>
            </div>
        </div>
    `;

    return div;
}

// ============================================
// FILTER FUNCTIONALITY
// ============================================

function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => filterGallery(btn));
    });

    // Lightbox controls
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPreviousImage);
    lightboxNext.addEventListener('click', showNextImage);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
}

function filterGallery(button) {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    currentFilter = button.getAttribute('data-filter');

    // Filter gallery items
    if (currentFilter === 'all') {
        filteredGallery = galleryData;
    } else {
        filteredGallery = galleryData.filter(item => item.category === currentFilter);
    }

    // Animate filter transition
    galleryGrid.style.opacity = '0.5';
    setTimeout(() => {
        renderGallery();
        galleryGrid.style.opacity = '1';
    }, 300);
}

// ============================================
// LIGHTBOX FUNCTIONALITY
// ============================================

function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updateLightboxImage() {
    const item = filteredGallery[currentLightboxIndex];
    lightboxImage.src = item.image;
    lightboxImage.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
}

function showNextImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % filteredGallery.length;
    updateLightboxImage();
}

function showPreviousImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + filteredGallery.length) % filteredGallery.length;
    updateLightboxImage();
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

function handleKeyboardNavigation(e) {
    if (!lightbox.classList.contains('active')) return;

    switch (e.key) {
        case 'ArrowRight':
            showNextImage();
            e.preventDefault();
            break;
        case 'ArrowLeft':
            showPreviousImage();
            e.preventDefault();
            break;
        case 'Escape':
            closeLightbox();
            e.preventDefault();
            break;
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function hideLoadingSpinner() {
    loadingSpinner.style.display = 'none';
}

// Smooth scroll to gallery on filter change
function scrollToGallery() {
    const gallerySection = document.querySelector('.gallery-header');
    gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Ensure gallery items are keyboard accessible
document.addEventListener('keydown', (e) => {
    const activeElement = document.activeElement;
    if (activeElement.classList.contains('gallery-item') && e.key === 'Enter') {
        const index = Array.from(document.querySelectorAll('.gallery-item')).indexOf(activeElement);
        openLightbox(index);
    }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Lazy load images
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                observer.unobserve(img);
            }
        }
    });
});

// ============================================
// LOCAL STORAGE FOR USER PREFERENCES
// ============================================

function saveUserPreference() {
    localStorage.setItem('galleryFilter', currentFilter);
}

function loadUserPreference() {
    const savedFilter = localStorage.getItem('galleryFilter');
    if (savedFilter && savedFilter !== 'all') {
        const button = document.querySelector(`[data-filter="${savedFilter}"]`);
        if (button) {
            filterGallery(button);
        }
    }
}

// Save preference on filter change
document.addEventListener('DOMContentLoaded', loadUserPreference);
filterButtons.forEach(btn => {
    btn.addEventListener('click', saveUserPreference);
});

// ============================================
// ANIMATION TRIGGERS
// ============================================

// Add stagger animation to gallery items on load
window.addEventListener('load', () => {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach((item, index) => {
        item.style.animationDelay = `${index * 50}ms`;
    });
});
