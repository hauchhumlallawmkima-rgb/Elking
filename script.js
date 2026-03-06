// Custom Scroll Snap Functionality
// Replacing CSS scroll-snap with JavaScript solution

let scrollSections = document.querySelectorAll('.scroll-section');
let scrollTimeout;

function snapToSection() {
    const scrollPosition = window.scrollY;
    let closestSection = scrollSections[0];
    let closestDistance = Math.abs(scrollPosition - closestSection.offsetTop);

    scrollSections.forEach(section => {
        const distance = Math.abs(scrollPosition - section.offsetTop);
        if (distance < closestDistance) {
            closestSection = section;
            closestDistance = distance;
        }
    });
    
    closestSection.scrollIntoView({
        behavior: 'smooth'
    });
}

window.addEventListener('scroll', function() {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(snapToSection, 100);
});
