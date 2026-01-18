// Feature 1: Hover effect on all anchor tags and buttons
document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.style.transform = 'scale(1.1)';
        el.style.transition = 'all 0.3s ease';
        el.style.boxShadow = '0 0 15px rgba(0, 0, 0, 0.3)';
    });

    el.addEventListener('mouseleave', () => {
        el.style.transform = 'scale(1)';
        el.style.boxShadow = 'none';
    });
});

// Feature 2: Reveal all images on hover over the center image stack
const imageIds = ['img-part1', 'img-part2', 'img-part3', 'img-part4'];
const images = imageIds.map(id => document.getElementById(id));

images.forEach(img => {
    img.addEventListener('mouseenter', () => {
        images.forEach((img, index) => {
            const rotation = (index - 1.5) * 25; // More tilt
            const offset = (index - 1.5) * 100;  // More spacing
            img.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) translateX(${offset}px)`;
            img.style.zIndex = index + 1;
            img.style.transition = 'transform 0.6s ease, z-index 0.3s ease';
        });
    });

    img.addEventListener('mouseleave', () => {
        const baseRotations = [-30, -20, -10, 0]; // original tilt angles
        images.forEach((img, index) => {
            img.style.transform = `translate(-50%, -50%) rotate(${baseRotations[index]}deg)`;
            img.style.zIndex = 1;
            img.style.transition = 'transform 0.5s ease, z-index 0.3s ease';
        });
    });
});
document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.style.transform = 'scale(1.2)';
        el.style.transition = 'all 0.3s ease';
        el.style.boxShadow = '0 0 15px rgba(0, 0, 0, 0.4)';
    });

    el.addEventListener('mouseleave', () => {
        el.style.transform = 'scale(1)';
        el.style.boxShadow = 'none';
    });
});
