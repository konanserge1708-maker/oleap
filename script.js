// Smooth scroll for navigation links
document.querySelectorAll('.nav a, a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Button interactions
const btnSignup = document.querySelector('.btn-signup');
const btnLogin = document.querySelector('.btn-login');
const btnDemo = document.querySelector('.btn-demo');

btnSignup.addEventListener('click', () => {
    console.log('Signup clicked');
    // Add your signup logic here
    alert('Fonctionnalité d\'inscription à venir !');
});

btnLogin.addEventListener('click', () => {
    console.log('Login clicked');
    // Add your login logic here
    alert('Fonctionnalité de connexion à venir !');
});

btnDemo.addEventListener('click', () => {
    console.log('Demo clicked');
    // Add your demo logic here
    showDemoModal();
});

// Demo Modal
function showDemoModal() {
    const modal = document.createElement('div');
    modal.className = 'demo-modal';
    modal.innerHTML = `
        <div class="demo-modal-content">
            <button class="demo-modal-close">&times;</button>
            <h2>Essayez Oleap</h2>
            <p>Découvrez comment notre chat support intelligent peut transformer votre service client.</p>
            <div class="demo-chat">
                <div class="demo-message bot">
                    <div class="message-avatar">💜</div>
                    <div class="message-text">Bonjour ! Comment puis-je vous aider aujourd'hui ?</div>
                </div>
                <div class="demo-message user">
                    <div class="message-text">J'ai une question sur mes commandes</div>
                    <div class="message-avatar">👤</div>
                </div>
                <div class="demo-message bot">
                    <div class="message-avatar">💜</div>
                    <div class="message-text">Je peux vous aider avec ça ! Laissez-moi vérifier vos commandes récentes...</div>
                </div>
            </div>
            <button class="btn-start-demo">Démarrer une vraie conversation</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .demo-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(75, 47, 33, 0.8);
            backdrop-filter: blur(10px);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        
        .demo-modal-content {
            background: #F4F1EF;
            border-radius: 32px;
            padding: 48px;
            max-width: 600px;
            width: 90%;
            position: relative;
            box-shadow: 0 20px 80px rgba(0, 0, 0, 0.2);
            animation: slideUp 0.4s ease;
        }
        
        .demo-modal-close {
            position: absolute;
            top: 24px;
            right: 24px;
            background: none;
            border: none;
            font-size: 32px;
            color: #4B2F21;
            cursor: pointer;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        
        .demo-modal-close:hover {
            background: rgba(75, 47, 33, 0.1);
            transform: rotate(90deg);
        }
        
        .demo-modal-content h2 {
            font-size: 36px;
            font-weight: 700;
            color: #4B2F21;
            margin-bottom: 16px;
        }
        
        .demo-modal-content p {
            font-size: 16px;
            color: #4B2F21;
            opacity: 0.8;
            margin-bottom: 32px;
            line-height: 1.6;
        }
        
        .demo-chat {
            background: white;
            border-radius: 20px;
            padding: 24px;
            margin-bottom: 24px;
            display: flex;
            flex-direction: column;
            gap: 16px;
            max-height: 300px;
            overflow-y: auto;
        }
        
        .demo-message {
            display: flex;
            gap: 12px;
            align-items: flex-start;
        }
        
        .demo-message.user {
            flex-direction: row-reverse;
        }
        
        .message-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: linear-gradient(135deg, #8B5CF6, #A78BFA);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            flex-shrink: 0;
        }
        
        .demo-message.user .message-avatar {
            background: linear-gradient(135deg, #EC4899, #F472B6);
        }
        
        .message-text {
            background: #FAF9F7;
            padding: 12px 16px;
            border-radius: 16px;
            font-size: 14px;
            color: #2D1B4E;
            max-width: 70%;
        }
        
        .demo-message.user .message-text {
            background: linear-gradient(135deg, #EC4899, #F472B6);
            color: white;
        }
        
        .btn-start-demo {
            width: 100%;
            background: linear-gradient(135deg, #8B5CF6, #EC4899);
            color: white;
            border: none;
            border-radius: 999px;
            padding: 18px 34px;
            font-size: 16px;
            font-weight: 600;
            font-family: 'Poppins', sans-serif;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 16px rgba(139, 92, 246, 0.3);
        }
        
        .btn-start-demo:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
        }
        
        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Close modal
    const closeBtn = modal.querySelector('.demo-modal-close');
    closeBtn.addEventListener('click', () => {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(modal);
            document.head.removeChild(style);
        }, 300);
    });
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeBtn.click();
        }
    });
    
    // Start demo button
    const startBtn = modal.querySelector('.btn-start-demo');
    startBtn.addEventListener('click', () => {
        alert('Redirection vers la démo complète...');
        closeBtn.click();
    });
}

// Add fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(fadeOutStyle);

// Parallax effect on sphere
const sphere = document.querySelector('.sphere-container');
let mouseX = 0;
let mouseY = 0;
let sphereX = 0;
let sphereY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
});

function animateSphere() {
    sphereX += (mouseX - sphereX) * 0.05;
    sphereY += (mouseY - sphereY) * 0.05;
    
    if (sphere) {
        sphere.style.transform = `translate(${sphereX}px, ${sphereY}px)`;
    }
    
    requestAnimationFrame(animateSphere);
}

animateSphere();

// Stats counter animation
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'pulse 2s ease-in-out infinite';
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

animateStats();

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('Oleap - Support Client Intelligent chargé avec succès ! 🚀');


// Gestion des boutons CTA
document.querySelectorAll('.btn-cta-primary, .btn-cta-secondary').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Merci de votre intérêt ! Redirection vers la page d\'inscription...');
    });
});

// Animation au scroll pour les sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer toutes les cartes et sections
document.querySelectorAll('.question-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Animation des numéros de stats
function animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Observer pour les stats
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const number = entry.target.querySelector('.stat-number');
            const text = number.textContent;
            
            // Animation uniquement pour les nombres purs
            if (!isNaN(parseInt(text))) {
                animateNumber(number, parseInt(text));
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => {
    statsObserver.observe(card);
});

// Effet parallaxe sur le scroll
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const bgShape = document.querySelector('.bg-shape');
            const diagonalLine = document.querySelector('.diagonal-line');
            
            if (bgShape) {
                bgShape.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
            
            if (diagonalLine) {
                diagonalLine.style.transform = `rotate(-12deg) translateY(${scrolled * 0.2}px)`;
            }
            
            ticking = false;
        });
        
        ticking = true;
    }
});

// Gestion du header sticky
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.background = 'rgba(250, 249, 247, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
        header.style.boxShadow = '0 4px 20px rgba(139, 92, 246, 0.1)';
    } else {
        header.style.background = 'transparent';
        header.style.backdropFilter = 'none';
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Easter egg - Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.animation = 'rainbow 2s infinite';
        setTimeout(() => {
            document.body.style.animation = '';
            alert('🎉 Vous avez trouvé l\'easter egg ! Code Konami activé !');
        }, 2000);
    }
});

// Ajout de l'animation rainbow
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

console.log('🚀 Oleap chargé avec succès !');
console.log('💜 Nouvelle palette violette activée');
console.log('✨ Toutes les sections sont maintenant disponibles');


// ===== NOUVELLES INTERACTIONS =====

// Gestion des boutons de rating
document.querySelectorAll('.rating-button').forEach(button => {
    button.addEventListener('click', function() {
        // Retirer la sélection de tous les boutons du même groupe
        const parent = this.closest('.rating-scale');
        parent.querySelectorAll('.rating-button').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Ajouter la sélection au bouton cliqué
        this.classList.add('selected');
        
        // Animation de feedback
        this.style.transform = 'scale(1.1)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Gestion des boutons Yes/No
document.querySelectorAll('.yes-no-button').forEach(button => {
    button.addEventListener('click', function() {
        const parent = this.closest('.yes-no-buttons');
        parent.querySelectorAll('.yes-no-button').forEach(btn => {
            btn.style.opacity = '0.5';
        });
        
        this.style.opacity = '1';
        this.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            this.style.transform = '';
        }, 300);
    });
});

// Animation du score au scroll
const scoreNumber = document.querySelector('.score-number');
if (scoreNumber) {
    const scoreObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateScore(entry.target, 70);
            }
        });
    }, { threshold: 0.5 });
    
    scoreObserver.observe(scoreNumber);
}

function animateScore(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// Navigation des slides de chat benefits
let currentSlide = 1;
const totalSlides = 10;

const chatNavButtons = document.querySelectorAll('.chat-nav-btn');
const chatPagination = document.querySelector('.chat-pagination');

if (chatNavButtons.length > 0) {
    chatNavButtons[0].addEventListener('click', () => {
        if (currentSlide > 1) {
            currentSlide--;
            updateChatSlide();
        }
    });
    
    chatNavButtons[1].addEventListener('click', () => {
        if (currentSlide < totalSlides) {
            currentSlide++;
            updateChatSlide();
        }
    });
}

function updateChatSlide() {
    if (chatPagination) {
        chatPagination.textContent = `0${currentSlide}/10`;
    }
    
    // Animation de transition
    const chatWindow = document.querySelector('.chat-window');
    if (chatWindow) {
        chatWindow.style.opacity = '0.5';
        chatWindow.style.transform = 'translateX(20px)';
        
        setTimeout(() => {
            chatWindow.style.opacity = '1';
            chatWindow.style.transform = 'translateX(0)';
        }, 300);
    }
}

// Gestion des boutons store
document.querySelectorAll('.store-button').forEach(button => {
    button.addEventListener('click', function() {
        const storeName = this.textContent.trim();
        alert(`Redirection vers ${storeName}...`);
    });
});

// Animation du téléphone au scroll
const phoneFrame = document.querySelector('.phone-frame');
if (phoneFrame) {
    const phoneObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'phoneFloat 3s ease-in-out infinite';
            }
        });
    }, { threshold: 0.3 });
    
    phoneObserver.observe(phoneFrame);
}

// Ajout de l'animation phoneFloat
const phoneFloatStyle = document.createElement('style');
phoneFloatStyle.textContent = `
    @keyframes phoneFloat {
        0%, 100% {
            transform: translateY(0) rotate(0deg);
        }
        25% {
            transform: translateY(-10px) rotate(1deg);
        }
        75% {
            transform: translateY(-5px) rotate(-1deg);
        }
    }
`;
document.head.appendChild(phoneFloatStyle);

// Effet de typing dans les messages du chat
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Animation des formes de fond
const shapes = document.querySelectorAll('.shape-circle');
shapes.forEach((shape, index) => {
    shape.style.animation = `float ${4 + index}s ease-in-out infinite`;
    shape.style.animationDelay = `${index * 0.5}s`;
});

// Interaction hover sur les cartes de questions
document.querySelectorAll('.question-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Effet parallaxe sur les sections colorées
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    const chatSection = document.querySelector('.chat-benefits-section');
    const appSection = document.querySelector('.app-download-section');
    
    if (chatSection) {
        const chatOffset = chatSection.offsetTop;
        const chatScroll = scrolled - chatOffset;
        if (chatScroll > -500 && chatScroll < 500) {
            chatSection.style.transform = `translateY(${chatScroll * 0.1}px)`;
        }
    }
    
    if (appSection) {
        const appOffset = appSection.offsetTop;
        const appScroll = scrolled - appOffset;
        if (appScroll > -500 && appScroll < 500) {
            appSection.style.transform = `translateY(${appScroll * 0.1}px)`;
        }
    }
});

// Compteur de conversations dans le chat
let conversationCount = 552;
const chatHeader = document.querySelector('.chat-header');

if (chatHeader) {
    setInterval(() => {
        conversationCount++;
        chatHeader.textContent = `${conversationCount} Conversations Totales · Voir Tout`;
    }, 5000);
}

console.log('✨ Nouvelles sections interactives chargées !');
console.log('📊 Assessment, Score, Chat Benefits et App Download actifs');


// ===== MOTION DESIGN AVANCÉ =====

// Effet magnétique sur les boutons
document.querySelectorAll('.btn-signup, .btn-login, .btn-cta-primary, .btn-cta-secondary, .store-button').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`;
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = '';
    });
});

// Parallaxe avancé sur la sphère
let mouseXParallax = 0;
let mouseYParallax = 0;
let currentX = 0;
let currentY = 0;

document.addEventListener('mousemove', (e) => {
    mouseXParallax = (e.clientX / window.innerWidth - 0.5) * 30;
    mouseYParallax = (e.clientY / window.innerHeight - 0.5) * 30;
});

function animateParallax() {
    currentX += (mouseXParallax - currentX) * 0.05;
    currentY += (mouseYParallax - currentY) * 0.05;
    
    const sphere = document.querySelector('.sphere-container');
    if (sphere) {
        sphere.style.transform = `translate(${currentX}px, ${currentY}px)`;
    }
    
    // Parallaxe sur les formes de fond
    const shapes = document.querySelectorAll('.shape-circle');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.02;
        shape.style.transform = `translate(${currentX * speed}px, ${currentY * speed}px)`;
    });
    
    requestAnimationFrame(animateParallax);
}

animateParallax();

// Animation de typing dans les messages du chat
function addTypingAnimation() {
    const chatMessages = document.querySelectorAll('.chat-message');
    
    chatMessages.forEach((message, index) => {
        message.style.opacity = '0';
        message.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            message.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            message.style.opacity = '1';
            message.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Observer pour déclencher les animations au scroll
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            
            // Animation spéciale pour la section chat
            if (entry.target.classList.contains('chat-benefits-section')) {
                addTypingAnimation();
            }
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
});

// Observer tous les éléments à animer
document.querySelectorAll('.question-card, .score-section, .chat-benefits-section, .app-download-section, .cta-section').forEach(el => {
    el.classList.add('scroll-reveal');
    scrollObserver.observe(el);
});

// Effet de ripple sur les boutons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple-effect');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Style pour l'effet ripple
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Animation des statistiques au hover
document.querySelectorAll('.stat-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const number = this.querySelector('.stat-number');
        number.style.transform = 'scale(1.2) rotate(5deg)';
        number.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    
    card.addEventListener('mouseleave', function() {
        const number = this.querySelector('.stat-number');
        number.style.transform = '';
    });
});

// Animation séquentielle des messages du chat au hover
const chatWindow = document.querySelector('.chat-window');
if (chatWindow) {
    let hoverTimeout;
    
    chatWindow.addEventListener('mouseenter', () => {
        const messages = chatWindow.querySelectorAll('.chat-message');
        messages.forEach((msg, index) => {
            setTimeout(() => {
                msg.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    msg.style.transform = '';
                }, 200);
            }, index * 100);
        });
    });
}

// Effet de glow sur les boutons de navigation du chat
document.querySelectorAll('.chat-nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.style.animation = 'pulse 0.3s ease-out';
        setTimeout(() => {
            this.style.animation = '';
        }, 300);
    });
});

// Animation du téléphone au scroll
const phoneObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const phone = entry.target;
            phone.style.animation = 'floatSubtle 4s ease-in-out infinite';
            
            // Animer les messages du téléphone
            const phoneMessages = phone.querySelectorAll('.phone-chat-message');
            phoneMessages.forEach((msg, index) => {
                setTimeout(() => {
                    msg.style.opacity = '0';
                    msg.style.transform = 'translateY(20px)';
                    msg.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
                    
                    setTimeout(() => {
                        msg.style.opacity = '1';
                        msg.style.transform = 'translateY(0)';
                    }, 50);
                }, index * 150);
            });
        }
    });
}, { threshold: 0.3 });

const phoneFrame = document.querySelector('.phone-frame');
if (phoneFrame) {
    phoneObserver.observe(phoneFrame);
}

// Effet de particules sur le hero
function createParticle() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 4 + 2 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = 'rgba(139, 92, 246, 0.3)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.pointerEvents = 'none';
    particle.style.animation = `float ${Math.random() * 3 + 2}s ease-in-out infinite`;
    particle.style.opacity = '0';
    particle.style.transition = 'opacity 1s';
    
    hero.appendChild(particle);
    
    setTimeout(() => {
        particle.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        particle.style.opacity = '0';
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }, 3000);
}

// Créer des particules périodiquement
setInterval(createParticle, 2000);

// Animation du score avec effet de compteur amélioré
function animateScoreAdvanced(element, target) {
    let current = 0;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    const stepDuration = duration / steps;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
            
            // Effet de célébration
            element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                element.style.transform = '';
            }, 300);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepDuration);
}

// Smooth scroll amélioré avec easing
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const targetPosition = targetElement.offsetTop - 80;
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 1000;
            let start = null;
            
            function animation(currentTime) {
                if (start === null) start = currentTime;
                const timeElapsed = currentTime - start;
                const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }
            
            function easeInOutCubic(t, b, c, d) {
                t /= d / 2;
                if (t < 1) return c / 2 * t * t * t + b;
                t -= 2;
                return c / 2 * (t * t * t + 2) + b;
            }
            
            requestAnimationFrame(animation);
        }
    });
});

// Effet de cursor personnalisé (optionnel)
const cursor = document.createElement('div');
cursor.style.width = '20px';
cursor.style.height = '20px';
cursor.style.border = '2px solid var(--primary-purple)';
cursor.style.borderRadius = '50%';
cursor.style.position = 'fixed';
cursor.style.pointerEvents = 'none';
cursor.style.zIndex = '9999';
cursor.style.transition = 'all 0.1s ease';
cursor.style.transform = 'translate(-50%, -50%)';
cursor.style.opacity = '0';
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.style.opacity = '0.5';
});

document.addEventListener('mousedown', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
});

document.addEventListener('mouseup', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
});

// Effet de hover sur les éléments interactifs
document.querySelectorAll('button, a, .question-card, .stat-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '40px';
        cursor.style.height = '40px';
        cursor.style.background = 'rgba(139, 92, 246, 0.1)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.background = 'transparent';
    });
});

// Animation de chargement de la page
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Effet de parallaxe sur le scroll pour les sections
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const scrollDelta = scrollTop - lastScrollTop;
    
    // Parallaxe sur les sections colorées
    const chatSection = document.querySelector('.chat-benefits-section');
    const appSection = document.querySelector('.app-download-section');
    
    if (chatSection) {
        const chatRect = chatSection.getBoundingClientRect();
        if (chatRect.top < window.innerHeight && chatRect.bottom > 0) {
            const offset = (window.innerHeight - chatRect.top) * 0.1;
            chatSection.style.transform = `translateY(${offset}px)`;
        }
    }
    
    if (appSection) {
        const appRect = appSection.getBoundingClientRect();
        if (appRect.top < window.innerHeight && appRect.bottom > 0) {
            const offset = (window.innerHeight - appRect.top) * 0.1;
            appSection.style.transform = `translateY(${offset}px)`;
        }
    }
    
    lastScrollTop = scrollTop;
}, { passive: true });

console.log('🎨 Motion Design Activé !');
console.log('✨ Animations ultra fluides chargées');
console.log('💜 Site vivant et interactif');


// ===== SCROLL REVEAL ANIMATIONS (DÉSACTIVÉ - VOIR scroll-animations.js) =====
/*
// Créer la barre de progression
const progressLine = document.createElement('div');
progressLine.className = 'scroll-progress-line';
document.body.appendChild(progressLine);

// ... reste du code commenté ...
*/

console.log('✨ Animations gérées par scroll-animations.js');
