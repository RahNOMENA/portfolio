document.getElementById("annee").textContent = new Date().getFullYear();

const intro = document.getElementById("intro");
const portfolio = document.getElementById("portfolio");
const navigation = document.querySelector("nav");
const boutonVoir = document.getElementById("voir-portfolio");

boutonVoir.addEventListener("click", function () {
    portfolio.removeAttribute("inert");
    portfolio.removeAttribute("aria-hidden");
    navigation.removeAttribute("inert");
    navigation.removeAttribute("aria-hidden");
    portfolio.classList.add("is-entering");
    intro.classList.add("is-leaving");
    document.body.classList.remove("intro-active");

    intro.addEventListener("animationend", function (event) {
        if (event.target === intro) {
            intro.remove();
            portfolio.classList.remove("is-entering");
        }
    });
});

const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
            entree.target.classList.add("in");
            entree.target.querySelectorAll(".bar i").forEach(function (barre) {
                barre.style.width = barre.dataset.w + "%";
            });
            observateur.unobserve(entree.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(function (el) {
    observateur.observe(el);
});