document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const sections = document.querySelectorAll('.section-scroll');
    const navLinks = document.querySelectorAll('.nav-links a:not(.btn-login)');

    // 1. Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // 2. Scroll Spy Logic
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

    // 3. Smooth scrolling for nav links (handled by CSS, but good for custom logic)
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            console.log(`Navigating to: ${this.getAttribute('href')}`);
        });
    });

    console.log('Careod Interactive Layer Initialized');
});
