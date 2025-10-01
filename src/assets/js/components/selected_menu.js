const navBarDOM = document.querySelector('.navbar__list');
const navItemDOM = document.querySelectorAll('.navbar__link');
const sectionsDOM = document.querySelectorAll('section');

function activeMenu(offset = 80) {
    let ticking = false;

    window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
        const scrollPosition = window.scrollY + offset;
        let activeIndex = 0;

        sectionsDOM.forEach((section, index) => {
            if (
            scrollPosition >= section.offsetTop &&
            scrollPosition < section.offsetTop + section.offsetHeight
            ) {
            activeIndex = index;
            }
        });

        // limpiar
        navItemDOM.forEach((item) => item.classList.remove('active'));

        // activar
        if (navItemDOM[activeIndex]) {
            navItemDOM[activeIndex].classList.add('active');
        }

        ticking = false;
        });

        ticking = true;
    }
    });
}

export default activeMenu;
