// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateNavigation();
});

// Smooth Scroll with Active Navigation
const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Update active navigation
            updateNavigation();

            // Close mobile menu if open
            closeMobileMenu();
        }
    });
});

// Update navigation active state
function updateNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-blue-600', 'dark:text-blue-400', 'font-bold');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('text-blue-600', 'dark:text-blue-400', 'font-bold');
        }
    });
}

// Update navigation on scroll
window.addEventListener('scroll', updateNavigation);

// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuLinks = mobileMenu.querySelectorAll('a');

function closeMobileMenu() {
    mobileMenu.classList.add('hidden');
}

mobileMenuLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// Copy Email Function
function copyEmail() {
    const email = 'a.b@c.com';
    navigator.clipboard.writeText(email).then(() => {
        alert('이메일 주소가 복사되었습니다: ' + email);
    }).catch(() => {
        alert('복사 실패. 이메일: ' + email);
    });
}

// Add subtle scroll animation
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    parallaxElements.forEach(element => {
        element.style.transform = `translateY(${scrollTop * 0.5}px)`;
    });
});
