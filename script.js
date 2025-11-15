// Smooth Scroll & Header Active Link
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav ul li a');
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('.section');
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('nav ul');

    // Toggle Mobile Menu
    menuToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
    });

    // Close menu when a link is clicked (mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
        });
    });

    // Intersection Observer for Animation
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target); // Stop observing after animation
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the element is visible
    });

    // Apply observer to all animatable elements
    document.querySelectorAll('.fade-in, .slide-up').forEach(el => {
        observer.observe(el);
    });

    // Intersection Observer for Active Nav Link highlighting
    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const id = entry.target.getAttribute('id');
            const navLink = document.querySelector(`nav ul li a[href="#${id}"]`);

            if (navLink) {
                if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
                    // Add active class if the section is at least 50% visible
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                } else if (entry.boundingClientRect.top > 0) {
                    // Handle scrolling up: if the section is out of view top
                    // ensures the previous link remains active until the next one enters
                }
            }
        });
    }, {
        rootMargin: '-50% 0px -50% 0px', // Center of viewport for more accurate tracking
        threshold: 0
    });

    // Observe all sections
    sections.forEach(section => {
        navObserver.observe(section);
    });

    // Initial check for the hero section on load
    const heroLink = document.querySelector('nav ul li a[href="#hero"]');
    if (window.scrollY < 50) { // Check if scrolled past the hero area
        navLinks.forEach(link => link.classList.remove('active'));
        if(heroLink) heroLink.classList.add('active');
    }

});