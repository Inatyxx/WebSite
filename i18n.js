/* =============================================
   i18n.js — Traductions FR / EN
   ============================================= */

const translations = {

  /* ---- INDEX ---- */
  'nav.home':        { fr: 'Accueil',    en: 'Home' },
  'nav.projects':    { fr: 'Projets',    en: 'Projects' },
  'nav.contact':     { fr: 'Contact',    en: 'Contact' },

  'hero.subtitle':   { fr: '// Chef de projet digital en alternance · ECE Lyon', en: '// Digital project manager apprentice · ECE Lyon' },
  'hero.bio':        {
    fr: `Je suis en ING3 à l'ECE Lyon — première année du cycle ingénieur, majeure Digital Transformation & Innovation —
         et en alternance chez Eurex comme chef de projet digital, au service IT.
         Après un Bachelor en développement de jeux vidéo, ce sont l'automatisation
         et les outils internes qui m'intéressent aujourd'hui.`,
    en: `I'm in the first year of the engineering cycle at ECE Lyon, majoring in Digital Transformation & Innovation,
         and working at Eurex as an apprentice digital project manager in the IT department.
         After a bachelor's degree in video game development, automation
         and internal tooling are what interest me now.`
  },
  'hero.availability': {
    fr: 'En alternance chez Eurex depuis octobre 2026',
    en: 'Apprentice at Eurex since October 2026'
  },
  'hero.cta.projects': { fr: 'Voir mes projets', en: 'See my projects' },
  'hero.cta.contact':  { fr: 'Me contacter',     en: 'Get in touch' },

  /* ---- EXPÉRIENCE ---- */
  'exp.title': { fr: 'Expérience',                en: 'Experience' },
  'exp.note':  {
    fr: `Trois étés, trois entreprises, et à chaque fois le même type de mission : outiller ou automatiser un travail existant. Je suis aujourd'hui en alternance chez l'une d'elles.`,
    en: `Three summers, three companies, and each time the same kind of job: build tooling for existing work, or automate it. I'm now on an apprenticeship at one of them.`
  },
  'exp.tag.team': { fr: 'Travail en équipe', en: 'Teamwork' },
  'exp.tag.pm':   { fr: 'Gestion de projet', en: 'Project management' },
  'exp.tag.rest': { fr: 'API REST', en: 'REST API' },
  'exp.tag.gdpr': { fr: 'RGPD', en: 'GDPR' },

  'exp.1.period': { fr: 'Depuis octobre 2026', en: 'Since October 2026' },
  'exp.1.org':    { fr: 'Groupe Eurex',        en: 'Eurex Group' },
  'exp.1.place':  { fr: 'Service IT · Alternance', en: 'IT department · Apprenticeship' },
  'exp.1.role':   { fr: 'Chef de projet digital', en: 'Digital project manager' },
  'exp.1.desc':   {
    fr: `Retour chez Eurex, cette fois en alternance, un an après mon stage de 2ᵉ année de Bachelor.`,
    en: `Back at Eurex, this time as an apprentice, a year after my second-year bachelor's internship.`
  },

  'exp.2.period': { fr: 'Mai – Août 2026',  en: 'May – August 2026' },
  'exp.2.org':    { fr: 'Ciril Group',      en: 'Ciril Group' },
  'exp.2.place':  { fr: 'Lyon · Stage de 3ᵉ année de Bachelor', en: 'Lyon · 3rd-year bachelor internship' },
  'exp.2.role':   { fr: `Modernisation d'un générateur d'états tableur`, en: 'Modernising a spreadsheet report generator' },
  'exp.2.desc':   {
    fr: `Au sein de l'atelier de développement « toolkit », utilisé par les produits de la gamme Ciril : remplacement du format de sortie SYLK par le format XLSX (Excel Open XML) dans l'outil de production d'états. Tous les états produits par l'outil sortent désormais en XLSX. Rédaction et automatisation d'une suite de tests couvrant les fonctionnalités migrées, puis documentation du travail réalisé pour faciliter le transfert de connaissances. Développement en C, sous Windows et Linux.`,
    en: `Within the "toolkit" development workshop used across the Ciril product range: replacing the legacy SYLK output format with XLSX (Excel Open XML) in the report-production tool. Every report the tool produces now comes out in XLSX. Wrote and automated a test suite covering the migrated features, then documented the work to support knowledge transfer. Developed in C, on both Windows and Linux.`
  },

  'exp.3.period': { fr: 'Mai – Juillet 2025', en: 'May – July 2025' },
  'exp.3.org':    { fr: 'Groupe Eurex',       en: 'Eurex Group' },
  'exp.3.place':  { fr: 'Expertise comptable · Stage de 2ᵉ année de Bachelor', en: 'Accountancy firm · 2nd-year bachelor internship' },
  'exp.3.role':   { fr: 'Automatisation du traitement des DSN', en: 'Automating payroll-declaration processing' },
  'exp.3.desc':   {
    fr: `Développement de scripts Python pour automatiser le traitement des DSN : appels aux API JDC, Microsoft Graph et LockSelf, gestion des tokens d'authentification, anonymisation RGPD des données et transfert automatisé vers SharePoint. Structuration du code, mise en place du logging et rédaction de la documentation technique. L'outil est depuis passé en production et couvre une dizaine d'années de DSN.`,
    en: `Built Python scripts to automate the processing of French payroll declarations (DSN): calls to the JDC, Microsoft Graph and LockSelf APIs, authentication-token handling, GDPR anonymisation of the data and automated transfer to SharePoint. Structured the codebase, set up logging and wrote the technical documentation. The tool has since gone into production and covers around ten years of declarations.`
  },

  'exp.4.period': { fr: 'Juin – Juillet 2024', en: 'June – July 2024' },
  'exp.4.org':    { fr: 'CIRC (OMS)',          en: 'IARC (WHO)' },
  'exp.4.place':  { fr: 'Lyon · Stage de 1ʳᵉ année de Bachelor', en: 'Lyon · 1st-year bachelor internship' },
  'exp.4.role':   { fr: 'Dashboards et automatisation de données cliniques', en: 'Dashboards and clinical-data automation' },
  'exp.4.desc':   {
    fr: `Initiation au produit RedCap, puis recherche de solutions pour transférer des bases de données entre les différents serveurs du centre. Création et modélisation de dashboards de visualisation à l'aide d'une API et du langage Python, et recherche de solutions pour automatiser l'insertion d'images cliniques dans une base RedCap.`,
    en: `Onboarding onto the RedCap platform, then researching ways to migrate databases between the centre's servers. Designed and built visualisation dashboards using an API and Python, and researched ways to automate the insertion of clinical images into a RedCap database.`
  },

  'exp.5.period': { fr: 'Juin 2022',        en: 'June 2022' },
  'exp.5.org':    { fr: 'La Nuit du Code',  en: 'La Nuit du Code' },
  'exp.5.place':  { fr: 'Lycée Vaugelas, Chambéry', en: 'Lycée Vaugelas, Chambéry' },
  'exp.5.role':   { fr: '🏆 Vainqueur — niveau Première', en: '🏆 Winner — Year 12 level' },
  'exp.5.desc':   {
    fr: `Développement d'un projet Python en équipe dans un temps limité, en conditions de concours.`,
    en: `Team-built Python project delivered under contest time pressure.`
  },

  /* ---- FORMATION ---- */
  'form.title': { fr: 'Formation',           en: 'Education' },

  'form.1.period': { fr: '2026 – 2029', en: '2026 – 2029' },
  'form.1.school': { fr: 'ECE Lyon',    en: 'ECE Lyon' },
  'form.1.detail': {
    fr: `Cycle ingénieur, 1ʳᵉ année (ING3) — Majeure Digital Transformation & Innovation, en alternance.`,
    en: `Engineering cycle, first year — Digital Transformation & Innovation Major, on an apprenticeship.`
  },

  'form.2.period': { fr: '2023 – 2026',          en: '2023 – 2026' },
  'form.2.school': { fr: 'Gaming Campus Lyon',   en: 'Gaming Campus Lyon' },
  'form.2.detail': {
    fr: `Bachelor G.Tech — Développement Gameplay, diplôme obtenu.`,
    en: `Bachelor G.Tech — Gameplay Development track, degree awarded.`
  },

  'form.3.period': { fr: '2022 – 2023',                en: '2022 – 2023' },
  'form.3.school': { fr: 'Lycée Vaugelas, Chambéry',   en: 'Lycée Vaugelas, Chambéry' },
  'form.3.detail': {
    fr: `Baccalauréat général — Spécialités Maths & NSI, Mention Assez Bien.`,
    en: `French high-school diploma — Maths & Computer Science specialties, Honourable Mention.`
  },

  'footer.text': { fr: '© 2026 Boutarin Antoine —', en: '© 2026 Boutarin Antoine —' },
  'footer.contact': { fr: 'Contact', en: 'Contact' },

  /* ---- PROJECTS ---- */
  'projects.title':  { fr: 'Projets',             en: 'Projects' },
  'projects.sub':    { fr: 'Mes projets perso, et ceux du cursus.', en: 'My own projects, and the ones from coursework.' },

  'projects.group.personal':      { fr: 'Projets personnels', en: 'Personal projects' },
  'projects.group.personal.note': {
    fr: `Menés en dehors des cours, sur mon temps, et maintenus dans la durée.`,
    en: `Run outside of coursework, on my own time, and maintained over time.`
  },
  'projects.group.school':        { fr: 'Projets de cursus — Bachelor G.Tech', en: 'Coursework — Bachelor G.Tech' },
  'projects.group.school.note':   {
    fr: `Projets encadrés, menés sur des délais courts pendant mon Bachelor.`,
    en: `Supervised projects, built on short deadlines during my bachelor's degree.`
  },

  'project.2.title': { fr: 'PokémonLike',             en: 'PokémonLike' },
  'project.2.desc':  {
    fr: `Clone de Pokémon jouable en console, réalisé à trois en une semaine : le rendu est géré pixel par pixel via des séquences ANSI. Je me suis occupé de la sérialisation — chargement des données JSON et sauvegardes — et du calcul de dégâts en combat, repris de la formule officielle Pokémon.`,
    en: `Playable console Pokémon clone, built by three people in one week, with pixel-by-pixel rendering through ANSI escape codes. I handled serialisation — JSON data loading and save files — and the battle damage formula, ported from the official Pokémon games.`
  },
  'project.3.title': { fr: 'HungryShark But Better',  en: 'HungryShark But Better' },
  'project.3.desc':  {
    fr: `Jeu Unity réalisé à deux en une semaine. J'ai fait la génération procédurale du terrain avec FastNoiseLite, le déplacement du requin à la souris, le score, le chrono et l'écran de fin pour rejouer.`,
    en: `Unity game made by two people in one week. I did the procedural terrain generation with FastNoiseLite, the mouse-controlled shark movement, the score, the timer and the end screen to play again.`
  },
  'project.4.title': { fr: 'WatchList',               en: 'WatchList' },
  'project.4.desc':  { fr: 'Tracker de films et séries avec recherche TMDB, affiches et suivi épisode par épisode pour les séries. Claude Code a écrit le code.', en: 'Movie and TV tracker with TMDB search, posters, and per-episode tracking for series. Claude Code wrote the code.' },
  'project.5.title': { fr: 'La Grande Famigilia', en: 'La Grande Famigilia' },
  'project.5.desc':  {
    fr: `Jeu de cartes 2D réalisé à deux en cinq jours. J'ai pris en charge toute la partie interface : architecture MVC sur l'ensemble des menus, système de slots et d'inventaire, transitions et animations de cartes. Le jeu a été testé en direct par le streamer Crocodyle.`,
    en: `2D card game built by a team of two in five days. I handled the whole interface layer: MVC architecture across every menu, card slot and inventory system, plus card transitions and animations. The game was played live on stream by Crocodyle.`
  },
  'project.tag.team2': { fr: 'Équipe de 2', en: 'Team of 2' },
  'project.tag.week':  { fr: '1 semaine',   en: '1 week' },
  'project.tag.team3': { fr: 'Équipe de 3', en: 'Team of 3' },
  'project.btn.vod':   { fr: 'Voir le test en VOD →', en: 'Watch the stream test →' },
  'project.btn.repo':  { fr: 'Voir le code sur GitHub →', en: 'View the code on GitHub →' },

  'project.status.progress': { fr: 'En cours — 2026', en: 'In progress — 2026' },
  'project.tag.claude': { fr: 'Conçu et piloté avec Claude Code', en: 'Designed and led with Claude Code' },

  'project.6.title': { fr: 'Tapis', en: 'Tapis' },
  'project.6.desc':  {
    fr: `Jeux de cartes en ligne entre amis : coinche, dutch, tarot et président, dans le navigateur ou comme activité Discord. Claude Code a écrit le code. Je me suis occupé du découpage en jalons, des choix produit (règles, cosmétiques, admin), de la mise en ligne et de la base de données (Render, Neon), de la sécurité et des pages légales.`,
    en: `Online card games with friends: coinche, dutch, tarot and président, in the browser or as a Discord activity. Claude Code wrote the code. I handled the milestones, the product decisions (rules, cosmetics, admin), the deployment and database (Render, Neon), security and the legal pages.`
  },
  'project.btn.play': { fr: 'Jouer →', en: 'Play →' },
  'project.btn':     { fr: 'Voir sur Itch.io →',      en: 'View on Itch.io →' },
  'project.btn.open': { fr: 'Ouvrir le projet →',     en: 'Open project →' },
  'project.close':   { fr: 'Fermer',                  en: 'Close' },

  /* ---- CONTACT ---- */
  'contact.title':   { fr: 'Contact',               en: 'Contact' },
  'contact.sub':     { fr: 'Retrouvez toutes mes informations ci-dessous.', en: 'Find all my details below.' },

  'contact.info.title':    { fr: 'Mes informations',  en: 'My details' },
  'contact.info.location': { fr: 'Localisation',      en: 'Location' },
  'contact.info.phone':    { fr: 'Tél.',              en: 'Phone' },
  'contact.info.email':    { fr: 'Email',             en: 'Email' },
  'contact.info.linkedin': { fr: 'LinkedIn',          en: 'LinkedIn' },
  'contact.info.github':   { fr: 'GitHub',            en: 'GitHub' },

  'contact.cv.title': { fr: 'Mon CV',                              en: 'My Resume' },
  'contact.cv.desc':  { fr: 'Téléchargez mon CV pour en savoir plus sur mon parcours.', en: 'Download my resume to learn more about my background.' },
  'contact.cv.btn':   { fr: 'Télécharger le CV →',                 en: 'Download Resume →' },
  'contact.cv.href':  { fr: 'Img/CV Antoine Boutarin - FR.pdf',     en: 'Img/CV Antoine Boutarin - EN.pdf' },
};

/* =============================================
   Lang utils
   ============================================= */
function getLang() {
  return localStorage.getItem('lang') || 'fr';
}

function setLang(lang) {
  localStorage.setItem('lang', lang);
}

function t(key) {
  const lang = getLang();
  const entry = translations[key];
  if (!entry) return key;
  return entry[lang] || entry['fr'];
}

/* =============================================
   Apply translations to DOM
   ============================================= */
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (el.dataset.i18nHtml !== undefined) {
      el.innerHTML = t(key);
    } else {
      el.textContent = t(key);
    }
  });

  /* href localisés */
  document.querySelectorAll('[data-i18n-href]').forEach(el => {
    el.href = t(el.dataset.i18nHref);
  });

  /* lang attr */
  document.documentElement.lang = getLang();

  /* drapeaux actifs */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === getLang());
  });
}

/* =============================================
   Init switcher
   ============================================= */
function initLangSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLang(btn.dataset.lang);
      applyTranslations();
    });
  });
  applyTranslations();
}

document.addEventListener('DOMContentLoaded', initLangSwitcher);

/* ---- ABOUT ---- */
Object.assign(translations, {
  'about.title': { fr: 'Qui suis-je ?',     en: 'Who am I?' },
  'about.p1': {
    fr: `J'ai commencé par un Bachelor en développement de jeux vidéo à Gaming Campus Lyon. J'y ai pris de bonnes bases en programmation, mais ce sont mes trois stages qui m'ont orienté ailleurs : à chaque fois, il s'agissait d'outiller ou d'automatiser un travail existant. C'est ce qui m'a décidé à rejoindre le cycle ingénieur de l'ECE Lyon, en majeure Digital Transformation & Innovation.`,
    en: `I started with a bachelor's degree in video game development at Gaming Campus Lyon. It gave me solid programming foundations, but it was my three internships that pointed me somewhere else: every time, the job was to build tooling for existing work, or automate it. That's what made me join the engineering cycle at ECE Lyon, majoring in Digital Transformation & Innovation.`
  },
  'about.p2': {
    fr: `En dehors du code, je grimpe et je fais du snowboard. Deux sports où on progresse lentement et où il faut s'y reprendre à beaucoup de fois avant que ça passe.`,
    en: `Outside of code, I climb and I snowboard. Two sports where progress is slow and you have to try again a lot of times before it works.`
  },
  'about.h1.title': { fr: 'Automatisation & systèmes', en: 'Automation & systems' },
  'about.h1.desc':  { fr: 'Automatiser les tâches répétitives et outiller les équipes.', en: 'Automating repetitive tasks and building internal tools.' },
  'about.h2.title': { fr: 'Polyvalent',            en: 'Versatile' },
  'about.h2.desc':  { fr: "C, C#, C++, Python — j'aime apprendre de nouveaux outils.", en: "C, C#, C++, Python — I enjoy picking up new tools." },
  'about.h3.title': { fr: 'Curieux & rigoureux',   en: 'Curious & rigorous' },
  'about.h3.desc':  { fr: 'J\'ai besoin de comprendre comment ça marche avant de m\'en servir.', en: 'I need to understand how something works before I use it.' },
  'about.h4.title': { fr: 'IA au quotidien',       en: 'AI in daily practice' },
  'about.h4.desc':  { fr: 'Je code avec l\'IA au quotidien, et je configure mes propres outils autour.', en: 'I code with AI every day, and set up my own tooling around it.' },

  'about.p3': {
    fr: `Ce site a été développé avec Claude Code, du premier prototype jusqu'à la mise en ligne sur mon nom de domaine.`,
    en: `I built this site with Claude Code, from the first prototype through to putting it live on my own domain.`
  },
  'about.p4': {
    fr: `Ce qui m'intéresse surtout, c'est de voir jusqu'où on peut pousser ces outils. J'ai configuré mes propres serveurs MCP (Model Context Protocol) pour brancher l'assistant directement sur mes dépôts GitHub et mes bases de données, au lieu de copier-coller dans les deux sens, et je regarde en ce moment les Agent Skills. Le plus dur n'est pas l'outil : c'est de bien formuler ce qu'on demande, et de relire sérieusement ce qui sort.`,
    en: `What I'm mainly interested in is seeing how far these tools can be pushed. I set up my own MCP (Model Context Protocol) servers so the assistant plugs straight into my GitHub repos and databases instead of me copying things back and forth, and I'm currently looking into Agent Skills. The hard part isn't the tool: it's asking for the right thing, and properly reviewing what comes back.`
  },

  /* ---- SKILLS ---- */
  'skills.title': { fr: 'Compétences',     en: 'Skills' },
  'skills.group.languages':  { fr: 'Langages',                    en: 'Languages' },
  'skills.group.devtools':   { fr: 'Outils de développement',     en: 'Development tools' },
  'skills.group.platforms':  { fr: 'Environnements & plateformes', en: 'Environments & platforms' },
  'skills.group.management': { fr: 'Gestion & méthodes',          en: 'Management & methods' },
  'skills.group.ai':         { fr: 'IA & productivité',           en: 'AI & productivity' },
  'skills.group.methods':    { fr: 'Concepts',                    en: 'Concepts' },

  'skills.ai.assisted': { fr: "Développement assisté par IA (Claude Code)", en: 'AI-assisted development (Claude Code)' },
  'skills.ai.mcp':      { fr: 'Serveurs MCP',                 en: 'MCP servers' },
  'skills.ai.prompt':   { fr: 'Prompt engineering',           en: 'Prompt engineering' },
  'skills.ai.review':   { fr: "Relecture critique de code IA", en: 'Critical review of AI output' },
  'skills.ai.skills':   { fr: 'Agent Skills',                 en: 'Agent Skills' },

  'skills.m.automation': { fr: 'Automatisation de processus', en: 'Process automation' },
  'skills.m.api':        { fr: "Intégration d'API",           en: 'API integration' },
  'skills.m.oop':        { fr: 'POO',                         en: 'OOP' },
  'skills.m.tests':      { fr: 'Tests automatisés',           en: 'Automated testing' },
  'skills.m.doc':        { fr: 'Documentation technique',     en: 'Technical documentation' },
  'skills.m.gdpr':       { fr: 'Conformité RGPD',             en: 'GDPR compliance' },
  'skills.m.agile':      { fr: 'Méthodes agiles',             en: 'Agile methods' },
  'skills.m.milestones': { fr: 'Gestion de projet par jalons', en: 'Milestone-based project management' },
  'skills.m.production': { fr: 'Mise en production (Render, Cloudflare, Neon Postgres)', en: 'Deployment (Render, Cloudflare, Neon Postgres)' },
  'skills.m.waterfall':  { fr: 'Cycle en V / cascade',        en: 'Waterfall / V-model' },

  'skills.legend.hot':  { fr: 'Maîtrisé',    en: 'Proficient' },
  'skills.legend.mid':  { fr: 'En pratique', en: 'Practising' },
  'skills.legend.soft': { fr: 'Notions',     en: 'Familiar' },
});
