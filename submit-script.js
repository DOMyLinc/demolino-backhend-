// Submit Track Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Form Step Navigation
    // ===================================
    let currentStep = 1;
    const totalSteps = 4;
    const formSteps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const form = document.getElementById('submitForm');
    
    // Navigation Functions
    function showStep(step) {
        formSteps.forEach((s, index) => {
            s.classList.remove('active');
            if (index === step - 1) {
                s.classList.add('active');
            }
        });
        
        progressSteps.forEach((s, index) => {
            s.classList.remove('active');
            if (index === step - 1) {
                s.classList.add('active');
            }
            if (index < step - 1) {
                s.classList.add('completed');
            } else {
                s.classList.remove('completed');
            }
        });
        
        // Update buttons
        prevBtn.style.display = step === 1 ? 'none' : 'block';
        nextBtn.style.display = step === totalSteps ? 'none' : 'block';
        submitBtn.style.display = step === totalSteps ? 'block' : 'none';
        
        currentStep = step;
        
        // Scroll to top of form
        document.querySelector('.form-column').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Next Button
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (validateStep(currentStep)) {
                if (currentStep < totalSteps) {
                    showStep(currentStep + 1);
                }
            }
        });
    }
    
    // Previous Button
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentStep > 1) {
                showStep(currentStep - 1);
            }
        });
    }
    
    // ===================================
    // Step Validation
    // ===================================
    function validateStep(step) {
        const currentFormStep = formSteps[step - 1];
        
        if (step === 1) {
            // Check if file is uploaded
            const uploadSuccess = document.getElementById('uploadSuccess');
            if (uploadSuccess.style.display === 'none') {
                showNotification('Please upload a track file first', 'error');
                return false;
            }
        }
        
        if (step === 2) {
            // Validate required fields
            const title = document.getElementById('trackTitle').value.trim();
            const artist = document.getElementById('artistName').value.trim();
            const genre = document.getElementById('genre').value;
            const description = document.getElementById('description').value.trim();
            
            if (!title) {
                showNotification('Please enter a track title', 'error');
                document.getElementById('trackTitle').focus();
                return false;
            }
            
            if (!artist) {
                showNotification('Please enter your artist name', 'error');
                document.getElementById('artistName').focus();
                return false;
            }
            
            if (!genre) {
                showNotification('Please select a genre', 'error');
                document.getElementById('genre').focus();
                return false;
            }
            
            if (!description) {
                showNotification('Please add a description', 'error');
                document.getElementById('description').focus();
                return false;
            }
            
            if (description.length < 50) {
                showNotification('Description should be at least 50 characters', 'error');
                document.getElementById('description').focus();
                return false;
            }
        }
        
        if (step === 4) {
            // Check terms acceptance
            const termsCheckbox = document.getElementById('termsCheckbox');
            if (!termsCheckbox.checked) {
                showNotification('Please accept the Terms of Service', 'error');
                termsCheckbox.focus();
                return false;
            }
        }
        
        return true;
    }
    
    // ===================================
    // File Upload - Drag & Drop
    // ===================================
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const browseBtn = document.getElementById('browseBtn');
    const uploadProgress = document.getElementById('uploadProgress');
    const uploadSuccess = document.getElementById('uploadSuccess');
    const changeFileBtn = document.getElementById('changeFileBtn');
    
    // Browse button click
    if (browseBtn) {
        browseBtn.addEventListener('click', function() {
            fileInput.click();
        });
    }
    
    // File input change
    if (fileInput) {
        fileInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                handleFile(this.files[0]);
            }
        });
    }
    
    // Drag and drop events
    if (uploadArea) {
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('drag-over');
        });
        
        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
        });
        
        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFile(files[0]);
            }
        });
        
        uploadArea.addEventListener('click', function() {
            if (uploadSuccess.style.display === 'none') {
                fileInput.click();
            }
        });
    }
    
    // Change file button
    if (changeFileBtn) {
        changeFileBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            resetUpload();
            fileInput.click();
        });
    }
    
    // Handle file upload
    function handleFile(file) {
        // Validate file type
        const allowedTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/flac'];
        const fileName = file.name.toLowerCase();
        const isValidType = allowedTypes.includes(file.type) || 
                           fileName.endsWith('.mp3') || 
                           fileName.endsWith('.wav') || 
                           fileName.endsWith('.flac');
        
        if (!isValidType) {
            showNotification('Invalid file type. Please upload MP3, WAV, or FLAC', 'error');
            return;
        }
        
        // Validate file size (50MB max)
        const maxSize = 50 * 1024 * 1024; // 50MB in bytes
        if (file.size > maxSize) {
            showNotification('File too large. Maximum size is 50MB', 'error');
            return;
        }
        
        // Show progress
        document.querySelector('.upload-content').style.display = 'none';
        uploadProgress.style.display = 'block';
        document.getElementById('fileName').textContent = file.name;
        
        // Simulate upload progress
        simulateUpload(file);
    }
    
    function simulateUpload(file) {
        const progressFill = document.getElementById('progressFill');
        const progressPercent = document.getElementById('progressPercent');
        const fileSize = document.getElementById('fileSize');
        const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                setTimeout(() => {
                    uploadProgress.style.display = 'none';
                    uploadSuccess.style.display = 'block';
                    document.getElementById('uploadedFileName').textContent = file.name;
                    showNotification('Track uploaded successfully!', 'success');
                }, 500);
            }
            
            progressFill.style.width = progress + '%';
            progressPercent.textContent = Math.round(progress) + '%';
            fileSize.textContent = `${(fileSizeMB * (progress / 100)).toFixed(2)} MB / ${fileSizeMB} MB`;
        }, 200);
    }
    
    function resetUpload() {
        document.querySelector('.upload-content').style.display = 'block';
        uploadProgress.style.display = 'none';
        uploadSuccess.style.display = 'none';
        fileInput.value = '';
    }
    
    // ===================================
    // Cover Art Upload
    // ===================================
    const coverInput = document.getElementById('coverInput');
    const uploadCoverBtn = document.getElementById('uploadCoverBtn');
    const coverPreview = document.getElementById('coverPreview');
    
    if (uploadCoverBtn) {
        uploadCoverBtn.addEventListener('click', function() {
            coverInput.click();
        });
    }
    
    if (coverInput) {
        coverInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                const file = this.files[0];
                
                // Validate file type
                if (!file.type.startsWith('image/')) {
                    showNotification('Please upload an image file', 'error');
                    return;
                }
                
                // Preview image
                const reader = new FileReader();
                reader.onload = function(e) {
                    coverPreview.innerHTML = `<img src="${e.target.result}" alt="Cover Art">`;
                    showNotification('Cover art uploaded', 'success');
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    if (coverPreview) {
        coverPreview.addEventListener('click', function() {
            coverInput.click();
        });
    }
    
    // ===================================
    // Character Counter
    // ===================================
    const descriptionTextarea = document.getElementById('description');
    const charCounter = document.querySelector('.char-counter');
    
    if (descriptionTextarea && charCounter) {
        descriptionTextarea.addEventListener('input', function() {
            const length = this.value.length;
            charCounter.textContent = `${length} / 500`;
            
            if (length > 500) {
                this.value = this.value.substring(0, 500);
                charCounter.textContent = '500 / 500';
            }
        });
    }
    
    // ===================================
    // Form Submission
    // ===================================
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!validateStep(4)) {
                return;
            }
            
            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                showSuccessMessage();
            }, 2000);
        });
    }
    
    function showSuccessMessage() {
        // Hide form
        form.style.display = 'none';
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <h3>Track Submitted Successfully!</h3>
            <p>Your track has been submitted and is now being processed. You'll receive a notification once it's live on the platform.</p>
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <a href="profile.html" class="btn-primary">View My Profile</a>
                <a href="discover.html" class="btn-outline">Discover Music</a>
            </div>
        `;
        
        document.querySelector('.form-column').appendChild(successMessage);
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        showNotification('Track submitted successfully!', 'success');
    }
    
    // ===================================
    // Auto-save to Local Storage
    // ===================================
    function saveFormData() {
        const formData = {
            trackTitle: document.getElementById('trackTitle')?.value || '',
            artistName: document.getElementById('artistName')?.value || '',
            genre: document.getElementById('genre')?.value || '',
            subgenre: document.getElementById('subgenre')?.value || '',
            description: document.getElementById('description')?.value || '',
            releaseYear: document.getElementById('releaseYear')?.value || '',
            bpm: document.getElementById('bpm')?.value || '',
            tags: document.getElementById('tags')?.value || '',
            producer: document.getElementById('producer')?.value || '',
            featuring: document.getElementById('featuring')?.value || ''
        };
        
        localStorage.setItem('trackSubmissionDraft', JSON.stringify(formData));
    }
    
    function loadFormData() {
        const savedData = localStorage.getItem('trackSubmissionDraft');
        if (savedData) {
            const formData = JSON.parse(savedData);
            
            Object.keys(formData).forEach(key => {
                const input = document.getElementById(key);
                if (input && formData[key]) {
                    input.value = formData[key];
                }
            });
            
            showNotification('Draft restored', 'info');
        }
    }
    
    // Auto-save every 30 seconds
    setInterval(saveFormData, 30000);
    
    // Save on form field changes
    form.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('change', saveFormData);
    });
    
    // Load saved data on page load
    // loadFormData(); // Uncomment to enable auto-restore
    
    // Clear saved data on successful submission
    function clearFormData() {
        localStorage.removeItem('trackSubmissionDraft');
    }
    
    // ===================================
    // Keyboard Shortcuts
    // ===================================
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter to go to next step
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            if (currentStep < totalSteps) {
                nextBtn.click();
            } else {
                submitBtn.click();
            }
        }
        
        // Ctrl/Cmd + Left Arrow for previous step
        if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowLeft') {
            if (currentStep > 1) {
                prevBtn.click();
            }
        }
        
        // Ctrl/Cmd + Right Arrow for next step
        if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowRight') {
            if (currentStep < totalSteps) {
                nextBtn.click();
            }
        }
    });
    
    // ===================================
    // Progress Step Click Navigation
    // ===================================
    progressSteps.forEach((step, index) => {
        step.addEventListener('click', function() {
            const stepNum = index + 1;
            if (stepNum < currentStep || this.classList.contains('completed')) {
                showStep(stepNum);
            }
        });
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
