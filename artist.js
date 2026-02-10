window.addEventListener("load", () => {
    gsap.from("body", {
        opacity: 0,
        duration: 0.6,
        ease: "power2.out"
    });

    gsap.from(".table", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out"
    });
});
