import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollAnimations = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Select elements to animate
        // We need a small timeout to ensure elements are rendered after route change
        const timeoutId = setTimeout(() => {
            const elements = document.querySelectorAll('.section h2, .card, .feature-item');
            elements.forEach(el => {
                // Check if already animated or set to animate to avoid resetting visible elements awkwardly
                // But for new page loads, we want to reset.
                // Since this runs on pathname change, it's mostly fine.
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'all 0.6s ease-out';
                observer.observe(el);
            });
        }, 100);

        return () => {
            clearTimeout(timeoutId);
            observer.disconnect();
        };
    }, [pathname]);

    return null;
};

export default ScrollAnimations;
