(function () {
  const root = document.documentElement;
  const buttons = document.querySelectorAll(".lang-btn");

  const titles = {
    fr: "Garcia ML — Mélanie Garcia, PhD · Édition scientifique ouverte, IA & neuro-imagerie · Lausanne",
    en: "Garcia ML — Mélanie Garcia, PhD · Open-Science Publishing, AI & Neuroimaging · Lausanne"
  };

  const descriptions = {
    fr: "Garcia ML (Mélanie Garcia, PhD), consultante indépendante à Lausanne : innovation en édition scientifique ouverte, IA appliquée à la neuro-imagerie, deep learning interprétable et conseil recherche.",
    en: "Garcia ML (Mélanie Garcia, PhD), independent consultant in Lausanne, Switzerland: open-science publishing innovation, applied AI for neuroimaging, interpretable deep learning, and research advisory."
  };

  function setLanguage(lang, persist) {
    const normalized = lang === "en" ? "en" : "fr";
    root.setAttribute("data-active-lang", normalized);
    root.setAttribute("lang", normalized === "fr" ? "fr-CH" : "en");
    document.title = titles[normalized];

    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute("content", descriptions[normalized]);
    }

    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.setLang === normalized ? "true" : "false");
    });

    if (persist) {
      try {
        window.localStorage.setItem("garciaml_lang", normalized);
      } catch (e) {
        // Ignore storage restrictions
      }
    }
  }

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  let initialLang = "fr";

  if (queryLang === "en" || queryLang === "fr") {
    initialLang = queryLang;
  } else {
    try {
      const saved = window.localStorage.getItem("garciaml_lang");
      if (saved === "en" || saved === "fr") {
        initialLang = saved;
      }
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  setLanguage(initialLang, false);

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.dataset.setLang, true);
    });
  });
})();
