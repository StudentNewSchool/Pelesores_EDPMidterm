const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;


function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    document.body.classList.toggle('dark-mode', savedTheme === 'dark-mode');
}

themeToggle.addEventListener('click', toggleTheme);


themeToggle.addEventListener('mouseenter', (e) => {
    e.target.style.boxShadow = '0 0 15px rgba(99, 102, 241, 0.5)';
});

themeToggle.addEventListener('mouseleave', (e) => {
    e.target.style.boxShadow = 'none';
});


themeToggle.addEventListener('mousedown', (e) => {
    e.target.style.transform = 'scale(0.9)';
});


themeToggle.addEventListener('mouseup', (e) => {
    e.target.style.transform = 'scale(1)';
});

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark-mode' : 'light-mode');
    
  
    const themeName = isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode';
    showNotification(`Switched to ${themeName}`);
}


initializeTheme();


const hamburger = document.querySelector('.hamburger');
const sidebar = document.querySelector('.sidebar');
const sidebarOverlay = document.querySelector('.sidebar-overlay');
const closeBtn = document.querySelector('.close-btn');
const sidebarLinks = document.querySelectorAll('.sidebar-nav a');


hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
});


closeBtn.addEventListener('click', () => {
    closeSidebar();
});


sidebarOverlay.addEventListener('click', () => {
    closeSidebar();
});


sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeSidebar();
    });
});


document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeSidebar();
    }
});


function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.style.overflow = 'auto';
}



const parallaxBackground = document.querySelector('.parallax-background');
const heroSection = document.querySelector('.hero');


window.addEventListener('scroll', (e) => {
    const scrollPosition = window.scrollY;
    const heroHeight = heroSection.offsetHeight;
    
    if (scrollPosition < heroHeight) {
        parallaxBackground.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});



const featuredVideo = document.getElementById('featured-video');
const videoSection = document.getElementById('video');
const videoStatus = document.getElementById('video-status');


const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
         
            videoStatus.textContent = 'Video is visible - Ready to play!';
            videoStatus.classList.add('in-view');
        } else {
            
            featuredVideo.pause();
            videoStatus.textContent = 'Video is currently out of view';
            videoStatus.classList.remove('in-view');
        }
    });
}, {
    threshold: 0.5 
});

videoObserver.observe(videoSection);


featuredVideo.addEventListener('click', (e) => {
    e.stopPropagation();
    if (featuredVideo.paused) {
        featuredVideo.play();
    } else {
        featuredVideo.pause();
    }
});


featuredVideo.addEventListener('play', () => {
    videoStatus.textContent = '▶️ Video is playing...';
});

featuredVideo.addEventListener('pause', () => {
    videoStatus.textContent = '⏸️ Video is paused';
});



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



const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', (e) => {
       
        card.style.cursor = 'pointer';
        card.style.boxShadow = '0 15px 30px rgba(99, 102, 241, 0.5)';
    });

    card.addEventListener('mouseleave', (e) => {
        
        card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });

    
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

    
    card.addEventListener('click', () => {
        const projectTitle = card.querySelector('h3').textContent;
        showProjectNotification(projectTitle);
    });
});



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



const ctaButton = document.querySelector('.cta-button');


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



const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');


contactForm.addEventListener('input', (e) => {
    
});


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



const projectButtons = document.querySelectorAll('.project-btn');

projectButtons.forEach(button => {
    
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
        e.stopPropagation(); 
        const projectTitle = button.parentElement.querySelector('h3').textContent;
        showProjectNotification(projectTitle);
    });
});



window.addEventListener('resize', () => {
   
    if (window.innerWidth > 768 && sidebar.classList.contains('active')) {
        closeSidebar();
    }
});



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



window.addEventListener('load', () => {
    console.log('Event-Driven Portfolio Website Loaded!');
    showNotification('Welcome to my portfolio! 👋');
});



window.addEventListener('beforeunload', (e) => {

});



window.addEventListener('scroll', () => {

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
            currentSectionIndex = Array.from(sections).indexOf(section);
        }
    });
    
    sidebarLinks.forEach(link => {
        link.style.fontWeight = 'normal';
        link.style.color = '#cbd5e1';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.fontWeight = 'bold';
            link.style.color = '#6366f1';
        }
    });
});



document.addEventListener('contextmenu', (e) => {
    
});



document.addEventListener('dblclick', (e) => {
    
});

