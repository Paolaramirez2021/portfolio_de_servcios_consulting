// src/assets/js/languageSwitcher.js
(function () {
  const translations = window.TRANSLATIONS || {};
  const defaultLang = (navigator.language && navigator.language.startsWith('es')) ? 'es' : 'en';
  let currentLang = localStorage.getItem('lang') || defaultLang;

  function applyTranslations(lang) {
    if (!translations[lang]) {
      console.warn('No translations for', lang);
      return;
    }

    document.querySelectorAll('[data-key]').forEach(el => {
      const key = el.getAttribute('data-key');
      if (!key) return;
      const text = translations[lang][key];
      if (text === undefined) return;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.innerHTML = text;
      }
    });

    // mark active flag button (visual)
    document.querySelectorAll('.language-switcher button').forEach(btn => btn.classList.remove('active'));
    const btnEs = document.querySelector('#btn-es');
    const btnEn = document.querySelector('#btn-en');
    if (lang === 'es' && btnEs) btnEs.classList.add('active');
    if (lang === 'en' && btnEn) btnEn.classList.add('active');

    localStorage.setItem('lang', lang);
    currentLang = lang;
    console.log('Idioma aplicado:', lang);
  }

  function safeImgFallback(img) {
    img.addEventListener('error', () => {
      const fallbackMap = {
        'spain_flag_20405.png': ['espana.png','espana.webp','espana.svg'],
        'spain_flag_20405.webp': ['espana.png'],
        'unitedstates_flags_flag_8833.png': ['usa.png','estadosunidos.png','estados-unidos.png','usa.webp'],
        'usa.png': ['unitedstates_flags_flag_8833.png','estadosunidos.png']
      };
      const filename = img.src.split('/').pop();
      const alts = fallbackMap[filename] || [];
      for (let alt of alts) {
        const candidate = img.src.replace(filename, alt);
        img.src = candidate;
        break;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Attach fallback handlers to flags & clicks
    document.querySelectorAll('.language-switcher img.flag').forEach(img => {
      // ensure data-lang set
      if (!img.dataset.lang) {
        const alt = (img.alt || '').toLowerCase();
        if (alt.includes('espa')) img.dataset.lang = 'es';
        else if (alt.includes('usa') || alt.includes('estados')) img.dataset.lang = 'en';
      }
      safeImgFallback(img);

      const parentBtn = img.closest('button');
      const clickTarget = parentBtn || img;
      clickTarget.addEventListener('click', () => {
        const lang = (parentBtn && parentBtn.dataset.lang) || img.dataset.lang || img.getAttribute('data-lang');
        if (lang) applyTranslations(lang);
      });
    });

    // Also support buttons with data-lang directly
    document.querySelectorAll('.language-switcher button[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        applyTranslations(lang);
      });
    });

    // initialize using saved preference
    applyTranslations(currentLang);
  });

  // expose global setter (keeps compatibility if some HTML uses onclick="setLanguage('es')")
  window.setLanguage = function (lang) {
    applyTranslations(lang);
  };
})();
