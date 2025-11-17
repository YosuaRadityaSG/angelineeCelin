// Screen elements
const screens = {
    screen1: document.getElementById('screen1'),
    screen2: document.getElementById('screen2'),
    screen3: document.getElementById('screen3'),
    screen4: document.getElementById('screen4'),
    screen5: document.getElementById('screen5')
};

// Button elements
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const btnNext1 = document.getElementById('btnNext1');
const btnSudah = document.getElementById('btnSudah');
const btnBelum = document.getElementById('btnBelum');
const btnNext2 = document.getElementById('btnNext2');

// Love explosion container
const loveExplosion = document.getElementById('loveExplosion');

// Function to switch screens
function switchScreen(hideScreen, showScreen) {
    screens[hideScreen].classList.remove('active');
    setTimeout(() => {
        screens[showScreen].classList.add('active');
    }, 300);
}

// Function to create love/flower explosion
function createExplosion(emoji, count = 30) {
    loveExplosion.innerHTML = ''; // Clear previous explosions
    
    for (let i = 0; i < count; i++) {
        const element = document.createElement('div');
        element.className = emoji === '🌸' || emoji === '🌺' || emoji === '🌼' || emoji === '💐' ? 'flower' : 'heart';
        
        // Random emoji selection for variety
        const emojis = emoji === '💕' 
            ? ['💕', '💖', '💗', '💓', '💝', '❤️'] 
            : ['🌸', '🌺', '🌼', '💐', '🌻', '🌷'];
        element.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Random starting position (center of screen)
        element.style.left = '50%';
        element.style.top = '50%';
        
        // Random explosion direction and distance
        const angle = (Math.PI * 2 * i) / count;
        const distance = 200 + Math.random() * 300;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        element.style.setProperty('--tx', `${tx}px`);
        element.style.setProperty('--ty', `${ty}px`);
        
        // Random delay for staggered effect
        element.style.animationDelay = `${Math.random() * 0.3}s`;
        
        loveExplosion.appendChild(element);
        
        // Remove element after animation
        setTimeout(() => {
            element.remove();
        }, 2300);
    }
}

// Button Yes (Stress) - Show flower explosion then cheer message
btnYes.addEventListener('click', () => {
    createExplosion('🌸', 40);
    setTimeout(() => {
        switchScreen('screen1', 'screen2');
    }, 1000);
});

// Button No (Not Stress) - Move button randomly without limit
btnNo.addEventListener('click', (e) => {
    e.preventDefault();
});

// Move button on hover instead of click for more fun interaction
btnNo.addEventListener('mouseenter', () => {
    // Get button and container dimensions
    const container = btnNo.parentElement.parentElement;
    const containerRect = container.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    
    // Calculate random position with larger range
    const maxX = containerRect.width - btnRect.width - 60;
    const maxY = containerRect.height - btnRect.height - 60;
    
    const randomX = (Math.random() - 0.5) * maxX;
    const randomY = (Math.random() - 0.5) * maxY;
    
    // Apply random position
    btnNo.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${Math.random() * 360}deg)`;
    btnNo.classList.add('moving');
});

// Next button 1 - Go to stomach question
btnNext1.addEventListener('click', () => {
    switchScreen('screen2', 'screen3');
});

// Button Sudah (Stomach OK)
btnSudah.addEventListener('click', () => {
    createExplosion('💕', 35);
    document.getElementById('getwellMessage').textContent = 'getwellsoonn celinn cantikk 💕';
    setTimeout(() => {
        switchScreen('screen3', 'screen4');
    }, 1000);
});

// Button Belum (Stomach not OK)
btnBelum.addEventListener('click', () => {
    createExplosion('💕', 35);
    document.getElementById('getwellMessage').innerHTML = 
        'getwellsoonn celinn cantikk 💕<br><br>mogaaa cepet sembuu, jangan lupa makan, jangan stress terus! 🌸';
    setTimeout(() => {
        switchScreen('screen3', 'screen4');
    }, 1000);
});

// Next button 2 - Go to final message
btnNext2.addEventListener('click', () => {
    createExplosion('💕', 40);
    setTimeout(() => {
        switchScreen('screen4', 'screen5');
    }, 500);
});

// Add sparkle effect on mouse move
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        const sparkle = document.createElement('div');
        sparkle.textContent = ['✨', '💫', '⭐'][Math.floor(Math.random() * 3)];
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.fontSize = '1.5rem';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'sparkleFloat 1s ease-out forwards';
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }
});

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleFloat {
        0% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-50px); }
    }
`;
document.head.appendChild(style);
