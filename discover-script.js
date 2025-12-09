// Discover Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Genre Pills Filter
    // ===================================
    const genrePills = document.querySelectorAll('.genre-pill');
    const trackCards = document.querySelectorAll('.track-card');
    const trackCountSpan = document.getElementById('trackCount');
    
    genrePills.forEach(pill => {
        pill.addEventListener('click', function() {
            // Remove active class from all pills
            genrePills.forEach(p => p.classList.remove('active'));
            // Add active class to clicked pill
            this.classList.add('active');
            
            const selectedGenre = this.getAttribute('data-genre');
            filterByGenre(selectedGenre);
        });
    });
    
    // ===================================
    // Filter Select Dropdowns
    // ===================================
    const genreFilter = document.getElementById('genreFilter');
    const sortFilter = document.getElementById('sortFilter');
    const ratingFilter = document.getElementById('ratingFilter');
    
    if (genreFilter) {
        genreFilter.addEventListener('change', function() {
            const selectedGenre = this.value;
            filterByGenre(selectedGenre);
            
            // Update genre pills
            genrePills.forEach(pill => {
                if (pill.getAttribute('data-genre') === selectedGenre) {
                    pill.classList.add('active');
                } else {
                    pill.classList.remove('active');
                }
            });
        });
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', function() {
            const sortBy = this.value;
            sortTracks(sortBy);
        });
    }
    
    if (ratingFilter) {
        ratingFilter.addEventListener('change', function() {
            const minRating = this.value;
            filterByRating(minRating);
        });
    }
    
    // ===================================
    // Filter Functions
    // ===================================
    function filterByGenre(genre) {
        let visibleCount = 0;
        
        trackCards.forEach(card => {
            const cardGenre = card.getAttribute('data-genre');
            
            if (genre === 'all' || cardGenre === genre) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
                visibleCount++;
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
        
        updateTrackCount(visibleCount);
    }
    
    function filterByRating(minRating) {
        if (minRating === 'all') {
            trackCards.forEach(card => {
                card.style.display = 'block';
            });
            updateTrackCount(trackCards.length);
            return;
        }
        
        let visibleCount = 0;
        const minRatingNum = parseInt(minRating);
        
        trackCards.forEach(card => {
            const ratingElement = card.querySelector('.track-rating span');
            if (ratingElement) {
                const cardRating = parseFloat(ratingElement.textContent);
                
                if (cardRating >= minRatingNum) {
                    card.style.display = 'block';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            }
        });
        
        updateTrackCount(visibleCount);
    }
    
    function sortTracks(sortBy) {
        const tracksGrid = document.getElementById('tracksGrid');
        const tracksArray = Array.from(trackCards);
        
        tracksArray.sort((a, b) => {
            switch(sortBy) {
                case 'rating':
                    const ratingA = parseFloat(a.querySelector('.track-rating span')?.textContent || 0);
                    const ratingB = parseFloat(b.querySelector('.track-rating span')?.textContent || 0);
                    return ratingB - ratingA;
                    
                case 'popular':
                    const playsA = parseInt(a.querySelector('.track-stats span:first-child')?.textContent.replace(/[^0-9.]/g, '') || 0);
                    const playsB = parseInt(b.querySelector('.track-stats span:first-child')?.textContent.replace(/[^0-9.]/g, '') || 0);
                    return playsB - playsA;
                    
                case 'newest':
                    // In production, this would use actual timestamps
                    return 0;
                    
                case 'trending':
                    // Trending could be based on recent plays, comments, etc.
                    const commentsA = parseInt(a.querySelector('.track-stats span:last-child')?.textContent.replace(/[^0-9]/g, '') || 0);
                    const commentsB = parseInt(b.querySelector('.track-stats span:last-child')?.textContent.replace(/[^0-9]/g, '') || 0);
                    return commentsB - commentsA;
                    
                default:
                    return 0;
            }
        });
        
        // Re-append sorted tracks
        tracksArray.forEach(track => tracksGrid.appendChild(track));
        
        // Show notification
        showNotification(`Sorted by ${sortBy}`, 'info');
    }
    
    function updateTrackCount(count) {
        if (trackCountSpan) {
            trackCountSpan.textContent = count;
        }
    }
    
    // ===================================
    // Search Functionality
    // ===================================
    const searchInput = document.querySelector('.search-input');
    
    if (searchInput) {
        let searchTimeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            
            searchTimeout = setTimeout(() => {
                const query = this.value.toLowerCase().trim();
                
                if (query === '') {
                    // Show all tracks
                    trackCards.forEach(card => {
                        card.style.display = 'block';
                    });
                    updateTrackCount(trackCards.length);
                    return;
                }
                
                let visibleCount = 0;
                
                trackCards.forEach(card => {
                    const title = card.querySelector('.track-title')?.textContent.toLowerCase() || '';
                    const artist = card.querySelector('.track-artist')?.textContent.toLowerCase() || '';
                    const genre = card.querySelector('.track-genre')?.textContent.toLowerCase() || '';
                    
                    if (title.includes(query) || artist.includes(query) || genre.includes(query)) {
                        card.style.display = 'block';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                        visibleCount++;
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
                
                updateTrackCount(visibleCount);
                
                if (visibleCount === 0) {
                    showEmptyState();
                } else {
                    hideEmptyState();
                }
            }, 300);
        });
    }
    
    // ===================================
    // View Toggle (Grid/List)
    // ===================================
    const viewButtons = document.querySelectorAll('.view-btn');
    const tracksGrid = document.getElementById('tracksGrid');
    
    viewButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            viewButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const view = this.getAttribute('data-view');
            
            if (view === 'list') {
                tracksGrid.classList.add('list-view');
            } else {
                tracksGrid.classList.remove('list-view');
            }
        });
    });
    
    // ===================================
    // Empty State
    // ===================================
    function showEmptyState() {
        let emptyState = document.querySelector('.empty-state');
        
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.innerHTML = `
                <i class="fas fa-search"></i>
                <h3>No tracks found</h3>
                <p>Try adjusting your search or filters</p>
            `;
            document.querySelector('.tracks-section .container').appendChild(emptyState);
        }
        
        emptyState.style.display = 'block';
        tracksGrid.style.display = 'none';
    }
    
    function hideEmptyState() {
        const emptyState = document.querySelector('.empty-state');
        if (emptyState) {
            emptyState.style.display = 'none';
        }
        tracksGrid.style.display = 'grid';
    }
    
    // ===================================
    // Load More Functionality
    // ===================================
    const loadMoreBtn = document.querySelector('.load-more-btn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;
            
            // Simulate loading more tracks
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                showNotification('8 more tracks loaded', 'success');
                
                // In production, this would load actual new tracks
                // For now, just update the count
                const currentCount = parseInt(trackCountSpan.textContent);
                updateTrackCount(currentCount + 8);
            }, 1500);
        });
    }
    
    // ===================================
    // Track Card Click Handler
    // ===================================
    trackCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't navigate if clicking play button or favorite button
            if (e.target.closest('.play-btn') || e.target.closest('.favorite-btn')) {
                return;
            }
            
            const trackTitle = this.querySelector('.track-title')?.textContent;
            console.log('Navigating to track:', trackTitle);
            // In production: window.location.href = 'track-detail.html?id=' + trackId;
        });
    });
    
    // ===================================
    // Favorite Button Handler
    // ===================================
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    
    favoriteButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            
            const trackCard = this.closest('.track-card');
            const trackTitle = trackCard.querySelector('.track-title')?.textContent;
            const icon = this.querySelector('i');
            
            if (this.classList.contains('active')) {
                icon.classList.remove('fa-regular');
                icon.classList.add('fa-solid');
                showNotification(`Added "${trackTitle}" to favorites`, 'success');
            } else {
                icon.classList.remove('fa-solid');
                icon.classList.add('fa-regular');
                showNotification(`Removed "${trackTitle}" from favorites`, 'info');
            }
        });
    });
    
    // ===================================
    // Scroll to Top on Filter Change
    // ===================================
    function scrollToTracks() {
        const tracksSection = document.querySelector('.tracks-section');
        if (tracksSection) {
            tracksSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    // Add scroll to top when filters change
    genrePills.forEach(pill => {
        pill.addEventListener('click', () => {
            setTimeout(scrollToTracks, 100);
        });
    });
    
    // ===================================
    // Keyboard Shortcuts
    // ===================================
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput?.focus();
        }
        
        // Escape to clear search
        if (e.key === 'Escape' && searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
            searchInput.blur();
        }
    });
    
    // ===================================
    // Initialize Track Count
    // ===================================
    updateTrackCount(trackCards.length);
    
    // ===================================
    // Fade In Animation on Load
    // ===================================
    setTimeout(() => {
        trackCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }, 100);
});

// ===================================
// Notification System (shared with main script)
// ===================================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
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
// Utility Functions
// ===================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
