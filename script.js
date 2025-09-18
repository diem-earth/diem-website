document.addEventListener('DOMContentLoaded', function() {
    const typewriterElement = document.getElementById('typewriter');
    const text = 'underground artists making things you might find interesting';
    let currentIndex = 0;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        typewriterElement.textContent = text;
        return;
    }

    function typeWriter() {
        if (currentIndex < text.length) {
            typewriterElement.textContent = text.substring(0, currentIndex + 1);
            currentIndex++;
            const speed = 60 + Math.random() * 20;
            setTimeout(typeWriter, speed);
        }
    }

    setTimeout(typeWriter, 500);
});