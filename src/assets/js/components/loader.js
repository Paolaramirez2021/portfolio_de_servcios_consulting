const loaderContainerDOM = document.querySelector('.loader');

function loader() {
    window.addEventListener('load', () => {
    // Aplica la animación de salida
    loaderContainerDOM.classList.add('loader--hidden');

    // Una vez termine la animación, remueve el elemento del DOM
    loaderContainerDOM.addEventListener('transitionend', () => {
        loaderContainerDOM.remove();
    });
    });
}

export default loader;
