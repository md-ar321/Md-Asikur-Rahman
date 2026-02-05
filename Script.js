// DOM Elements
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const downloadBtn = document.getElementById('downloadBtn');
const projectViewBtns = document.querySelectorAll('.project-view-btn');
const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');

// Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Scroll to top functionality
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
    }
    
    // Update active nav link based on scroll position
    updateActiveNavLink();
});

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Animate skill bars on scroll
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const languageBars = document.querySelectorAll('.language-progress');
    
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = `${width}%`;
    });
    
    languageBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = `${width}%`;
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.id === 'skills' || entry.target.id === 'languages') {
                animateSkillBars();
            }
            
            // Add fade-in animation to sections
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Contact form validation and submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Simple validation
    if (!name || !email || !subject || !message) {
        showFormMessage('Please fill in all fields.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }
    
    // Simulate form submission (in a real scenario, this would be an API call)
    showFormMessage('Message sent successfully! I will get back to you soon.', 'success');
    
    // Reset form
    contactForm.reset();
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.style.display = 'none';
        formMessage.className = 'form-message';
    }, 5000);
});

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show form message
function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
}

// CV Download Simulation
downloadBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Create a temporary link to trigger download
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Ahmed_Al-Mansoori_CV.pdf';
    
    // Simulate download
    link.click();
    
    // Show a confirmation message
    alert('CV download started! In a real implementation, this would download a PDF file.');
});

// Project Modal
const projectData = {
    1: {
        title: 'Commercial Complex Maintenance System',
        category: 'Facility Management',
        description: 'Developed and implemented a comprehensive maintenance tracking system for a 12-building commercial complex in Riyadh. The system included preventive maintenance scheduling, inventory tracking, and team assignment modules.',
        technologies: ['Excel', 'Google Sheets', 'Trello', 'Custom Dashboard'],
        results: [
            'Reduced maintenance response time by 40%',
            'Increased preventive maintenance compliance to 95%',
            'Saved 15% on maintenance costs through better inventory management'
        ],
        duration: '6 months'
    },
    2: {
        title: 'Office Software Training Module',
        category: 'Training Program',
        description: 'Created a comprehensive 6-week training program for office staff on MS Office and Google Workspace applications. The program was designed specifically for administrative personnel in Saudi organizations.',
        technologies: ['MS Office Suite', 'Google Workspace', 'Training Materials', 'Assessment Tools'],
        results: [
            'Trained 45+ staff members across 3 organizations',
            'Improved software proficiency by 70% based on pre/post assessments',
            'Reduced time spent on administrative tasks by 25%'
        ],
        duration: '2 months development, ongoing implementation'
    },
    3: {
        title: 'Digital Document Management',
        category: 'Administrative System',
        description: 'Implemented a paperless document management system for a 150-employee office. The system included digital filing, version control, and automated workflow for document approvals.',
        technologies: ['Google Drive', 'Zapier', 'Custom Templates', 'Digital Signatures'],
        results: [
            'Reduced document retrieval time by 65%',
            'Eliminated 80% of paper usage for internal documents',
            'Improved version control and reduced errors in document handling'
        ],
        duration: '3 months'
    }
};

// Open project modal
projectViewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const projectId = btn.getAttribute('data-project');
        const project = projectData[projectId];
        
        if (project) {
            modalBody.innerHTML = `
                <h2 class="modal-title">${project.title}</h2>
                <div class="modal-category">${project.category}</div>
                <p class="modal-description">${project.description}</p>
                
                <div class="modal-details">
                    <div class="modal-section">
                        <h3>Technologies & Tools</h3>
                        <div class="modal-tags">
                            ${project.technologies.map(tech => `<span class="modal-tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="modal-section">
                        <h3>Key Results</h3>
                        <ul class="modal-list">
                            ${project.results.map(result => `<li>${result}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="modal-section">
                        <h3>Project Duration</h3>
                        <p>${project.duration}</p>
                    </div>
                </div>
            `;
            
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close project modal
modalClose.addEventListener('click', () => {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Language switcher
const languageSwitches = document.querySelectorAll('.language-switch span');
languageSwitches.forEach(switchEl => {
    switchEl.addEventListener('click', () => {
        languageSwitches.forEach(el => el.classList.remove('active'));
        switchEl.classList.add('active');
        
        // In a real implementation, this would change the language of the content
        // For this demo, we'll just show an alert
        if (switchEl.classList.contains('lang-ar')) {
            alert('Language switched to Arabic. In a real implementation, all content would be translated.');
        }
    });
});

// Initialize animations on load
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in-up animation to elements
    const fadeElements = document.querySelectorAll('.hero-content, .about-card, .education-item, .service-card, .project-card');
    
    fadeElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        el.classList.add('fade-in-up');
    });
    
    // Initialize skill bars with 0 width (they will animate when scrolled into view)
    document.querySelectorAll('.skill-progress, .language-progress').forEach(bar => {
        bar.style.width = '0';
    });
});