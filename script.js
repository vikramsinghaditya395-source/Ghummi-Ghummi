// Intersection Observer for Scroll Animations
document.addEventListener("DOMContentLoaded", () => {
    // Select all elements to be animated
    const animatedElements = document.querySelectorAll(
        '.location-card, .section-title, .section-desc, .stats-list li, .reviews-section h2, .review-slides'
    );

    // Initial state: hidden and slightly down
    animatedElements.forEach((el) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275), transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Apply a slight delay based on the element's index or type if needed
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Start observing elements
    animatedElements.forEach(el => observer.observe(el));
});
