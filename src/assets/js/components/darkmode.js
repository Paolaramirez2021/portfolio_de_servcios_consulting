function darkMode() {
    const darkToggle = document.getElementById("darkmode-toggle");

  // Estado inicial según localStorage
    if (localStorage.getItem("dark-mode") === "enabled") {
    document.body.classList.add("dark-mode");
    darkToggle.checked = true;
    }

    darkToggle.addEventListener("change", () => {
    if (darkToggle.checked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("dark-mode", "enabled");
    } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("dark-mode", "disabled");
    }
    });
}

export default darkMode;
