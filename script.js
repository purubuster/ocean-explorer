const helloButton = document.querySelector("#hello-button");
const message = document.querySelector("#message");

helloButton.addEventListener("click", () => {
  message.textContent = "Hello! Your JavaScript is working.";
});
// OCEAN EXPLORER - Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    'section, article, h2, img'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
});

