// Toggle mobile menu
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // Add floating petals effect
    createFloatingPetals();
    
    // Set active nav link based on current page
    setActiveNavLink();
    
    // Add click effect to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
});

// Create floating petals animation
function createFloatingPetals() {
    const container = document.querySelector('.container');
    if (!container) return;
    
    const petalCount = 15;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('floating-petal');
        
        // Random position
        const leftPos = Math.random() * 100;
        const size = Math.random() * 20 + 10;
        
        // Random animation duration and delay
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        // Set petal styles
        petal.style.left = `${leftPos}%`;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationDelay = `${delay}s`;
        
        // Random color (shades of pink/red)
        const colors = ['#e63946', '#ff6b6b', '#ff8fa3', '#ffb8c6', '#ffccd5'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        petal.style.backgroundColor = color;
        
        // Add to container
        container.appendChild(petal);
    }
    
    // Add CSS for floating petals
    const style = document.createElement('style');
    style.textContent = `
        .floating-petal {
            position: fixed;
            top: -50px;
            border-radius: 50% 50% 50% 0;
            opacity: 0.7;
            z-index: 1;
            pointer-events: none;
            animation: floatDown linear infinite;
        }
        
        @keyframes floatDown {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.7;
            }
            100% {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Set active navigation link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}