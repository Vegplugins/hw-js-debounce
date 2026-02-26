const box = document.getElementById("box");

const onMouseMove = _.debounce((event) => {
    box.style.left = `${event.clientX}px`;
    box.style.top = `${event.clientY}px`;
}, 50);

window.addEventListener("mousemove", onMouseMove);
