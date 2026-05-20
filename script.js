// ========== THEME TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    htmlElement.style.colorScheme = 'dark';
    document.body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    if (document.body.classList.contains('dark-mode')) {
        document.body.classList.remove('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light');
        htmlElement.style.colorScheme = 'light';
    } else {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
        htmlElement.style.colorScheme = 'dark';
    }
});

// ========== MOBILE NAVIGATION ==========
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ========== SMOOTH SCROLLING & ACTIVE NAV ==========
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

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========== CONTACT FORM HANDLING ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Create mailto link
        const mailtoLink = `mailto:ikromovanigina204@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Ism: ${name}\nEmail: ${email}\n\nXabar:\n${message}`)}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        alert('Xabaringiz uchun rahmat! Email client ochilmoqda...');
        contactForm.reset();
    });
}

// ========== SKILL PROGRESS ANIMATION ==========
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'none';
            setTimeout(() => {
                entry.target.style.animation = null;
            }, 10);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-progress').forEach(el => {
    observer.observe(el);
});

// ========== CV DOWNLOAD ==========
const cvBtn = document.querySelector('a[href="#cv"]');
if (cvBtn) {
    cvBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('CV tez orada yuklab olinadi. Hozirda email bilan sharh qilaylik!');
    });
}

// ========== FOOTER YEAR ==========
document.getElementById('year').textContent = new Date().getFullYear();

// ========== CASE STUDY CARD INTERACTIONS ==========
const caseCards = document.querySelectorAll('.case-study-card');
caseCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});

// ========== PARALLAX EFFECT ON SCROLL ==========
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const elements = document.querySelectorAll('.hero::before');
    
    elements.forEach(element => {
        element.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
});

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            animationObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.case-study-card, .testimonial-card, .metric-card, .skill-category').forEach(el => {
    animationObserver.observe(el);
});

// ========== CONSOLE WELCOME MESSAGE ==========
console.log('%cNiginabonu Ikromova Portfolio', 'font-size: 20px; font-weight: bold; color: #e8b4a8;');
console.log('%cGraphic & Web Designer | 8+ years experience', 'font-size: 12px; color: #666;');
console.log('%cEmail: ikromovanigina204@gmail.com', 'font-size: 12px; color: #666;');

// ========== PREFETCH RESOURCES ==========
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;800&family=Space+Grotesk:wght@400;600;700&display=swap';
        document.head.appendChild(link);
    });
}