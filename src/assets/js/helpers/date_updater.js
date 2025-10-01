const dateDOM = document.querySelector('.footer__copy span');

function dateUpdater(startYear = 2025) {
    const currentYear = new Date().getFullYear();

    if (startYear === currentYear) {
    dateDOM.textContent = `© ${currentYear}`;
    } else {
    dateDOM.textContent = `© ${startYear} - ${currentYear}`;
    }
}

export default dateUpdater;
