document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const sections = document.querySelectorAll('.section-scroll');
    const navLinks = document.querySelectorAll('.nav-links a:not(.btn-login)');

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll Spy
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Counter animation for stats
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;

        counters.forEach(counter => {
            const target = +counter.dataset.target;
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };

            updateCounter();
        });
    }

    // Intersection observer for scroll animations
    const animObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger counter animation when stats section is visible
                if (entry.target.closest('.stats-section') || entry.target.querySelector('.counter')) {
                    animateCounters();
                }
            }
        });
    }, { threshold: 0.15 });

    // Observe stats and fade-in elements
    document.querySelectorAll('.stat-item, .featured-card, .testimonial-card, .why-card').forEach(el => {
        el.classList.add('fade-in-up');
        animObserver.observe(el);
    });

    // Also observe stats section directly
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        animObserver.observe(statsSection);
    }

    // Smooth scrolling for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            console.log(`Navigating to: ${this.getAttribute('href')}`);
        });
    });

    console.log('Careod Interactive Layer Initialized');
});
