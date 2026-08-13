(() => {
  const supported = ['en', 'uk', 'es', 'fr'];
  const requested = new URLSearchParams(window.location.search).get('lang');
  const stored = window.localStorage.getItem('frankly-legal-language');
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  const initial = [requested, stored, browser, 'en'].find((value) => supported.includes(value)) || 'en';

  const selectLanguage = (language) => {
    if (!supported.includes(language)) return;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-language]').forEach((node) => {
      node.hidden = node.dataset.language !== language;
    });
    document.querySelectorAll('[data-set-language]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.setLanguage === language));
    });
    window.localStorage.setItem('frankly-legal-language', language);
  };

  document.querySelectorAll('[data-set-language]').forEach((button) => {
    button.addEventListener('click', () => selectLanguage(button.dataset.setLanguage));
  });

  selectLanguage(initial);
})();
