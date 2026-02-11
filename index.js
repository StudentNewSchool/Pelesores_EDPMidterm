// ============================================
// EVENT-DRIVEN PORTFOLIO WEBSITE
// Demonstrates scroll, click, keyboard, mouse, and IntersectionObserver events
// ============================================

// ============================================
// 0. THEME TOGGLE - MOUSE EVENTS
// ============================================

const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Initialize theme from localStorage
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    document.body.classList.toggle('dark-mode', savedTheme === 'dark-mode');
}

// Mouse events for theme toggle
themeToggle.addEventListener('click', toggleTheme);

// Hover effect on theme toggle
themeToggle.addEventListener('mouseenter', (e) => {
    e.target.style.boxShadow = '0 0 15px rgba(99, 102, 241, 0.5)';
});

themeToggle.addEventListener('mouseleave', (e) => {
    e.target.style.boxShadow = 'none';
});

// Mouse down effect
themeToggle.addEventListener('mousedown', (e) => {
    e.target.style.transform = 'scale(0.9)';
});

// Mouse up effect
themeToggle.addEventListener('mouseup', (e) => {
    e.target.style.transform = 'scale(1)';
});

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark-mode' : 'light-mode');
    
    // Show theme change notification
    const themeName = isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode';
    showNotification(`Switched to ${themeName}`);
}

// Initialize theme on page load
initializeTheme();

// ============================================
// 1. SIDEBAR NAVIGATION - CLICK & KEYBOARD EVENTS
// ============================================

const hamburger = document.querySelector('.hamburger');
const sidebar = document.querySelector('.sidebar');
const sidebarOverlay = document.querySelector('.sidebar-overlay');
const closeBtn = document.querySelector('.close-btn');
const sidebarLinks = document.querySelectorAll('.sidebar-nav a');

// Open sidebar on hamburger click
hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close sidebar on close button click
closeBtn.addEventListener('click', () => {
    closeSidebar();
});

// Close sidebar on overlay click
sidebarOverlay.addEventListener('click', () => {
    closeSidebar();
});

// Close sidebar when clicking on a link (navigation)
sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeSidebar();
    });
});

// Close sidebar with ESC key (keyboard event)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeSidebar();
    }
});

// Function to close sidebar
function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ============================================
// 2. PARALLAX EFFECT - SCROLL EVENT
// ============================================

const parallaxBackground = document.querySelector('.parallax-background');
const heroSection = document.querySelector('.hero');

// Create parallax effect based on scroll position
window.addEventListener('scroll', (e) => {
    const scrollPosition = window.scrollY;
    const heroHeight = heroSection.offsetHeight;
    
    // Only apply parallax while hero is in view
    if (scrollPosition < heroHeight) {
        parallaxBackground.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// ============================================
// 3. INTERSECTION OBSERVER - VIDEO AUTO PLAY/PAUSE
// ============================================

const featuredVideo = document.getElementById('featured-video');
const videoSection = document.getElementById('video');
const videoStatus = document.getElementById('video-status');

// Create IntersectionObserver for video visibility
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Video is visible - attempt to play
            videoStatus.textContent = 'Video is visible - Ready to play!';
            videoStatus.classList.add('in-view');
        } else {
            // Video is out of view - pause
            featuredVideo.pause();
            videoStatus.textContent = 'Video is currently out of view';
            videoStatus.classList.remove('in-view');
        }
    });
}, {
    threshold: 0.5 // Trigger when 50% of video is visible
});

videoObserver.observe(videoSection);

// Play/pause video on click (click event)
featuredVideo.addEventListener('click', (e) => {
    e.stopPropagation();
    if (featuredVideo.paused) {
        featuredVideo.play();
    } else {
        featuredVideo.pause();
    }
});

// Update status when video plays/pauses
featuredVideo.addEventListener('play', () => {
    videoStatus.textContent = '▶️ Video is playing...';
});

featuredVideo.addEventListener('pause', () => {
    videoStatus.textContent = '⏸️ Video is paused';
});

// ============================================
// 4. REVEAL ANIMATIONS - INTERSECTION OBSERVER
// ============================================

const revealElements = document.querySelectorAll('section');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});

// ============================================
// 5. HOVER EFFECTS - MOUSE EVENTS
// ============================================

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', (e) => {
        // Add hover state
        card.style.cursor = 'pointer';
        card.style.boxShadow = '0 15px 30px rgba(99, 102, 241, 0.5)';
    });

    card.addEventListener('mouseleave', (e) => {
        // Remove hover state
        card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });

    // Mouse move effect inside card
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) * 0.1;
        const rotateY = (centerX - x) * 0.1;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });

    // Click event on project cards
    card.addEventListener('click', () => {
        const projectTitle = card.querySelector('h3').textContent;
        showProjectNotification(projectTitle);
    });
});

// ============================================
// 6. SKILL CARDS - HOVER EFFECTS
// ============================================

const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) rotateZ(1deg) scale(1.05)';
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateZ(0deg) scale(1)';
        card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });

    // Add glow effect on hover
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.3), initial)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.background = null;
    });
});

// ============================================
// 7. ARROW KEY NAVIGATION - KEYBOARD EVENT
// ============================================

const sections = document.querySelectorAll('section');
let currentSectionIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentSectionIndex < sections.length - 1) {
            currentSectionIndex++;
            scrollToSection(currentSectionIndex);
        }
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentSectionIndex > 0) {
            currentSectionIndex--;
            scrollToSection(currentSectionIndex);
        }
    }
});

function scrollToSection(index) {
    sections[index].scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// 8. CTA BUTTON - CLICK EVENT
// ============================================

const ctaButton = document.querySelector('.cta-button');

// Mouse events for CTA button
ctaButton.addEventListener('mouseenter', () => {
    ctaButton.style.transform = 'translateY(-5px) scale(1.05)';
    ctaButton.style.boxShadow = '0 10px 25px rgba(236, 72, 153, 0.6)';
});

ctaButton.addEventListener('mouseleave', () => {
    ctaButton.style.transform = 'translateY(0) scale(1)';
    ctaButton.style.boxShadow = '0 4px 15px rgba(236, 72, 153, 0.4)';
});

ctaButton.addEventListener('mousedown', () => {
    ctaButton.style.transform = 'scale(0.95)';
});

ctaButton.addEventListener('mouseup', () => {
    ctaButton.style.transform = 'scale(1)';
});

ctaButton.addEventListener('click', () => {
    scrollToSection(1); // Scroll to About section
    showNotification('Scrolling to About section!');
});

// ============================================
// 9. CONTACT FORM - FORM EVENTS
// ============================================

const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

// Track form changes (input events)
contactForm.addEventListener('input', (e) => {
    // You could add form validation here
});

// Handle form submission (submit event)
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    
    if (name && email && message) {
        showNotification(`Thank you ${name}! Your message has been sent.`);
        contactForm.reset();
    } else {
        showNotification('Please fill in all fields!', 'error');
    }
});

// Focus and blur events on inputs with mouse enter/leave
nameInput.addEventListener('focus', (e) => {
    e.target.style.borderColor = '#6366f1';
    e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
});

nameInput.addEventListener('blur', (e) => {
    e.target.style.borderColor = '#e2e8f0';
    e.target.style.boxShadow = 'none';
});

nameInput.addEventListener('mouseenter', (e) => {
    if (document.activeElement !== e.target) {
        e.target.style.borderColor = '#a5b4fc';
    }
});

emailInput.addEventListener('focus', (e) => {
    e.target.style.borderColor = '#6366f1';
    e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
});

emailInput.addEventListener('blur', (e) => {
    e.target.style.borderColor = '#e2e8f0';
    e.target.style.boxShadow = 'none';
});

emailInput.addEventListener('mouseenter', (e) => {
    if (document.activeElement !== e.target) {
        e.target.style.borderColor = '#a5b4fc';
    }
});

messageInput.addEventListener('focus', (e) => {
    e.target.style.borderColor = '#6366f1';
    e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
});

messageInput.addEventListener('blur', (e) => {
    e.target.style.borderColor = '#e2e8f0';
    e.target.style.boxShadow = 'none';
});

messageInput.addEventListener('mouseenter', (e) => {
    if (document.activeElement !== e.target) {
        e.target.style.borderColor = '#a5b4fc';
    }
});

// ============================================
// 10. PROJECT BUTTONS - CLICK & MOUSE EVENTS
// ============================================

const projectButtons = document.querySelectorAll('.project-btn');

projectButtons.forEach(button => {
    // Mouse events for project buttons
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateX(5px) scale(1.1)';
        button.style.boxShadow = '0 5px 15px rgba(99, 102, 241, 0.4)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateX(0) scale(1)';
        button.style.boxShadow = 'none';
    });

    button.addEventListener('mousedown', () => {
        button.style.transform = 'scale(0.95)';
    });

    button.addEventListener('mouseup', () => {
        button.style.transform = 'scale(1)';
    });

    button.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card click event
        const projectTitle = button.parentElement.querySelector('h3').textContent;
        showProjectNotification(projectTitle);
    });
});

// ============================================
// 11. SCREEN RESIZE EVENT
// ============================================

window.addEventListener('resize', () => {
    // Close sidebar on larger screens
    if (window.innerWidth > 768 && sidebar.classList.contains('active')) {
        closeSidebar();
    }
});

// ============================================
// 12. SMOOTH SCROLL INDICATOR ANIMATION
// ============================================

const scrollIndicator = document.querySelector('.scroll-indicator');

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
    } else {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = 'auto';
    }
});

// ============================================
// 13. UTILITY NOTIFICATION FUNCTIONS
// ============================================

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 2000;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function showProjectNotification(projectTitle) {
    showNotification(`Viewing project: ${projectTitle} 🚀`);
}

// ============================================
// 14. ADD ANIMATION KEYFRAMES TO STYLESHEET
// ============================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .reveal-active {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ============================================
// 15. PAGE LOAD EVENT
// ============================================

window.addEventListener('load', () => {
    console.log('Event-Driven Portfolio Website Loaded!');
    showNotification('Welcome to my portfolio! 👋');
});

// ============================================
// 16. BEFORE UNLOAD EVENT
// ============================================

window.addEventListener('beforeunload', (e) => {
    // Optionally warn user before leaving
    // e.preventDefault();
    // e.returnValue = '';
});

// ============================================
// 17. DYNAMIC SCROLL POSITION TRACKING
// ============================================

window.addEventListener('scroll', () => {
    // Update which section is currently in view
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
            currentSectionIndex = Array.from(sections).indexOf(section);
        }
    });
    
    // Update active sidebar link
    sidebarLinks.forEach(link => {
        link.style.fontWeight = 'normal';
        link.style.color = '#cbd5e1';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.fontWeight = 'bold';
            link.style.color = '#6366f1';
        }
    });
});

// ============================================
// 18. CONTEXT MENU EVENT (RIGHT-CLICK)
// ============================================

document.addEventListener('contextmenu', (e) => {
    // Allow default behavior but you could customize it
    // e.preventDefault();
});

// ============================================
// 19. DOUBLE CLICK EVENT
// ============================================

document.addEventListener('dblclick', (e) => {
    // You could add special interactions on double-click
    // e.g., if (e.target === projectCards[0]) { ... }
});

// ============================================
// PROJECT COMPLETE - ALL EVENTS IMPLEMENTED
// ============================================
// This portfolio website demonstrates:
// ✓ Scroll Events (parallax effect)
// ✓ Click Events (buttons, cards, links)
// ✓ Keyboard Events (ESC to close sidebar, arrow keys for navigation)
// ✓ Mouse Events (hover effects, mouseenter, mouseleave, mousedown, mouseup, mousemove)
// ✓ IntersectionObserver Events (video visibility, scroll reveal)
// ✓ Form Events (input, submit, focus, blur, mouseenter)
// ✓ Resize Events (sidebar adaptation)
// ✓ Load Events (page initialization)
// ✓ Theme Toggle (Light/Dark Mode with localStorage persistence)
// ✓ Custom Animations and Notifications
// ✓ 3D Transform Effects on card hover
// ✓ Enhanced Interactive Buttons with mouse feedback
