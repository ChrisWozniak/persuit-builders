const themeBtn = document.getElementById('theme-toggle');

// 1. Toggle Theme
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

// 2. Typing Animation
const highlight = document.querySelector('.highlight');
const text = "Pursuit Builders";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        highlight.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}

// Start animation on load
window.onload = () => {
    highlight.innerHTML = "";
    typeWriter();
};
