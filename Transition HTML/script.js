// Button and Anchor Hover Glow
document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.style.transform = 'scale(1.05)';
        el.style.transition = 'all 0.3s ease';
        el.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.4)';
    });

    el.addEventListener('mouseleave', () => {
        el.style.transform = 'scale(1)';
        el.style.boxShadow = 'none';
    });
});

// Cube rotation effect
let angle = 0;
let intervalId = null;
const cube = document.getElementById('cube');

cube.addEventListener('mouseenter', () => {
    clearInterval(intervalId);
    intervalId = setInterval(() => {
        angle += 90;
        cube.style.transform = `rotateY(${angle}deg)`;
    }, 1000);
});

cube.addEventListener('mouseleave', () => {
    clearInterval(intervalId);
});
