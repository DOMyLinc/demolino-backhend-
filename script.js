// Track Trials - Main JavaScript File

// ===================================
// Mobile Menu Toggle
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
});

// ===================================
// Audio Visualizer Animation
// ===================================
const canvas = document.getElementById('visualizerCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let bars = [];
    let animationId;
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initBars();
    }
    
    // Initialize bars
    function initBars() {
        bars = [];
        const barCount = Math.floor(canvas.width / 20);
        for (let i = 0; i < barCount; i++) {
            bars.push({
                x: i * 20,
                height: Math.random() * 200 + 50,
                speed: Math.random() * 0.5 + 0.2,
                targetHeight: Math.random() * 200 + 50
            });
        }
    }
    
    // Draw visualizer
    function drawVisualizer() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        bars.forEach((bar, index) => {
            // Smooth transition to target height
            if (Math.abs(bar.height - bar.targetHeight) > 1) {
                bar.height += (bar.targetHeight - bar.height) * 0.1;
            } else {
                bar.targetHeight = Math.random() * 200 + 50;
            }
            
            // Create gradient
            const gradient = ctx.createLinearGradient(0, canvas.height, 0, canvas.height - bar.height);
            gradient.addColorStop(0, 'rgba(139, 92, 246, 0.8)');
            gradient.addColorStop(1, 'rgba(236, 72, 153, 0.8)');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(bar.x, canvas.height - bar.height, 15, bar.height);
        });
        
        animationId = requestAnimationFrame(drawVisualizer);
    }
    
    // Initialize and start
    resizeCanvas();
    drawVisualizer();
    
    // Handle window resize
    window.addEventListener('resize', resizeCanvas);
}

// ===================================
// Smooth Scrolling for Anchor Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#login' && href !== '#signup') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===================================
// Scroll Animation for Elements
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.feature-card, .track-card, .step-card, .testimonial-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===================================
// Play Button Interactions
// ===================================
document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const icon = this.querySelector('i');
        
        // Toggle play/pause
        if (icon.classList.contains('fa-play')) {
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
            this.style.opacity = '1';
        } else {
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
        }
    });
});

// ===================================
// Navbar Scroll Effect
// ===================================
let lastScroll = 0;
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.98)';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// Star Rating System (for feedback pages)
// ===================================
function initStarRating() {
    const starContainers = document.querySelectorAll('.star-rating');
    
    starContainers.forEach(container => {
        const stars = container.querySelectorAll('.star');
        let selectedRating = 0;
        
        stars.forEach((star, index) => {
            star.addEventListener('mouseenter', function() {
                highlightStars(stars, index + 1);
            });
            
            star.addEventListener('click', function() {
                selectedRating = index + 1;
                container.setAttribute('data-rating', selectedRating);
                highlightStars(stars, selectedRating);
            });
        });
        
        container.addEventListener('mouseleave', function() {
            highlightStars(stars, selectedRating);
        });
    });
}

function highlightStars(stars, count) {
    stars.forEach((star, index) => {
        if (index < count) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// ===================================
// Form Validation Helper
// ===================================
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// ===================================
// Track Upload Progress (for submit page)
// ===================================
function simulateUploadProgress(progressBar, fileName) {
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                showUploadSuccess(fileName);
            }, 500);
        }
        updateProgressBar(progressBar, progress);
    }, 200);
}

function updateProgressBar(progressBar, percentage) {
    if (progressBar) {
        progressBar.style.width = percentage + '%';
        progressBar.setAttribute('data-progress', Math.round(percentage));
    }
}

function showUploadSuccess(fileName) {
    const successMessage = document.createElement('div');
    successMessage.className = 'upload-success';
    successMessage.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${fileName} uploaded successfully!</span>
    `;
    document.querySelector('.upload-container')?.appendChild(successMessage);
}

// ===================================
// Audio Waveform Generator (for track pages)
// ===================================
function generateWaveform(canvas, audioData) {
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const barWidth = 3;
    const barGap = 1;
    const barCount = Math.floor(width / (barWidth + barGap));
    
    ctx.clearRect(0, 0, width, height);
    
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, '#8B5CF6');
    gradient.addColorStop(1, '#EC4899');
    
    for (let i = 0; i < barCount; i++) {
        const barHeight = Math.random() * height * 0.8 + height * 0.1;
        const x = i * (barWidth + barGap);
        const y = (height - barHeight) / 2;
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);
    }
}

// ===================================
// Filter and Sort Functions (for discover/leaderboard pages)
// ===================================
function filterTracks(genre, sortBy) {
    const tracks = document.querySelectorAll('.track-card');
    
    tracks.forEach(track => {
        const trackGenre = track.querySelector('.track-genre')?.textContent.toLowerCase();
        
        if (genre === 'all' || trackGenre === genre.toLowerCase()) {
            track.style.display = 'block';
        } else {
            track.style.display = 'none';
        }
    });
    
    if (sortBy) {
        sortTracks(sortBy);
    }
}

function sortTracks(sortBy) {
    const container = document.querySelector('.tracks-grid');
    if (!container) return;
    
    const tracks = Array.from(container.querySelectorAll('.track-card'));
    
    tracks.sort((a, b) => {
        if (sortBy === 'rating') {
            const ratingA = parseFloat(a.querySelector('.track-rating span')?.textContent || 0);
            const ratingB = parseFloat(b.querySelector('.track-rating span')?.textContent || 0);
            return ratingB - ratingA;
        } else if (sortBy === 'newest') {
            // Would use actual timestamp in production
            return Math.random() - 0.5;
        }
        return 0;
    });
    
    tracks.forEach(track => container.appendChild(track));
}

// ===================================
// Initialize on Page Load
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    initStarRating();
    
    // Add animation delays to cards
    const cards = document.querySelectorAll('.feature-card, .track-card');
    cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
});

// ===================================
// Copy to Clipboard Function
// ===================================
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success');
    }).catch(err => {
        showNotification('Failed to copy', 'error');
    });
}

// ===================================
// Notification System
// ===================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===================================
// Like/Favorite Button
// ===================================
document.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        this.classList.toggle('active');
        const icon = this.querySelector('i');
        
        if (this.classList.contains('active')) {
            icon.classList.remove('fa-regular');
            icon.classList.add('fa-solid');
            showNotification('Added to favorites', 'success');
        } else {
            icon.classList.remove('fa-solid');
            icon.classList.add('fa-regular');
            showNotification('Removed from favorites', 'info');
        }
    });
});

// ===================================
// Load More Functionality
// ===================================
function loadMoreTracks() {
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            
            // Simulate loading
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-plus"></i> Load More';
                showNotification('More tracks loaded', 'success');
            }, 1500);
        });
    }
}

// ===================================
// Search Functionality
// ===================================
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const tracks = document.querySelectorAll('.track-card');
            
            tracks.forEach(track => {
                const title = track.querySelector('.track-title')?.textContent.toLowerCase();
                const artist = track.querySelector('.track-artist')?.textContent.toLowerCase();
                
                if (title?.includes(query) || artist?.includes(query)) {
                    track.style.display = 'block';
                } else {
                    track.style.display = 'none';
                }
            });
        });
    }
}

// Initialize search on page load
document.addEventListener('DOMContentLoaded', initSearch);
