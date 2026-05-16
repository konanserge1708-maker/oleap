// ========================================
// OLEAP - SCROLL ANIMATIONS (SYSTÈME PROPRE)
// ========================================

console.log('🎬 Initialisation des animations de scroll...');

// Créer la barre de progression
const progressLine = document.createElement('div');
progressLine.className = 'scroll-progress-line';
document.body.appendChild(progressLine);

// Mettre à jour la barre de progression
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressLine.style.width = scrollPercent + '%';
}, { passive: true });

// Créer les indicateurs de section
function createSectionIndicators() {
    const sections = document.querySelectorAll('section, .hero');
    const indicatorContainer = document.createElement('div');
    indicatorContainer.className = 'section-indicator';
    
    sections.forEach((section, index) => {
        const dot = document.createElement('div');
        dot.className = 'indicator-dot';
        dot.setAttribute('data-section', index);
        
        dot.addEventListener('click', () => {
            section.scrollIntoView({ behavior: 'smooth' });
        });
        
        indicatorContainer.appendChild(dot);
    });
    
    document.body.appendChild(indicatorContainer);
    
    // Mettre à jour les indicateurs au scroll
    window.addEventListener('scroll', () => {
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            const dot = document.querySelector(`[data-section="${index}"]`);
            
            if (dot && rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
                document.querySelectorAll('.indicator-dot').forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
            }
        });
    }, { passive: true });
}

// Flags pour éviter les animations multiples
const animationFlags = {
    chatMessages: false,
    questionCards: false,
    phoneMessages: false,
    score: false
};

// Fonction pour animer les cartes de questions
function animateQuestionCards() {
    if (animationFlags.questionCards) return;
    animationFlags.questionCards = true;
    
    const cards = document.querySelectorAll('.question-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

// Fonction pour animer les messages du chat
function animateChatMessages() {
    if (animationFlags.chatMessages) return;
    animationFlags.chatMessages = true;
    
    const messages = document.querySelectorAll('.chat-message');
    messages.forEach((msg, index) => {
        setTimeout(() => {
            msg.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            msg.style.opacity = '1';
            msg.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

// Fonction pour animer les messages du téléphone
function animatePhoneMessages() {
    if (animationFlags.phoneMessages) return;
    animationFlags.phoneMessages = true;
    
    const messages = document.querySelectorAll('.phone-chat-message');
    messages.forEach((msg, index) => {
        setTimeout(() => {
            msg.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            msg.style.opacity = '1';
            msg.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

// Fonction pour animer le score
function animateScoreCounter() {
    if (animationFlags.score) return;
    animationFlags.score = true;
    
    const scoreNumber = document.querySelector('.score-number');
    if (!scoreNumber) return;
    
    let current = 0;
    const target = 70;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    const stepDuration = duration / steps;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            scoreNumber.textContent = target;
            clearInterval(timer);
        } else {
            scoreNumber.textContent = Math.floor(current);
        }
    }, stepDuration);
}

// Initialiser au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    console.log('📋 Préparation des sections pour l\'animation...');
    
    // Préparer toutes les sections
    const sections = [
        '.chat-benefits-section',
        '.assessment-section',
        '.app-download-section',
        '.score-section',
        '.cta-section'
    ];
    
    sections.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            section.style.opacity = '0';
            section.style.transform = 'translateY(60px)';
            section.style.transition = 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)';
        }
    });
    
    // Préparer les éléments internes
    document.querySelectorAll('.question-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
    });
    
    document.querySelectorAll('.chat-message').forEach(msg => {
        msg.style.opacity = '0';
        msg.style.transform = 'translateY(20px)';
    });
    
    document.querySelectorAll('.phone-chat-message').forEach(msg => {
        msg.style.opacity = '0';
        msg.style.transform = 'translateY(20px)';
    });
    
    // Créer l'observer unique
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animer la section
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Déclencher les animations spécifiques
                if (entry.target.classList.contains('assessment-section')) {
                    setTimeout(() => animateQuestionCards(), 300);
                }
                
                if (entry.target.classList.contains('chat-benefits-section')) {
                    setTimeout(() => animateChatMessages(), 300);
                }
                
                if (entry.target.classList.contains('app-download-section')) {
                    setTimeout(() => animatePhoneMessages(), 300);
                }
                
                if (entry.target.classList.contains('score-section')) {
                    setTimeout(() => animateScoreCounter(), 300);
                }
                
                // Arrêter d'observer cette section
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    });
    
    // Observer toutes les sections
    sections.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            revealObserver.observe(section);
        }
    });
    
    // Créer les indicateurs
    createSectionIndicators();
    
    console.log('✅ Animations de scroll prêtes !');
});
