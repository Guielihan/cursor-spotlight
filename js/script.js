// ========================================
// CURSOR GLOW EFFECT
// ========================================

const cursorGlow = document.querySelector('.cursor-glow');

// Atualiza a posição do brilho seguindo o cursor
document.addEventListener('mousemove', (e) => {
    const { clientX: x, clientY: y } = e;
    cursorGlow.style.left = x + 'px';
    cursorGlow.style.top = y + 'px';
});

// ========================================
// DISCORD ICON INTERACTIONS
// ========================================

const discordIcon = document.querySelector('.discord-icon');
const discordLink = document.querySelector('.discord-link');

// Efeito de rotação ao hover
discordLink.addEventListener('mouseenter', () => {
    discordIcon.style.transform = 'rotate(10deg) scale(1.1)';
});

discordLink.addEventListener('mouseleave', () => {
    discordIcon.style.transform = 'rotate(0deg) scale(1)';
});

// Efeito de clique
discordLink.addEventListener('click', () => {
    discordIcon.style.transform = 'scale(0.9)';
    setTimeout(() => {
        discordIcon.style.transform = 'scale(1)';
    }, 150);
});
