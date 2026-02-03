// Get button elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const celebration = document.getElementById('celebration');
const buttonsContainer = document.querySelector('.buttons-container');
const question = document.querySelector('.question');

// Track number of "no" clicks
let noClickCount = 0;

// Array of messages for each "no" click
const noMessages = [
    'Baby, are you sure?',
    "Please, I'll buy you food",
    'Baby, pretty please',
    "I'll turn to a barb for you",
    'Baby, we can do this all day haha'
];

// Handle "No" button clicks
noBtn.addEventListener('click', function() {
    if (noClickCount < noMessages.length) {
        noClickCount++;
        
        // Change the button text based on click count
        noBtn.textContent = noMessages[noClickCount - 1];
        
        // Gradually shrink the no button text as it gets more desperate
        if (noClickCount >= 2) {
            noBtn.style.fontSize = Math.max(0.7, 1.2 - (noClickCount * 0.1)) + 'rem';
        }
        
        // Grow the yes button by 1.2x each time (slower growth)
        const newScale = 1 + (noClickCount * 0.2);
        const newPadding = 15 + (noClickCount * 5);
        const newFontSize = 1.2 + (noClickCount * 0.15);
        
        yesBtn.style.transform = `scale(${newScale})`;
        yesBtn.style.padding = `${newPadding}px ${newPadding * 2}px`;
        yesBtn.style.fontSize = `${newFontSize}rem`;
        
        // Add shake animation on first click
        if (noClickCount === 1) {
            document.querySelector('.valentine-card').style.animation = 'shake 0.5s';
            setTimeout(() => {
                document.querySelector('.valentine-card').style.animation = '';
            }, 500);
        }
        
        // Add wiggle animation after third click
        if (noClickCount >= 3) {
            yesBtn.style.animation = 'wiggle 0.5s infinite';
        }
    }
});

// Handle "Yes" button click
yesBtn.addEventListener('click', function() {
    // Hide buttons and question
    buttonsContainer.style.display = 'none';
    question.style.display = 'none';
    
    // Show celebration
    celebration.classList.remove('hidden');
    
    // Create confetti effect
    createConfetti();
    
    // Change background
    document.body.style.background = 'linear-gradient(135deg, #ff6b9d 0%, #ffc0cb 50%, #ff6b9d 100%)';
});

// Confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#ffc0cb', '#ffb6c1', '#ff1493', '#ff69b4'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.zIndex = '1000';
            confetti.style.pointerEvents = 'none';
            
            document.body.appendChild(confetti);
            
            // Animate confetti falling
            let pos = -10;
            let horizontalPos = parseFloat(confetti.style.left);
            const interval = setInterval(() => {
                pos += 5;
                horizontalPos += (Math.random() - 0.5) * 2;
                confetti.style.top = pos + 'px';
                confetti.style.left = horizontalPos + '%';
                
                if (pos > window.innerHeight) {
                    clearInterval(interval);
                    confetti.remove();
                }
            }, 20);
        }, i * 50);
    }
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    @keyframes wiggle {
        0%, 100% { transform: scale(var(--current-scale, 1.6)) rotate(0deg); }
        25% { transform: scale(var(--current-scale, 1.6)) rotate(-5deg); }
        75% { transform: scale(var(--current-scale, 1.6)) rotate(5deg); }
    }
`;
document.head.appendChild(style);

// Update wiggle animation scale dynamically
yesBtn.addEventListener('click', function() {
    const currentScale = 1 + (noClickCount * 0.2);
    yesBtn.style.setProperty('--current-scale', currentScale);
});
