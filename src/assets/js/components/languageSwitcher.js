// src/assets/js/components/languageSwitcher.js
const texts = {
  es: {
    brand: "Paola Ramirez AI Consulting",
    navHome: "Inicio",
    navAbout: "Acerca",
    navSkills: "Servicios",
    navProjects: "Portafolio",
    navContact: "Contacto",
    pricingTitle: "Planes y Precios",
    btnContact: "Contáctame",
    btnHero: "Agenda una reunión",
    homeTitle: "Hola, soy Paola",
    homeDesc: "Consultora en Inteligencia Artificial y Marketing Digital.<br/>Ayudo a empresas a crecer con estrategias impulsadas por IA.",
    aboutTitle: "Acerca de mí",
    aboutDesc: "Soy <strong>Paola Ramirez</strong>, especialista en <em>AI Consulting</em> y Marketing Digital. Diseño estrategias personalizadas para empresas que buscan transformar sus procesos con la ayuda de la Inteligencia Artificial.",
    servicesTitle: "Servicios",
    service1: "Gestión de Redes con IA",
    service1Desc: "Automatización de calendarios de contenido y optimización en redes sociales.",
    service2: "Email Marketing",
    service2Desc: "Campañas inteligentes de correos y newsletters personalizadas con IA.",
    service3: "Embudo de Ventas",
    service3Desc: "Diseño de funnels y lanzamientos estratégicos para aumentar tus ventas.",
    service4: "Chatbots",
    service4Desc: "Soporte al cliente automatizado con chatbots inteligentes 24/7.",
    projectsTitle: "Portafolio",
    project1Title: "Automatización de Correos",
    project1Desc: "Implementación de campañas automatizadas con IA para mejorar la conversión.",
    project2Title: "Gestión de Redes Sociales",
    project2Desc: "Calendarios de contenido creados con IA para optimizar el alcance en redes.",
    starterTitle: "Starter – Impulso con IA",
    starter1: "8 publicaciones optimizadas con IA al mes",
    starter2: "Calendario de contenido mensual",
    starter3: "Configuración WhatsApp Business + respuestas auto",
    starter4: "Reporte básico de métricas",
    growthTitle: "Growth – Automatización Inteligente",
    growth1: "12–15 publicaciones al mes + copies IA",
    growth2: "Secuencia de email marketing automatizada",
    growth3: "Embudo simple: lead magnet + WhatsApp",
    growth4: "Chatbot básico para atención al cliente",
    growth5: "Reporte mensual con insights IA",
    premiumTitle: "Premium – Escalamiento con IA",
    premium1: "20–25 publicaciones + reels IA",
    premium2: "Embudo completo: landing + emails + WhatsApp",
    premium3: "Chatbot avanzado con reservas",
    premium4: "Gestión de campañas Ads con IA",
    premium5: "Consultoría estratégica mensual 1:1",
    contactTitle: "Contacto",
    contactDesc: "¿Listo para hacer crecer tu negocio con IA?",
    formName: "Nombre",
    formEmail: "Correo",
    formMessage: "Mensaje",
    formBtn: "Enviar",
    footer: "© 2025 Paola Ramirez AI Consulting"
  },
  en: {
    brand: "Paola Ramirez AI Consulting",
    navHome: "Home",
    navAbout: "About",
    navSkills: "Services",
    navProjects: "Portfolio",
    navContact: "Contact",
    pricingTitle: "Plans & Pricing",
    btnContact: "Contact Me",
    btnHero: "Book a Meeting",
    homeTitle: "Hi, I’m Paola",
    homeDesc: "AI Consulting & Digital Marketing Specialist.<br/>I help businesses grow with AI-powered strategies.",
    aboutTitle: "About Me",
    aboutDesc: "I’m <strong>Paola Ramirez</strong>, an <em>AI Consulting</em> and Digital Marketing specialist. I design personalized strategies for companies that want to transform their processes with the power of Artificial Intelligence.",
    servicesTitle: "Services",
    service1: "AI-Powered Social Media Management",
    service1Desc: "Automating content calendars and optimizing social media performance.",
    service2: "Email Marketing",
    service2Desc: "Smart email and newsletter campaigns personalized with AI.",
    service3: "Sales Funnels",
    service3Desc: "Strategic funnel and launch designs to boost your sales.",
    service4: "Chatbots",
    service4Desc: "Automated customer support with intelligent 24/7 chatbots.",
    projectsTitle: "Portfolio",
    project1Title: "Email Automation",
    project1Desc: "Implemented AI-powered automated campaigns to increase conversions.",
    project2Title: "Social Media Management",
    project2Desc: "AI-generated content calendars to optimize social media reach.",
    starterTitle: "Starter – AI Boost",
    starter1: "8 AI-optimized posts per month",
    starter2: "Monthly content calendar",
    starter3: "WhatsApp Business setup + auto-replies",
    starter4: "Basic performance report",
    growthTitle: "Growth – Smart Automation",
    growth1: "12–15 posts per month + AI-generated copy",
    growth2: "Automated email marketing sequence",
    growth3: "Simple funnel: lead magnet + WhatsApp",
    growth4: "Basic customer support chatbot",
    growth5: "Monthly AI insights report",
    premiumTitle: "Premium – AI Scaling",
    premium1: "20–25 posts + AI-powered reels",
    premium2: "Complete funnel: landing + emails + WhatsApp",
    premium3: "Advanced chatbot with booking system",
    premium4: "AI-powered Ads management",
    premium5: "1:1 strategic consulting session",
    contactTitle: "Contact",
    contactDesc: "Ready to grow your business with AI?",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formBtn: "Send",
    footer: "© 2025 Paola Ramirez AI Consulting"
  }
};

const prices = {
  starter: { es: "300€", en: "$300" },
  growth: { es: "800€", en: "$800" },
  premium: { es: "1500€", en: "$1500" }
};

export default function languageSwitcher() {
  function applyFlags(lang) {
    const flagES = document.querySelector(".flag-es");
    const flagEN = document.querySelector(".flag-en");
    if (flagES) flagES.style.display = lang === "es" ? "inline-block" : "none";
    if (flagEN) flagEN.style.display = lang === "en" ? "inline-block" : "none";
  }

  function setLanguage(lang) {
    document.querySelectorAll("[data-key]").forEach((el) => {
      const key = el.getAttribute("data-key");
      if (!key) return;
      const value = texts[lang] && texts[lang][key];
      if (!value) return;
      const tag = el.tagName.toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA") {
        el.placeholder = value;
      } else {
        el.innerHTML = value;
      }
    });

    // Precios dinámicos
    document.querySelectorAll(".price").forEach((el, index) => {
      if (index === 0) el.textContent = prices.starter[lang];
      if (index === 1) el.textContent = prices.growth[lang];
      if (index === 2) el.textContent = prices.premium[lang];
    });

    applyFlags(lang);
  }

  function init() {
    const langToggle = document.getElementById("language-toggle");

    // Detectar idioma del navegador
    const userLang = navigator.language || navigator.userLanguage;
    let initialLang = userLang.startsWith("es") ? "es" : "en";

    // Si existe toggle, actualizamos su estado
    if (langToggle) {
      langToggle.checked = initialLang === "en";
    }

    // Aplicar idioma detectado
    setLanguage(initialLang);

    // Listener manual para el switch
    if (langToggle) {
      langToggle.addEventListener("change", () => {
        const lang = langToggle.checked ? "en" : "es";
        setLanguage(lang);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}
