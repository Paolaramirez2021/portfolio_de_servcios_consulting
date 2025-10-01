// https://www.emailjs.com/ 
// RECUERDA: debes registrar tu servicio y plantilla en EmailJS

const formDOM = document.querySelector('#form');
const modalDOM = document.querySelector('#modal');
const modalCloseDOM = document.querySelector('#btn_close-modal');
const submitBtn = formDOM.querySelector('button[type="submit"]');

function openModal(message = "Formulario enviado con éxito!") {
    modalDOM.textContent = message;
    modalDOM.open = true;
}

function closeModal() {
    modalDOM.open = false;
}

function validateEmail(email) {
  // Regex simple para validar formato
    const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return re.test(email);
}

function sendEmail() {
    formDOM.addEventListener('submit', (event) => {
    event.preventDefault();

    const templateParams = {
        name: document.querySelector('#name').value.trim(),
        email: document.querySelector('#email').value.trim(),
        subject: document.querySelector('#subject').value.trim(),
        message: document.querySelector('#message').value.trim(),
    };

    // Validaciones básicas
    if (!templateParams.name || !templateParams.subject || !templateParams.message) {
        openModal("Por favor completa todos los campos.");
        return;
    }

    if (!validateEmail(templateParams.email)) {
        openModal("Por favor introduce un correo válido.");
        return;
    }

    // Deshabilita botón mientras se envía
    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando...";

    emailjs
        .send(
        'service_b7dd5v8',      // 👈 tu ID de servicio
        'template_ennmi78',     // 👈 tu ID de plantilla
        templateParams
        )
        .then(
        (response) => {
            console.log('SUCCESS!', response.status, response.text);
            openModal("Formulario enviado con éxito ✅");
          formDOM.reset(); // limpia formulario
        },
        (error) => {
            console.error('FAILED...', error);
            openModal("❌ Ocurrió un error al enviar. Intenta más tarde.");
        }
        )
        .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Enviar";
        });
    });
}

modalCloseDOM.addEventListener('click', closeModal);

export default sendEmail;
