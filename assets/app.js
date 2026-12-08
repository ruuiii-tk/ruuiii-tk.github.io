(function () {
  'use strict';

  var TRANSLATIONS = {
    es: {
      'page.title.home': 'rui.',
      'page.title.sovr': 'SOVR // rui.',
      'page.title.wiki': 'Wiki · SOVR // rui.',

      // Header
      'nav.toSovr': 'SOVR Lab ↗',
      'nav.toHome': '← Portada',
      'nav.toSovrBack': '← SOVR',
      'aria.themeToggle': 'Cambiar tema claro/oscuro',

      // Hero Home
      'hero.eyebrow': 'Sistemas · Hardware · Kernels Linux',
      'hero.title': '¡Hola! Me llamo Iván, pero puedes llamarme Rui.',
      'hero.lead': 'Trabajo en administración de sistemas, redes, hardware y desarrollo de kernels Linux/Android. Mi enfoque se centra en construir entornos limpios, térmicamente estables y eficientes, sin capas innecesarias.',
      'hero.ctaSovr': 'Explorar SOVR →',
      'hero.ctaLinks': 'GitHub & Perfiles',

      // About Home
      'about.kicker': '01 // Perfil técnico',
      'about.title': 'Sobre mí',
      'about.intro': 'Mi interés principal reside en la infraestructura y el comportamiento real de la máquina: desde el firmware, el silicio y el kernel hasta los servicios de red. Priorizo la estabilidad, el control térmico y la precisión técnica.',
      'area1.title': 'Sistemas e Infraestructura',
      'area1.desc': 'Administración de Linux y Windows Server, virtualización, contenedores y despliegue de servicios estables y reproducibles.',
      'area2.title': 'Hardware y Bajo Nivel',
      'area2.desc': 'Montaje, ajuste térmico, compilación de kernels Linux con LLVM/Clang y optimización de memoria y almacenamiento.',
      'area3.title': 'Redes y Hardening',
      'area3.desc': 'Diseño de redes limpias, cortafuegos, aislamiento de procesos y eliminación de telemetría o dependencias opacas.',

      // SOVR Spotlight Home
      'sovr.kicker': '02 // Proyecto principal',
      'sovr.title': 'Proyecto SOVR',
      'sovr.sub': 'Soberanía sobre silicio móvil // Kernels & Sistemas limpios',
      'sovr.badgeMain': 'A50 v4.3 · S10 v3.3 · Tab 3 v4.3',
      'sovr.desc': 'SOVR es una iniciativa orientada a extender la vida útil y devolver el control sobre hardware móvil mediante kernels optimizados y sistemas limpios. Ya hay tres kernels públicos publicados: Galaxy A50 (v4.3), Galaxy S10 (v3.3) y Galaxy Tab 3 10.1 (v4.3 en Linux 3.4.113 x86, además de su primera ROM SOVR en desarrollo privado), mientras la Galaxy Tab A8 avanza en desarrollo (v1.1).',
      'sovr.devA50Status': 'v4.3 Estable',
      'sovr.devA50Meta': 'Exynos 9610 · Clang 23.1.5 · OpenELA 4.14.357',
      'sovr.devS10Status': 'v3.3 Estable',
      'sovr.devS10Meta': 'Exynos 9820 · Clang 23.1.5 · OpenELA 4.14.357',
      'sovr.devTab3Status': 'v4.3 Estable',
      'sovr.devTab3Meta': 'Intel Atom Z2560 · Linux 3.4.113 · GCC 5.5.0',
      'sovr.devTabA8Status': 'En desarrollo',
      'sovr.devTabA8Meta': 'Unisoc T618 · v1.1 (Clang 11.0.1)',
      'sovr.btnExplore': 'Saber más →',
      'sovr.btnRepo': 'Repo SOVR A50 ↗',
      'sovr.testerHint': '¿Tienes un A50, S10/S10+, Tab 3 10.1 o Tab A8? Busco beta testers para validar AOSP y distintas versiones de One UI.',

      // Devlog Home
      'devlog.kicker': '03 // Cuaderno de campo',
      'devlog.title': 'Devlog',
      'devlog.read': 'Leer nota',
      'devlog.close': 'Cerrar',

      // Links Home
      'links.kicker': '04 // Contacto y perfiles',
      'links.title': 'Enlaces',
      'links.githubTitle': 'GitHub',
      'links.githubDesc': '@ruuiii-tk · Código fuente, releases y wikis',
      'links.xdaTitle': 'XDA Forums',
      'links.xdaDesc': 'ruuiii-tk · Hilos y soporte de comunidad Android',

      // Footer
      'footer.left': 'rui. // Iván — Sistemas, Hardware & SOVR',

      // SOVR Subpage Hero
      'sovrPage.eyebrow': 'SOVR // Kernel Lab & Hardware',
      'sovrPage.title': 'Restituir el control sobre el silicio móvil.',
      'sovrPage.lead': 'Iniciativa abierta de ingeniería a bajo nivel para combatir la obsolescencia artificial mediante kernels modernos, eliminación de telemetría OEM y documentación transparente.',
      'sovrPage.ctaDevices': 'Ver dispositivos ↓',
      'sovrPage.ctaWiki': 'Kernel & Hardware Wiki →',
      'sovrPage.ctaGithub': 'Repo principal (A50) ↗',

      // SOVR Vision vs Reality
      'vision.kicker': '01 // Estado real y dirección',
      'vision.title': 'Realidad hoy vs. Visión a futuro',
      'vision.nowLabel': 'Hoy // Código activo',
      'vision.nowTitle': 'Tres kernels SOVR públicos (A50, S10, Tab 3) y primeras pruebas de ROM',
      'vision.nowDesc': 'Ya hay tres ramas de kernel publicadas en abierto: Galaxy A50 (v4.3 en OpenELA 4.14.357 + Clang 23.1.5), Galaxy S10 Series (v3.3) y Galaxy Tab 3 10.1 (v4.3 sobre Linux 3.4.113 x86). En paralelo siguen en desarrollo privado la Galaxy Tab A8 (v1.1) y los primeros experimentos de la ROM SOVR para Tab 3.',
      'vision.futureLabel': 'Horizonte // Hoja de ruta',
      'vision.futureTitle': 'Estabilidad multivariante, ROMs limpias y diseño técnico',
      'vision.futureDesc': 'El objetivo inmediato es validar los builds en AOSP y distintas versiones y variantes de One UI. A medio plazo, el proyecto apunta hacia ROMs saneadas y a consolidar un cuaderno realista de ingeniería de sistemas.',

      // SOVR Devices Matrix
      'devices.kicker': '02 // Matriz de soporte',
      'devices.title': 'Dispositivos y Wikis',
      'dev.specSoC': 'SoC',
      'dev.specKernel': 'Kernel',
      'dev.specSupport': 'Soporte',
      'dev.specStatus': 'Estado',
      'dev.btnWiki': 'Abrir Wiki →',
      'dev.a50.badge': 'v4.3 Estable',
      'dev.a50.support': 'One UI & GSIs (A11–A16)',
      'dev.a50.state': 'Base Mint · v4.3 publicado',
      'dev.a50.btnRepo': 'Código & Docs ↗',
      'dev.a50.btnReleases': 'Releases ZIP ↗',
      'dev.s10.badge': 'v3.3 Estable',
      'dev.s10.support': 'One UI & GSIs / AOSP',
      'dev.s10.state': 'Base Samsung OSRC · v3.3 publicado',
      'dev.s10.btnSoon': 'Lanzamiento muy pronto',
      'dev.taba8.badge': 'En desarrollo',
      'dev.taba8.support': 'One UI / Stock (v1.1)',
      'dev.taba8.state': 'Base Samsung OSRC · ZSTD + Maple + KSU',
      'dev.taba8.btnSoon': 'En desarrollo activo',
      'dev.tab3.badge': 'v4.3 Estable',
      'dev.tab3.support': 'TW 4.4.2 · CM11 · LOS 14.1',
      'dev.tab3.state': 'OSRC 3.4.113 · v4.3 (+ ROM privada)',
      'testers.label': 'Colaboración abierta',
      'testers.title': 'Busco Beta Testers',
      'testers.desc': 'Si tienes un Galaxy A50, S10/S10+, Tab 3 10.1 o Tab A8 y te apetece echar una mano probando builds en AOSP o distintas versiones de One UI, me vendría genial para asegurar estabilidad real en todas sus variantes.',
      'testers.btnGithub': 'Apuntarse en GitHub ↗',
      'testers.btnXda': 'Contactar por XDA ↗',
      'devices.wikiNote': 'Cada ficha de la Wiki recoge tanto el detalle de ingeniería del kernel SOVR auditado por commits como el visor 360° de modelos/colores y la tabla lateral de hardware.',

      // SOVR Principles
      'principles.kicker': '03 // Criterios técnicos',
      'principles.title': 'Principios de ingeniería',
      'p1.title': 'Cero telemetría oculta',
      'p1.desc': 'Retirada de módulos de diagnóstico OEM que consumen ciclos y graban eventos en segundo plano.',
      'p2.title': 'Memoria MGLRU & ZSTD',
      'p2.desc': 'Reclamación multigeneracional y compresión ZSTD en ZRAM para mantener multitarea fluida.',
      'p3.title': 'SuSFS VFS & SELinux',
      'p3.desc': 'Aislamiento limpio en VFS respetando SELinux Enforcing y compatibilidad con punteros Knox RKP.',
      'p4.title': 'Clang 23.1.5 & ThinLTO',
      'p4.desc': 'Compilación con ClangBuiltLinux LLVM 23 y ThinLTO en Exynos, manteniendo Clang 11.0.1 cuando la ABI de módulos propietarios lo exige.',

      // SOVR Wiki
      'wiki.eyebrow': 'SOVR // Kernel & Hardware Wiki',
      'wiki.title': 'Ingeniería de kernel y hardware.',
      'wiki.lead': 'Documentación técnica auditada directamente sobre el historial de commits de cada kernel SOVR junto al desglose de componentes y visor 360°.',
      'wiki.metaCodename': 'Codename',
      'wiki.metaModels': 'Modelos',
      'wiki.metaUpstream': 'Base Upstream',
      'wiki.metaToolchain': 'Compilador',
      'wiki.metaKernel': 'Kernel',
      'wiki.hwTitle': 'Componentes auditados',
      'wiki.repoBtn': 'Código fuente ↗',
      'wiki.releasesBtn': 'Releases ZIP ↗',
      'wiki.searchPlaceholder': 'Filtrar componente o IC...',
      'wiki.empty': 'Ningún componente coincide con esa búsqueda.',
      'wiki.countOne': 'componente',
      'wiki.countMany': 'componentes',
      'wiki.timelineTitle': 'Hitos del historial Git',
      'wiki.dragAria': 'Arrastra horizontalmente para girar el dispositivo 360°'
    },

    en: {
      'page.title.home': 'rui.',
      'page.title.sovr': 'SOVR // rui.',
      'page.title.wiki': 'Wiki · SOVR // rui.',

      // Header
      'nav.toSovr': 'SOVR Lab ↗',
      'nav.toHome': '← Home',
      'nav.toSovrBack': '← SOVR',
      'aria.themeToggle': 'Toggle light or dark theme',

      // Hero Home
      'hero.eyebrow': 'Systems · Hardware · Linux Kernels',
      'hero.title': "Hi! My name is Iván, but you can call me Rui.",
      'hero.lead': 'Focused on systems administration, networking, hardware tuning, and Linux/Android kernel development. My approach centers on clean, thermally stable, and efficient systems without unnecessary overhead.',
      'hero.ctaSovr': 'Explore SOVR →',
      'hero.ctaLinks': 'GitHub & Profiles',

      // About Home
      'about.kicker': '01 // Technical profile',
      'about.title': 'About',
      'about.intro': 'My primary focus lies in infrastructure and how hardware actually behaves: from firmware, silicon, and the kernel up to network services. I prioritize stability, thermal behavior, and technical precision.',
      'area1.title': 'Systems & Infrastructure',
      'area1.desc': 'Linux and Windows Server administration, virtualization, containers, and reliable service deployments.',
      'area2.title': 'Hardware & Low-Level',
      'area2.desc': 'PC builds, thermal tuning, building Linux kernels with LLVM/Clang, and memory/I-O optimization.',
      'area3.title': 'Networking & Hardening',
      'area3.desc': 'Clean network topologies, firewalls, process isolation, and stripping out opaque telemetry.',

      // SOVR Spotlight Home
      'sovr.kicker': '02 // Flagship project',
      'sovr.title': 'SOVR Project',
      'sovr.sub': 'Mobile silicon sovereignty // Kernels & Clean Systems',
      'sovr.badgeMain': 'A50 v4.3 · S10 v3.3 · Tab 3 v4.3',
      'sovr.desc': 'SOVR is a technical initiative aimed at extending the lifespan of mobile hardware and restoring control through optimized kernels and clean systems. Three public kernels are now live: Galaxy A50 (v4.3), Galaxy S10 Series (v3.3), and Galaxy Tab 3 10.1 (v4.3 on Linux 3.4.113 x86, alongside early private work on the first SOVR ROM), while Galaxy Tab A8 remains in progress (v1.1).',
      'sovr.devA50Status': 'v4.3 Stable',
      'sovr.devA50Meta': 'Exynos 9610 · Clang 23.1.5 · OpenELA 4.14.357',
      'sovr.devS10Status': 'v3.3 Stable',
      'sovr.devS10Meta': 'Exynos 9820 · Clang 23.1.5 · OpenELA 4.14.357',
      'sovr.devTab3Status': 'v4.3 Stable',
      'sovr.devTab3Meta': 'Intel Atom Z2560 · Linux 3.4.113 · GCC 5.5.0',
      'sovr.devTabA8Status': 'In Development',
      'sovr.devTabA8Meta': 'Unisoc T618 · v1.1 (Clang 11.0.1)',
      'sovr.btnExplore': 'Learn more →',
      'sovr.btnRepo': 'SOVR A50 Repo ↗',
      'sovr.testerHint': 'Got an A50, S10/S10+, Tab 3 10.1, or Tab A8? Looking for beta testers across AOSP and One UI variants.',

      // Devlog Home
      'devlog.kicker': '03 // Field notes',
      'devlog.title': 'Devlog',
      'devlog.read': 'Read note',
      'devlog.close': 'Close',

      // Links Home
      'links.kicker': '04 // Profiles & contact',
      'links.title': 'Links',
      'links.githubTitle': 'GitHub',
      'links.githubDesc': '@ruuiii-tk · Source trees, releases & wikis',
      'links.xdaTitle': 'XDA Forums',
      'links.xdaDesc': 'ruuiii-tk · Android development threads & community',

      // Footer
      'footer.left': 'rui. // Iván — Systems, Hardware & SOVR',

      // SOVR Subpage Hero
      'sovrPage.eyebrow': 'SOVR // Kernel Lab & Hardware',
      'sovrPage.title': 'Giving control back over mobile silicon.',
      'sovrPage.lead': 'An open low-level engineering initiative to fight artificial obsolescence with modern Linux kernels, zero OEM telemetry, and transparent documentation.',
      'sovrPage.ctaDevices': 'Jump to devices ↓',
      'sovrPage.ctaWiki': 'Kernel & Hardware Wiki →',
      'sovrPage.ctaGithub': 'Main repo (A50) ↗',

      // SOVR Vision vs Reality
      'vision.kicker': '01 // Ground truth & roadmap',
      'vision.title': 'Today vs. Long-term vision',
      'vision.nowLabel': 'Today // Active builds',
      'vision.nowTitle': 'Three public SOVR kernels (A50, S10, Tab 3) and first ROM experiments',
      'vision.nowDesc': 'Three kernel trees are now publicly released: Galaxy A50 (v4.3 on OpenELA 4.14.357 + Clang 23.1.5), Galaxy S10 Series (v3.3), and Galaxy Tab 3 10.1 (v4.3 on Linux 3.4.113 x86). Alongside them, Galaxy Tab A8 (v1.1) and the first experimental SOVR ROM for Tab 3 are under active private work.',
      'vision.futureLabel': 'Horizon // Roadmap',
      'vision.futureTitle': 'Cross-variant stability, clean ROMs & design',
      'vision.futureDesc': 'The immediate objective is validating builds across AOSP and multiple One UI versions and device variants. Longer term, the focus is on sanitized ROMs and maintaining a grounded systems engineering notebook.',

      // SOVR Devices Matrix
      'devices.kicker': '02 // Support matrix',
      'devices.title': 'Devices & Wikis',
      'dev.specSoC': 'SoC',
      'dev.specKernel': 'Kernel',
      'dev.specSupport': 'Support',
      'dev.specStatus': 'Status',
      'dev.btnWiki': 'Open Wiki →',
      'dev.a50.badge': 'v4.3 Stable',
      'dev.a50.support': 'One UI & GSIs (A11–A16)',
      'dev.a50.state': 'Mint base · v4.3 live',
      'dev.a50.btnRepo': 'Source & Docs ↗',
      'dev.a50.btnReleases': 'ZIP Releases ↗',
      'dev.s10.badge': 'v3.3 Stable',
      'dev.s10.support': 'One UI & GSIs / AOSP',
      'dev.s10.state': 'Samsung OSRC base · v3.3 live',
      'dev.s10.btnSoon': 'Releasing very soon',
      'dev.taba8.badge': 'In Development',
      'dev.taba8.support': 'One UI / Stock (v1.1)',
      'dev.taba8.state': 'Samsung OSRC base · ZSTD + Maple + KSU',
      'dev.taba8.btnSoon': 'In active development',
      'dev.tab3.badge': 'v4.3 Stable',
      'dev.tab3.support': 'TW 4.4.2 · CM11 · LOS 14.1',
      'dev.tab3.state': 'OSRC 3.4.113 · v4.3 live (+ private ROM)',
      'testers.label': 'Open testing',
      'testers.title': 'Looking for Beta Testers',
      'testers.desc': 'If you own a Galaxy A50, S10/S10+, Tab 3 10.1, or Tab A8 and want to help test builds on AOSP or different One UI versions, it would be a huge help to ensure real stability across every variant.',
      'testers.btnGithub': 'Join via GitHub ↗',
      'testers.btnXda': 'Reach out on XDA ↗',
      'devices.wikiNote': 'Each Wiki page pairs commit-audited SOVR kernel engineering documentation with an interactive 360° device/color viewer and audited hardware sidebar.',

      // SOVR Principles
      'principles.kicker': '03 // Engineering criteria',
      'principles.title': 'Core Principles',
      'p1.title': 'Zero hidden telemetry',
      'p1.desc': 'Removing OEM diagnostic drivers that burn CPU cycles and log background analytics.',
      'p2.title': 'MGLRU & ZSTD memory',
      'p2.desc': 'Multi-generational page reclaim and ZSTD ZRAM compression for smooth multitasking.',
      'p3.title': 'SuSFS VFS & SELinux',
      'p3.desc': 'In-kernel VFS mount isolation while keeping SELinux Enforcing and Knox RKP pointers intact.',
      'p4.title': 'Clang 23.1.5 & ThinLTO',
      'p4.desc': 'Compiled with ClangBuiltLinux LLVM 23 and ThinLTO on Exynos, while keeping Clang 11.0.1 where proprietary module ABI requires it.',

      // SOVR Wiki
      'wiki.eyebrow': 'SOVR // Kernel & Hardware Wiki',
      'wiki.title': 'Kernel engineering & hardware audit.',
      'wiki.lead': 'Technical documentation audited directly from the commit history of each SOVR kernel alongside a full hardware breakdown and interactive 360° viewer.',
      'wiki.metaCodename': 'Codename',
      'wiki.metaModels': 'Models',
      'wiki.metaUpstream': 'Upstream Base',
      'wiki.metaToolchain': 'Compiler',
      'wiki.metaKernel': 'Kernel',
      'wiki.hwTitle': 'Audited hardware',
      'wiki.repoBtn': 'Source code ↗',
      'wiki.releasesBtn': 'ZIP Releases ↗',
      'wiki.searchPlaceholder': 'Filter component or IC...',
      'wiki.empty': 'No components match that search.',
      'wiki.countOne': 'component',
      'wiki.countMany': 'components',
      'wiki.timelineTitle': 'Git commit milestones',
      'wiki.dragAria': 'Drag horizontally to rotate the device 360°'
    }
  };

  var openNotes = {};
  var pageCache = {};
  var preloadedSet = {};
  var isTransitioning = false;
  var currentLang = 'en';

  var navStack = {
    '/': { scrollY: 0, sourceKind: 'header' },
    '/sovr/': { scrollY: 0, sourceKind: 'header', sourceId: '' }
  };

  var selectedWikiDevice = 'a50';
  var wikiSearchQuery = '';
  var selectedModelByDevice = { a50: 'a50', s10: 's10plus', tab3: 'tab3', 'tab-a8': 'tab-a8' };
  var selectedColorByModel = {
    a50: 'black',
    s10e: 'black',
    s10: 'black',
    s10plus: 'black',
    tab3: 'white',
    'tab-a8': 'dark-gray'
  };
  var angleByDevice = { a50: 0, s10: 0, tab3: 0, 'tab-a8': 0 };

  var RELEASE_CACHE_KEY = 'sovr-gh-releases-v2';
  var RELEASE_CACHE_TTL_MS = 10 * 60 * 1000;
  var SOVR_REPOS = [
    { id: 'a50', repo: 'SOVR-Kernel-A50' },
    { id: 's10', repo: 'SOVR-Kernel-S10-Series' },
    { id: 'tab3', repo: 'SOVR-Kernel-santos10wifi' },
    { id: 'tab-a8', repo: 'SOVR-Kernel-Tab-A8' }
  ];

  var liveReleases = {
    a50: {
      version: 'v4.3',
      isReleased: true,
      isPrerelease: false,
      repoUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-A50',
      releasesUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-A50/releases'
    },
    s10: {
      version: 'v3.3',
      isReleased: true,
      isPrerelease: false,
      repoUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-S10-Series',
      releasesUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-S10-Series/releases'
    },
    tab3: {
      version: 'v4.3',
      isReleased: true,
      isPrerelease: false,
      repoUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-santos10wifi',
      releasesUrl: 'https://github.com/SOVR-Technologies/SOVR-Kernel-santos10wifi/releases'
    },
    'tab-a8': { version: 'v1.1', isReleased: false, isPrerelease: false, repoUrl: null, releasesUrl: null }
  };

  function getSavedTheme() {
    try {
      return localStorage.getItem('rui-theme');
    } catch (e) {
      return null;
    }
  }

  function detectSystemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('data-current-theme', theme);
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  }

  function detectSystemLang() {
    var raw = (navigator.languages && navigator.languages.length ? navigator.languages[0] : (navigator.language || navigator.userLanguage || 'en'));
    return String(raw || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }

  function normalizeTag(tag) {
    var clean = String(tag || '').trim();
    if (!clean) return '';
    return /^\d/.test(clean) ? ('v' + clean) : clean;
  }

  function isSafeSovrUrl(url) {
    return typeof url === 'string' && url.indexOf('https://github.com/SOVR-Technologies/') === 0;
  }

  function applyCachedReleaseData(data) {
    if (!data || typeof data !== 'object') return;
    SOVR_REPOS.forEach(function (entry) {
      var incoming = data[entry.id];
      if (!incoming || typeof incoming !== 'object') return;
      var target = liveReleases[entry.id];
      if (typeof incoming.version === 'string' && incoming.version) {
        target.version = incoming.version;
      }
      target.isReleased = Boolean(incoming.isReleased);
      target.isPrerelease = Boolean(incoming.isPrerelease);
      target.repoUrl = isSafeSovrUrl(incoming.repoUrl) ? incoming.repoUrl : target.repoUrl;
      target.releasesUrl = isSafeSovrUrl(incoming.releasesUrl) ? incoming.releasesUrl : target.releasesUrl;
    });
  }

  function loadCachedReleases() {
    try {
      if (typeof sessionStorage === 'undefined') return false;
      var raw = sessionStorage.getItem(RELEASE_CACHE_KEY);
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.ts || !parsed.data) return false;
      if (Date.now() - parsed.ts > RELEASE_CACHE_TTL_MS) return false;
      applyCachedReleaseData(parsed.data);
      return true;
    } catch (e) {
      return false;
    }
  }

  function fetchLiveReleases() {
    if (typeof fetch !== 'function') return;
    if (loadCachedReleases()) {
      applyLanguage(currentLang);
      return;
    }

    var headers = { Accept: 'application/vnd.github+json' };
    fetch('https://api.github.com/orgs/SOVR-Technologies/repos?per_page=30', { headers: headers })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (repos) {
        if (!Array.isArray(repos)) return;
        var publicMap = {};
        repos.forEach(function (r) {
          if (r && r.name && !r.private) {
            publicMap[r.name] = r;
          }
        });

        var tasks = SOVR_REPOS.filter(function (item) {
          return Boolean(publicMap[item.repo]);
        }).map(function (item) {
          var repoUrl = publicMap[item.repo].html_url;
          return fetch('https://api.github.com/repos/SOVR-Technologies/' + item.repo + '/releases?per_page=5', { headers: headers })
            .then(function (res) {
              if (!res.ok) return null;
              return res.json();
            })
            .then(function (releases) {
              if (!Array.isArray(releases)) return;
              var published = releases.filter(function (rel) { return rel && !rel.draft && rel.tag_name; });
              if (published.length === 0) return;
              var stable = null;
              for (var i = 0; i < published.length; i++) {
                if (!published[i].prerelease) {
                  stable = published[i];
                  break;
                }
              }
              var picked = stable || published[0];
              var ver = normalizeTag(picked.tag_name);
              if (!ver) return;
              liveReleases[item.id] = {
                version: ver,
                isReleased: true,
                isPrerelease: Boolean(picked.prerelease),
                repoUrl: isSafeSovrUrl(repoUrl) ? repoUrl : liveReleases[item.id].repoUrl,
                releasesUrl: isSafeSovrUrl(picked.html_url) ? picked.html_url : (isSafeSovrUrl(repoUrl) ? (repoUrl + '/releases') : liveReleases[item.id].releasesUrl)
              };
            })
            .catch(function () {});
        });

        return Promise.all(tasks).then(function () {
          try {
            if (typeof sessionStorage !== 'undefined') {
              sessionStorage.setItem(RELEASE_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: liveReleases }));
            }
          } catch (e) {}
          applyLanguage(currentLang);
        });
      })
      .catch(function () {});
  }

  function formatReleaseBadge(rel, lang) {
    if (rel.isPrerelease) return rel.version + ' Beta';
    return rel.version + (lang === 'es' ? ' Estable' : ' Stable');
  }

  function resolveDynamicTranslation(lang, key) {
    var a50 = liveReleases.a50;
    var s10 = liveReleases.s10;
    var tab3 = liveReleases.tab3;
    var tabA8 = liveReleases['tab-a8'];
    var isEs = lang === 'es';

    switch (key) {
      case 'sovr.badgeMain':
        return 'A50 ' + a50.version + ' · S10 ' + s10.version + ' · Tab 3 ' + tab3.version;
      case 'sovr.devA50Status':
      case 'dev.a50.badge':
        return formatReleaseBadge(a50, lang);
      case 'dev.a50.state':
        return isEs ? ('Base Mint · ' + a50.version + ' publicado') : ('Mint base · ' + a50.version + ' live');
      case 'sovr.devS10Status':
      case 'dev.s10.badge':
        return s10.isReleased ? formatReleaseBadge(s10, lang) : (s10.version + (isEs ? ' · Muy pronto' : ' · Very soon'));
      case 'sovr.devS10Meta':
        if (s10.isReleased) return 'Exynos 9820 · Clang 23.1.5 · OpenELA 4.14.357';
        return isEs ? 'Exynos 9820 · Clang 23.1.5 · Lanzamiento inminente' : 'Exynos 9820 · Clang 23.1.5 · Releasing soon';
      case 'dev.s10.state':
        if (s10.isReleased) return isEs ? ('Base Samsung OSRC · ' + s10.version + ' publicado') : ('Samsung OSRC base · ' + s10.version + ' live');
        return isEs ? 'Base Samsung OSRC · Lanzamiento inminente' : 'Samsung OSRC base · Releasing soon';
      case 'sovr.devTab3Status':
      case 'dev.tab3.badge':
        return formatReleaseBadge(tab3, lang);
      case 'dev.tab3.state':
        return isEs ? ('OSRC 3.4.113 · ' + tab3.version + ' (+ ROM privada)') : ('OSRC 3.4.113 · ' + tab3.version + ' live (+ private ROM)');
      case 'sovr.devTabA8Status':
      case 'dev.taba8.badge':
        return tabA8.isReleased ? formatReleaseBadge(tabA8, lang) : (isEs ? 'En desarrollo' : 'In Development');
      case 'sovr.devTabA8Meta':
        return 'Unisoc T618 · ' + tabA8.version + ' (Clang 11.0.1)';
      case 'dev.taba8.support':
        return 'One UI / Stock (' + tabA8.version + ')';
      case 'dev.taba8.state':
        if (tabA8.isReleased) return isEs ? ('Base Samsung OSRC · ' + tabA8.version + ' publicado') : ('Samsung OSRC base · ' + tabA8.version + ' live');
        return isEs ? 'Base Samsung OSRC · ZSTD + Maple + KSU' : 'Samsung OSRC base · ZSTD + Maple + KSU';
      case 'sovr.desc':
        if (isEs) {
          return 'SOVR es una iniciativa orientada a extender la vida útil y devolver el control sobre hardware móvil mediante kernels optimizados y sistemas limpios. Ya hay tres kernels públicos publicados: Galaxy A50 (' + a50.version + '), Galaxy S10 (' + s10.version + ') y Galaxy Tab 3 10.1 (' + tab3.version + ' en Linux 3.4.113 x86, además de su primera ROM SOVR en desarrollo privado), mientras la Galaxy Tab A8 avanza en desarrollo (' + tabA8.version + ').';
        }
        return 'SOVR is a technical initiative aimed at extending the lifespan of mobile hardware and restoring control through optimized kernels and clean systems. Three public kernels are now live: Galaxy A50 (' + a50.version + '), Galaxy S10 Series (' + s10.version + '), and Galaxy Tab 3 10.1 (' + tab3.version + ' on Linux 3.4.113 x86, alongside early private work on the first SOVR ROM), while Galaxy Tab A8 remains in progress (' + tabA8.version + ').';
      case 'vision.nowTitle':
        return isEs ? 'Tres kernels SOVR públicos (A50, S10, Tab 3) y primeras pruebas de ROM' : 'Three public SOVR kernels (A50, S10, Tab 3) and first ROM experiments';
      case 'vision.nowDesc':
        if (isEs) {
          return 'Ya hay tres ramas de kernel publicadas en abierto: Galaxy A50 (' + a50.version + ' en OpenELA 4.14.357 + Clang 23.1.5), Galaxy S10 Series (' + s10.version + ') y Galaxy Tab 3 10.1 (' + tab3.version + ' sobre Linux 3.4.113 x86). En paralelo siguen en desarrollo privado la Galaxy Tab A8 (' + tabA8.version + ') y los primeros experimentos de la ROM SOVR para Tab 3.';
        }
        return 'Three kernel trees are now publicly released: Galaxy A50 (' + a50.version + ' on OpenELA 4.14.357 + Clang 23.1.5), Galaxy S10 Series (' + s10.version + '), and Galaxy Tab 3 10.1 (' + tab3.version + ' on Linux 3.4.113 x86). Alongside them, Galaxy Tab A8 (' + tabA8.version + ') and the first experimental SOVR ROM for Tab 3 are under active private work.';
      default:
        return null;
    }
  }

  function t(lang, key) {
    var dynamicVal = resolveDynamicTranslation(lang, key);
    if (dynamicVal !== null) return dynamicVal;
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    return dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] || key);
  }

  function renderDevlog(lang) {
    var container = document.getElementById('devlog-list');
    if (!container || !Array.isArray(window.RUI_DEVLOG)) return;

    container.innerHTML = '';

    window.RUI_DEVLOG.forEach(function (entry) {
      var isOpen = Boolean(openNotes[entry.id]);

      var article = document.createElement('article');
      article.className = 'devlog-item';

      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'devlog-trigger';
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      trigger.setAttribute('aria-controls', 'devlog-body-' + entry.id);

      var dateEl = document.createElement('span');
      dateEl.className = 'devlog-date';
      dateEl.textContent = entry.date;

      var mainEl = document.createElement('div');
      mainEl.className = 'devlog-main';

      var tagEl = document.createElement('span');
      tagEl.className = 'devlog-tag';
      tagEl.textContent = entry.tag[lang] || entry.tag.en;

      var titleEl = document.createElement('h3');
      titleEl.className = 'devlog-title';
      titleEl.textContent = entry.title[lang] || entry.title.en;

      var summaryEl = document.createElement('p');
      summaryEl.className = 'devlog-summary';
      summaryEl.textContent = entry.summary[lang] || entry.summary.en;

      mainEl.appendChild(tagEl);
      mainEl.appendChild(titleEl);
      mainEl.appendChild(summaryEl);

      var labelEl = document.createElement('span');
      labelEl.className = 'devlog-toggle-label';
      labelEl.textContent = isOpen ? t(lang, 'devlog.close') : t(lang, 'devlog.read');

      trigger.appendChild(dateEl);
      trigger.appendChild(mainEl);
      trigger.appendChild(labelEl);

      var bodyEl = document.createElement('div');
      bodyEl.className = 'devlog-body';
      bodyEl.id = 'devlog-body-' + entry.id;
      bodyEl.hidden = !isOpen;

      var paragraphs = entry.body[lang] || entry.body.en || [];
      paragraphs.forEach(function (pText) {
        var p = document.createElement('p');
        p.textContent = pText;
        bodyEl.appendChild(p);
      });

      trigger.addEventListener('click', function () {
        var nextOpen = !openNotes[entry.id];
        openNotes[entry.id] = nextOpen;
        bodyEl.hidden = !nextOpen;
        trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        labelEl.textContent = nextOpen ? t(lang, 'devlog.close') : t(lang, 'devlog.read');
      });

      article.appendChild(trigger);
      article.appendChild(bodyEl);
      container.appendChild(article);
    });
  }

  function findWikiDevice(id) {
    if (!Array.isArray(window.SOVR_WIKI)) return null;
    for (var i = 0; i < window.SOVR_WIKI.length; i++) {
      if (window.SOVR_WIKI[i].id === id) return window.SOVR_WIKI[i];
    }
    return window.SOVR_WIKI[0] || null;
  }

  function findGalleryModel(dev) {
    if (!dev || !dev.gallery || !Array.isArray(dev.gallery.models)) return null;
    var key = selectedModelByDevice[dev.id] || dev.gallery.defaultModel;
    for (var i = 0; i < dev.gallery.models.length; i++) {
      if (dev.gallery.models[i].key === key) return dev.gallery.models[i];
    }
    return dev.gallery.models[0] || null;
  }

  function findModelColor(model) {
    if (!model || !Array.isArray(model.colors)) return null;
    var cid = selectedColorByModel[model.key];
    for (var i = 0; i < model.colors.length; i++) {
      if (model.colors[i].id === cid) return model.colors[i];
    }
    selectedColorByModel[model.key] = model.colors[0].id;
    return model.colors[0];
  }

  function getRenderSrc(modelKey, colorId, angleIdx) {
    return '/assets/devices/' + modelKey + '/' + colorId + '/' + angleIdx + '.webp';
  }

  function preloadAngles(modelKey, colorId, count) {
    var total = count || 6;
    var cacheKey = modelKey + '/' + colorId;
    if (preloadedSet[cacheKey]) return;
    preloadedSet[cacheKey] = true;
    for (var i = 0; i < total; i++) {
      var img = new Image();
      img.src = getRenderSrc(modelKey, colorId, i);
    }
  }

  function syncWikiDeviceFromHash(hashStr) {
    var clean = (hashStr || window.location.hash || '').replace(/^#/, '');
    if (clean && findWikiDevice(clean) && findWikiDevice(clean).id === clean) {
      selectedWikiDevice = clean;
    }
  }

  function renderWikiInfoboxHardware(dev, lang, activeModel) {
    var groupsContainer = document.getElementById('wiki-hw-groups');
    var countEl = document.getElementById('wiki-count');
    if (!groupsContainer || !dev) return;

    var q = wikiSearchQuery.trim().toLowerCase();
    var totalMatched = 0;
    groupsContainer.innerHTML = '';

    dev.hardwareGroups.forEach(function (group) {
      var groupTitle = group.title[lang] || group.title.en;
      var matchedRows = group.rows.filter(function (row) {
        if (Array.isArray(row.models) && activeModel && row.models.indexOf(activeModel.key) === -1) {
          return false;
        }
        if (!q) return true;
        var lbl = (row.label[lang] || row.label.en || '').toLowerCase();
        var prt = (row.part || '').toLowerCase();
        var nte = (row.note[lang] || row.note.en || '').toLowerCase();
        return groupTitle.toLowerCase().indexOf(q) !== -1 || lbl.indexOf(q) !== -1 || prt.indexOf(q) !== -1 || nte.indexOf(q) !== -1;
      });

      if (matchedRows.length === 0) return;
      totalMatched += matchedRows.length;

      var sec = document.createElement('div');
      sec.className = 'wiki-hw-group';

      var h4 = document.createElement('h4');
      h4.className = 'wiki-hw-group-title';
      h4.textContent = groupTitle;
      sec.appendChild(h4);

      var list = document.createElement('div');
      list.className = 'wiki-hw-list';

      matchedRows.forEach(function (row) {
        var rowEl = document.createElement('div');
        rowEl.className = 'wiki-hw-row';

        var topEl = document.createElement('div');
        topEl.className = 'wiki-hw-top';

        var lblEl = document.createElement('span');
        lblEl.className = 'wiki-hw-label';
        lblEl.textContent = row.label[lang] || row.label.en;

        var partEl = document.createElement('span');
        partEl.className = 'wiki-hw-part';
        partEl.textContent = row.part;

        topEl.appendChild(lblEl);
        topEl.appendChild(partEl);

        var noteEl = document.createElement('span');
        noteEl.className = 'wiki-hw-note';
        noteEl.textContent = row.note[lang] || row.note.en;

        rowEl.appendChild(topEl);
        rowEl.appendChild(noteEl);
        list.appendChild(rowEl);
      });

      sec.appendChild(list);
      groupsContainer.appendChild(sec);
    });

    if (totalMatched === 0) {
      var empty = document.createElement('div');
      empty.className = 'wiki-empty';
      empty.textContent = t(lang, 'wiki.empty');
      groupsContainer.appendChild(empty);
    }

    if (countEl) {
      var unit = totalMatched === 1 ? t(lang, 'wiki.countOne') : t(lang, 'wiki.countMany');
      countEl.textContent = totalMatched + ' ' + unit;
    }
  }

  function renderWikiViewer(infobox, dev, lang) {
    var model = findGalleryModel(dev);
    if (!model) return;
    var color = findModelColor(model);
    if (!color) return;

    var angleCount = model.angles || 6;
    preloadAngles(model.key, color.id, angleCount);

    var viewerRoot = document.createElement('div');
    viewerRoot.className = 'wiki-viewer-root';

    // Model selector (e.g. S10e / S10 / S10+)
    if (dev.gallery.models.length > 1) {
      var modelBar = document.createElement('div');
      modelBar.className = 'wiki-model-bar';
      dev.gallery.models.forEach(function (m) {
        var mBtn = document.createElement('button');
        mBtn.type = 'button';
        mBtn.className = 'wiki-model-btn' + (m.key === model.key ? ' is-active' : '');
        mBtn.textContent = m.label;
        mBtn.addEventListener('click', function () {
          if (selectedModelByDevice[dev.id] === m.key) return;
          selectedModelByDevice[dev.id] = m.key;
          if (!selectedColorByModel[m.key]) {
            selectedColorByModel[m.key] = m.colors[0].id;
          }
          renderWiki(currentLang);
        });
        modelBar.appendChild(mBtn);
      });
      viewerRoot.appendChild(modelBar);
    }

    // 360 Turntable Stage (grab-and-drag only)
    var stage = document.createElement('div');
    stage.className = 'wiki-turntable' + (model.landscape ? ' is-landscape' : '');
    stage.setAttribute('tabindex', '0');
    stage.setAttribute('role', 'slider');
    stage.setAttribute('aria-valuemin', '0');
    stage.setAttribute('aria-valuemax', String(angleCount - 1));
    stage.setAttribute('aria-valuenow', String((angleByDevice[dev.id] || 0) % angleCount));
    stage.setAttribute('aria-label', t(lang, 'wiki.dragAria'));
    stage.title = t(lang, 'wiki.dragAria');

    var imgEl = document.createElement('img');
    imgEl.className = 'wiki-turntable-img';
    var angleIdx = (angleByDevice[dev.id] || 0) % angleCount;
    angleByDevice[dev.id] = angleIdx;
    imgEl.src = getRenderSrc(model.key, color.id, angleIdx);
    imgEl.alt = model.label + ' — ' + color.name;
    imgEl.draggable = false;

    var badge360 = document.createElement('span');
    badge360.className = 'wiki-turntable-badge';
    badge360.textContent = '360°';

    stage.appendChild(imgEl);
    stage.appendChild(badge360);
    viewerRoot.appendChild(stage);

    function setAngle(nextIdx) {
      var wrapped = ((nextIdx % angleCount) + angleCount) % angleCount;
      if (angleByDevice[dev.id] === wrapped && imgEl.getAttribute('src') === getRenderSrc(model.key, color.id, wrapped)) {
        return;
      }
      angleByDevice[dev.id] = wrapped;
      imgEl.src = getRenderSrc(model.key, color.id, wrapped);
      stage.setAttribute('aria-valuenow', String(wrapped));
    }

    var dragging = false;
    var dragStartX = 0;
    var dragStartAngle = 0;
    var activePointerId = null;

    stage.addEventListener('pointerdown', function (ev) {
      if (ev.pointerType !== 'touch' && ev.button !== 0) return;
      if (ev.pointerType !== 'touch') ev.preventDefault();
      dragging = true;
      activePointerId = ev.pointerId;
      dragStartX = ev.clientX;
      dragStartAngle = angleByDevice[dev.id] || 0;
      stage.classList.add('is-dragging');
      try {
        stage.setPointerCapture(ev.pointerId);
      } catch (e) {}
    });

    stage.addEventListener('pointermove', function (ev) {
      if (!dragging) return;
      var dx = ev.clientX - dragStartX;
      var stepDelta = Math.round(dx / 38);
      setAngle(dragStartAngle + stepDelta);
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-dragging');
      try {
        if (activePointerId !== null && stage.hasPointerCapture && stage.hasPointerCapture(activePointerId)) {
          stage.releasePointerCapture(activePointerId);
        }
      } catch (e) {}
      activePointerId = null;
    }

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('lostpointercapture', endDrag);

    stage.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        setAngle((angleByDevice[dev.id] || 0) - 1);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        setAngle((angleByDevice[dev.id] || 0) + 1);
      }
    });

    // Color swatches
    var swatchWrap = document.createElement('div');
    swatchWrap.className = 'wiki-swatches-wrap';

    var swatches = document.createElement('div');
    swatches.className = 'wiki-swatches';

    model.colors.forEach(function (c) {
      var sBtn = document.createElement('button');
      sBtn.type = 'button';
      sBtn.className = 'wiki-swatch-btn' + (c.id === color.id ? ' is-active' : '');
      sBtn.title = c.name;
      sBtn.setAttribute('aria-label', c.name);

      var sDot = document.createElement('span');
      sDot.className = 'wiki-swatch-dot';
      sDot.style.backgroundColor = c.hex;

      sBtn.appendChild(sDot);
      sBtn.addEventListener('click', function () {
        if (selectedColorByModel[model.key] === c.id) return;
        selectedColorByModel[model.key] = c.id;
        color = c;
        preloadAngles(model.key, c.id, angleCount);
        imgEl.src = getRenderSrc(model.key, c.id, angleByDevice[dev.id] || 0);
        imgEl.alt = model.label + ' — ' + c.name;
        swatchName.textContent = c.name;
        var allSwatches = swatches.querySelectorAll('.wiki-swatch-btn');
        allSwatches.forEach(function (el, idx) {
          el.classList.toggle('is-active', model.colors[idx].id === c.id);
        });
      });

      swatches.appendChild(sBtn);
    });

    var swatchName = document.createElement('span');
    swatchName.className = 'wiki-swatch-label';
    swatchName.textContent = color.name;

    swatchWrap.appendChild(swatches);
    swatchWrap.appendChild(swatchName);
    viewerRoot.appendChild(swatchWrap);

    infobox.appendChild(viewerRoot);
  }

  function renderWiki(lang) {
    var tabsContainer = document.getElementById('wiki-tabs');
    var viewContainer = document.getElementById('wiki-device-view');
    if (!tabsContainer || !viewContainer || !Array.isArray(window.SOVR_WIKI)) return;

    var dev = findWikiDevice(selectedWikiDevice);
    if (!dev) return;
    selectedWikiDevice = dev.id;

    // 1. Device Tabs
    tabsContainer.innerHTML = '';
    window.SOVR_WIKI.forEach(function (d) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wiki-tab' + (d.id === dev.id ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', d.id === dev.id ? 'true' : 'false');

      var nameSpan = document.createElement('span');
      nameSpan.textContent = d.name.replace('Samsung ', '');

      var codeSpan = document.createElement('span');
      codeSpan.className = 'wiki-tab-code';
      codeSpan.textContent = d.codename.split(' / ')[0];

      btn.appendChild(nameSpan);
      btn.appendChild(codeSpan);

      btn.addEventListener('click', function () {
        if (selectedWikiDevice === d.id) return;
        selectedWikiDevice = d.id;
        wikiSearchQuery = '';
        if (history.replaceState) {
          history.replaceState(history.state, '', '/sovr/wiki/#' + d.id);
        }
        renderWiki(currentLang);
      });

      tabsContainer.appendChild(btn);
    });

    // 2. LineageOS-inspired 2-column layout (Kernel Article left + 360° & Hardware Infobox right)
    viewContainer.innerHTML = '';

    var layout = document.createElement('div');
    layout.className = 'wiki-layout';

    // --- LEFT: Kernel Documentation Article ---
    var article = document.createElement('div');
    article.className = 'wiki-article';

    var artHead = document.createElement('div');
    artHead.className = 'wiki-article-head';

    var artTop = document.createElement('div');
    artTop.className = 'wiki-article-top';

    var titleWrap = document.createElement('div');
    var h2 = document.createElement('h2');
    h2.className = 'wiki-device-title';
    h2.textContent = dev.name;
    var meta = document.createElement('div');
    meta.className = 'wiki-device-meta';
    meta.textContent = (dev.headerCodename || dev.codename) + ' · ' + dev.models;
    titleWrap.appendChild(h2);
    titleWrap.appendChild(meta);

    var relInfo = liveReleases[dev.id];
    var isLiveStable = relInfo ? (relInfo.isReleased && !relInfo.isPrerelease) : (dev.statusType === 'stable');
    var effectiveRepoUrl = (relInfo && relInfo.repoUrl) ? relInfo.repoUrl : dev.repoUrl;
    var effectiveReleasesUrl = (relInfo && relInfo.releasesUrl) ? relInfo.releasesUrl : dev.releasesUrl;

    var badge = document.createElement('span');
    badge.className = 'status-badge ' + (isLiveStable ? 'status-stable' : 'status-wip');
    var dot = document.createElement('span');
    dot.className = 'status-dot';
    dot.setAttribute('aria-hidden', 'true');
    var badgeTxt = document.createElement('span');
    badgeTxt.textContent = (relInfo && relInfo.isReleased)
      ? formatReleaseBadge(relInfo, lang)
      : (dev.statusBadge[lang] || dev.statusBadge.en);
    badge.appendChild(dot);
    badge.appendChild(badgeTxt);

    artTop.appendChild(titleWrap);
    artTop.appendChild(badge);

    var summary = document.createElement('p');
    summary.className = 'wiki-device-summary';
    summary.textContent = dev.summary[lang] || dev.summary.en;

    artHead.appendChild(artTop);
    artHead.appendChild(summary);

    if (effectiveRepoUrl || effectiveReleasesUrl) {
      var actions = document.createElement('div');
      actions.className = 'wiki-article-actions';
      if (effectiveRepoUrl) {
        var repoBtn = document.createElement('a');
        repoBtn.href = effectiveRepoUrl;
        repoBtn.target = '_blank';
        repoBtn.rel = 'noopener noreferrer';
        repoBtn.className = 'btn-sm btn-primary';
        repoBtn.textContent = t(lang, 'wiki.repoBtn');
        actions.appendChild(repoBtn);
      }
      if (effectiveReleasesUrl) {
        var relBtn = document.createElement('a');
        relBtn.href = effectiveReleasesUrl;
        relBtn.target = '_blank';
        relBtn.rel = 'noopener noreferrer';
        relBtn.className = 'btn-sm btn-ghost';
        relBtn.textContent = t(lang, 'wiki.releasesBtn');
        actions.appendChild(relBtn);
      }
      artHead.appendChild(actions);
    }

    article.appendChild(artHead);

    // Quick section TOC
    var toc = document.createElement('nav');
    toc.className = 'wiki-toc';
    toc.setAttribute('aria-label', 'Kernel sections');

    dev.kernelSections.forEach(function (sec) {
      var link = document.createElement('a');
      link.href = '#sec-' + sec.id;
      link.className = 'wiki-toc-link';
      link.textContent = sec.num + ' · ' + (sec.title[lang] || sec.title.en);
      link.addEventListener('click', function (ev) {
        ev.preventDefault();
        var target = document.getElementById('sec-' + sec.id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      toc.appendChild(link);
    });

    article.appendChild(toc);

    // Kernel Engineering Sections
    var sectionsWrap = document.createElement('div');
    sectionsWrap.className = 'wiki-sections';

    dev.kernelSections.forEach(function (sec) {
      var secEl = document.createElement('section');
      secEl.className = 'wiki-section';
      secEl.id = 'sec-' + sec.id;

      var sHead = document.createElement('div');
      sHead.className = 'wiki-section-head';

      var sNum = document.createElement('span');
      sNum.className = 'wiki-section-num';
      sNum.textContent = sec.num + ' //';

      var sTitle = document.createElement('h3');
      sTitle.className = 'wiki-section-title';
      sTitle.textContent = sec.title[lang] || sec.title.en;

      sHead.appendChild(sNum);
      sHead.appendChild(sTitle);

      var sLead = document.createElement('p');
      sLead.className = 'wiki-section-lead';
      sLead.textContent = sec.lead[lang] || sec.lead.en;

      var ul = document.createElement('ul');
      ul.className = 'wiki-item-list';

      sec.items.forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'wiki-item';

        var lbl = document.createElement('span');
        lbl.className = 'wiki-item-label';
        lbl.textContent = item.label[lang] || item.label.en;

        var txt = document.createElement('span');
        txt.className = 'wiki-item-text';
        txt.textContent = item.text[lang] || item.text.en;

        li.appendChild(lbl);
        li.appendChild(txt);
        ul.appendChild(li);
      });

      secEl.appendChild(sHead);
      secEl.appendChild(sLead);
      secEl.appendChild(ul);
      sectionsWrap.appendChild(secEl);
    });

    article.appendChild(sectionsWrap);

    // Git Commit Milestones Accordion
    if (Array.isArray(dev.commitTimeline) && dev.commitTimeline.length > 0) {
      var details = document.createElement('details');
      details.className = 'wiki-timeline';

      var sum = document.createElement('summary');
      var sumLabel = document.createElement('span');
      sumLabel.textContent = t(lang, 'wiki.timelineTitle') + ' (' + dev.commitTimeline.length + ')';
      var sumPlus = document.createElement('span');
      sumPlus.textContent = '+ / −';
      sum.appendChild(sumLabel);
      sum.appendChild(sumPlus);
      details.appendChild(sum);

      var tlList = document.createElement('div');
      tlList.className = 'wiki-timeline-list';

      dev.commitTimeline.forEach(function (c) {
        var row = document.createElement('div');
        row.className = 'wiki-timeline-row';

        var sha = document.createElement('span');
        sha.className = 'wiki-tl-sha';
        sha.textContent = c.sha;

        var dt = document.createElement('span');
        dt.className = 'wiki-tl-date';
        dt.textContent = c.date;

        var txt = document.createElement('span');
        txt.className = 'wiki-tl-text';
        if (c.tag) {
          var tg = document.createElement('span');
          tg.className = 'wiki-tl-tag';
          tg.textContent = c.tag;
          txt.appendChild(tg);
        }
        txt.appendChild(document.createTextNode(c.text[lang] || c.text.en));

        row.appendChild(sha);
        row.appendChild(dt);
        row.appendChild(txt);
        tlList.appendChild(row);
      });

      details.appendChild(tlList);
      article.appendChild(details);
    }

    // --- RIGHT: LineageOS-style Hardware Infobox + 360° Viewer ---
    var infobox = document.createElement('aside');
    infobox.className = 'wiki-infobox';

    renderWikiViewer(infobox, dev, lang);

    var activeModel = findGalleryModel(dev);
    var metaBox = document.createElement('div');
    metaBox.className = 'wiki-infobox-meta';

    [
      ['wiki.metaCodename', activeModel ? activeModel.codename : dev.codename],
      ['wiki.metaModels', activeModel ? activeModel.modelCode : dev.models],
      ['wiki.metaUpstream', dev.upstreamBase[lang] || dev.upstreamBase.en],
      ['wiki.metaToolchain', dev.toolchain],
      ['wiki.metaKernel', dev.kernelBase]
    ].forEach(function (pair) {
      var r = document.createElement('div');
      r.className = 'wiki-meta-row';
      var k = document.createElement('span');
      k.className = 'wiki-meta-k';
      k.textContent = t(lang, pair[0]);
      var v = document.createElement('span');
      v.className = 'wiki-meta-v';
      v.textContent = pair[1];
      r.appendChild(k);
      r.appendChild(v);
      metaBox.appendChild(r);
    });

    infobox.appendChild(metaBox);

    if (dev.excludedNote) {
      var exNote = document.createElement('p');
      exNote.className = 'wiki-excluded-note';
      exNote.textContent = dev.excludedNote[lang] || dev.excludedNote.en;
      infobox.appendChild(exNote);
    }

    var hwHead = document.createElement('div');
    hwHead.className = 'wiki-infobox-head';

    var hwTitle = document.createElement('h3');
    hwTitle.className = 'wiki-infobox-title';
    hwTitle.textContent = (dev.gallery && dev.gallery.models.length > 1 && activeModel)
      ? (t(lang, 'wiki.hwTitle') + ' · ' + activeModel.label)
      : t(lang, 'wiki.hwTitle');

    var hwCount = document.createElement('span');
    hwCount.id = 'wiki-count';
    hwCount.className = 'wiki-count';

    hwHead.appendChild(hwTitle);
    hwHead.appendChild(hwCount);

    var searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.className = 'wiki-search';
    searchInput.placeholder = t(lang, 'wiki.searchPlaceholder');
    searchInput.value = wikiSearchQuery;
    searchInput.addEventListener('input', function (ev) {
      wikiSearchQuery = ev.target.value || '';
      renderWikiInfoboxHardware(dev, currentLang, activeModel);
    });

    var hwGroups = document.createElement('div');
    hwGroups.id = 'wiki-hw-groups';
    hwGroups.className = 'wiki-hw-groups';

    infobox.appendChild(hwHead);
    infobox.appendChild(searchInput);
    infobox.appendChild(hwGroups);

    layout.appendChild(article);
    layout.appendChild(infobox);
    viewContainer.appendChild(layout);

    renderWikiInfoboxHardware(dev, lang, activeModel);
  }

  function syncHeaderForPage(pageName) {
    var pill = document.getElementById('header-nav-pill');
    if (!pill) return;
    if (pageName === 'wiki') {
      pill.setAttribute('href', '/sovr/');
      pill.setAttribute('data-i18n', 'nav.toSovrBack');
    } else if (pageName === 'sovr') {
      pill.setAttribute('href', '/');
      pill.setAttribute('data-i18n', 'nav.toHome');
    } else {
      pill.setAttribute('href', '/sovr/');
      pill.setAttribute('data-i18n', 'nav.toSovr');
    }
  }

  function syncDynamicReleaseUI(lang) {
    var badges = document.querySelectorAll('[data-release-badge]');
    badges.forEach(function (badgeEl) {
      var devId = badgeEl.getAttribute('data-release-badge');
      var rel = liveReleases[devId];
      if (!rel) return;
      var isStable = rel.isReleased && !rel.isPrerelease;
      badgeEl.classList.toggle('status-stable', isStable);
      badgeEl.classList.toggle('status-wip', !isStable);
    });

    var relLinks = document.querySelectorAll('[data-release-link]');
    relLinks.forEach(function (linkEl) {
      var devId = linkEl.getAttribute('data-release-link');
      var rel = liveReleases[devId];
      if (rel && isSafeSovrUrl(rel.releasesUrl)) {
        linkEl.setAttribute('href', rel.releasesUrl);
      }
    });

    var actionContainers = document.querySelectorAll('[data-release-actions]');
    actionContainers.forEach(function (wrap) {
      var devId = wrap.getAttribute('data-release-actions');
      if (devId === 'a50' || devId === 's10' || devId === 'tab3') return;
      var rel = liveReleases[devId];
      if (!rel || !rel.isReleased || !isSafeSovrUrl(rel.repoUrl)) return;
      var disabledEl = wrap.querySelector('.btn-disabled');
      if (disabledEl && disabledEl.parentNode === wrap) {
        wrap.removeChild(disabledEl);
      }
      if (!wrap.querySelector('[data-dynamic-repo="' + devId + '"]')) {
        var repoA = document.createElement('a');
        repoA.href = rel.repoUrl;
        repoA.target = '_blank';
        repoA.rel = 'noopener noreferrer';
        repoA.className = 'btn-sm btn-ghost';
        repoA.setAttribute('data-dynamic-repo', devId);
        repoA.textContent = t(lang, 'dev.a50.btnRepo');
        wrap.appendChild(repoA);
      }
      if (isSafeSovrUrl(rel.releasesUrl) && !wrap.querySelector('[data-dynamic-rel="' + devId + '"]')) {
        var relA = document.createElement('a');
        relA.href = rel.releasesUrl;
        relA.target = '_blank';
        relA.rel = 'noopener noreferrer';
        relA.className = 'btn-sm btn-ghost';
        relA.setAttribute('data-dynamic-rel', devId);
        relA.textContent = t(lang, 'dev.a50.btnReleases');
        wrap.appendChild(relA);
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);

    var pageName = document.body.getAttribute('data-page') || 'home';
    var pageKey = pageName === 'wiki' ? 'page.title.wiki' : (pageName === 'sovr' ? 'page.title.sovr' : 'page.title.home');
    document.title = t(lang, pageKey);

    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(lang, key);
    });

    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    ariaNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', t(lang, key));
    });

    syncDynamicReleaseUI(lang);
    renderDevlog(lang);
    renderWiki(lang);
  }

  function normalizePath(pathname) {
    if (!pathname || pathname === '/index.html') return '/';
    if (pathname === '/sovr' || pathname === '/sovr/index.html') return '/sovr/';
    if (pathname === '/sovr/wiki' || pathname === '/sovr/wiki/index.html') return '/sovr/wiki/';
    return pathname;
  }

  function getRouteDepth(normPath) {
    if (normPath === '/sovr/wiki/') return 2;
    if (normPath === '/sovr/') return 1;
    return 0;
  }

  function fetchPageData(targetPath) {
    var norm = normalizePath(targetPath);
    if (pageCache[norm]) {
      return Promise.resolve(pageCache[norm]);
    }
    return fetch(norm, { headers: { 'X-Requested-With': 'spa-reveal' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (htmlText) {
        var doc = new DOMParser().parseFromString(htmlText, 'text/html');
        var newMain = doc.querySelector('main');
        var pageName = doc.body.getAttribute('data-page') || (norm === '/sovr/wiki/' ? 'wiki' : (norm === '/sovr/' ? 'sovr' : 'home'));
        if (!newMain) throw new Error('Missing <main>');
        var data = {
          pageName: pageName,
          mainHTML: newMain.innerHTML
        };
        pageCache[norm] = data;
        return data;
      });
  }

  function resolveOpenOrigin(currentPath, triggerEl) {
    if (!triggerEl || !triggerEl.closest) return { kind: 'header', id: '', el: triggerEl };
    if (currentPath === '/') {
      var spotlight = triggerEl.closest('.sovr-spotlight');
      if (spotlight) return { kind: 'spotlight', id: '', el: spotlight };
      var hero = triggerEl.closest('.hero');
      if (hero) return { kind: 'hero', id: '', el: triggerEl };
      return { kind: 'header', id: '', el: triggerEl };
    }
    if (currentPath === '/sovr/') {
      var devCard = triggerEl.closest('.device-card');
      if (devCard) {
        var href = triggerEl.getAttribute('href') || '';
        var hashPart = href.split('#')[1] || '';
        return { kind: 'device-card', id: hashPart, el: devCard };
      }
      var sovrHero = triggerEl.closest('.sovr-hero');
      if (sovrHero) return { kind: 'sovr-hero', id: '', el: triggerEl };
    }
    return { kind: 'header', id: '', el: triggerEl };
  }

  function isElementVisibleInViewport(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return r.bottom > 40 && r.top < window.innerHeight - 40 && r.width > 0 && r.height > 0;
  }

  function resolveCloseTarget(targetPath) {
    var state = navStack[targetPath] || { sourceKind: 'header', sourceId: '' };
    if (targetPath === '/') {
      if (state.sourceKind === 'spotlight') {
        var spotlight = document.querySelector('.sovr-spotlight');
        if (isElementVisibleInViewport(spotlight)) return spotlight;
      }
      if (state.sourceKind === 'hero') {
        var heroBtn = document.querySelector('.hero a[href="/sovr/"]');
        if (isElementVisibleInViewport(heroBtn)) return heroBtn;
      }
    } else if (targetPath === '/sovr/') {
      if (state.sourceKind === 'device-card' && state.sourceId) {
        var cardLink = document.querySelector('.device-card a[href="/sovr/wiki/#' + state.sourceId + '"]');
        var devCard = cardLink && cardLink.closest ? cardLink.closest('.device-card') : null;
        if (isElementVisibleInViewport(devCard)) return devCard;
      }
      if (state.sourceKind === 'sovr-hero') {
        var wikiBtn = document.querySelector('.sovr-hero a[href="/sovr/wiki/"]');
        if (isElementVisibleInViewport(wikiBtn)) return wikiBtn;
      }
    }
    return document.getElementById('header-nav-pill');
  }

  function openForwardView(normCurrent, normTarget, fullTargetUrl, hashPart, triggerEl, pushToHistory) {
    var sourceInfo = resolveOpenOrigin(normCurrent, triggerEl);
    navStack[normCurrent] = {
      scrollY: window.scrollY || window.pageYOffset || 0,
      sourceKind: sourceInfo.kind,
      sourceId: sourceInfo.id
    };

    if (normTarget === '/sovr/wiki/') {
      wikiSearchQuery = '';
      if (hashPart) syncWikiDeviceFromHash(hashPart);
    }

    var originEl = sourceInfo.el;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var currentMain = document.querySelector('main');
    var fetchPromise = fetchPageData(normTarget);

    if (reducedMotion || !originEl || !currentMain) {
      fetchPromise
        .then(function (data) {
          if (currentMain) currentMain.innerHTML = data.mainHTML;
          document.body.setAttribute('data-page', data.pageName);
          syncHeaderForPage(data.pageName);
          if (pushToHistory) {
            history.pushState({ path: fullTargetUrl }, '', fullTargetUrl);
          }
          window.scrollTo(0, 0);
          applyLanguage(currentLang);
          isTransitioning = false;
        })
        .catch(function () {
          isTransitioning = false;
          window.location.href = fullTargetUrl;
        });
      return;
    }

    var rect = originEl.getBoundingClientRect();
    var computed = window.getComputedStyle(originEl);
    var layer = document.createElement('div');
    layer.className = 'spa-reveal-layer';
    layer.style.top = Math.max(0, rect.top) + 'px';
    layer.style.left = Math.max(0, rect.left) + 'px';
    layer.style.width = Math.max(40, rect.width) + 'px';
    layer.style.height = Math.max(30, rect.height) + 'px';
    layer.style.borderRadius = computed.borderRadius || '8px';
    document.body.appendChild(layer);

    currentMain.classList.add('is-leaving');

    layer.getBoundingClientRect();
    requestAnimationFrame(function () {
      layer.style.top = '0px';
      layer.style.left = '0px';
      layer.style.width = '100vw';
      layer.style.height = '100vh';
      layer.style.borderRadius = '0px';
    });

    var animTimer = new Promise(function (resolve) {
      setTimeout(resolve, 330);
    });

    Promise.all([fetchPromise, animTimer])
      .then(function (results) {
        var data = results[0];
        currentMain.classList.remove('is-leaving');
        currentMain.classList.add('is-entering');
        currentMain.innerHTML = data.mainHTML;

        document.body.setAttribute('data-page', data.pageName);
        syncHeaderForPage(data.pageName);

        if (pushToHistory) {
          history.pushState({ path: fullTargetUrl }, '', fullTargetUrl);
        }

        window.scrollTo(0, 0);
        applyLanguage(currentLang);

        requestAnimationFrame(function () {
          currentMain.classList.remove('is-entering');
          layer.style.opacity = '0';
          setTimeout(function () {
            if (layer.parentNode) layer.parentNode.removeChild(layer);
            isTransitioning = false;
          }, 210);
        });
      })
      .catch(function () {
        if (layer.parentNode) layer.parentNode.removeChild(layer);
        currentMain.classList.remove('is-leaving');
        isTransitioning = false;
        window.location.href = fullTargetUrl;
      });
  }

  function closeBackView(normTarget, fullTargetUrl, pushToHistory) {
    var saved = navStack[normTarget] || { scrollY: 0, sourceKind: 'header', sourceId: '' };
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var currentMain = document.querySelector('main');
    var fetchPromise = fetchPageData(normTarget);

    if (reducedMotion || !currentMain) {
      fetchPromise
        .then(function (data) {
          if (currentMain) currentMain.innerHTML = data.mainHTML;
          document.body.setAttribute('data-page', data.pageName);
          syncHeaderForPage(data.pageName);
          if (pushToHistory) {
            history.pushState({ path: fullTargetUrl }, '', fullTargetUrl);
          }
          window.scrollTo(0, saved.scrollY || 0);
          applyLanguage(currentLang);
          isTransitioning = false;
        })
        .catch(function () {
          isTransitioning = false;
          window.location.href = fullTargetUrl;
        });
      return;
    }

    var layer = document.createElement('div');
    layer.className = 'spa-reveal-layer';
    layer.style.transition = 'none';
    layer.style.top = '0px';
    layer.style.left = '0px';
    layer.style.width = '100vw';
    layer.style.height = '100vh';
    layer.style.borderRadius = '0px';
    layer.style.opacity = '1';
    document.body.appendChild(layer);

    fetchPromise
      .then(function (data) {
        currentMain.innerHTML = data.mainHTML;
        document.body.setAttribute('data-page', data.pageName);
        syncHeaderForPage(data.pageName);

        if (pushToHistory) {
          history.pushState({ path: fullTargetUrl }, '', fullTargetUrl);
        }

        applyLanguage(currentLang);

        var htmlEl = document.documentElement;
        var prevScrollBehavior = htmlEl.style.scrollBehavior;
        htmlEl.style.scrollBehavior = 'auto';
        window.scrollTo(0, saved.scrollY || 0);
        htmlEl.style.scrollBehavior = prevScrollBehavior;

        currentMain.classList.add('is-restoring');

        var targetEl = resolveCloseTarget(normTarget);
        var targetRect = targetEl
          ? targetEl.getBoundingClientRect()
          : { top: 16, left: window.innerWidth / 2 - 40, width: 80, height: 30 };
        var targetRadius = targetEl ? (window.getComputedStyle(targetEl).borderRadius || '8px') : '8px';

        layer.style.transition = '';
        layer.getBoundingClientRect();

        requestAnimationFrame(function () {
          currentMain.classList.remove('is-restoring');
          layer.style.top = Math.max(0, targetRect.top) + 'px';
          layer.style.left = Math.max(0, targetRect.left) + 'px';
          layer.style.width = Math.max(40, targetRect.width) + 'px';
          layer.style.height = Math.max(28, targetRect.height) + 'px';
          layer.style.borderRadius = targetRadius;

          setTimeout(function () {
            layer.style.opacity = '0';
          }, 210);

          setTimeout(function () {
            if (layer.parentNode) layer.parentNode.removeChild(layer);
            isTransitioning = false;
          }, 360);
        });
      })
      .catch(function () {
        if (layer.parentNode) layer.parentNode.removeChild(layer);
        currentMain.classList.remove('is-restoring');
        isTransitioning = false;
        window.location.href = fullTargetUrl;
      });
  }

  function navigateDynamic(rawTargetHref, triggerEl, pushToHistory) {
    var parts = (rawTargetHref || '/').split('#');
    var normTarget = normalizePath(parts[0] || '/');
    var hashPart = parts[1] ? '#' + parts[1] : '';
    var fullTargetUrl = normTarget + hashPart;
    var normCurrent = normalizePath(window.location.pathname);

    if (normTarget === normCurrent) {
      if (normTarget === '/sovr/wiki/' && hashPart) {
        syncWikiDeviceFromHash(hashPart);
        renderWiki(currentLang);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (isTransitioning) return;
    isTransitioning = true;

    if (getRouteDepth(normTarget) < getRouteDepth(normCurrent)) {
      closeBackView(normTarget, fullTargetUrl, pushToHistory);
    } else {
      openForwardView(normCurrent, normTarget, fullTargetUrl, hashPart, triggerEl, pushToHistory);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var initPath = normalizePath(window.location.pathname);
    var initMain = document.querySelector('main');
    if (initMain) {
      pageCache[initPath] = {
        pageName: document.body.getAttribute('data-page') || 'home',
        mainHTML: initMain.innerHTML
      };
    }

    if (initPath === '/sovr/wiki/') {
      syncWikiDeviceFromHash(window.location.hash);
    }

    var initialTheme = getSavedTheme() || detectSystemTheme();
    applyTheme(initialTheme);

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme') || 'light';
        var next = current === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem('rui-theme', next);
        } catch (e) {}
        applyTheme(next);
      });
    }

    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onMediaChange = function (ev) {
        if (!getSavedTheme()) {
          applyTheme(ev.matches ? 'dark' : 'light');
        }
      };
      if (mq.addEventListener) {
        mq.addEventListener('change', onMediaChange);
      } else if (mq.addListener) {
        mq.addListener(onMediaChange);
      }
    }

    try {
      localStorage.removeItem('rui-lang');
    } catch (e) {}

    var initialLang = detectSystemLang();
    syncHeaderForPage(document.body.getAttribute('data-page') || 'home');
    applyLanguage(initialLang);
    fetchLiveReleases();

    window.addEventListener('languagechange', function () {
      applyLanguage(detectSystemLang());
    });

    document.addEventListener('click', function (ev) {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) {
        return;
      }
      var link = ev.target && ev.target.closest ? ev.target.closest('a[data-spa-link]') : null;
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href) return;

      ev.preventDefault();
      navigateDynamic(href, link, true);
    });

    window.addEventListener('popstate', function () {
      var target = normalizePath(window.location.pathname) + (window.location.hash || '');
      var pill = document.getElementById('header-nav-pill');
      navigateDynamic(target, pill, false);
    });
  });
})();
