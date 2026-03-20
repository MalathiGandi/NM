// Quote Carousel
let currentQuote = 0;
const quotes = document.querySelectorAll('.quote');

function showNextQuote() {
    quotes[currentQuote].classList.remove('active');
    currentQuote = (currentQuote + 1) % quotes.length;
    quotes[currentQuote].classList.add('active');
}

// Auto-rotate quotes every 4 seconds
setInterval(showNextQuote, 4000);

// Floating Hearts Animation
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 6 + 's';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    document.querySelector('.hearts').appendChild(heart);
    
    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Create hearts periodically
setInterval(createHeart, 2000);

// Initial hearts
for (let i = 0; i < 5; i++) {
    setTimeout(createHeart, i * 1000);
}

// Smooth scroll to proposal section
function scrollToProposal() {
    const proposalSection = document.getElementById('proposal');
    proposalSection.scrollIntoView({ behavior: 'smooth' });
}

// Handle Yes button click
function handleYes() {
    const celebration = document.getElementById('celebration');
    const proposalBox = document.querySelector('.proposal-box');
    
    // Hide proposal box and show celebration
    proposalBox.style.display = 'none';
    celebration.style.display = 'block';
    
    // Create fireworks
    createFireworks();
    
    // Create more hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 200);
    }
    
    // Play celebration sound (optional - you can add an audio file)
    playCelebrationSound();
}

// Handle No button click
function handleNo() {
    const noBtn = document.querySelector('.no-btn');
    const messages = [
        "Are you sure? 🥺",
        "Think again! 💕",
        "Please say yes! 🌹",
        "I'll wait forever... ⏰",
        "One more chance? 💐"
    ];
    
    let messageIndex = 0;
    
    noBtn.addEventListener('click', function() {
        if (messageIndex < messages.length) {
            // Create a cute message
            const message = document.createElement('div');
            message.textContent = messages[messageIndex];
            message.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(255, 255, 255, 0.9);
                color: #764ba2;
                padding: 20px 40px;
                border-radius: 20px;
                font-size: 1.2rem;
                font-weight: 600;
                z-index: 1000;
                animation: fadeIn 0.5s ease;
            `;
            document.body.appendChild(message);
            
            // Move the "No" button
            const randomX = Math.random() * (window.innerWidth - 200);
            const randomY = Math.random() * (window.innerHeight - 100);
            noBtn.style.position = 'fixed';
            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
            noBtn.style.zIndex = '999';
            
            // Remove message after 2 seconds
            setTimeout(() => {
                message.remove();
            }, 2000);
            
            messageIndex++;
        } else {
            // After clicking no multiple times, make the yes button bigger
            const yesBtn = document.querySelector('.yes-btn');
            yesBtn.style.transform = 'scale(1.5)';
            yesBtn.style.boxShadow = '0 8px 30px rgba(76, 175, 80, 0.6)';
            
            // Reset no button
            noBtn.style.position = 'static';
            noBtn.textContent = "Okay, I give up! 😊";
            noBtn.onclick = handleYes;
        }
    });
}

// Create fireworks effect
function createFireworks() {
    const fireworksContainer = document.querySelector('.fireworks');
    const colors = ['#ff6b6b', '#4CAF50', '#ff8e8e', '#66BB6A', '#ffeb3b', '#ff9800'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createFirework(fireworksContainer, colors);
        }, i * 100);
    }
}

function createFirework(container, colors) {
    const x = Math.random() * container.offsetWidth;
    const y = Math.random() * container.offsetHeight;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework';
        particle.style.backgroundColor = color;
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        const angle = (Math.PI * 2 * i) / 12;
        const velocity = 50 + Math.random() * 50;
        particle.style.setProperty('--x', Math.cos(angle) * velocity + 'px');
        particle.style.setProperty('--y', Math.sin(angle) * velocity + 'px');
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

// Optional: Play celebration sound
function playCelebrationSound() {
    // You can add an audio file here if you want
    // const audio = new Audio('celebration.mp3');
    // audio.play();
    
    // For now, we'll create a visual feedback
    document.body.style.animation = 'pulse 0.5s ease';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 500);
}

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Parallax effect on mouse move
document.addEventListener('mousemove', (e) => {
    const stars = document.querySelector('.stars');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    stars.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
});

// Add some interactive sparkles on click
document.addEventListener('click', (e) => {
    createSparkle(e.clientX, e.clientY);
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 4px;
        height: 4px;
        background: white;
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        animation: sparkle 1s ease-out forwards;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkle {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1) rotate(180deg);
                opacity: 1;
            }
            100% {
                transform: scale(0) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    
    if (!document.querySelector('style[data-sparkle]')) {
        style.setAttribute('data-sparkle', 'true');
        document.head.appendChild(style);
    }
    
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
}

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        scrollToProposal();
    }
});

// Enhanced mobile touch support
let touchStartY = 0;
document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
    const touchEndY = e.changedTouches[0].clientY;
    const swipeDistance = touchStartY - touchEndY;
    
    if (Math.abs(swipeDistance) > 50) {
        if (swipeDistance > 0) {
            // Swipe up - scroll to proposal
            scrollToProposal();
        }
    }
});
