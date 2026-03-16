/* ====================================================
   PORTFOLIO LABBE LUCA — SCRIPT PRINCIPAL
   ==================================================== */

// ====== FOND DYNAMIQUE — LUMIÈRE AU SCROLL ======
(function initDynamicBackground() {
  let ticking = false;
  let lastScrollY = 0;
  let scrollDirection = 0;

  function updateDynamicLights() {
    const scrollPercent = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
    const background = document.querySelector('.dynamic-background');
    if (!background) return;

    const currentScrollY = window.pageYOffset;
    scrollDirection = currentScrollY > lastScrollY ? 1 : -1;
    lastScrollY = currentScrollY;

    const x1 = 10 + (scrollPercent * 70) + Math.sin(scrollPercent * Math.PI * 3) * 5;
    const y1 = 20 + (scrollPercent * 60) + Math.cos(scrollPercent * Math.PI * 2) * 3;

    const x2 = 90 - (scrollPercent * 60) + Math.sin(scrollPercent * Math.PI * 4) * 8;
    const y2 = 80 - (scrollPercent * 50) + Math.sin(scrollPercent * Math.PI * 2) * 15;

    const x3 = 50 + Math.sin(scrollPercent * Math.PI * 1.5) * 30;
    const y3 = 30 + Math.cos(scrollPercent * Math.PI * 1.8) * 40;

    const clamp = (v) => Math.max(0, Math.min(100, v));
    background.style.setProperty('--x1', clamp(x1) + '%');
    background.style.setProperty('--y1', clamp(y1) + '%');
    background.style.setProperty('--x2', clamp(x2) + '%');
    background.style.setProperty('--y2', clamp(y2) + '%');
    background.style.setProperty('--x3', clamp(x3) + '%');
    background.style.setProperty('--y3', clamp(y3) + '%');

    const rotation = scrollPercent * 180 + (scrollDirection * 2);
    const brightness = 1 + scrollPercent * 0.15 + Math.sin(scrollPercent * Math.PI * 6) * 0.05;
    const saturation = 1 + scrollPercent * 0.1;

    background.style.filter = `hue-rotate(${rotation * 0.3}deg) brightness(${brightness}) saturate(${saturation})`;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateDynamicLights();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  updateDynamicLights();
})();


// ====== CURSEUR CUSTOM ======
(function initCursor() {
  const cursor = document.querySelector('.cursor-dot');
  if (!cursor) return;

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
})();


// ====== NAVIGATION — BURGER MENU ======
document.addEventListener('DOMContentLoaded', () => {
  const burgerInput = document.getElementById('burger-toggle');
  const overlay = document.querySelector('.nav__overlay');
  const menuLinks = document.querySelectorAll('.nav__menu a');

  const closeMenu = () => { if (burgerInput) burgerInput.checked = false; };

  overlay?.addEventListener('click', closeMenu);
  menuLinks.forEach(a => a.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
});


// ====== SMOOTH SCROLL — NAVIGATION ======
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});


// ====== REVEAL AU SCROLL — INTERSECTION OBSERVER ======
document.addEventListener('DOMContentLoaded', () => {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });
});


// ====== STICKY SECTION — CONTENT BLOCKS ======
document.addEventListener('DOMContentLoaded', () => {
  const contentObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -80px 0px'
  });

  document.querySelectorAll('.content-block').forEach(block => {
    contentObserver.observe(block);
  });
});


// ====== SAE MODALS — DÉTAILS DES PROJETS DE COURS ======
document.addEventListener('DOMContentLoaded', () => {
  const saeData = {
    sae101: {
      title: 'SAE 1.01 — Hygiène Numérique & Cybersécurité',
      context: 'Projet de première année visant à sensibiliser la communauté à l\'hygiène numérique et à la cybersécurité à travers la création de supports pédagogiques.',
      work: 'Création de contenus éducatifs (infographies, vidéos, guides), identification des bonnes pratiques de sécurité numérique, réalisation de présentations pour différents publics.',
      role: 'Concepteur des supports visuels et référent sur les recommandations ANSSI/bonnes pratiques utilisateurs.',
      challenge: 'Traduire des notions techniques de cybersécurité en messages compréhensibles et actionnables pour un public non expert.',
      impact: 'Support réutilisé en présentation, avec retours positifs sur la clarté et la pédagogie.',
      technologies: ['Canva', 'OBS', 'PowerPoint', 'Adobe Suite'],
      competencies: 'Sensibilisation, Communication, Sécurité de l\'information',
      acquired: 'Connaissance des principes de cybersécurité, capacité à vulgariser des concepts techniques, création de contenu pédagogique',
      result: 'Suite de supports pédagogiques utilisable en formation scolaire et professionnelle',
      observation: {
        objective: 'Comprendre les risques cyber courants (mots de passe faibles, phishing, mauvaises pratiques) et concevoir un message de prévention efficace.',
        contextualisation: 'Mon objectif était de produire une ressource concrète pour sensibiliser une audience étudiante à des réflexes simples mais essentiels.',
        tracePresentation: 'Trace principale: kit de sensibilisation (slides, visuels, mini-guide) avec cas d\'usage réels.',
        competencyWorked: 'Compétence travaillée: Communiquer avec clarté sur un sujet technique de cybersécurité.',
        traceLink: 'La trace montre ma capacité à transformer des exigences de sécurité en recommandations opérationnelles compréhensibles.'
      },
      autoEvaluation: {
        knowledge: 'Cours de cybersécurité de base, référentiels ANSSI, méthodes de vulgarisation et techniques de communication visuelle.',
        learning: [
          'J\'ai appris à hiérarchiser les messages: alerter sans noyer le public sous trop de détails techniques.',
          'J\'ai développé la compétence de traduction technique vers un langage métier et utilisateur.',
          'L\'aspect le plus formateur a été l\'équilibre entre exactitude technique et impact pédagogique.'
        ],
        difficulties: {
          encountered: 'Difficulté principale: éviter un contenu trop théorique et trop dense.',
          solutions: 'J\'ai découpé le contenu en scénarios concrets (attaque, conséquence, bonne pratique) et ajouté des exemples visuels.',
          feeling: 'J\'ai apprécié le côté utile et concret; j\'ai moins apprécié les itérations longues sur la forme des supports.',
          situationAnalysis: 'Le projet a bien progressé après une phase de simplification du message et de tests sur un petit public.',
          theory: 'Les principes de gestion du risque et de sensibilisation comportementale m\'ont aidé à structurer les recommandations.'
        },
        perspectives: [
          'Réutiliser ces compétences en campagne interne de sensibilisation en entreprise.',
          'J\'aurais pu intégrer davantage de démonstrations interactives pour renforcer l\'engagement.',
          'Une autre approche possible: atelier pratique avec simulation de phishing.',
          'À l\'avenir, je commencerai par un diagnostic du public pour adapter encore mieux le niveau technique.'
        ]
      },
      actionPlan: [
        'Créer une version courte (5 minutes) et une version longue (20 minutes) des supports.',
        'Ajouter un quiz d\'évaluation avant/après sensibilisation.',
        'Mettre en place un suivi des bonnes pratiques dans le temps.',
        'Documenter une checklist cybersécurité prête à diffuser.'
      ]
    },
    sae102: {
      title: 'SAE 1.02 — Réseau Local Sécurisé',
      context: 'Projet de conception et de simulation d\'un réseau local sécurisé avec segmentation VLAN et politiques de sécurité.',
      work: 'Conception d\'architecture réseau, implémentation de VLANs, configuration du routage inter-VLAN, simulation sur Cisco Packet Tracer.',
      role: 'Chef de configuration réseau: découpage VLAN, plan d\'adressage, validation du routage .',
      challenge: 'Garantir l\'isolement des flux sensibles tout en conservant la connectivité des services internes.',
      impact: 'Architecture validée en simulation avec segmentation complète et filtrage conforme au cahier des charges.',
      technologies: ['Cisco Packet Tracer', 'VLANs', 'Routage statique/dynamique'],
      competencies: 'Architecture réseau, Sécurité réseau, Routage, Configuration d\'équipements',
      acquired: 'Maîtrise de la segmentation réseau, compréhension des politiques de sécurité, pratique de Cisco Packet Tracer',
      result: 'Réseau LAN simulé sécurisé avec documentation complète',
      observation: {
        objective: 'Concevoir un LAN segmenté et sécurisé en appliquant le principe du moindre privilège.',
        contextualisation: 'Je devais produire une architecture claire avec séparation des flux utilisateurs, administration et services.',
        tracePresentation: 'Trace: topologie Packet Tracer, plan d\'adressage, table VLAN,',
        competencyWorked: 'Compétence travaillée: Déployer et sécuriser une infrastructure réseau locale.',
        traceLink: 'La configuration VLAN prouve la maîtrise des mécanismes de segmentation.'
      },
      autoEvaluation: {
        knowledge: 'Adressage IPv4, switching, routage inter-VLAN, méthodologie de tests de connectivité.',
        learning: [
          'J\'ai appris à relier besoin métier et règle technique de sécurité.',
          'J\'ai renforcé mes compétences de diagnostic avec ping/traceroute/show commands.',
          'Le plus formateur a été la validation progressive: d\'abord la connectivité,'
        ],
        difficulties: {
          encountered: 'Comprendre a l\'aide de  plusiseurs outils pourquoi les flux étaient bloqués malgré une configuration apparemment correcte.',
          solutions: 'En vérifiant les connectique a fur et a mesure tout le long du projet, j\'ai pu identifier les erreurs de configuration (mauvais VLAN, oubli de route,).',
          feeling: 'Très motivant car proche de cas réels; plus stressant lors des pannes de routage liées à de petits détails.',
          situationAnalysis: 'Le projet a réussi grâce à une méthode itérative: config, test, correction, re-test.',
          theory: 'Les principes de segmentation et de routage expliquent les choix d\'architecture et les problèmes rencontrés.'
        },
        perspectives: [
          'Compétences réutilisables en exploitation réseau, SOC ou pré-audit d\'architecture.',
          'J\'aurais pu intégrer des règles plus granulaires par service (DNS, HTTP, SSH).',
          'Approche alternative: architecture avec firewall dédié en plus des ACL routeur.',
          'À l\'avenir, j\'ajouterai une matrice de flux dès le début du projet.'
        ]
      },
      actionPlan: [
        'Rédiger un guide de dépannage orienté symptômes.',
        'Étendre la topologie à un scénario multi-sites.',
        'Ajouter supervision SNMP/syslog pour la traçabilité.'
      ]
    },
    sae103: {
      title: 'SAE 1.03 — Mesures Physiques & Câbles Coaxiaux',
      context: 'Projet expérimental d\'analyse des caractéristiques physiques et électriques des câbles coaxiaux utilisés en télécommunications.',
      work: 'Réalisation de mesures (impédance, atténuation, ROS), analyse des résultats, comparaison avec standards, rédaction de rapport technique.',
      technologies: ['Oscilloscope', 'Analyseur de spectre', 'Appareils de mesure électrique'],
      competencies: 'Mesures et instrumentation, Analyse électrique, Télécommunications, Rapport technique',
      acquired: 'Connaissance des caractéristiques de câbles, pratique des appareils de mesure, analyse de données expérimentales',
      result: 'Rapport de mesure avec analyse complète et recommandations',
      observation: {
        objective: 'Mesurer et interpréter les performances réelles d\'un média de transmission.',
        contextualisation: 'Objectif personnel: faire le lien entre théorie des lignes de transmission et résultats mesurés en labo.',
        tracePresentation: 'Trace: tableau de mesures, courbes d\'atténuation/ROS et compte-rendu de protocole expérimental.',
        competencyWorked: 'Compétence travaillée: Réaliser des mesures fiables et les exploiter dans une analyse technique.',
        traceLink: 'La qualité de la traçabilité expérimentale démontre ma rigueur méthodologique.'
      },
      autoEvaluation: {
        knowledge: 'Adaptation d\'impédance, propagation du signal, incertitudes de mesure, lecture critique de datasheets.',
        learning: [
          'J\'ai appris à différencier erreur de manipulation et phénomène physique réel.',
          'J\'ai développé une meilleure maîtrise des instruments et du protocole de mesure.',
          'Le plus formateur a été la confrontation théorie/réalité sur les pertes et réflexions.'
        ],
        difficulties: {
          encountered: 'Variations de mesure liées au montage et à l\'étalonnage initial.',
          solutions: 'Reprise des calibrations, répétition des mesures et calcul de moyennes pour fiabiliser les résultats.',
          feeling: 'Projet exigeant mais très instructif; satisfaction à obtenir des résultats cohérents.',
          situationAnalysis: 'La fiabilité des conclusions dépendait surtout de la discipline expérimentale.',
          theory: 'La théorie des lignes et des coefficients de réflexion explique les écarts observés.'
        },
        perspectives: [
          'Réutilisation en diagnostic physique de liaisons réseau/radio.',
          'J\'aurais pu mieux documenter les incertitudes et la marge d\'erreur.',
          'Approche alternative: comparaison avec d\'autres médias (paire torsadée, fibre).',
          'À l\'avenir, je préparerai une grille d\'acquisition normalisée avant les mesures.'
        ]
      },
      actionPlan: [
        'Formaliser un protocole de mesures reproductible.',
        'Ajouter une section d\'analyse d\'incertitude dans chaque rapport.',
        'Créer une bibliothèque de cas mesurés de référence.',
        'Relier systématiquement résultats physiques et impacts réseau.'
      ]
    },
    sae104: {
      title: 'SAE 1.04 — Déploiement Réseau & Portfolio Web',
      context: 'Double projet : déploiement d\'une infrastructure réseau pour le Printemps de Bourges + création d\'un portfolio web personnel.',
      work: 'Installation et configuration d\'équipements réseau sur site, optimisation de la couverture, déploiement de services. Création du portfolio en HTML/CSS/JavaScript avec effets dynamiques.',
      role: 'Intervenant terrain pour le déploiement et développeur front-end pour la partie portfolio.',
      challenge: 'Assurer une mise en service rapide sur site tout en livrant une vitrine web stable et responsive.',
      impact: 'Infrastructure opérationnelle pendant l\'événement et portfolio publiable avec navigation fluide.',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      competencies: 'Déploiement réseau, Développement web, Gestion de projet, Communication',
      acquired: 'Expérience en déploiement sur site, développement web créatif, compétences en autonomie',
      result: 'Infrastructure réseau déployée + portfolio web fonctionnel et esthétique',
      observation: {
        objective: 'Savoir livrer dans un contexte réel: terrain réseau + valorisation des compétences via un support web personnel.',
        contextualisation: 'Je devais gérer simultanément des contraintes opérationnelles et de communication professionnelle.',
        tracePresentation: 'Trace: checklists de déploiement, retours de tests réseau, version fonctionnelle du portfolio.',
        competencyWorked: 'Compétence travaillée: Piloter un projet technique de bout en bout et communiquer le résultat.',
        traceLink: 'Le couplage terrain + développement web démontre polyvalence et autonomie.'
      },
      autoEvaluation: {
        knowledge: 'Méthodes de déploiement réseau, gestion des incidents, intégration front-end, responsive design.',
        learning: [
          'J\'ai appris à prioriser les tâches critiques en environnement contraint.',
          'J\'ai renforcé mes compétences d\'organisation et de gestion du temps.',
          'Le plus formateur a été la pression de livraison dans des délais courts.'
        ],
        difficulties: {
          encountered: 'Arbitrage entre perfection visuelle du site et stabilité globale du projet.',
          solutions: 'Découpage en lots: d\'abord fonctionnalités essentielles, puis améliorations visuelles.',
          feeling: 'Projet stimulant et concret; fatigue liée au volume de travail global.',
          situationAnalysis: 'La réussite a reposé sur la priorisation et la documentation des décisions.',
          theory: 'Les principes de gestion de projet agile et de service minimum viable ont orienté mes choix.'
        },
        perspectives: [
          'Compétences réutilisables en alternance sur des missions hybrides réseau/web.',
          'J\'aurais pu anticiper davantage la phase de tests croisés navigateurs.',
          'Approche alternative: séparation stricte en deux sous-projets avec jalons indépendants.',
          'À l\'avenir, j\'appliquerai un rétroplanning plus fin avec marge de sécurité.'
        ]
      },
      actionPlan: [
        'Créer des checklists de mise en production réseau et web.',
        'Automatiser les tests de base du portfolio (responsive/performance).',
        'Mettre à jour le portfolio après chaque SAE avec une trame standard.',
        'Constituer un journal de bord pour capitaliser les retours terrain.'
      ]
    },
    sae105: {
      title: 'SAE 1.05 — Navigateur Interactif en Python',
      context: 'Projet de développement d\'une application Python pour naviguer et visualiser des données structurées de manière interactive.',
      work: 'Conception d\'interface utilisateur, programmation en Python, implémentation des contrôles de navigation, gestion des données, tests et débogage.',
      technologies: ['Python', 'Tkinter/PyQt', 'Données structurées'],
      competencies: 'Programmation Python, Interface utilisateur, Gestion des données, Debugging',
      acquired: 'Maîtrise de Python pour applications graphiques, conception d\'interfaces, gestion d\'état',
      result: 'Navigateur interactif fonctionnel avec interface utilisateur intuitive',
      observation: {
        objective: 'Développer une application robuste capable d\'afficher et manipuler des données structurées.',
        contextualisation: 'Mon objectif était de progresser en logique applicative et en expérience utilisateur.',
        tracePresentation: 'Trace: architecture du code, captures de l\'interface, scénarios de tests.',
        competencyWorked: 'Compétence travaillée: Concevoir, coder et déboguer une application logicielle.',
        traceLink: 'Les fonctions de navigation et la gestion d\'état prouvent l\'acquisition des bases du développement logiciel.'
      },
      autoEvaluation: {
        knowledge: 'Python orienté objet, gestion d\'événements UI, structures de données, stratégie de tests.',
        learning: [
          'J\'ai appris à structurer un code plus maintenable en modules.',
          'J\'ai développé des réflexes de debugging méthodique.',
          'Le plus formateur a été la gestion des cas limites utilisateurs.'
        ],
        difficulties: {
          encountered: 'Bugs de synchronisation entre interface et données internes.',
          solutions: 'Ajout de journaux de debug, séparation logique métier/interface, tests unitaires ciblés.',
          feeling: 'Très enrichissant techniquement; parfois frustrant lors de bugs difficiles à reproduire.',
          situationAnalysis: 'L\'analyse des flux de données a permis d\'identifier rapidement les états incohérents.',
          theory: 'Les principes MVC et la programmation orientée événements expliquent la structure retenue.'
        },
        perspectives: [
          'Réutilisable pour des outils internes de supervision ou d\'analyse cyber.',
          'J\'aurais pu versionner plus finement les itérations UI.',
          'Approche alternative: interface web (Flask) plutôt que desktop.',
          'À l\'avenir, je définirai les tests dès la phase de conception.'
        ]
      },
      actionPlan: [
        'Mettre en place un socle de tests automatisés.',
        'Documenter l\'architecture du projet en diagrammes simples.',
        'Ajouter la gestion des erreurs utilisateurs avec messages explicites.',
        'Préparer une version orientée API/web pour la suite.'
      ]
    },
    sae201: {
      title: 'SAE 2.01 — Certification CCNA 1',
      context: 'Préparation et obtention de la certification Cisco CCNA 1 (Introduction to Networks), validation des fondamentaux réseaux.',
      work: 'Apprentissage des concepts CCNA 1, pratique sur simulateur Cisco Packet Tracer, réalisation des labs, passage de l\'examen de certification.',
      role: 'Travail en autonomie sur les labs et auto-évaluation continue avant passage de la certification.',
      challenge: 'Consolider rapidement les fondamentaux OSI/TCP-IP et la logique de configuration Cisco.',
      impact: 'Certification loupé et montée en niveau technique immédiatement exploitable en projet.',
      technologies: ['Cisco CCNA 1', 'Packet Tracer', 'NetLab'],
      competencies: 'Réseaux informatiques, Protocoles OSI, TCP/IP, Fondamentaux Cisco',
      acquired: 'Certification CCNA 1 officielle, compréhension approfondie des réseaux, crédibilité professionnelle',
      result: 'Certification Cisco CCNA 1 loupé avec succes',
      observation: {
        objective: 'Valider un socle réseau solide et opérationnel via une certification reconnue.',
        contextualisation: 'Je voulais sécuriser mes bases techniques avant d\'aborder des sujets cyber plus avancés.',
        tracePresentation: 'Trace: progression labs, résultats de quiz, certification loupé.',
        competencyWorked: 'Compétence travaillée: Maîtriser les fondamentaux réseau et la logique Cisco IOS.',
        traceLink: 'La réussite des labs puis de l\'examen atteste la montée en compétence structurée.'
      },
      autoEvaluation: {
        knowledge: 'Modèle OSI, IPv4/IPv6, switching, routage de base, diagnostics Cisco.',
        learning: [
          'J\'ai appris à raisonner de manière systémique sur une topologie.',
          'J\'ai gagné en rigueur sur la syntaxe IOS et les vérifications post-config.',
          'Le plus formateur a été la pratique régulière des labs chronométrés.'
        ],
        difficulties: {
          encountered: 'Charge de notions importante sur une période courte.',
          solutions: 'Planification hebdomadaire, répétition des labs types, fiches de synthèse personnelles.',
          feeling: 'Motivant grâce à l\'objectif certification; stressant à l\'approche de l\'examen.',
          situationAnalysis: 'La progression a été nette après l\'instauration d\'une routine de pratique quotidienne.',
          theory: 'L\'approche en couches et la méthodologie de troubleshooting ont servi de cadre permanent.'
        },
        perspectives: [
          'Réutilisable en exploitation réseau, NOC, support technique et pré-audit.',
          'J\'aurais pu pratiquer davantage les scénarios IPv6.',
          'Approche alternative: alternance théorie/lab en binôme pour accélérer l\'apprentissage.',
          'À l\'avenir, je maintiendrai une pratique continue pour consolider les acquis.'
        ]
      },
      actionPlan: [
        'Conserver un entraînement Packet Tracer hebdomadaire.',
        'Capitaliser une base de commandes Cisco commentées.',
        'Passer à des labs orientés sécurité réseau.',
        'Préparer la transition vers CCNA 2/3 avec objectifs mensuels.'
      ]
    },
    sae202: {
      title: 'SAE 2.02 — Analyse Spectrale & Électronique',
      context: 'Projet d\'analyse spectrale appliquée aux télécommunications, étude de circuits électroniques et de leurs caractéristiques fréquentielles.',
      work: 'Analyse de signaux, génération de spectres, mesure de fréquences, étude de filtres électroniques, simulation et validation expérimentale.',
      technologies: ['Analyseur de spectre', 'MATLAB/Scilab', 'Oscilloscope', 'Circuits électroniques'],
      competencies: 'Traitement de signal, Électronique, Télécommunications, Analyse spectrale',
      acquired: 'Maîtrise de l\'analyse spectrale, compréhension des circuits électroniques, pratique des outils de mesure',
      result: 'Rapport d\'analyse spectrale détaillé avec conclusions et recommandations',
      observation: {
        objective: 'Comprendre le comportement fréquentiel des signaux et des filtres en contexte télécom.',
        contextualisation: 'Je cherchais à relier l\'analyse mathématique à des mesures concrètes en laboratoire.',
        tracePresentation: 'Trace: spectres comparés simulation/mesure, interprétation des écarts, rapport final.',
        competencyWorked: 'Compétence travaillée: Analyser un signal et justifier techniquement ses caractéristiques.',
        traceLink: 'Les graphes commentés démontrent ma capacité à interpréter les phénomènes fréquentiels.'
      },
      autoEvaluation: {
        knowledge: 'Transformée de Fourier, filtrage, bande passante, instrumentation électronique.',
        learning: [
          'J\'ai appris à lire un spectre de manière plus critique.',
          'J\'ai développé des compétences de corrélation simulation/mesure.',
          'Le plus formateur a été la justification des anomalies observées.'
        ],
        difficulties: {
          encountered: 'Interprétation initiale difficile des harmoniques parasites.',
          solutions: 'Reprise des paramètres d\'acquisition et comparaison avec cas théoriques simplifiés.',
          feeling: 'Sujet dense mais passionnant; progression visible après plusieurs itérations.',
          situationAnalysis: 'La compréhension a progressé en combinant calcul théorique et vérification instrumentale.',
          theory: 'Les notions de filtrage linéaire et de réponse fréquentielle expliquent les résultats.'
        },
        perspectives: [
          'Compétences utiles pour radiofréquences, IoT et diagnostic de perturbations.',
          'J\'aurais pu mieux formaliser la chaîne d\'incertitude de mesure.',
          'Approche alternative: automatisation de l\'analyse avec scripts Python/NumPy.',
          'À l\'avenir, je préparerai une base de signaux de référence pour accélérer l\'interprétation.'
        ]
      },
      actionPlan: [
        'Créer des scripts de post-traitement des données de mesure.',
        'Construire une fiche méthode spectrale standard.',
        'Comparer systématiquement plusieurs réglages d\'acquisition.',
        'Relier l\'analyse spectrale à des cas cyber (détection d\'anomalies radio).' 
      ]
    },
    sae203: {
      title: 'SAE 2.03 — Base de Données (Les Échecs)',
      context: 'Conception, modélisation et déploiement dune base de données relationnelle axée sur la théorie des échecs. Le système centralise les variantes douvertures, les réponses optimales associées, et intègre une bibliothèque de parties de référence disputées par des maîtres internationaux.',
      work: 'Conception du modèle E/A, implémentation en SQL, développement de requêtes complexes, création d\'une interface d\'interrogation.',
      technologies: ['SQL', 'PostgreSQL/MySQL', 'Modélisation BDD', 'Python/PHP'],
      competencies: 'Modélisation BDD, SQL avancé, Gestion de données, Interface utilisateur',
      acquired: 'Maîtrise de la conception BDD, requêtes SQL complexes, normalisation, intégrité des données',
      result: 'Base de données fonctionnelle avec interface de requêtes et documentation',
      observation: {
        objective: 'Concevoir une base relationnelle cohérente, performante et exploitable via requêtes métier.',
        contextualisation: 'Objectif: structurer un domaine riche (ouvertures d\'échecs) tout en garantissant l\'intégrité des données.',
        tracePresentation: 'Trace: MCD/MLD, scripts SQL, jeux de données de test, captures de requêtes.',
        competencyWorked: 'Compétence travaillée: Modéliser, implémenter et interroger une base relationnelle.',
        traceLink: 'La normalisation et les contraintes montrent ma capacité à produire un schéma robuste.'
      },
      autoEvaluation: {
        knowledge: 'Modélisation relationnelle, normalisation, indexation, SQL avancé (jointures, agrégations, sous-requêtes).',
        learning: [
          'J\'ai appris à transformer un besoin métier en structure de tables cohérente.',
          'J\'ai renforcé mes compétences de requêtage et d\'optimisation de base.',
          'Le plus formateur a été la gestion des contraintes d\'intégrité sur un jeu de données riche.'
        ],
        difficulties: {
          encountered: 'Choix de modélisation difficiles pour éviter redondance et complexité excessive.',
          solutions: 'Itérations MCD/MLD, relecture collective et tests de cas limites.',
          feeling: 'Très intéressant intellectuellement; parfois long lors des corrections de schéma.',
          situationAnalysis: 'Le schéma final est devenu plus stable après simplification des relations critiques.',
          theory: 'Les formes normales et l\'algèbre relationnelle ont guidé les décisions de conception.'
        },
        perspectives: [
          'Réutilisable pour SI, logs sécurité, gestion d\'inventaire et SOC.',
          'J\'aurais pu anticiper plus tôt les besoins de performance.',
          'Approche alternative: base orientée graphe pour certaines analyses de parties.',
          'À l\'avenir, je définirai des jeux de tests SQL dès la phase de modélisation.'
        ]
      },
      actionPlan: [
        'Ajouter un plan de tests SQL automatisés.',
        'Mesurer les performances des requêtes clés.',
        'Documenter les règles de nommage et de versionning du schéma.',
        'Prévoir une passerelle API pour exploitation applicative.'
      ]
    },
    sae204: {
      title: 'SAE 2.04 — Architecture Réseau Avancée (Basket)',
      context: 'Projet de conception d\'une architecture réseau complexe pour la gestion intégrée de plusieurs clubs de basket avec segmentation et services.',
      work: 'Analyse des besoins, conception d\'architecture multi-sites, implémentation de VLANs, routage avancé, services réseau (DHCP, DNS), sécurité.',
      technologies: ['Cisco Packet Tracer', 'VLANs', 'Routage dynamique', 'DHCP', 'DNS', 'ACL'],
      competencies: 'Architecture réseau avancée, Routage dynamique, Services réseau, Sécurité, Scalabilité',
      acquired: 'Conception d\'architectures complexes, gestion de multiples sites, services réseau intégrés',
      result: 'Architecture réseau complète documentée et simulée',
      observation: {
        objective: 'Concevoir une architecture multi-sites scalable, résiliente et sécurisée.',
        contextualisation: 'Le contexte imposait de relier plusieurs entités avec services communs et politiques homogènes.',
        tracePresentation: 'Trace: topologie globale, plan d\'adressage, protocole de routage, services et tests.',
        competencyWorked: 'Compétence travaillée: Concevoir une architecture réseau avancée répondant à un besoin réel.',
        traceLink: 'La cohérence inter-sites et la continuité de service démontrent une vision architecturelle solide.'
      },
      autoEvaluation: {
        knowledge: 'Conception hiérarchique réseau, routage dynamique, services DHCP/DNS, principes de redondance.',
        learning: [
          'J\'ai appris à penser l\'architecture en termes de croissance et d\'exploitation.',
          'J\'ai développé une meilleure maîtrise de l\'intégration services + sécurité.',
          'Le plus formateur a été la gestion des dépendances entre couches réseau.'
        ],
        difficulties: {
          encountered: 'Complexité de la convergence de routage et cohérence des services inter-sites.',
          solutions: 'Modélisation par étapes, validation par domaine fonctionnel et plan de tests systématique.',
          feeling: 'Projet exigeant mais valorisant car très proche d\'un cas d\'entreprise.',
          situationAnalysis: 'La progression a été régulière grâce à une architecture modulaire.',
          theory: 'Les principes de segmentation, convergence et haute disponibilité ont structuré le design.'
        },
        perspectives: [
          'Compétences directement réutilisables en ingénierie réseau et cybersécurité.',
          'J\'aurais pu intégrer un PCA/PRA plus détaillé.',
          'Approche alternative: SDN pour simplifier la gestion multi-sites.',
          'À l\'avenir, je formaliserai davantage les exigences non fonctionnelles dès le cadrage.'
        ]
      },
      actionPlan: [
        'Ajouter des scénarios de panne et de bascule.',
        'Intégrer supervision centralisée et corrélation d\'événements.',
        'Documenter un guide d\'exploitation multi-sites.',
        'Étendre la sécurité avec VPN site-à-site et journalisation.'
      ]
    },
    sae301: {
      title: 'SAE 3.01 — Récepteur GNSS RTK/NRTK',
      context: 'Projet de mise en œuvre d\'un système de positionnement GNSS avec corrections RTK/NRTK pour atteindre une précision centimétrique.',
      work: 'Configuration de récepteur GNSS, mise en place de la correction RTK, calibration, tests de précision, analyse de performances.',
      technologies: ['Récepteur GNSS', 'RTK/NRTK', 'GPS/Galileo', 'Logiciels de traitement'],
      competencies: 'Positionnement satellitaire, RTK/NRTK, Traitement de signal, Géolocalisation',
      acquired: 'Compréhension du positionnement RTK/NRTK, mise en œuvre de systèmes de géolocalisation précis',
      result: 'Système GNSS RTK fonctionnel avec précision centimétrique validée',
      observation: {
        objective: 'Mettre en œuvre une chaîne GNSS précise et comprendre les facteurs d\'erreur de positionnement.',
        contextualisation: 'Je voulais relier théorie de géolocalisation et contraintes réelles de terrain.',
        tracePresentation: 'Trace: configuration du récepteur, journaux de mesures, comparaison précision avant/après correction.',
        competencyWorked: 'Compétence travaillée: Déployer et évaluer un système de positionnement avancé.',
        traceLink: 'Les écarts mesurés et leur réduction montrent la maîtrise du protocole RTK/NRTK.'
      },
      autoEvaluation: {
        knowledge: 'GNSS multi-constellation, erreurs ionosphériques, corrections différentielles, analyse statistique des mesures.',
        learning: [
          'J\'ai appris à qualifier une précision et non seulement à lire une position brute.',
          'J\'ai développé une meilleure rigueur d\'acquisition de données terrain.',
          'Le plus formateur a été l\'analyse des causes d\'instabilité de la précision.'
        ],
        difficulties: {
          encountered: 'Variabilité du signal selon l\'environnement et disponibilité des corrections.',
          solutions: 'Multiplication des sessions de test et filtrage statistique des résultats.',
          feeling: 'Projet technique stimulant; difficulté à maîtriser toutes les variables environnementales.',
          situationAnalysis: 'La fiabilité est meilleure quand le protocole d\'acquisition est strict et répétable.',
          theory: 'Les modèles d\'erreurs GNSS et la correction différentielle expliquent les écarts.'
        },
        perspectives: [
          'Réutilisation possible en IoT géolocalisé, drones et suivi d\'actifs.',
          'J\'aurais pu ajouter davantage de scénarios en environnement urbain dense.',
          'Approche alternative: fusion de capteurs GNSS + inertiel.',
          'À l\'avenir, je structurerai un protocole de test multi-environnements.'
        ]
      },
      actionPlan: [
        'Créer une matrice de tests par environnement.',
        'Automatiser l\'analyse statistique des logs GNSS.',
        'Comparer plusieurs solutions de correction.',
        'Documenter les recommandations de déploiement terrain.'
      ]
    },
    sae302: {
      title: 'SAE 3.02 — Applications IoT Communiquantes',
      context: 'Projet de développement d\'applications IoT intégrant capteurs, protocoles de communication et interfaces de monitoring temps réel.',
      work: 'Conception d\'architecture IoT, intégration de capteurs, implémentation MQTT/CoAP, développement d\'interface de monitoring, déploiement.',
      technologies: ['MQTT', 'CoAP', 'Python', 'Node-RED', 'InfluxDB', 'Grafana', 'Capteurs IoT'],
      competencies: 'IoT, Protocoles de communication, Capteurs, Time-series databases, Monitoring',
      acquired: 'Architecture IoT complète, gestion de données temps réel, maîtrise de MQTT/CoAP',
      result: 'Système IoT opérationnel avec monitoring et alertes en temps réel',
      observation: {
        objective: 'Concevoir un système IoT fiable de bout en bout, de la captation au monitoring.',
        contextualisation: 'Je visais une architecture orientée exploitation avec alertes utiles et visualisation claire.',
        tracePresentation: 'Trace: schéma d\'architecture, flux MQTT/CoAP, dashboards Grafana, scénarios d\'alerte.',
        competencyWorked: 'Compétence travaillée: Intégrer des objets communicants dans une architecture opérationnelle.',
        traceLink: 'La chaîne capteurs-broker-base-dashboard prouve la maîtrise de l\'intégration IoT complète.'
      },
      autoEvaluation: {
        knowledge: 'Protocoles IoT, modèles publish/subscribe, time-series, supervision et alerting.',
        learning: [
          'J\'ai appris à concevoir des flux de données robustes en quasi temps réel.',
          'J\'ai développé des compétences de corrélation entre mesures et événements.',
          'Le plus formateur a été la mise au point des alertes pertinentes.'
        ],
        difficulties: {
          encountered: 'Gestion de la qualité des données (valeurs aberrantes, pertes ponctuelles).',
          solutions: 'Nettoyage des flux, seuils dynamiques, reprise sur incident côté broker.',
          feeling: 'Projet très motivant car concret et visuel; complexité forte sur l\'intégration globale.',
          situationAnalysis: 'La stabilité dépendait surtout de la robustesse des pipelines de données.',
          theory: 'Les principes de résilience distribuée et de monitoring orienté SLO éclairent les choix.'
        },
        perspectives: [
          'Réutilisation en supervision d\'infrastructures réseau et environnement industriel.',
          'J\'aurais pu intégrer une couche sécurité IoT plus poussée (auth forte, chiffrement renforcé).',
          'Approche alternative: architecture event-driven avec file de messages persistante.',
          'À l\'avenir, j\'intégrerai un modèle de menace dès la conception.'
        ]
      },
      actionPlan: [
        'Ajouter authentification forte et rotation des secrets MQTT.',
        'Mettre en place des tests de charge sur le broker.',
        'Formaliser des indicateurs de disponibilité et de latence.',
        'Documenter une architecture de référence IoT sécurisée.'
      ]
    },
    sae303: {
      title: 'SAE 3.03 — Réseau Sécurisé Multi-sites',
      context: 'Projet complet de conception et déploiement d\'une infrastructure réseau sécurisée répartie sur plusieurs sites géographiques.',
      work: 'Conception d\'architecture multi-sites, configuration de VPNs site-à-site, déploiement de pare-feu, politique de sécurité globale, tests de connexion.',
      role: 'Responsable de l\'architecture logique et de la définition des règles de sécurité inter-sites.',
      challenge: 'Maintenir la disponibilité des services tout en renforçant l\'isolation des sites et des flux.',
      impact: 'Topologie multi-sites stable avec tunnels sécurisés et politique de filtrage homogène.',
      technologies: ['VPN', 'Cisco ASA/IOS', 'IPsec', 'Monitoring'],
      competencies: 'Architecture multi-sites, VPN, Sécurité périmétrique, Résilience, Disponibilité',
      acquired: 'Conception d\'architectures sécurisées distribuées, configuration de VPN, gestion de politiques de sécurité',
      result: 'Réseau multi-sites sécurisé documenté et testé',
      observation: {
        objective: 'Garantir des échanges inter-sites sécurisés sans dégrader la disponibilité.',
        contextualisation: 'Je devais concevoir une architecture réaliste avec exigences de sécurité homogènes.',
        tracePresentation: 'Trace: politiques VPN/IPsec, règles firewall, résultats de tests de continuité et de filtrage.',
        competencyWorked: 'Compétence travaillée: Concevoir et sécuriser un réseau distribué.',
        traceLink: 'Les tunnels opérationnels et les règles cohérentes démontrent une démarche cyber structurée.'
      },
      autoEvaluation: {
        knowledge: 'IPsec, filtrage L3/L4, segmentation multi-sites, supervision de disponibilité.',
        learning: [
          'J\'ai appris à arbitrer entre sécurité stricte et continuité de service.',
          'J\'ai développé des compétences de validation de bout en bout des flux inter-sites.',
          'Le plus formateur a été la résolution de pannes VPN complexes.'
        ],
        difficulties: {
          encountered: 'Incohérences de politiques entre équipements et problèmes de négociation VPN.',
          solutions: 'Standardisation des paramètres crypto, matrice de flux et tests croisés site par site.',
          feeling: 'Projet très professionnalisant; charge cognitive élevée sur la partie sécurité.',
          situationAnalysis: 'La méthode de test incrémental a été décisive pour isoler les défauts.',
          theory: 'Le principe de défense en profondeur et la segmentation de confiance expliquent l\'architecture retenue.'
        },
        perspectives: [
          'Compétences directement transposables en entreprise multi-sites.',
          'J\'aurais pu intégrer davantage d\'automatisation de validation.',
          'Approche alternative: architecture Zero Trust avec contrôle d\'accès plus dynamique.',
          'À l\'avenir, je mettrai en place des playbooks d\'incident réseau/sécurité.'
        ]
      },
      actionPlan: [
        'Automatiser les audits de configuration VPN/firewall.',
        'Déployer une supervision orientée sécurité (logs + alertes).',
        'Tester des scénarios de failover inter-sites.',
        'Formaliser des procédures de réponse aux incidents réseau.'
      ]
    },
    sae304: {
      title: 'SAE 3.04 — Tests de Pénétration (Gavel)',
      context: 'Projet de réalisation complète de tests de pénétration sur une plateforme dédiée (Gavel) : reconnaissance, exploitation et rapportage.',
      work: 'Reconnaissance de la cible, scan de vulnérabilités, exploitation contrôlée, escalade de privilèges, rédaction de rapport détaillé avec recommandations.',
      role: 'Pentester junior sur la chaîne complète: reconnaissance, exploitation et restitution technique.',
      challenge: 'Prioriser les vulnérabilités critiques et proposer des remédiations actionnables.',
      impact: 'Rapport structuré remis avec plan de correction priorisé et preuves techniques.',
      technologies: ['Nmap', 'Metasploit', 'Burp Suite', 'Wireshark', 'Gavel', 'Bash'],
      competencies: 'Cybersécurité offensive, Méthodologie de pentest, Exploitation, Audit de sécurité',
      acquired: 'Méthodologie complète de pentest, utilisation d\'outils professionnels, rédaction de rapports de sécurité',
      result: 'Rapport de pentest professionnel avec vulnérabilités identifiées et recommandations',
      observation: {
        objective: 'Appliquer une méthodologie de pentest complète et produire un rapport exploitable par une équipe technique.',
        contextualisation: 'Je voulais passer d\'une logique outil à une logique démarche offensive structurée et éthique.',
        tracePresentation: 'Trace: notes de reconnaissance, preuves d\'exploitation, scoring des vulnérabilités, plan de remédiation.',
        competencyWorked: 'Compétence travaillée: Auditer la sécurité d\'un système et prioriser les risques.',
        traceLink: 'Le rapport final relie preuves techniques, criticité et recommandations actionnables.'
      },
      autoEvaluation: {
        knowledge: 'Cycle de pentest, OWASP, exploitation contrôlée, scoring de risque et restitution.',
        learning: [
          'J\'ai appris à documenter chaque étape pour garantir la traçabilité de l\'audit.',
          'J\'ai développé mes compétences d\'analyse de risque et de priorisation.',
          'Le plus formateur a été la rédaction orientée remédiation, pas seulement la détection.'
        ],
        difficulties: {
          encountered: 'Interprétation de certains résultats de scan et validation des faux positifs.',
          solutions: 'Vérification manuelle, recoupement multi-outils et reproduction contrôlée.',
          feeling: 'Très motivant car au cœur de la cybersécurité; exigeant sur la rigueur méthodologique.',
          situationAnalysis: 'La valeur du projet vient surtout de la qualité de restitution et de priorisation.',
          theory: 'Les principes CIA et la gestion du risque cyber structurent l\'analyse des impacts.'
        },
        perspectives: [
          'Réutilisable en audits internes, bug bounty encadré et missions de sécurité offensive.',
          'J\'aurais pu enrichir la partie preuves avec captures plus pédagogiques pour un public non technique.',
          'Approche alternative: test orienté scénarios d\'attaque métier (red team light).',
          'À l\'avenir, j\'intégrerai une matrice MITRE ATT&CK pour cadrer les techniques utilisées.'
        ]
      },
      actionPlan: [
        'Constituer des templates de rapport pentest normalisés.',
        'Approfondir la validation des vulnérabilités web avancées.',
        'Mettre en place un lab personnel pour entraînements réguliers.',
        'Renforcer la partie conformité/référentiels (ANSSI, OWASP, CVSS).' 
      ]
    },
    CCNA2: {
      title: 'Certification CCNA 2',
      context: 'Préparation et obtention de la certification Cisco CCNA 2 (Switching, Routing and Wireless Essentials), approfondissement des compétences réseaux.',
      work: 'Apprentissage des concepts CCNA 2, pratique sur simulateur Cisco Packet Tracer, réalisation des labs, passage de l\'examen de certification.',
      role: 'Travail en autonomie sur les labs et auto-évaluation continue avant passage de la certification.',
      challenge: 'Consolider rapidement les compétences en commutation, routage et réseaux sans fil.',
      impact: 'Certification obtenue et montée en niveau technique immédiatement exploitable en projet.',
      technologies: ['Cisco Packet Tracer', 'Cisco IOS', 'Cisco ASA', 'Cisco Wireless'],
      competencies: 'Réseaux informatiques avancés, Commutation, Routage, Réseaux sans fil, Fondamentaux Cisco',
      acquired: 'Certification CCNA 2 officielle, compréhension approfondie des réseaux avancés, crédibilité professionnelle renforcée',
      result: 'Certification Cisco CCNA 2 obtenue liens: <a href="https://www.credly.com/badges/987b956c-15d3-4b74-9758-053390047941/public_url" target="_blank" rel="noopener" style="color: #a78bfa; text-decoration: underline;">Certification CCNA 2</a>',
      observation: {
        objective: 'Approfondir les compétences en switching/routing/wireless dans une logique de production.',
        contextualisation: 'Je visais une montée en compétence concrète pour préparer les SAE réseau avancées et l\'alternance.',
        tracePresentation: 'Trace: progression sur labs SRWE, résultats d\'évaluations et badge de certification.',
        competencyWorked: 'Compétence travaillée: Configurer et diagnostiquer des infrastructures Cisco intermédiaires à avancées.',
        traceLink: 'Le badge et les labs validés prouvent l\'acquisition des compétences techniques ciblées.'
      },
      autoEvaluation: {
        knowledge: 'STP, EtherChannel, routage IPv4/IPv6, WLAN, sécurité de base des commutateurs.',
        learning: [
          'J\'ai appris à mieux comprendre les interactions L2/L3.',
          'J\'ai développé une vision plus opérationnelle du troubleshooting Cisco.',
          'Le plus formateur a été la résolution de cas pratiques proches du terrain.'
        ],
        difficulties: {
          encountered: 'Complexité des mécanismes de commutation et de convergence.',
          solutions: 'Répétition des labs critiques, schémas explicatifs et vérifications en commandes show.',
          feeling: 'Très valorisant après validation; intensif pendant la préparation.',
          situationAnalysis: 'Les progrès ont été accélérés par une routine de pratique régulière.',
          theory: 'Les principes de convergence L2/L3 et de segmentation expliquent les choix de configuration.'
        },
        perspectives: [
          'Réutilisable en administration réseau, cybersécurité réseau et exploitation.',
          'J\'aurais pu renforcer la partie wireless sécurité avancée.',
          'Approche alternative: labs sur matériel réel pour compléter la simulation.',
          'À l\'avenir, je poursuivrai vers des certifications orientées sécurité réseau.'
        ]
      },
      actionPlan: [
        'Maintenir un entraînement hebdomadaire sur des topologies variées.',
        'Créer des fiches de dépannage par protocole.',
        'Renforcer la partie sécurisation des équipements Cisco.',
        'Préparer une progression structurée vers les certifications suivantes.'
      ]
    }
  };

  const renderList = (items = []) => items.map(item => `<li>${item}</li>`).join('');

  const renderOptionalLine = (label, value) => {
    if (!value) return '';
    return `<p><strong>${label} :</strong> ${value}</p>`;
  };

  const saeContainer = document.querySelector('.sae-grid');
  const modal = document.getElementById('saeModalOverlay');
  const modalContent = document.getElementById('saeModalContent');
  const modalClose = document.querySelector('.sae-modal__close');

  if (!saeContainer || !modal) return;

  // Ajouter "Voir le détail" à chaque carte SAE qui n'en a pas
  saeContainer.querySelectorAll('.sae-card').forEach(card => {
    if (!card.querySelector('.sae-card__cta')) {
      const cta = document.createElement('span');
      cta.className = 'sae-card__cta';
      cta.innerHTML = 'Voir le détail &#8594;';
      card.querySelector('.sae-card__body').appendChild(cta);
    }
  });

  // Ouvrir le modal
  saeContainer.addEventListener('click', (e) => {
    const card = e.target.closest('.sae-card');
    if (!card) return;

    const saeId = card.getAttribute('data-sae');
    const data = saeData[saeId];
    if (!data) return;

    const cardImage = card.querySelector('.sae-card__image img');
    const imageSrc = cardImage?.getAttribute('src') || '';
    const imageAlt = cardImage?.getAttribute('alt') || data.title;

    // Remplir le contenu du modal avec une analyse réflexive personnalisée pour chaque SAE
    modalContent.innerHTML = `
      <h2>${data.title}</h2>

      ${imageSrc ? `
      <figure class="sae-modal__media">
        <img src="${imageSrc}" alt="${imageAlt}" loading="lazy">
      </figure>
      ` : ''}

      <div class="sae-analysis">
        <h3>Résumé du projet</h3>
        <p><strong>Contexte :</strong> ${data.context}</p>
        <p><strong>Travail réalisé :</strong> ${data.work}</p>
        ${renderOptionalLine('Rôle', data.role)}
        ${renderOptionalLine('Défi principal', data.challenge)}
        ${renderOptionalLine('Impact', data.impact)}
        <p><strong>Technologies :</strong> ${(data.technologies || []).join(', ')}</p>
        <p><strong>Compétences mobilisées :</strong> ${data.competencies}</p>
        <p><strong>Acquis :</strong> ${data.acquired}</p>
        <p><strong>Résultat :</strong> ${data.result}</p>
      </div>

      <div class="sae-analysis">
        <h3>IUT La Rochelle : BUT R&T</h3>
        <p>Analyse critique / réflexive d'une SAE</p>

        <h4>A. Observation et description</h4>

        <p><strong>Objectif d'apprentissage de la SAE :</strong> ${data.observation?.objective || ''}</p>
        <p><strong>Contextualisation :</strong> ${data.observation?.contextualisation || ''}</p>
        <p><strong>Présentation de la trace et de la compétence :</strong> ${data.observation?.tracePresentation || ''}</p>
        <p><strong>Compétence du référentiel travaillée :</strong> ${data.observation?.competencyWorked || ''}</p>
        <p><strong>Lien entre la trace et la compétence du référentiel :</strong> ${data.observation?.traceLink || ''}</p>

        <h4>B. Analyse et auto-evaluation</h4>

        <p><strong>Connaissances et enseignements mobilisés :</strong> ${data.autoEvaluation?.knowledge || ''}</p>

        <h4>Points sur l'apprentissage</h4>
        <ol>${renderList(data.autoEvaluation?.learning || [])}</ol>

        <h4>Difficultés rencontrées et solutions</h4>
        <p><strong>Difficultés rencontrées :</strong> ${data.autoEvaluation?.difficulties?.encountered || ''}</p>
        <p><strong>Solutions apportées :</strong> ${data.autoEvaluation?.difficulties?.solutions || ''}</p>
        <p><strong>Ressenti sur la tâche :</strong> ${data.autoEvaluation?.difficulties?.feeling || ''}</p>
        <p><strong>Analyse de la situation :</strong> ${data.autoEvaluation?.difficulties?.situationAnalysis || ''}</p>
        <p><strong>Principes théoriques mobilisés :</strong> ${data.autoEvaluation?.difficulties?.theory || ''}</p>

        <h4>Perspectives</h4>
        <ol>${renderList(data.autoEvaluation?.perspectives || [])}</ol>

        <h4>C. Plan d action</h4>
        <ol>${renderList(data.actionPlan || [])}</ol>
      </div>
    `;

    // Afficher le modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  // Fermer le modal
  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  modalClose?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });
});
