const glow = document.querySelector("#ambient div");
const enabled = matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)");
let frame = 0;
let x, y;

function moveGlow(event) {
    if (event.pointerType === "touch" || !["", "#home", "#login", "#signup"].includes(location.hash)) return;
    x = event.clientX;
    y = event.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
        glow.style.setProperty("--x", x + "px");
        glow.style.setProperty("--y", y + "px");
        frame = 0;
    });
}

function resetGlow() {
    cancelAnimationFrame(frame);
    frame = 0;
    glow.removeAttribute("style");
}

function updateMotion() {
    resetGlow();
    if (enabled.matches) window.addEventListener("pointermove", moveGlow, {passive:true});
    else window.removeEventListener("pointermove", moveGlow);
}

document.documentElement.addEventListener("pointerleave", resetGlow);
window.addEventListener("hashchange", resetGlow);
enabled.addEventListener("change", updateMotion);
updateMotion();
