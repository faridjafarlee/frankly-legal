(() => {
  const supported = ['en', 'uk', 'es', 'fr'];
  const requested = new URLSearchParams(window.location.search).get('lang');
  const stored = window.localStorage.getItem('frankly-legal-language');
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  const initial = [requested, stored, browser, 'en'].find((value) => supported.includes(value)) || 'en';

  // Keep the page chrome in the same language as its legal article. English
  // remains the no-script fallback in the HTML for every page.
  const shellCopy = {
    uk: {
      skip: 'Перейти до вмісту',
      nav: 'Основна навігація',
      language: 'Мова',
      links: {
        Privacy: 'Конфіденційність', Terms: 'Умови', Support: 'Підтримка',
        Press: 'Для преси', 'Privacy Choices': 'Вибір щодо конфіденційності',
        'Press kit': 'Матеріали для преси', 'App news': 'Новини застосунку',
        'Developer profile': 'Профіль розробника', 'GitHub profile': 'Профіль GitHub',
      },
      footerBrand: 'Frankly для iPhone',
      footerBy: ' · Розробник: Farid Jafarli',
      pages: {
        home: {
          title: 'Frankly · Правова інформація та підтримка',
          eyebrow: 'Офіційна інформація про застосунок',
          heading: 'Правова інформація,<br>конфіденційність і підтримка.',
          lede: 'Frankly — застосунок із картками для iPhone, що зберігає дані на пристрої. Тут пояснено, як працюють покупки, які дані можуть залишати пристрій і як отримати допомогу.',
          grid: 'Правові сторінки',
          cards: [
            ['Політика конфіденційності', 'Дані на пристрої, необов’язкова діагностика, покупки, постачальники, зберігання даних і ваш вибір.', 'Читати політику →'],
            ['Умови використання', 'Ліцензія, одноразові покупки колод, підписка All-Access, повернення коштів і правила використання.', 'Читати умови →'],
            ['Вибір щодо конфіденційності', 'Вимкнення діагностики, експорт і видалення локальних даних, відкликання згоди та звернення по допомогу.', 'Керувати вибором →'],
            ['Підтримка', 'Відновлення покупок, оплата й повернення коштів, керування даними та звернення до підтримки.', 'Отримати допомогу →'],
          ],
        },
        privacy: {
          title: 'Політика конфіденційності · Frankly',
          eyebrow: 'Frankly для iPhone', heading: 'Політика конфіденційності.',
          lede: 'Просте пояснення того, що залишається на вашому телефоні, які сервіси забезпечують покупки й необов’язкову діагностику та які налаштування вам доступні.',
          updated: 'Чинна з 13 серпня 2026 р. · Оновлено 25 вересня 2026 р.',
        },
        terms: {
          title: 'Умови використання · Frankly',
          eyebrow: 'Frankly для iPhone', heading: 'Умови використання.',
          lede: 'Правила користування Frankly, зокрема одноразових покупок колод і підписки All-Access з автоматичним поновленням.',
          updated: 'Чинні та оновлені 13 серпня 2026 р.',
        },
        support: {
          title: 'Підтримка · Frankly',
          eyebrow: 'Frankly для iPhone', heading: 'Підтримка.',
          lede: 'Допомога з покупками, відновленням доступу, налаштуваннями конфіденційності та картками.',
          updatedPrefix: 'Розробник: Farid Jafarli · Київ, Україна · ',
        },
        'privacy-choices': {
          title: 'Вибір щодо конфіденційності · Frankly',
          eyebrow: 'Frankly для iPhone', heading: 'Вибір щодо конфіденційності.',
          lede: 'Більшість даних Frankly зберігається на вашому iPhone, тому основні налаштування конфіденційності доступні прямо в застосунку.',
          updated: 'Оновлено 25 вересня 2026 р.',
        },
      },
    },
    es: {
      skip: 'Ir al contenido',
      nav: 'Navegación principal',
      language: 'Idioma',
      links: {
        Privacy: 'Privacidad', Terms: 'Condiciones', Support: 'Soporte',
        Press: 'Prensa', 'Privacy Choices': 'Opciones de privacidad',
        'Press kit': 'Kit de prensa', 'App news': 'Noticias de la app',
        'Developer profile': 'Perfil del desarrollador', 'GitHub profile': 'Perfil de GitHub',
      },
      footerBrand: 'Frankly para iPhone',
      footerBy: ' · Creado por Farid Jafarli',
      pages: {
        home: {
          title: 'Frankly · Información legal y soporte',
          eyebrow: 'Información oficial de la app',
          heading: 'Información legal,<br>privacidad y soporte.',
          lede: 'Frankly es una app de tarjetas para iPhone que guarda los datos en el dispositivo. Estas páginas explican las compras, qué datos pueden salir de tu teléfono y cómo obtener ayuda.',
          grid: 'Páginas legales',
          cards: [
            ['Política de privacidad', 'Datos en el dispositivo, diagnósticos opcionales, compras, proveedores, conservación y tus opciones.', 'Leer la política →'],
            ['Condiciones de uso', 'Licencia, compras únicas de barajas, suscripción All-Access, reembolsos y uso aceptable.', 'Leer las condiciones →'],
            ['Opciones de privacidad', 'Desactiva diagnósticos, exporta o borra datos locales, retira el permiso y solicita ayuda.', 'Gestionar opciones →'],
            ['Soporte', 'Restauración de compras, pagos y reembolsos, controles de datos y solicitudes de ayuda.', 'Obtener ayuda →'],
          ],
        },
        privacy: {
          title: 'Política de privacidad · Frankly',
          eyebrow: 'Frankly para iPhone', heading: 'Política de privacidad.',
          lede: 'Una explicación clara de lo que permanece en tu teléfono, los servicios que respaldan las compras y los diagnósticos opcionales, y los controles disponibles.',
          updated: 'Vigente desde el 13 de agosto de 2026 · Última actualización: 25 de septiembre de 2026',
        },
        terms: {
          title: 'Condiciones de uso · Frankly',
          eyebrow: 'Frankly para iPhone', heading: 'Condiciones de uso.',
          lede: 'Las reglas para usar Frankly, incluidas las compras únicas de barajas y la suscripción All-Access con renovación automática.',
          updated: 'Vigentes y actualizadas el 13 de agosto de 2026',
        },
        support: {
          title: 'Soporte · Frankly',
          eyebrow: 'Frankly para iPhone', heading: 'Soporte.',
          lede: 'Ayuda con las compras, la restauración del acceso, los controles de privacidad y las tarjetas.',
          updatedPrefix: 'Desarrollador: Farid Jafarli · Kiev, Ucrania · ',
        },
        'privacy-choices': {
          title: 'Opciones de privacidad · Frankly',
          eyebrow: 'Frankly para iPhone', heading: 'Opciones de privacidad.',
          lede: 'La mayoría de los datos de Frankly permanece en tu iPhone, así que puedes gestionar las principales opciones de privacidad directamente en la app.',
          updated: 'Última actualización: 25 de septiembre de 2026',
        },
      },
    },
    fr: {
      skip: 'Aller au contenu',
      nav: 'Navigation principale',
      language: 'Langue',
      links: {
        Privacy: 'Confidentialité', Terms: 'Conditions', Support: 'Assistance',
        Press: 'Presse', 'Privacy Choices': 'Choix de confidentialité',
        'Press kit': 'Dossier de presse', 'App news': 'Actualités de l’app',
        'Developer profile': 'Profil du développeur', 'GitHub profile': 'Profil GitHub',
      },
      footerBrand: 'Frankly pour iPhone',
      footerBy: ' · Proposé par Farid Jafarli',
      pages: {
        home: {
          title: 'Frankly · Informations légales et assistance',
          eyebrow: 'Informations officielles sur l’app',
          heading: 'Informations légales,<br>confidentialité et assistance.',
          lede: 'Frankly est une app de cartes pour iPhone qui conserve les données sur l’appareil. Ces pages expliquent les achats, les données susceptibles de quitter votre téléphone et la manière d’obtenir de l’aide.',
          grid: 'Pages légales',
          cards: [
            ['Politique de confidentialité', 'Données sur l’appareil, diagnostics facultatifs, achats, prestataires, conservation et choix.', 'Lire la politique →'],
            ['Conditions d’utilisation', 'Licence, achats uniques de jeux, abonnement All-Access, remboursements et utilisation autorisée.', 'Lire les conditions →'],
            ['Choix de confidentialité', 'Désactiver les diagnostics, exporter ou effacer les données locales, retirer son accord et demander de l’aide.', 'Gérer les choix →'],
            ['Assistance', 'Restauration des achats, facturation et remboursements, contrôle des données et demande d’aide.', 'Obtenir de l’aide →'],
          ],
        },
        privacy: {
          title: 'Politique de confidentialité · Frankly',
          eyebrow: 'Frankly pour iPhone', heading: 'Politique de confidentialité.',
          lede: 'Une explication claire des données qui restent sur votre téléphone, des services liés aux achats et aux diagnostics facultatifs, et des réglages à votre disposition.',
          updated: 'En vigueur depuis le 13 août 2026 · Dernière mise à jour : 25 septembre 2026',
        },
        terms: {
          title: 'Conditions d’utilisation · Frankly',
          eyebrow: 'Frankly pour iPhone', heading: 'Conditions d’utilisation.',
          lede: 'Les règles d’utilisation de Frankly, y compris les achats uniques de jeux et l’abonnement All-Access à renouvellement automatique.',
          updated: 'En vigueur et mises à jour le 13 août 2026',
        },
        support: {
          title: 'Assistance · Frankly',
          eyebrow: 'Frankly pour iPhone', heading: 'Assistance.',
          lede: 'De l’aide pour les achats, la restauration de l’accès, les réglages de confidentialité et les cartes.',
          updatedPrefix: 'Développeur : Farid Jafarli · Kyiv, Ukraine · ',
        },
        'privacy-choices': {
          title: 'Choix de confidentialité · Frankly',
          eyebrow: 'Frankly pour iPhone', heading: 'Choix de confidentialité.',
          lede: 'La plupart des données de Frankly restent sur votre iPhone ; les principaux choix de confidentialité sont donc accessibles directement dans l’app.',
          updated: 'Dernière mise à jour : 25 septembre 2026',
        },
      },
    },
  };

  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const lastPart = pathParts.at(-1);
  const pageSlug = lastPart === 'index.html' ? pathParts.at(-2) : lastPart;
  const page = ['privacy', 'terms', 'support', 'privacy-choices'].includes(pageSlug) ? pageSlug : 'home';
  const originals = new Map();
  const remember = (node, property) => {
    const original = originals.get(node) || {};
    if (!(property in original)) original[property] = node[property];
    originals.set(node, original);
  };
  const setContent = (selector, property, value) => {
    const node = document.querySelector(selector);
    if (!node) return;
    remember(node, property);
    node[property] = value ?? originals.get(node)[property];
  };
  const linkNodes = document.querySelectorAll('.nav-links a, .footer-links a, .hero .updated a');
  linkNodes.forEach((node) => { node.dataset.originalLabel = node.textContent.trim(); });
  const footer = document.querySelector('.site-footer');
  const footerBy = footer && [...footer.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.includes('Provided by'));
  const originalFooterBy = footerBy?.textContent;
  const supportUpdated = document.querySelector('.hero .updated');
  const supportPrefix = page === 'support' ? supportUpdated?.firstChild?.textContent : null;
  const originalTitle = document.title;
  const originalDescription = document.querySelector('meta[name="description"]')?.content;
  const gridCards = document.querySelectorAll('.link-grid .link-card');
  gridCards.forEach((card) => {
    card.querySelectorAll('h2, p, .link-arrow').forEach((node) => remember(node, 'textContent'));
  });

  const selectShell = (language) => {
    const copy = shellCopy[language];
    const pageCopy = copy?.pages[page];
    document.title = pageCopy?.title ?? originalTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = pageCopy?.lede ?? originalDescription;
    setContent('.skip-link', 'textContent', copy?.skip);
    const nav = document.querySelector('.nav');
    if (nav) nav.setAttribute('aria-label', copy?.nav ?? 'Primary navigation');
    const switcher = document.querySelector('.language-switcher');
    if (switcher) switcher.setAttribute('aria-label', copy?.language ?? 'Language');
    linkNodes.forEach((node) => {
      node.textContent = copy?.links[node.dataset.originalLabel] ?? node.dataset.originalLabel;
    });
    setContent('.site-footer strong', 'textContent', copy?.footerBrand);
    if (footerBy) footerBy.textContent = copy?.footerBy ?? originalFooterBy;
    setContent('.hero .eyebrow', 'textContent', pageCopy?.eyebrow);
    setContent('.hero h1', 'innerHTML', pageCopy?.heading);
    setContent('.hero .lede', 'textContent', pageCopy?.lede);
    if (page === 'support') {
      if (supportUpdated?.firstChild) supportUpdated.firstChild.textContent = pageCopy?.updatedPrefix ?? supportPrefix;
    } else {
      setContent('.hero .updated', 'textContent', pageCopy?.updated);
    }
    const grid = document.querySelector('.link-grid');
    if (grid) grid.setAttribute('aria-label', pageCopy?.grid ?? 'Legal pages');
    gridCards.forEach((card, index) => {
      const values = pageCopy?.cards[index];
      ['h2', 'p', '.link-arrow'].forEach((selector, part) => {
        const node = card.querySelector(selector);
        if (node) node.textContent = values?.[part] ?? originals.get(node).textContent;
      });
    });
  };

  const selectLanguage = (language) => {
    if (!supported.includes(language)) return;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-language]').forEach((node) => {
      node.hidden = node.dataset.language !== language;
    });
    document.querySelectorAll('[data-set-language]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.setLanguage === language));
    });
    selectShell(language);
    window.localStorage.setItem('frankly-legal-language', language);
  };

  document.querySelectorAll('[data-set-language]').forEach((button) => {
    button.addEventListener('click', () => selectLanguage(button.dataset.setLanguage));
  });

  selectLanguage(initial);
})();
