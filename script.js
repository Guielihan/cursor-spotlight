const cursorGlow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;

    cursorGlow.style.left = x + 'px';
    cursorGlow.style.top = y + 'px';
});

const discordIcon = document.querySelector('.discord-icon');
const discordLink = document.querySelector('.discord-link');

discordLink.addEventListener('mouseenter', () => {
    discordIcon.style.transform = 'rotate(10deg) scale(1.1)';
});

discordLink.addEventListener('mouseleave', () => {
    discordIcon.style.transform = 'rotate(0deg) scale(1)';
});

discordLink.addEventListener('click', () => {
    discordIcon.style.transform = 'scale(0.9)';
    setTimeout(() => {
        discordIcon.style.transform = 'scale(1)';
    }, 150);
});