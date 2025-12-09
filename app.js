// ==================== LAVA BYTES RECORDS - FRONTEND APPLICATION ====================
// Main JavaScript for Album DJ App

// ==================== CONFIGURATION ====================
const API_BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:3000/api' 
    : '/api';

// ==================== STATE MANAGEMENT ====================
const state = {
    user: null,
    token: localStorage.getItem('token'),
    albums: [],
    currentAlbum: null,
    currentTrackIndex: 0,
    isPlaying: false,
    djEnabled: true,
    volume: 0.7
};

// ==================== DOM ELEMENTS ====================
const elements = {
    // Navigation
    navLinks: document.querySelectorAll('.nav-link'),
    navAuth: document.getElementById('navAuth'),
    navUser: document.getElementById('navUser'),
    userName: document.getElementById('userName'),
    loginBtn: document.getElementById('loginBtn'),
    registerBtn: document.getElementById('registerBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    
    // Pages
    pages: document.querySelectorAll('.page'),
    
    // Modals
    loginModal: document.getElementById('loginModal'),
    registerModal: document.getElementById('registerModal'),
    albumModal: document.getElementById('albumModal'),
    trackModal: document.getElementById('trackModal'),
    albumDetailModal: document.getElementById('albumDetailModal'),
    
    // Forms
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    albumForm: document.getElementById('albumForm'),
    trackForm: document.getElementById('trackForm'),
    
    // Albums
    albumsGrid: document.getElementById('albumsGrid'),
    emptyAlbums: document.getElementById('emptyAlbums'),
    
    // Player
    albumSelect: document.getElementById('albumSelect'),
    selectAlbumView: document.getElementById('selectAlbumView'),
    playerView: document.getElementById('playerView'),
    playerArtwork: document.getElementById('playerArtwork'),
    playerTrackNumber: document.getElementById('playerTrackNumber'),
    playerTrackTitle: document.getElementById('playerTrackTitle'),
    playerArtist: document.getElementById('playerArtist'),
    playerAlbum: document.getElementById('playerAlbum'),
    playerCredits: document.getElementById('playerCredits'),
    playlistTracks: document.getElementById('playlistTracks'),
    
    // Audio Controls
    playBtn: document.getElementById('playBtn'),
    pauseBtn: document.getElementById('pauseBtn'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    progressSlider: document.getElementById('progressSlider'),
    progressFill: document.getElementById('progressFill'),
    currentTime: document.getElementById('currentTime'),
    totalTime: document.getElementById('totalTime'),
    volumeSlider: document.getElementById('volumeSlider'),
    djToggle: document.getElementById('djToggle'),
    
    // Audio Elements
    djAudio: document.getElementById('djAudio'),
    trackAudio: document.getElementById('trackAudio')
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    
    // Check if user is logged in
    if (state.token) {
        verifyToken();
    }
});

function initializeApp() {
    console.log('🎵 Lava Bytes Records - Initializing...');
    
    // Set initial volume
    if (elements.trackAudio) {
        elements.trackAudio.volume = state.volume;
    }
    if (elements.djAudio) {
        elements.djAudio.volume = 1.0;
    }
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Navigation
    elements.navLinks.forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Auth buttons
    if (elements.loginBtn) elements.loginBtn.addEventListener('click', () => openModal('login'));
    if (elements.registerBtn) elements.registerBtn.addEventListener('click', () => openModal('register'));
    if (elements.logoutBtn) elements.logoutBtn.addEventListener('click', handleLogout);
    
    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            closeModal(e.target.closest('.modal').id);
        });
    });
    
    // Close modal on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Forms
    if (elements.loginForm) elements.loginForm.addEventListener('submit', handleLogin);
    if (elements.registerForm) elements.registerForm.addEventListener('submit', handleRegister);
    if (elements.albumForm) elements.albumForm.addEventListener('submit', handleAlbumSubmit);
    if (elements.trackForm) elements.trackForm.addEventListener('submit', handleTrackSubmit);
    
    // Album buttons
    document.getElementById('newAlbumBtn')?.addEventListener('click', () => openAlbumModal());
    document.getElementById('emptyNewAlbumBtn')?.addEventListener('click', () => openAlbumModal());
    document.getElementById('albumCancel')?.addEventListener('click', () => closeModal('albumModal'));
    document.getElementById('trackCancel')?.addEventListener('click', () => closeModal('trackModal'));
    
    // Hero buttons
    document.getElementById('heroGetStarted')?.addEventListener('click', () => {
        if (state.token) {
            showPage('albums');
        } else {
            openModal('register');
        }
    });
    
    // Modal switchers
    document.getElementById('showRegister')?.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal('loginModal');
        openModal('register');
    });
    
    document.getElementById('showLogin')?.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal('registerModal');
        openModal('login');
    });
    
    // Player controls
    if (elements.albumSelect) elements.albumSelect.addEventListener('change', handleAlbumSelect);
    if (elements.playBtn) elements.playBtn.addEventListener('click', handlePlay);
    if (elements.pauseBtn) elements.pauseBtn.addEventListener('click', handlePause);
    if (elements.prevBtn) elements.prevBtn.addEventListener('click', handlePrevTrack);
    if (elements.nextBtn) elements.nextBtn.addEventListener('click', handleNextTrack);
    if (elements.progressSlider) elements.progressSlider.addEventListener('input', handleProgressChange);
    if (elements.volumeSlider) elements.volumeSlider.addEventListener('input', handleVolumeChange);
    if (elements.djToggle) elements.djToggle.addEventListener('change', handleDJToggle);
    
    // Track audio events
    if (elements.trackAudio) {
        elements.trackAudio.addEventListener('timeupdate', updateProgress);
        elements.trackAudio.addEventListener('ended', handleTrackEnded);
        elements.trackAudio.addEventListener('loadedmetadata', updateDuration);
    }
    
    // DJ audio events
    if (elements.djAudio) {
        elements.djAudio.addEventListener('ended', playCurrentTrack);
    }
    
    // Artwork preview
    document.getElementById('albumArtwork')?.addEventListener('change', previewArtwork);
}

// ==================== AUTHENTICATION ====================
async function verifyToken() {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
            headers: {
                'Authorization': `Bearer ${state.token}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            state.user = data.user;
            updateUIForLoggedInUser();
            loadUserAlbums();
        } else {
            handleLogout();
        }
    } catch (error) {
        console.error('Token verification failed:', error);
        handleLogout();
    }
}

async function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const errorEl = document.getElementById('loginError');
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            state.token = data.token;
            state.user = data.user;
            localStorage.setItem('token', data.token);
            
            updateUIForLoggedInUser();
            closeModal('loginModal');
            showPage('albums');
            loadUserAlbums();
            
            elements.loginForm.reset();
        } else {
            showError(errorEl, data.error || 'Login failed');
        }
    } catch (error) {
        console.error('Login error:', error);
        showError(errorEl, 'Network error. Please try again.');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('registerFirstName').value;
    const lastName = document.getElementById('registerLastName').value;
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const errorEl = document.getElementById('registerError');
    
    if (password !== confirmPassword) {
        showError(errorEl, 'Passwords do not match');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ firstName, lastName, username, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            state.token = data.token;
            state.user = data.user;
            localStorage.setItem('token', data.token);
            
            updateUIForLoggedInUser();
            closeModal('registerModal');
            showPage('albums');
            
            elements.registerForm.reset();
        } else {
            showError(errorEl, data.error || 'Registration failed');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showError(errorEl, 'Network error. Please try again.');
    }
}

function handleLogout() {
    state.token = null;
    state.user = null;
    state.albums = [];
    state.currentAlbum = null;
    localStorage.removeItem('token');
    
    updateUIForLoggedOutUser();
    showPage('home');
}

function updateUIForLoggedInUser() {
    if (elements.navAuth) elements.navAuth.classList.add('hidden');
    if (elements.navUser) elements.navUser.classList.remove('hidden');
    if (elements.userName && state.user) {
        elements.userName.textContent = state.user.firstName || state.user.username;
    }
}

function updateUIForLoggedOutUser() {
    if (elements.navAuth) elements.navAuth.classList.remove('hidden');
    if (elements.navUser) elements.navUser.classList.add('hidden');
}

// ==================== NAVIGATION ====================
function handleNavigation(e) {
    e.preventDefault();
    const page = e.target.dataset.page;
    
    // Check if user needs to be logged in
    if (['albums', 'player'].includes(page) && !state.token) {
        openModal('login');
        return;
    }
    
    showPage(page);
}

function showPage(pageName) {
    // Update nav links
    elements.navLinks.forEach(link => {
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Update pages
    elements.pages.forEach(page => {
        if (page.id === pageName) {
            page.classList.add('active');
        } else {
            page.classList.remove('active');
        }
    });
    
    // Load content if needed
    if (pageName === 'albums' && state.token) {
        loadUserAlbums();
    } else if (pageName === 'player' && state.token) {
        loadPlayerAlbums();
    }
}

// ==================== MODALS ====================
function openModal(modalName) {
    const modalId = modalName.includes('Modal') ? modalName : `${modalName}Modal`;
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        // Clear any previous errors
        const errorEl = modal.querySelector('.error-message');
        if (errorEl) errorEl.classList.remove('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

function showError(element, message) {
    if (element) {
        element.textContent = message;
        element.classList.add('active');
    }
}

// ==================== ALBUMS ====================
async function loadUserAlbums() {
    try {
        const response = await fetch(`${API_BASE_URL}/albums`, {
            headers: {
                'Authorization': `Bearer ${state.token}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            state.albums = data.albums;
            renderAlbums();
        }
    } catch (error) {
        console.error('Failed to load albums:', error);
    }
}

function renderAlbums() {
    const grid = elements.albumsGrid;
    const empty = elements.emptyAlbums;
    
    if (!grid || !empty) return;
    
    if (state.albums.length === 0) {
        grid.innerHTML = '';
        grid.style.display = 'none';
        empty.style.display = 'block';
    } else {
        empty.style.display = 'none';
        grid.style.display = 'grid';
        
        grid.innerHTML = state.albums.map(album => `
            <div class="album-card" data-album-id="${album._id}">
                <div class="album-card-artwork">
                    ${album.albumArtwork 
                        ? `<img src="${album.albumArtwork}" alt="${album.albumTitle}">` 
                        : '💿'}
                </div>
                <div class="album-card-content">
                    <h3 class="album-card-title">${album.albumTitle}</h3>
                    <p class="album-card-artist">${album.artistName}</p>
                    <div class="album-card-meta">
                        <span>${album.tracks.length} tracks</span>
                        ${album.releaseYear ? `<span>${album.releaseYear}</span>` : ''}
                    </div>
                    <div class="album-card-actions">
                        <button class="btn btn-primary btn-add-track" data-album-id="${album._id}">+ Track</button>
                        <button class="btn btn-secondary btn-view-album" data-album-id="${album._id}">View</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add event listeners
        grid.querySelectorAll('.btn-add-track').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openTrackModal(btn.dataset.albumId);
            });
        });
        
        grid.querySelectorAll('.btn-view-album').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                viewAlbumDetails(btn.dataset.albumId);
            });
        });
    }
}

function openAlbumModal(albumId = null) {
    openModal('albumModal');
    
    if (albumId) {
        // Edit mode - load album data
        const album = state.albums.find(a => a._id === albumId);
        if (album) {
            document.getElementById('albumModalTitle').textContent = 'Edit Album';
            document.getElementById('albumArtist').value = album.artistName;
            document.getElementById('albumTitle').value = album.albumTitle;
            document.getElementById('albumYear').value = album.releaseYear || '';
            document.getElementById('albumGenre').value = album.genre || '';
        }
    } else {
        // New album mode
        document.getElementById('albumModalTitle').textContent = 'New Album';
        elements.albumForm.reset();
        document.getElementById('artworkPreview').innerHTML = '';
    }
}

async function handleAlbumSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(elements.albumForm);
    const errorEl = document.getElementById('albumError');
    
    try {
        const response = await fetch(`${API_BASE_URL}/albums`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${state.token}`
            },
            body: formData
        });
        
        const data = await response.json();
        
        if (response.ok) {
            closeModal('albumModal');
            loadUserAlbums();
            elements.albumForm.reset();
            document.getElementById('artworkPreview').innerHTML = '';
        } else {
            showError(errorEl, data.error || 'Failed to create album');
        }
    } catch (error) {
        console.error('Album creation error:', error);
        showError(errorEl, 'Network error. Please try again.');
    }
}

function openTrackModal(albumId) {
    openModal('trackModal');
    document.getElementById('trackAlbumId').value = albumId;
    
    // Suggest next track number
    const album = state.albums.find(a => a._id === albumId);
    if (album) {
        const nextTrackNumber = album.tracks.length + 1;
        document.getElementById('trackNumber').value = nextTrackNumber;
    }
}

async function handleTrackSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(elements.trackForm);
    const albumId = document.getElementById('trackAlbumId').value;
    const errorEl = document.getElementById('trackError');
    
    try {
        const response = await fetch(`${API_BASE_URL}/albums/${albumId}/tracks`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${state.token}`
            },
            body: formData
        });
        
        const data = await response.json();
        
        if (response.ok) {
            closeModal('trackModal');
            loadUserAlbums();
            elements.trackForm.reset();
        } else {
            showError(errorEl, data.error || 'Failed to upload track');
        }
    } catch (error) {
        console.error('Track upload error:', error);
        showError(errorEl, 'Network error. Please try again.');
    }
}

function viewAlbumDetails(albumId) {
    const album = state.albums.find(a => a._id === albumId);
    if (!album) return;
    
    const content = document.getElementById('albumDetailContent');
    content.innerHTML = `
        <div style="display: grid; grid-template-columns: 300px 1fr; gap: 2rem; margin-bottom: 2rem;">
            <div class="album-artwork-container">
                ${album.albumArtwork 
                    ? `<img src="${album.albumArtwork}" alt="${album.albumTitle}" style="width: 100%; border-radius: 12px;">` 
                    : '<div style="width: 100%; aspect-ratio: 1; background: #2a2a2a; display: flex; align-items: center; justify-content: center; font-size: 5rem; border-radius: 12px;">💿</div>'}
            </div>
            <div>
                <h2 style="font-size: 2rem; margin-bottom: 0.5rem;">${album.albumTitle}</h2>
                <p style="font-size: 1.3rem; color: #b3b3b3; margin-bottom: 1rem;">${album.artistName}</p>
                <div style="display: flex; gap: 1rem; margin-bottom: 1rem; color: #757575;">
                    ${album.releaseYear ? `<span>📅 ${album.releaseYear}</span>` : ''}
                    ${album.genre ? `<span>🎵 ${album.genre}</span>` : ''}
                    <span>💿 ${album.tracks.length} tracks</span>
                </div>
                <button class="btn btn-primary" onclick="playAlbumFromDetails('${album._id}')">▶️ Play Album</button>
            </div>
        </div>
        <h3 style="margin-bottom: 1rem;">Tracks</h3>
        <div class="playlist-tracks">
            ${album.tracks.map(track => `
                <div class="playlist-track">
                    <div class="playlist-track-number">${track.trackNumber}</div>
                    <div class="playlist-track-info">
                        <div class="playlist-track-title">${track.title}</div>
                        ${track.credits ? `<div style="font-size: 0.9rem; color: #757575; margin-top: 0.3rem;">${track.credits}</div>` : ''}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    openModal('albumDetailModal');
}

window.playAlbumFromDetails = function(albumId) {
    closeModal('albumDetailModal');
    showPage('player');
    setTimeout(() => {
        elements.albumSelect.value = albumId;
        handleAlbumSelect();
    }, 100);
};

function previewArtwork(e) {
    const file = e.target.files[0];
    const preview = document.getElementById('artworkPreview');
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
        };
        reader.readAsDataURL(file);
    }
}

// ==================== PLAYER ====================
async function loadPlayerAlbums() {
    if (state.albums.length === 0) {
        await loadUserAlbums();
    }
    
    // Populate album select
    if (elements.albumSelect) {
        elements.albumSelect.innerHTML = '<option value="">Choose an album...</option>' +
            state.albums.map(album => 
                `<option value="${album._id}">${album.artistName} - ${album.albumTitle}</option>`
            ).join('');
    }
}

function handleAlbumSelect() {
    const albumId = elements.albumSelect.value;
    if (!albumId) {
        elements.selectAlbumView.style.display = 'block';
        elements.playerView.classList.add('hidden');
        return;
    }
    
    state.currentAlbum = state.albums.find(a => a._id === albumId);
    if (state.currentAlbum && state.currentAlbum.tracks.length > 0) {
        elements.selectAlbumView.style.display = 'none';
        elements.playerView.classList.remove('hidden');
        
        state.currentTrackIndex = 0;
        loadTrack(0);
        renderPlaylist();
    }
}

function loadTrack(index) {
    if (!state.currentAlbum || !state.currentAlbum.tracks[index]) return;
    
    const track = state.currentAlbum.tracks[index];
    state.currentTrackIndex = index;
    
    // Update UI
    if (elements.playerArtwork) {
        elements.playerArtwork.src = state.currentAlbum.albumArtwork || '';
        elements.playerArtwork.alt = state.currentAlbum.albumTitle;
    }
    
    if (elements.playerTrackNumber) elements.playerTrackNumber.textContent = `Track ${track.trackNumber}`;
    if (elements.playerTrackTitle) elements.playerTrackTitle.textContent = track.title;
    if (elements.playerArtist) elements.playerArtist.textContent = state.currentAlbum.artistName;
    if (elements.playerAlbum) elements.playerAlbum.textContent = state.currentAlbum.albumTitle;
    if (elements.playerCredits) {
        elements.playerCredits.textContent = track.credits || '';
        elements.playerCredits.style.display = track.credits ? 'block' : 'none';
    }
    
    // Load audio
    if (elements.trackAudio) {
        elements.trackAudio.src = track.filePath;
        elements.trackAudio.load();
    }
    
    // Update playlist active state
    updatePlaylistActiveTrack();
}

function renderPlaylist() {
    if (!state.currentAlbum || !elements.playlistTracks) return;
    
    elements.playlistTracks.innerHTML = state.currentAlbum.tracks.map((track, index) => `
        <div class="playlist-track ${index === state.currentTrackIndex ? 'active' : ''}" data-track-index="${index}">
            <div class="playlist-track-number">${track.trackNumber}</div>
            <div class="playlist-track-info">
                <div class="playlist-track-title">${track.title}</div>
                <div class="playlist-track-duration">${track.duration ? formatTime(track.duration) : ''}</div>
            </div>
        </div>
    `).join('');
    
    // Add click listeners
    elements.playlistTracks.querySelectorAll('.playlist-track').forEach(el => {
        el.addEventListener('click', () => {
            const index = parseInt(el.dataset.trackIndex);
            loadTrack(index);
            if (state.djEnabled) {
                playDJAnnouncement();
            } else {
                playCurrentTrack();
            }
        });
    });
}

function updatePlaylistActiveTrack() {
    if (!elements.playlistTracks) return;
    
    elements.playlistTracks.querySelectorAll('.playlist-track').forEach((el, index) => {
        if (index === state.currentTrackIndex) {
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });
}

function handlePlay() {
    if (state.djEnabled) {
        playDJAnnouncement();
    } else {
        playCurrentTrack();
    }
}

function playDJAnnouncement() {
    if (!state.currentAlbum) return;
    
    const track = state.currentAlbum.tracks[state.currentTrackIndex];
    const announcement = `Coming up next, track ${track.trackNumber}, ${track.title}, by ${state.currentAlbum.artistName}, from the album ${state.currentAlbum.albumTitle}.`;
    
    // Use Web Speech API for DJ announcement
    if ('speechSynthesis' in window) {
        // Stop any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(announcement);
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        
        // Get available voices
        const voices = window.speechSynthesis.getVoices();
        // Prefer English voices
        const preferredVoice = voices.find(voice => voice.lang.startsWith('en') && voice.name.includes('Male')) 
            || voices.find(voice => voice.lang.startsWith('en'));
        
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }
        
        utterance.onend = () => {
            playCurrentTrack();
        };
        
        window.speechSynthesis.speak(utterance);
        
        // Update UI
        elements.playBtn.classList.add('hidden');
        elements.pauseBtn.classList.remove('hidden');
        state.isPlaying = true;
    } else {
        // Fallback: play track directly
        playCurrentTrack();
    }
}

function playCurrentTrack() {
    if (elements.trackAudio) {
        elements.trackAudio.play();
        elements.playBtn.classList.add('hidden');
        elements.pauseBtn.classList.remove('hidden');
        state.isPlaying = true;
    }
}

function handlePause() {
    // Stop speech if playing
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    
    if (elements.trackAudio) {
        elements.trackAudio.pause();
        elements.pauseBtn.classList.add('hidden');
        elements.playBtn.classList.remove('hidden');
        state.isPlaying = false;
    }
}

function handlePrevTrack() {
    if (state.currentTrackIndex > 0) {
        loadTrack(state.currentTrackIndex - 1);
        if (state.isPlaying) {
            handlePlay();
        }
    }
}

function handleNextTrack() {
    if (state.currentAlbum && state.currentTrackIndex < state.currentAlbum.tracks.length - 1) {
        loadTrack(state.currentTrackIndex + 1);
        if (state.isPlaying) {
            handlePlay();
        }
    }
}

function handleTrackEnded() {
    if (state.currentAlbum && state.currentTrackIndex < state.currentAlbum.tracks.length - 1) {
        handleNextTrack();
    } else {
        // Album finished
        handlePause();
    }
}

function handleProgressChange(e) {
    if (elements.trackAudio && elements.trackAudio.duration) {
        const time = (e.target.value / 100) * elements.trackAudio.duration;
        elements.trackAudio.currentTime = time;
    }
}

function updateProgress() {
    if (!elements.trackAudio || !elements.trackAudio.duration) return;
    
    const percent = (elements.trackAudio.currentTime / elements.trackAudio.duration) * 100;
    
    if (elements.progressSlider) elements.progressSlider.value = percent;
    if (elements.progressFill) elements.progressFill.style.width = percent + '%';
    if (elements.currentTime) elements.currentTime.textContent = formatTime(elements.trackAudio.currentTime);
}

function updateDuration() {
    if (elements.trackAudio && elements.totalTime) {
        elements.totalTime.textContent = formatTime(elements.trackAudio.duration);
    }
}

function handleVolumeChange(e) {
    const volume = e.target.value / 100;
    state.volume = volume;
    if (elements.trackAudio) {
        elements.trackAudio.volume = volume;
    }
}

function handleDJToggle(e) {
    state.djEnabled = e.target.checked;
}

function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ==================== UTILITY FUNCTIONS ====================
// Load voices when available
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        console.log('🎙️ Speech synthesis voices loaded');
    };
}

console.log('✅ Lava Bytes Records - Application Ready');
