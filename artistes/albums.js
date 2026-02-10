const rectangles = [
    document.querySelector(".rectangle1"),
    document.querySelector(".rectangle2"),
    document.querySelector(".rectangle3")
];

const positions = [
    { left: "35%", bottom: "19%", zIndex: 10, scale: 1 },  
    { left: "70%", bottom: "25%", zIndex: 5, scale: 0.72 },     
    { left: "0%", bottom: "25%", zIndex: 5, scale: 0.72 }       
];

let centerIndex = 0;
const overlay = document.querySelector("#transition-overlay");

function updatePositions() {
    rectangles.forEach((rect, i) => {
        const posIndex = (i - centerIndex + rectangles.length) % rectangles.length;
        const pos = positions[posIndex];
        rect.style.left = pos.left;
        rect.style.bottom = pos.bottom;
        rect.style.zIndex = pos.zIndex;
        rect.style.transform = `scale(${pos.scale})`;
        rect.style.cursor = 'pointer'; 
    });
}


document.querySelector(".fleche_droite img").addEventListener("click", () => {
    centerIndex = (centerIndex + 1) % rectangles.length;
    updatePositions();
});

document.querySelector(".fleche_gauche img").addEventListener("click", () => {
    centerIndex = (centerIndex - 1 + rectangles.length) % rectangles.length;
    updatePositions();
});

rectangles.forEach((rect, i) => {
    rect.addEventListener("click", () => {
        if (i === centerIndex) {
            const link = rect.dataset.link;
            const color = rect.dataset.color || "#58a2a9"; 
            const rectBox = rect.getBoundingClientRect();
            
            overlay.style.backgroundColor = color;
            
            gsap.set(overlay, {
                scale: 0,
                x: rectBox.left + rectBox.width / 2 - window.innerWidth / 2,
                y: rectBox.top + rectBox.height / 2 - window.innerHeight / 2
            });
            
            gsap.to(overlay, {
                scale: 1.3,
                x: 0,
                y: 0,
                duration: 0.6,
                ease: "power4.inOut",
                onComplete: () => {
                    window.location.href = link; 
                }
            });
        } 
        else {
            centerIndex = i;
            updatePositions();
        }
    });
});

updatePositions();