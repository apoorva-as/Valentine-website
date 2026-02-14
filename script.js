const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");

// Get initial button dimensions and positions
const getBtnDimensions = () => {
    const rect = noBtn.getBoundingClientRect();
    return {
        width: rect.width,
        height: rect.height
    };
};

// Initialize button position
let noX = window.innerWidth * 0.5;
let noY = window.innerHeight * 0.5;

let btnWidth = 120;
let btnHeight = 60;

// Responsive safe distance and speed
const getSafeDistance = () => window.innerWidth < 768 ? 100 : 140;
const SPEED = 14;

// Update button dimensions on load and resize
const updateDimensions = () => {
    const dims = getBtnDimensions();
    btnWidth = dims.width;
    btnHeight = dims.height;
};

window.addEventListener('load', updateDimensions);
window.addEventListener('resize', updateDimensions);

// Handle movement logic
const moveNoButton = (x, y) => {
    const SAFE_DISTANCE = getSafeDistance();
    
    const dx = noX + btnWidth / 2 - x;
    const dy = noY + btnHeight / 2 - y;

    const distance = Math.sqrt(dx * dx + dy * dy);

    // If cursor/touch comes close → push NO away
    if (distance < SAFE_DISTANCE) {
        const angle = Math.atan2(dy, dx);

        // push harder when closer
        const pushStrength = (SAFE_DISTANCE - distance) / 4;

        noX += Math.cos(angle) * (SPEED + pushStrength);
        noY += Math.sin(angle) * (SPEED + pushStrength);

        // WALL COLLISION FIX (corner protection)
        noX = Math.max(10, Math.min(window.innerWidth - btnWidth - 10, noX));
        noY = Math.max(10, Math.min(window.innerHeight - btnHeight - 10, noY));

        noBtn.style.left = noX + "px";
        noBtn.style.top = noY + "px";
    }
};

// Mouse events for desktop
document.addEventListener("mousemove", (e) => {
    moveNoButton(e.clientX, e.clientY);
});

// Touch events for mobile
document.addEventListener("touchmove", (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    moveNoButton(touch.clientX, touch.clientY);
}, { passive: false });

// Prevent NO button from being clicked on mobile
noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    moveNoButton(touch.clientX, touch.clientY);
});

noBtn.addEventListener("click", (e) => {
    e.preventDefault();
});

// Confetti celebration function
const celebrate = () => {
    const duration = 5 * 1000; // 5 seconds
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 2000 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);

        // Create confetti from multiple angles
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#ff2f68', '#ffd6e8', '#ffffff', '#ff69b4', '#ff1493']
        });
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#ff2f68', '#ffd6e8', '#ffffff', '#ff69b4', '#ff1493']
        });
    }, 250);

    // Show celebration overlay
    const overlay = document.getElementById('celebrationOverlay');
    overlay.classList.add('show');
};

// YES button click/touch handlers
yesBtn.addEventListener("click", () => {
    celebrate();
});

yesBtn.addEventListener("touchend", (e) => {
    e.preventDefault();
    celebrate();
});
