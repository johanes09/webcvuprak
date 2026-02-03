// Animasi fade in setiap section
document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(".fade");

    elements.forEach((el, i) => {
        setTimeout(() => {
            el.classList.add("show");
        }, i * 180);
    });
});

