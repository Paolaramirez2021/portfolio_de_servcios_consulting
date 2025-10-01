function resetToHome() {
  // Solo si el usuario entra sin hash en la URL
    if (!window.location.hash) {
    window.location.hash = '#home';
    }
}

export default resetToHome;
