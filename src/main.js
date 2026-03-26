console.log('Nav Kranti Sales Platform Loaded');

document.addEventListener('DOMContentLoaded', () => {
    // Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // High performance reveal observer
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.machine-card, .form-card, .trust-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(15px)';
        el.style.transition = 'all 0.4s ease-out';
        revealObserver.observe(el);
        
        // Add revealed class for animation
        el.addEventListener('transitionend', () => {
           el.style.opacity = '1';
           el.style.transform = 'translateY(0)';
        });
    });

    // Custom Observer logic to trigger animation
    const customObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.machine-card, .form-card, .trust-item').forEach(el => {
        customObserver.observe(el);
    });

    // Handle form submission (Mock)
    const enquiryForm = document.querySelector('form');
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', (e) => {
            // Placeholder for backend
            console.log('Enquiry received');
        });
    }
});
