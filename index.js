let isTransitioning = false;

function goToArtists() {
    if (isTransitioning) return;
    isTransitioning = true;

    document.body.classList.add("lock");

    gsap.timeline({
        defaults: { ease: "power3.inOut" }
    })

    // glissement + légère perte de contraste
    .to("#accueil", {
        y: "-15vh",
        opacity: 0,
        filter: "grayscale(40%) blur(2px)",
        duration: 0.8
    })

    // redirection douce
    .add(() => {
        window.location.href = "./artists.html";
    });
}

// scroll molette
window.addEventListener("wheel", (e) => {
    if (e.deltaY > 0) {
        goToArtists();
    }
});

// clavier
window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "PageDown") {
        goToArtists();
    }
});

// clic sur la flèche
document
  .getElementById("scrollTrigger")
  ?.addEventListener("click", goToArtists);
