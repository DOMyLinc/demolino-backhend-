// Leaderboard Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Filter Tabs (Overall, Genre, Trending, New)
    // ===================================
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            updateLeaderboard(category);
        });
    });
    
    // ===================================
    // Time Period Buttons
    // ===================================
    const timeButtons = document.querySelectorAll('.time-btn');
    
    timeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            timeButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const period = this.getAttribute('data-period');
            updateTimePeriod(period);
        });
    });
    
    // ===================================
    // Genre Filter Dropdown
    // ===================================
    const genreSelect = document.querySelector('.genre-select');
    
    if (genreSelect) {
        genreSelect.addEventListener('change', function() {
            const selectedGenre = this.value;
            filterByGenre(selectedGenre);
        });
    }
    
    // ===================================
    // Update Leaderboard Function
    // ===================================
    function updateLeaderboard(category) {
        console.log('Updating leaderboard for category:', category);
        
        // Add loading state
        showLoadingState();
        
        // Simulate API call
        setTimeout(() => {
            hideLoadingState();
            
            // Show notification
            const categoryNames = {
                'overall': 'Overall Rankings',
                'genre': 'Genre Rankings',
                'trending': 'Trending Tracks',
                'new': 'New Talent'
            };
            
            showNotification(`Showing ${categoryNames[category]}`, 'info');
            
            // In production, this would fetch and update actual data
            animateRankChanges();
        }, 800);
    }
    
    // ===================================
    // Update Time Period Function
    // ===================================
    function updateTimePeriod(period) {
        console.log('Updating time period:', period);
        
        showLoadingState();
        
        setTimeout(() => {
            hideLoadingState();
            
            const periodNames = {
                'today': "Today's Rankings",
                'week': "This Week's Rankings",
                'month': "This Month's Rankings",
                'all-time': 'All-Time Rankings'
            };
            
            showNotification(`Showing ${periodNames[period]}`, 'info');
            
            // Animate rank changes
            animateRankChanges();
        }, 800);
    }
    
    // ===================================
    // Filter by Genre Function
    // ===================================
    function filterByGenre(genre) {
        const rankItems = document.querySelectorAll('.rank-item');
        let visibleCount = 0;
        
        rankItems.forEach(item => {
            const genreTag = item.querySelector('.genre-tag');
            const itemGenre = genreTag ? genreTag.textContent.toLowerCase() : '';
            
            if (genre === 'all' || itemGenre === genre.toLowerCase()) {
                item.style.display = 'grid';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, 50);
                visibleCount++;
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateX(-20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
        
        if (genre !== 'all') {
            showNotification(`Filtered by ${genre}`, 'info');
        }
    }
    
    // ===================================
    // Animate Rank Changes
    // ===================================
    function animateRankChanges() {
        const rankItems = document.querySelectorAll('.rank-item');
        
        rankItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 100);
        });
    }
    
    // ===================================
    // Loading State
    // ===================================
    function showLoadingState() {
        const rankingsList = document.querySelector('.rankings-list');
        const podium = document.querySelector('.podium');
        
        if (rankingsList) {
            rankingsList.style.opacity = '0.5';
            rankingsList.style.pointerEvents = 'none';
        }
        
        if (podium) {
            podium.style.opacity = '0.5';
            podium.style.pointerEvents = 'none';
        }
    }
    
    function hideLoadingState() {
        const rankingsList = document.querySelector('.rankings-list');
        const podium = document.querySelector('.podium');
        
        if (rankingsList) {
            rankingsList.style.opacity = '1';
            rankingsList.style.pointerEvents = 'auto';
        }
        
        if (podium) {
            podium.style.opacity = '1';
            podium.style.pointerEvents = 'auto';
        }
    }
    
    // ===================================
    // Play Button Handlers
    // ===================================
    const playButtons = document.querySelectorAll('.play-btn, .play-btn-small');
    
    playButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const icon = this.querySelector('i');
            
            // Reset all other play buttons
            playButtons.forEach(otherBtn => {
                if (otherBtn !== this) {
                    const otherIcon = otherBtn.querySelector('i');
                    otherIcon.classList.remove('fa-pause');
                    otherIcon.classList.add('fa-play');
                }
            });
            
            // Toggle this button
            if (icon.classList.contains('fa-play')) {
                icon.classList.remove('fa-play');
                icon.classList.add('fa-pause');
                this.style.opacity = '1';
                
                // Get track name
                const trackCard = this.closest('.podium-item, .rank-item');
                const trackName = trackCard.querySelector('.podium-title, .rank-title')?.textContent;
                showNotification(`Playing: ${trackName}`, 'info');
            } else {
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
            }
        });
    });
    
    // ===================================
    // Action Buttons (Favorite & Share)
    // ===================================
    const actionButtons = document.querySelectorAll('.action-btn');
    
    actionButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const rankItem = this.closest('.rank-item');
            const trackName = rankItem.querySelector('.rank-title')?.textContent;
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('fa-heart')) {
                // Favorite button
                this.classList.toggle('active');
                
                if (icon.classList.contains('fa-regular')) {
                    icon.classList.remove('fa-regular');
                    icon.classList.add('fa-solid');
                    showNotification(`Added "${trackName}" to favorites`, 'success');
                } else {
                    icon.classList.remove('fa-solid');
                    icon.classList.add('fa-regular');
                    showNotification(`Removed "${trackName}" from favorites`, 'info');
                }
            } else if (icon.classList.contains('fa-share-alt')) {
                // Share button
                showShareModal(trackName);
            }
        });
    });
    
    // ===================================
    // Share Modal
    // ===================================
    function showShareModal(trackName) {
        const shareUrl = window.location.href;
        
        // Copy to clipboard
        navigator.clipboard.writeText(shareUrl).then(() => {
            showNotification(`Link to "${trackName}" copied to clipboard!`, 'success');
        }).catch(err => {
            showNotification('Failed to copy link', 'error');
        });
    }
    
    // ===================================
    // Rank Item Click Handler
    // ===================================
    const rankItems = document.querySelectorAll('.rank-item');
    
    rankItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Don't navigate if clicking action buttons or play button
            if (e.target.closest('.action-btn') || e.target.closest('.play-btn-small')) {
                return;
            }
            
            const trackName = this.querySelector('.rank-title')?.textContent;
            console.log('Navigating to track:', trackName);
            // In production: window.location.href = 'track-detail.html?id=' + trackId;
        });
    });
    
    // ===================================
    // Podium Item Click Handler
    // ===================================
    const podiumItems = document.querySelectorAll('.podium-item');
    
    podiumItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (e.target.closest('.play-btn')) {
                return;
            }
            
            const trackName = this.querySelector('.podium-title')?.textContent;
            console.log('Navigating to track:', trackName);
            // In production: window.location.href = 'track-detail.html?id=' + trackId;
        });
    });
    
    // ===================================
    // Load More Button
    // ===================================
    const loadMoreBtn = document.querySelector('.load-more-container .btn-primary');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                showNotification('Loaded more rankings', 'success');
                
                // In production, this would append new rank items
                // For now, just scroll to bottom
                window.scrollTo({
                    top: document.body.scrollHeight,
                    behavior: 'smooth'
                });
            }, 1500);
        });
    }
    
    // ===================================
    // Highlight Rank Changes on Scroll
    // ===================================
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const rankChange = entry.target.querySelector('.rank-change');
                if (rankChange && (rankChange.classList.contains('up') || rankChange.classList.contains('new'))) {
                    rankChange.style.animation = 'none';
                    setTimeout(() => {
                        rankChange.style.animation = '';
                    }, 10);
                }
            }
        });
    }, observerOptions);
    
    rankItems.forEach(item => observer.observe(item));
    
    // ===================================
    // Real-time Update Simulation
    // ===================================
    function simulateRealTimeUpdate() {
        // Simulate a rank position change every 30 seconds
        setInterval(() => {
            const randomItem = rankItems[Math.floor(Math.random() * rankItems.length)];
            const rankChange = randomItem.querySelector('.rank-change');
            
            if (rankChange && !rankChange.classList.contains('new')) {
                // Randomly change rank indicator
                const changes = ['up', 'down', 'same'];
                const randomChange = changes[Math.floor(Math.random() * changes.length)];
                
                rankChange.className = 'rank-change ' + randomChange;
                
                if (randomChange === 'up') {
                    rankChange.innerHTML = '<i class="fas fa-arrow-up"></i><span>1</span>';
                } else if (randomChange === 'down') {
                    rankChange.innerHTML = '<i class="fas fa-arrow-down"></i><span>1</span>';
                } else {
                    rankChange.innerHTML = '<i class="fas fa-minus"></i>';
                }
                
                // Highlight the item briefly
                randomItem.style.background = 'rgba(139, 92, 246, 0.1)';
                setTimeout(() => {
                    randomItem.style.background = '';
                }, 2000);
            }
        }, 30000); // Every 30 seconds
    }
    
    // Start real-time updates (optional - can be enabled for demo)
    // simulateRealTimeUpdate();
    
    // ===================================
    // Keyboard Shortcuts
    // ===================================
    document.addEventListener('keydown', function(e) {
        // Number keys 1-4 to switch filter tabs
        if (e.key >= '1' && e.key <= '4') {
            const index = parseInt(e.key) - 1;
            if (filterTabs[index]) {
                filterTabs[index].click();
            }
        }
        
        // T for time period toggle
        if (e.key.toLowerCase() === 't') {
            const activeTimeBtn = document.querySelector('.time-btn.active');
            const timeBtns = Array.from(timeButtons);
            const currentIndex = timeBtns.indexOf(activeTimeBtn);
            const nextIndex = (currentIndex + 1) % timeBtns.length;
            timeBtns[nextIndex].click();
        }
    });
    
    // ===================================
    // Initial Animation
    // ===================================
    setTimeout(() => {
        animateRankChanges();
    }, 300);
});

// ===================================
// Notification System
// ===================================
function showNotification(message, type = 'info') {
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
