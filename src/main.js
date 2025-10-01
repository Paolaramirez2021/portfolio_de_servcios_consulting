// src/main.js
import "./assets/css/style.css";

import loader from "./assets/js/components/loader.js";
import parallax from "./assets/js/components/parallax.js";
import activeMenu from "./assets/js/components/selected_menu.js";
import sendEmail from "./assets/js/components/send_form.js";
import dateUpdater from "./assets/js/helpers/date_updater.js";
import resetToHome from "./assets/js/helpers/reload_page.js";
import languageSwitcher from "./assets/js/components/languageSwitcher.js";

loader();
resetToHome();
dateUpdater();
parallax();
activeMenu();
sendEmail();
languageSwitcher(); // <-- inicializa el switcher
