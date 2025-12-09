// Profile Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Follow Button
    // ===================================
    const followBtn = document.querySelector('.profile-actions .btn-primary');
    
    if (followBtn) {
        followBtn.addEventListener('click', function() {
            const isFollowing = this.classList.contains('following');
            
            if (isFollowing) {
                this.innerHTML = '<i class="fas fa-user-plus"></i> Follow';
                this.classList.remove('following');
                showNotification('Unfollowed artist', 'info');
            } else {
                this.innerHTML = '<i class="fas fa-check"></i> Following';
                this.classList.add('following');
                showNotification('Following artist', 'success');
            }
        });
    }
    
    // ===================================
    // Share Button
    // ===================================
    const shareBtn = document.querySelector('.profile-actions .btn-outline');
    
    if (shareBtn && shareBtn.textContent.includes('Share')) {
        shareBtn.addEventListener('click', function() {
            const profileUrl = window.location.href;
            
            navigator.clipboard.writeText(profileUrl).then(() => {
                showNotification('Profile link copied to clipboard!', 'success');
            }).catch(err => {
                showNotification('Failed to copy link', 'error');
            });
        });
    }
    
    // ===================================
    // Track Sorting
    // ===================================
    const sortSelect = document.querySelector('.sort-select');
    const trackItems = document.querySelectorAll('.profile-track-item');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const sortBy = this.value;
            sortTracks(sortBy);
        });
    }
    
    function sortTracks(sortBy) {
        const tracksList = document.querySelector('.tracks-list');
        const tracksArray = Array.from(trackItems);
        
        tracksArray.sort((a, b) => {
            switch(sortBy) {
                case 'recent':
                    // In production, would use actual timestamps
                    return 0;
                    
                case 'popular':
                    const playsA = parseInt(a.querySelector('.metric:nth-child(2) span')?.textContent.replace(/[^0-9.]/g, '') || 0);
                    const playsB = parseInt(b.querySelector('.metric:nth-child(2) span')?.textContent.replace(/[^0-9.]/g, '') || 0);
                    return playsB - playsA;
                    
                case 'rated':
                    const ratingA = parseFloat(a.querySelector('.metric:nth-child(1) span')?.textContent || 0);
                    const ratingB = parseFloat(b.querySelector('.metric:nth-child(1) span')?.textContent || 0);
                    return ratingB - ratingA;
                    
                default:
                    return 0;
            }
        });
        
        tracksArray.forEach(track => tracksList.appendChild(track));
        
        showNotification(`Sorted by ${sortBy}`, 'info');
    }
    
    // ===================================
    // Play Button Handlers
    // ===================================
    const playButtons = document.querySelectorAll('.play-btn-overlay');
    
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
                
                const trackName = this.closest('.profile-track-item').querySelector('.track-name')?.textContent;
                showNotification(`Playing: ${trackName}`, 'info');
            } else {
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
            }
        });
    });
    
    // ===================================
    // Track Item Click (navigate to track detail)
    // ===================================
    trackItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Don't navigate if clicking action buttons or play button
            if (e.target.closest('.action-btn-small') || e.target.closest('.play-btn-overlay')) {
                return;
            }
            
            const trackName = this.querySelector('.track-name')?.textContent;
            console.log('Navigating to track:', trackName);
            // In production: window.location.href = 'track-detail.html?id=' + trackId;
        });
    });
    
    // ===================================
    // Like Buttons
    // ===================================
    const likeButtons = document.querySelectorAll('.action-btn-small');
    
    likeButtons.forEach(btn => {
        if (btn.querySelector('.fa-heart')) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const icon = this.querySelector('i');
                
                if (icon.classList.contains('fa-regular')) {
                    icon.classList.remove('fa-regular');
                    icon.classList.add('fa-solid');
                    this.style.color = 'var(--secondary)';
                    showNotification('Added to favorites', 'success');
                } else {
                    icon.classList.remove('fa-solid');
                    icon.classList.add('fa-regular');
                    this.style.color = '';
                    showNotification('Removed from favorites', 'info');
                }
            });
        }
    });
    
    // ===================================
    // Share Track Buttons
    // ===================================
    likeButtons.forEach(btn => {
        if (btn.querySelector('.fa-share-alt')) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const trackName = this.closest('.profile-track-item').querySelector('.track-name')?.textContent;
                showNotification(`Link to "${trackName}" copied!`, 'success');
            });
        }
    });
    
    // ===================================
    // Load More Tracks Button
    // ===================================
    const loadMoreBtn = document.querySelector('.btn-block');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                showNotification('Loaded more tracks', 'success');
            }, 1500);
        });
    }
    
    // ===================================
    // Social Links
    // ===================================
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.textContent.trim();
            console.log('Opening social platform:', platform);
            showNotification(`Opening ${platform} profile...`, 'info');
        });
    });
    
    // ===================================
    // Achievement Badges Tooltip
    // ===================================
    const achievementBadges = document.querySelectorAll('.achievement-badge');
    
    achievementBadges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            const title = this.getAttribute('title');
            if (title) {
                showTooltip(this, title);
            }
        });
        
        badge.addEventListener('mouseleave', function() {
            hideTooltip();
        });
    });
    
    function showTooltip(element, text) {
        const tooltip = document.createElement('div');
        tooltip.className = 'custom-tooltip';
        tooltip.textContent = text;
        tooltip.style.cssText = `
            position: absolute;
            background: var(--dark-light);
            color: var(--white);
            padding: 0.5rem 1rem;
            border-radius: var(--radius-md);
            font-size: 0.875rem;
            z-index: 1000;
            white-space: nowrap;
            box-shadow: var(--shadow-lg);
            pointer-events: none;
        `;
        
        document.body.appendChild(tooltip);
        
        const rect = element.getBoundingClientRect();
        tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
        tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
    }
    
    function hideTooltip() {
        const tooltip = document.querySelector('.custom-tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    }
    
    // ===================================
    // Animate Genre Bars on Scroll
    // ===================================
    const genreBars = document.querySelectorAll('.genre-bar-fill');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    genreBars.forEach(bar => observer.observe(bar));
    
    // ===================================
    // Animate Rating Bars on Scroll
    // ===================================
    const ratingBars = document.querySelectorAll('.rating-bar-fill');
    
    const ratingObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
                ratingObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    ratingBars.forEach(bar => ratingObserver.observe(bar));
    
    // ===================================
    // Smooth Scroll to Section
    // ===================================
    function scrollToSection(sectionClass) {
        const section = document.querySelector(`.${sectionClass}`);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    // ===================================
    // Keyboard Shortcuts
    // ===================================
    document.addEventListener('keydown', function(e) {
        // F to follow/unfollow
        if (e.key.toLowerCase() === 'f' && !e.target.matches('input, textarea')) {
            followBtn?.click();
        }
        
        // S to share
        if (e.key.toLowerCase() === 's' && !e.target.matches('input, textarea')) {
            shareBtn?.click();
        }
    });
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
    
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        padding: 1rem 1.5rem;
        background: var(--dark-light);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-xl);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--white);
        z-index: 10000;
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateY(0)';
        notification.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateY(100px)';
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}
