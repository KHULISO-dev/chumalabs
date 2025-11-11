// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize all components
    initNavigation();
    initAnimations();
    initContactForm();
    initExperimentsPage();
    initExperimentDetail();
    
    // Start counter animations
    startCounterAnimations();
}

// Navigation functionality
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animation effects
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.project-card, .stat-card, .feature').forEach(el => {
        observer.observe(el);
    });
}

// Contact form handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission
            simulateFormSubmission(data);
        });
    }
}

function simulateFormSubmission(data) {
    // Show loading state
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        
        // Reset form
        document.getElementById('contactForm').reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Counter animations for stats
function startCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Experiments page functionality
function initExperimentsPage() {
    const experimentsContainer = document.getElementById('experimentsContainer');
    const searchInput = document.getElementById('experimentSearch');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const loadingSpinner = document.getElementById('loadingSpinner');
    
    if (experimentsContainer) {
        loadExperiments();
        
        // Search functionality
        if (searchInput) {
            searchInput.addEventListener('input', debounce(filterExperiments, 300));
        }
        
        // Filter functionality
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                filterExperiments();
            });
        });
    }
    
    async function loadExperiments() {
        try {
            if (loadingSpinner) {
                loadingSpinner.style.display = 'block';
            }
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Get experiments from our API
            const experiments = await window.experimentsAPI.getExperiments();
            
            if (experimentsContainer) {
                experimentsContainer.innerHTML = experiments.map(experiment => `
                    <div class="experiment-card" data-category="${experiment.category}" data-status="${experiment.status}">
                        <div class="experiment-meta">
                            <span class="status-badge ${experiment.status}">${experiment.status}</span>
                            <span class="date">${experiment.date}</span>
                        </div>
                        <h3>${experiment.title}</h3>
                        <p class="experiment-description">${experiment.description}</p>
                        <div class="experiment-tags">
                            ${experiment.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                        <div class="experiment-actions">
                            <a href="experiment-detail.html?id=${experiment.id}" class="btn btn-primary">
                                <i class="fas fa-eye"></i>
                                View Details
                            </a>
                        </div>
                    </div>
                `).join('');
            }
        } catch (error) {
            console.error('Error loading experiments:', error);
            showNotification('Error loading experiments. Please try again.', 'error');
        } finally {
            if (loadingSpinner) {
                loadingSpinner.style.display = 'none';
            }
        }
    }
    
    function filterExperiments() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        const experimentCards = document.querySelectorAll('.experiment-card');
        
        experimentCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('.experiment-description').textContent.toLowerCase();
            const category = card.dataset.category;
            const status = card.dataset.status;
            
            const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
            const matchesFilter = activeFilter === 'all' || 
                                category === activeFilter || 
                                status === activeFilter;
            
            if (matchesSearch && matchesFilter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// Experiment detail page functionality
function initExperimentDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const experimentId = urlParams.get('id');
    
    if (experimentId) {
        loadExperimentDetail(experimentId);
    }
    
    // Share functionality
    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
        shareBtn.addEventListener('click', shareExperiment);
    }
}

async function loadExperimentDetail(experimentId) {
    try {
        const experiment = await window.experimentsAPI.getExperimentById(experimentId);
        
        if (experiment) {
            // Update page content
            document.title = `${experiment.title} - ChumaGrandmaster Research Labs`;
            document.getElementById('experimentTitle').textContent = experiment.title;
            document.getElementById('experimentSubtitle').textContent = experiment.subtitle;
            document.getElementById('experimentStatus').textContent = experiment.status;
            document.getElementById('experimentStatus').className = `status-badge ${experiment.status}`;
            document.getElementById('experimentDate').textContent = experiment.date;
            
            // Update tags
            const tagsContainer = document.getElementById('experimentTags');
            if (tagsContainer) {
                tagsContainer.innerHTML = experiment.tags.map(tag => 
                    `<span class="tag">${tag}</span>`
                ).join('');
            }
            
            // Update details
            document.getElementById('experimentDuration').textContent = experiment.duration;
            document.getElementById('experimentMaterials').textContent = experiment.materials;
            document.getElementById('experimentCategory').textContent = experiment.category;
            
            // Update content sections
            document.getElementById('experimentAbstract').innerHTML = experiment.abstract;
            document.getElementById('safetyPrecautions').innerHTML = experiment.safety;
            document.getElementById('experimentProcedures').innerHTML = experiment.procedures;
            document.getElementById('experimentResults').innerHTML = experiment.results;
            document.getElementById('experimentConclusion').innerHTML = experiment.conclusion;
        }
    } catch (error) {
        console.error('Error loading experiment detail:', error);
        showNotification('Error loading experiment details.', 'error');
    }
}

function shareExperiment() {
    if (navigator.share) {
        navigator.share({
            title: document.title,
            text: 'Check out this research experiment from ChumaGrandmaster Labs',
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            showNotification('Link copied to clipboard!', 'success');
        });
    }
}

// Utility functions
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

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#48bb78',
        error: '#f56565',
        warning: '#ed8936',
        info: '#4299e1'
    };
    return colors[type] || '#4299e1';
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease-out;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .nav-menu.active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--white);
        box-shadow: var(--shadow-lg);
        padding: 1rem;
    }
    
    .nav-toggle.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .nav-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .nav-toggle.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
`;
document.head.appendChild(style);
// Add to your existing script.js file

// Publications filtering
function initPublicationsFilter() {
    const filterButtons = document.querySelectorAll('.publications-filters .filter-btn');
    const publicationItems = document.querySelectorAll('.publication-item');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Filter publications
                publicationItems.forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
}

// Initialize all new components
function initializeNewComponents() {
    initPublicationsFilter();
    
    // Add any other new component initializations here
}

// Update your existing initializeApp function
function initializeApp() {
    // Existing initializations
    initNavigation();
    initAnimations();
    initContactForm();
    initExperimentsPage();
    initExperimentDetail();
    startCounterAnimations();
    
    // New initializations
    initializeNewComponents();
}