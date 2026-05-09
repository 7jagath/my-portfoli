function antiGravity() {
    const elements = document.querySelectorAll("section, header, button");

    elements.forEach(el => {
        el.style.transition = "transform 1s";
        el.style.transform = `translate(${Math.random()*300}px, ${Math.random()*300}px) rotate(${Math.random()*360}deg)`;
    });

    alert("Anti-Gravity Activated 😄");
}