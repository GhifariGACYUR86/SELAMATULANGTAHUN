const noBtn = document.querySelector('.no-btn');

noBtn.addEventListener('mouseover', () => {
    noBtn.style.position = "absolute";

    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
});