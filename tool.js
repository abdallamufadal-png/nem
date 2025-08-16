// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobileMenu');
const navMenu = document.getElementById('navMenu');

mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('show');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (navMenu.classList.contains('show')) {
                navMenu.classList.remove('show');
            }
        }
    });
});

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('تم إرسال رسالتك بنجاح! سيتواصل معك فريقنا قريباً.');
        contactForm.reset();
    });
}

// Counter Animation for Stats
const counters = document.querySelectorAll('.stat-number');
const speed = 200;

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = +entry.target.innerText.replace('+', '');
            const count = +entry.target.dataset.count || target;
            const increment = count / speed;
            let current = 0;
            
            const updateCount = () => {
                current += increment;
                if (current < count) {
                    entry.target.innerText = Math.ceil(current) + '+';
                    setTimeout(updateCount, 1);
                } else {
                    entry.target.innerText = count + '+';
                }
            };
            
            updateCount();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    counter.dataset.count = counter.innerText.replace('+', '');
    counter.innerText = '0+';
    observer.observe(counter);
});

// Sticky Header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);
});