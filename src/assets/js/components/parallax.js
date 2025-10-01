const homeContainerDOM = document.querySelector('#home');
const homeIconsDOM = document.querySelectorAll('.home__layer');

function parallax() {
    let mouseX = 0;
    let mouseY = 0;
    let isMoving = false;

    homeContainerDOM.addEventListener('mousemove', (e) => {
    mouseX = e.pageX;
    mouseY = e.pageY;
    if (!isMoving) {
        requestAnimationFrame(updateParallax);
        isMoving = true;
    }
    });

    function updateParallax() {
    homeIconsDOM.forEach((icon) => {
        const speed = icon.getAttribute('data-speed');
      const x = (window.innerWidth - mouseX * speed) / 100;
      const y = (window.innerHeight - mouseY * speed) / 100;
        icon.style.transform = `translate(${x}px, ${y}px)`;
    });

    isMoving = false;
    }
}

export default parallax;
