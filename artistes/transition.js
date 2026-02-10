barba.init({
    transitions: [
        {
            name: "fade-cross",
            async leave({ current, next }) {
                const tl = gsap.timeline();
                tl.to(current.container, {
                    opacity: 0,
                    scale: 0.95,
                    duration: 1,
                    ease: "power2.inOut"
                });

                tl.fromTo(next.container,
                    { opacity: 0, scale: 1.05 },
                    { opacity: 1, scale: 1, duration: 1.2, ease: "power2.inOut" },
                    0 
                );

                await tl; 
            }
        }
    ]
});


