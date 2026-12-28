/* designbyjoachim: i18n.js
   Picks the visitor's language from their system (navigator.languages):
   English, French, Kiswahili or Lingala, falling back to English.
   Add ?lang=fr (or en, sw, ln) to the URL to force one, e.g. for checking.

   In the HTML:
     data-i18n="key"        sets the text
     data-i18n-aria="key"   sets aria-label
     data-i18n-title="key"  sets title
     data-i18n-alt="key"    sets alt
   Project page content (summaries, lists) lives in js/projects.js. */
(() => {
  'use strict';

  const SUPPORTED = ['en', 'fr', 'sw', 'ln'];

  const STRINGS = {
    en: {
      metaDesc: 'Joachim is a designer working across web development, UI/UX, graphic design and branding.',
      skip: 'Skip to content',
      onPage: 'On this page',
      siteSections: 'Site sections',
      intro: 'Intro',
      playground: 'Playground',
      work: 'Selected work',
      experience: 'Experience',
      contact: 'Contact',
      theme: 'Theme',
      dark: 'Dark',
      light: 'Light',
      toLight: 'Switch to light theme',
      toDark: 'Switch to dark theme',
      backToTop: 'Back to top',
      heroP1: 'Designer working across web, UI/UX and graphic design, drawn to visuals ever since the childhood sketchbooks. I care about the small details of an experience, the kind you only notice when they\'re missing, and making sure each one is there on purpose and actually works.',
      heroP2: 'Lately I\'ve been building Tremplr, an app that helps neighbourhood shops run their day to day, alongside freelance web and design work.',
      comingSoon: 'Coming soon',
      experiment: 'Experiment',
      soon: 'Soon',
      prevExp: 'Previous experiment',
      nextExp: 'Next experiment',
      expStrip: 'Experiments, scrolls sideways',
      prevProject: 'Previous project',
      nextProject: 'Next project',
      workStrip: 'Selected work, scrolls sideways',
      website: 'Website',
      homepageOf: 'Website homepage:',
      founder: 'Founder',
      freelance: 'Freelance',
      freelanceDesc: 'Web development, UI/UX, graphic design',
      now: 'now',
      nowShort: 'now',
      ongoing: 'Ongoing',
      freelanceDescShort: 'Web dev, UI/UX, graphic design',
      svcUiDescShort: 'Interfaces for apps and sites',
      services: 'Services',
      svcWeb: 'Web',
      svcWebDesc: 'Web development',
      svcUi: 'UI/UX',
      svcUiDesc: 'Interface design for apps and websites',
      svcGraphic: 'Graphic',
      svcGraphicDesc: 'Graphic design',
      svcBrand: 'Brand',
      svcBrandDesc: 'Branding',
      email: 'Email',
      copy: 'Copy',
      copied: 'Copied',
      pressCtrlC: 'Press Ctrl+C',
      copyEmail: 'Copy email address',
      back: 'Back',
      visitSite: 'Visit site',
      projectNav: 'Project',
      whatIDid: 'What I did',
      notFound: 'Project not found',
      notFoundText: 'That project doesn\'t exist, or it moved.',
      seeAll: 'See all work',
      projectTitle: 'Project'
    },

    fr: {
      metaDesc: 'Joachim est designer : développement web, UI/UX, design graphique et identité de marque.',
      skip: 'Aller au contenu',
      onPage: 'Sur cette page',
      siteSections: 'Sections du site',
      intro: 'Intro',
      playground: 'Expériences',
      work: 'Projets choisis',
      experience: 'Parcours',
      contact: 'Contact',
      theme: 'Thème',
      dark: 'Sombre',
      light: 'Clair',
      toLight: 'Passer au thème clair',
      toDark: 'Passer au thème sombre',
      backToTop: 'Retour en haut',
      heroP1: 'Designer entre le web, l\'UI/UX et le design graphique, attiré par le visuel depuis les carnets de croquis de l\'enfance. Je tiens aux petits détails d\'une expérience, ceux qu\'on ne remarque que lorsqu\'ils manquent, et je veille à ce que chacun soit là pour une raison et fonctionne vraiment.',
      heroP2: 'Ces derniers temps, je construis Tremplr, une application qui aide les commerces de quartier à gérer leur quotidien, en parallèle de missions freelance en web et en design.',
      comingSoon: 'Bientôt',
      experiment: 'Essai',
      soon: 'Bientôt',
      prevExp: 'Essai précédent',
      nextExp: 'Essai suivant',
      expStrip: 'Expériences, défilement horizontal',
      prevProject: 'Projet précédent',
      nextProject: 'Projet suivant',
      workStrip: 'Projets choisis, défilement horizontal',
      website: 'Site web',
      homepageOf: 'Page d\'accueil du site :',
      founder: 'Fondateur',
      freelance: 'Freelance',
      freelanceDesc: 'Développement web, UI/UX, design graphique',
      now: 'aujourd\'hui',
      nowShort: 'auj.',
      ongoing: 'En cours',
      freelanceDescShort: 'Dév. web, UI/UX, graphisme',
      svcUiDescShort: 'Interfaces d\'apps et de sites',
      services: 'Services',
      svcWeb: 'Web',
      svcWebDesc: 'Développement web',
      svcUi: 'UI/UX',
      svcUiDesc: 'Design d\'interfaces pour applications et sites web',
      svcGraphic: 'Graphisme',
      svcGraphicDesc: 'Design graphique',
      svcBrand: 'Marque',
      svcBrandDesc: 'Identité de marque',
      email: 'E-mail',
      copy: 'Copier',
      copied: 'Copié',
      pressCtrlC: 'Appuyez sur Ctrl+C',
      copyEmail: 'Copier l\'adresse e-mail',
      back: 'Retour',
      visitSite: 'Voir le site',
      projectNav: 'Projet',
      whatIDid: 'Ce que j\'ai fait',
      notFound: 'Projet introuvable',
      notFoundText: 'Ce projet n\'existe pas, ou il a été déplacé.',
      seeAll: 'Voir tous les projets',
      projectTitle: 'Projet'
    },

    sw: {
      metaDesc: 'Joachim ni mbunifu anayefanya kazi ya uundaji wa wavuti, UI/UX, usanifu wa michoro na utambulisho wa chapa.',
      skip: 'Ruka hadi maudhui',
      onPage: 'Kwenye ukurasa huu',
      siteSections: 'Sehemu za tovuti',
      intro: 'Utangulizi',
      playground: 'Majaribio',
      work: 'Kazi teule',
      experience: 'Uzoefu',
      contact: 'Mawasiliano',
      theme: 'Mandhari',
      dark: 'Giza',
      light: 'Mwanga',
      toLight: 'Badilisha kuwa mandhari ya mwanga',
      toDark: 'Badilisha kuwa mandhari ya giza',
      backToTop: 'Rudi juu',
      heroP1: 'Mbunifu wa wavuti, UI/UX na usanifu wa michoro, nimevutiwa na sanaa ya kuona tangu vitabu vya michoro vya utotoni. Ninajali maelezo madogo ya uzoefu, yale unayoyaona tu yanapokosekana, na kuhakikisha kila moja lipo kwa makusudi na linafanya kazi kweli.',
      heroP2: 'Hivi karibuni nimekuwa nikitengeneza Tremplr, programu inayosaidia maduka ya mtaani kuendesha shughuli zao za kila siku, pamoja na kazi huru za wavuti na usanifu.',
      comingSoon: 'Inakuja hivi karibuni',
      experiment: 'Jaribio',
      soon: 'Karibuni',
      prevExp: 'Jaribio lililopita',
      nextExp: 'Jaribio linalofuata',
      expStrip: 'Majaribio, sogeza pembeni',
      prevProject: 'Mradi uliopita',
      nextProject: 'Mradi unaofuata',
      workStrip: 'Kazi teule, sogeza pembeni',
      website: 'Tovuti',
      homepageOf: 'Ukurasa wa mwanzo wa tovuti:',
      founder: 'Mwanzilishi',
      freelance: 'Kazi huru',
      freelanceDesc: 'Uundaji wa wavuti, UI/UX, usanifu wa michoro',
      now: 'sasa',
      nowShort: 'sasa',
      ongoing: 'Inaendelea',
      freelanceDescShort: 'Wavuti, UI/UX, michoro',
      svcUiDescShort: 'Violesura vya programu na tovuti',
      services: 'Huduma',
      svcWeb: 'Wavuti',
      svcWebDesc: 'Uundaji wa wavuti',
      svcUi: 'UI/UX',
      svcUiDesc: 'Usanifu wa violesura vya programu na tovuti',
      svcGraphic: 'Michoro',
      svcGraphicDesc: 'Usanifu wa michoro',
      svcBrand: 'Chapa',
      svcBrandDesc: 'Utambulisho wa chapa',
      email: 'Barua pepe',
      copy: 'Nakili',
      copied: 'Imenakiliwa',
      pressCtrlC: 'Bonyeza Ctrl+C',
      copyEmail: 'Nakili anwani ya barua pepe',
      back: 'Rudi',
      visitSite: 'Tembelea tovuti',
      projectNav: 'Mradi',
      whatIDid: 'Nilichofanya',
      notFound: 'Mradi haukupatikana',
      notFoundText: 'Mradi huo haupo, au umehamishwa.',
      seeAll: 'Tazama kazi zote',
      projectTitle: 'Mradi'
    },

    ln: {
      metaDesc: 'Joachim azali designer ya web, UI/UX, design graphique mpe identité ya marque.',
      skip: 'Kende na makomi',
      onPage: 'Na lokasa oyo',
      siteSections: 'Biteni ya site',
      intro: 'Ebandeli',
      playground: 'Mimekano',
      work: 'Misala iponami',
      experience: 'Boyebi ya mosala',
      contact: 'Kosolola',
      theme: 'Langi',
      dark: 'Molili',
      light: 'Mwinda',
      toLight: 'Bongola na langi ya mwinda',
      toDark: 'Bongola na langi ya molili',
      backToTop: 'Zonga likolo',
      heroP1: 'Designer ya web, UI/UX mpe design graphique, nalingaka bilili banda bomwana na ba cahier ya bilili. Nakebaka na makambo mike ya expérience, oyo omonaka kaka soki ezangi, mpe nasalaka ete moko na moko ezala na ntina mpe esala malamu.',
      heroP2: 'Na tango oyo nazali kotonga Tremplr, application oyo esalisaka ba boutique ya quartier na mosala na bango ya mokolo na mokolo, elongo na misala ya freelance ya web mpe design.',
      comingSoon: 'Ezali koya',
      experiment: 'Komeka',
      soon: 'Noki',
      prevExp: 'Komeka oyo eleki',
      nextExp: 'Komeka oyo elandi',
      expStrip: 'Mimekano, benda na ngambo',
      prevProject: 'Mosala oyo eleki',
      nextProject: 'Mosala oyo elandi',
      workStrip: 'Misala iponami, benda na ngambo',
      website: 'Site web',
      homepageOf: 'Lokasa ya ebandeli ya site:',
      founder: 'Mobandisi',
      freelance: 'Freelance',
      freelanceDesc: 'Bosali web, UI/UX, design graphique',
      now: 'lelo',
      nowShort: 'lelo',
      ongoing: 'Ezali kokoba',
      freelanceDescShort: 'Web, UI/UX, graphisme',
      svcUiDescShort: 'Interface ya ba app mpe ba site',
      services: 'Makambo nasalaka',
      svcWeb: 'Web',
      svcWebDesc: 'Bosali ba site web',
      svcUi: 'UI/UX',
      svcUiDesc: 'Design ya ba interface mpo na ba application mpe ba site',
      svcGraphic: 'Graphisme',
      svcGraphicDesc: 'Design graphique',
      svcBrand: 'Marque',
      svcBrandDesc: 'Bosali identité ya marque',
      email: 'E-mail',
      copy: 'Kopi',
      copied: 'Ekopiami',
      pressCtrlC: 'Finá Ctrl+C',
      copyEmail: 'Kopi adresse ya e-mail',
      back: 'Zonga',
      visitSite: 'Kende na site',
      projectNav: 'Mosala',
      whatIDid: 'Oyo nasalaki',
      notFound: 'Mosala emonani te',
      notFoundText: 'Mosala yango ezali te, to elongwaki.',
      seeAll: 'Tala misala nyonso',
      projectTitle: 'Mosala'
    }
  };

  function pick() {
    const forced = new URLSearchParams(location.search).get('lang');
    if (SUPPORTED.includes(forced)) return forced;
    const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (const tag of prefs) {
      const base = String(tag).toLowerCase().split('-')[0];
      if (base === 'swh') return 'sw';
      if (SUPPORTED.includes(base)) return base;
    }
    return 'en';
  }

  const lang = pick();
  const t = (key) => (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;

  window.I18N = { lang, t };
  document.documentElement.lang = lang;

  if (lang !== 'en') {
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    document.querySelectorAll('[data-i18n-title]').forEach((el) => el.setAttribute('title', t(el.dataset.i18nTitle)));
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => el.setAttribute('alt', t(el.dataset.i18nAlt) + ' ' + (el.dataset.name || '')));
    const meta = document.querySelector('meta[name="description"]');
    if (meta && document.body.dataset.page === 'home') meta.setAttribute('content', t('metaDesc'));
  }
})();
