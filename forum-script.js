// Forum Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Forum Tab Filtering
    // ===================================
    const forumTabs = document.querySelectorAll('.forum-tab');
    const threadItems = document.querySelectorAll('.thread-item');
    
    forumTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            forumTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            const category = this.getAttribute('data-tab');
            filterThreads(category);
        });
    });
    
    function filterThreads(category) {
        threadItems.forEach(thread => {
            const threadCategory = thread.querySelector('.thread-category')?.textContent.toLowerCase().replace(/\s+/g, '-');
            
            if (category === 'all') {
                thread.style.display = 'grid';
            } else if (threadCategory && threadCategory.includes(category.toLowerCase())) {
                thread.style.display = 'grid';
            } else {
                thread.style.display = 'none';
            }
        });
        
        if (category !== 'all') {
            showNotification(`Filtered by ${category.replace('-', ' ')}`, 'info');
        }
    }
    
    // ===================================
    // Search Functionality
    // ===================================
    const searchInput = document.querySelector('.forum-search .search-input');
    
    if (searchInput) {
        let searchTimeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            
            searchTimeout = setTimeout(() => {
                const query = this.value.toLowerCase().trim();
                
                if (query === '') {
                    threadItems.forEach(thread => {
                        thread.style.display = 'grid';
                    });
                    return;
                }
                
                let visibleCount = 0;
                
                threadItems.forEach(thread => {
                    const title = thread.querySelector('.thread-title')?.textContent.toLowerCase() || '';
                    const excerpt = thread.querySelector('.thread-excerpt')?.textContent.toLowerCase() || '';
                    const author = thread.querySelector('.thread-author')?.textContent.toLowerCase() || '';
                    
                    if (title.includes(query) || excerpt.includes(query) || author.includes(query)) {
                        thread.style.display = 'grid';
                        visibleCount++;
                    } else {
                        thread.style.display = 'none';
                    }
                });
                
                if (visibleCount === 0) {
                    showEmptyState();
                } else {
                    hideEmptyState();
                }
            }, 300);
        });
    }
    
    // ===================================
    // Empty State
    // ===================================
    function showEmptyState() {
        let emptyState = document.querySelector('.empty-state');
        
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.style.cssText = 'text-align: center; padding: 3rem; color: var(--gray-light);';
            emptyState.innerHTML = `
                <i class="fas fa-search" style="font-size: 3rem; color: var(--gray); margin-bottom: 1rem;"></i>
                <h3 style="margin-bottom: 0.5rem;">No threads found</h3>
                <p>Try adjusting your search query</p>
            `;
            document.querySelector('.threads-list').appendChild(emptyState);
        }
        
        emptyState.style.display = 'block';
    }
    
    function hideEmptyState() {
        const emptyState = document.querySelector('.empty-state');
        if (emptyState) {
            emptyState.style.display = 'none';
        }
    }
    
    // ===================================
    // Thread Click Handler
    // ===================================
    threadItems.forEach(thread => {
        thread.addEventListener('click', function() {
            const threadTitle = this.querySelector('.thread-title')?.textContent;
            console.log('Opening thread:', threadTitle);
            // In production: window.location.href = 'thread-detail.html?id=' + threadId;
            showNotification('Opening thread...', 'info');
        });
    });
    
    // ===================================
    // New Thread Button
    // ===================================
    const newThreadBtn = document.getElementById('newThreadBtn');
    
    if (newThreadBtn) {
        newThreadBtn.addEventListener('click', function() {
            showNotification('Please sign in to create a new thread', 'info');
            // In production: window.location.href = 'new-thread.html';
        });
    }
    
    // ===================================
    // Category Items Click
    // ===================================
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const categoryName = this.querySelector('h5').textContent.toLowerCase().replace(/\s+/g, '-');
            
            // Update active tab
            forumTabs.forEach(tab => {
                tab.classList.remove('active');
                if (tab.getAttribute('data-tab') === categoryName) {
                    tab.classList.add('active');
                }
            });
            
            filterThreads(categoryName);
            
            // Scroll to top of threads
            document.querySelector('.forum-main').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
    
    // ===================================
    // Tags Click
    // ===================================
    const tags = document.querySelectorAll('.tag');
    
    tags.forEach(tag => {
        tag.addEventListener('click', function() {
            const tagText = this.textContent.toLowerCase();
            searchInput.value = tagText;
            searchInput.dispatchEvent(new Event('input'));
            
            // Scroll to search
            document.querySelector('.forum-search').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
    
    // ===================================
    // Pagination
    // ===================================
    const pageButtons = document.querySelectorAll('.page-btn');
    
    pageButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.disabled) return;
            
            // Remove active from all
            pageButtons.forEach(b => b.classList.remove('active'));
            
            // Add active to clicked (if it's a number)
            if (!this.querySelector('i')) {
                this.classList.add('active');
            }
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            showNotification('Loading page...', 'info');
        });
    });
    
    // ===================================
    // Active Members Click
    // ===================================
    const memberItems = document.querySelectorAll('.member-item');
    
    memberItems.forEach(member => {
        member.addEventListener('click', function() {
            const memberName = this.querySelector('h5').textContent;
            console.log('Viewing profile:', memberName);
            // In production: window.location.href = 'profile.html?user=' + userId;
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
        
        // N to create new thread (if not in input)
        if (e.key.toLowerCase() === 'n' && !e.target.matches('input, textarea')) {
            newThreadBtn?.click();
        }
    });
    
    // ===================================
    // Real-time Updates Simulation
    // ===================================
    function simulateNewThread() {
        // Simulate a new thread appearing every 2 minutes
        setInterval(() => {
            const firstThread = document.querySelector('.thread-item:not(.pinned)');
            if (firstThread) {
                // Flash effect
                firstThread.style.background = 'rgba(139, 92, 246, 0.15)';
                setTimeout(() => {
                    firstThread.style.background = '';
                }, 2000);
                
                // Update time
                const timeElement = firstThread.querySelector('.thread-time');
                if (timeElement) {
                    timeElement.innerHTML = '<i class="fas fa-clock"></i> Just now';
                }
            }
        }, 120000); // Every 2 minutes
    }
    
    // Uncomment to enable real-time simulation
    // simulateNewThread();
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
    
    // Add notification styles if not already in CSS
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
