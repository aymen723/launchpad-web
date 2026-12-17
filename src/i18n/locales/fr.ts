export const fr = {
  nav: {
    capabilities: "Expertises",
    work: "Réalisations",
    process: "Méthode",
    startProject: "Démarrer un projet",
    toggleMenu: "Ouvrir le menu",
  },
  hero: {
    badge: "Studio Marketing, Production & Automatisation",
    headline: "Nous attirons vos clients. Nos logiciels concluent la vente.",
    subheading:
      "Insight Pro réunit marketing digital et production audiovisuelle avec du logiciel sur mesure : chatbot IA 24h/24, confirmation COD automatique, API livreurs et tableau de bord ventes.",
    primaryCta: "Réserver un diagnostic gratuit",
    secondaryCta: "Voir les réalisations",
    metrics: [
      { value: "< 5s", label: "Réponse DM 24h/24" },
      { value: "91%", label: "Commandes confirmées" },
      { value: "58", label: "Wilayas synchronisées" },
    ],
    frameHeader: "insight-pro / demo-pipeline",
    frameStatus: "flux e-commerce",
    tabs: {
      chatbot: { label: "Chatbot IA", meta: "IG / WA · 24h/24" },
      courier: { label: "Colis & Livreurs", meta: "COD + API" },
      growth: { label: "Acquisition", meta: "Pubs -> Ventes" },
    },
    chatbot: {
      title: "Capture Instagram & WhatsApp",
      replyBadge: "3,8s de réponse",
      prospectMeta: "PROSPECT · DEPUIS REEL SPONSORISÉ",
      prospectMsg:
        "Salam, chhal prix de la veste beige ? Kayen taille M w livraison Oran ?",
      aiMeta: "INSIGHT IA · DARIJA / FR",
      aiMsgBeforePrice: "Wa alaykum salam. La veste beige est à ",
      aiPrice: "6 800 DA",
      aiMsgMid: ", taille M disponible. Livraison Oran : ",
      aiDelivery: "400 DA",
      aiMsgAfter:
        " (24–48h, paiement à la livraison). Envoyez votre nom + numéro pour confirmer.",
      customerReply: "Amina B. — 0554 18 XX XX — Oran centre, taille M.",
      orderCreated: "Commande #IP-1284 créée",
      orderNext: "Confirmation WhatsApp -> API Yalidine",
      footerLeft: "Canaux : Instagram · Messenger · WhatsApp",
      footerRight: "Darija · Français · Arabe",
    },
    courier: {
      title: "Confirmation COD & API Livreurs",
      kpis: [
        { label: "Commandes / jour", value: "42" },
        { label: "Confirmées", value: "91%" },
        { label: "Retours", value: "6,1%" },
      ],
      cols: { order: "Commande", wilaya: "Wilaya", carrier: "Livreur", status: "Statut" },
      rows: [
        { id: "#IP-1284", city: "Oran", carrier: "Yalidine", status: "Colis créé", highlight: true, flagged: false },
        { id: "#IP-1283", city: "Alger", carrier: "ZR Express", status: "Confirmée WA", highlight: true, flagged: false },
        { id: "#IP-1282", city: "Sétif", carrier: "Yalidine", status: "Relance 2h", highlight: false, flagged: false },
        { id: "#IP-1281", city: "Blida", carrier: "Bloqué", status: "Numéro à risque", highlight: false, flagged: true },
      ],
      footerLeft: "Zéro saisie manuelle chez le livreur",
      footerRight: "Liste noire active",
    },
    growth: {
      title: "Budget pub vers ventes confirmées",
      cohort: "Cohorte 12 semaines",
      kpis: [
        { label: "Ventes confirmées", value: "318", delta: "+140%" },
        { label: "Coût / vente", value: "420 DA", delta: "-38%" },
        { label: "Taux livré", value: "93,9%", delta: "+22pt" },
      ],
      channels: [
        { source: "Reels sponsorisés (Shooting interne)", share: "52%", cpa: "390 DA" },
        { source: "Campagnes conversion Meta", share: "34%", cpa: "460 DA" },
        { source: "Relance CRM WhatsApp", share: "14%", cpa: "120 DA" },
      ],
    },
  },
  capabilities: {
    index: "01 / Expertises",
    heading: "Cinq pôles métiers réunis dans un seul système de vente.",
    subheading:
      "La plupart des agences s'arrêtent à la publication et au sponsoring. Chaque prospect généré par Insight Pro est capté, relancé, confirmé et suivi automatiquement par nos logiciels.",
    trackPrefix: "Pôle",
    scopeCta: "Cadrer ce pôle",
    deliverablesLabel: "Livrables clés",
    stackLabel: "Stack technique & modules",
    cadenceLabel: "Délai de déploiement",
    outcomeLabel: "Résultat mesuré",
    offerTitle: "Offres de lancement",
    monthlyToggle: "Packs mensuels",
    standaloneToggle: "Automatisation seule",
    offerNote:
      "Budget publicitaire payé directement à Meta/TikTok/Google · Engagement minimum de 3 mois sur les packs.",
    items: [
      {
        index: "01",
        id: "automation",
        title: "Logiciels, Web & Automatisation IA",
        shortDesc:
          "Chatbot IA multilingue 24h/24, confirmation COD, API livreurs et applications web/mobile sur mesure.",
        badge: "",
        summary:
          "Nous supprimons les messages sans réponse, les fausses commandes et la saisie manuelle des colis. Chaque solution repose sur des modules éprouvés et évolue vers un logiciel sur mesure adapté à votre métier.",
        deliverables: [
          "Chatbot IA 24h/24 Instagram, Messenger & WhatsApp (Darija, FR, AR)",
          "Confirmation automatique WhatsApp/SMS + liste noire numéros à risque",
          "Envoi automatique des colis vers Yalidine & ZR Express via API",
          "Système de réservation en ligne avec rappels WhatsApp automatiques",
          "CRM simple, suivi des prospects et tableau de bord ventes/CPA",
          "Sites web, boutiques e-commerce COD et applications sur mesure",
        ],
        stack: [
          "Next.js",
          "TypeScript",
          "n8n",
          "WhatsApp Cloud API",
          "Meta Graph API",
          "Supabase / PostgreSQL",
          "Claude",
        ],
        timeline: "1 à 4 semaines jusqu'en production",
        outcome: "Réponses instantanées, moins de retours, zéro saisie",
      },
      {
        index: "02",
        id: "growth",
        title: "Marketing, Publicité & Production",
        shortDesc:
          "Shooting photo/vidéo, Reels publicitaires et campagnes payantes pilotées par les ventes confirmées.",
        badge: "",
        summary:
          "Nous produisons des contenus qui vendent et gérons vos campagnes publicitaires sur des indicateurs commerciaux réels : commandes confirmées et coût par vente, jamais de simples likes.",
        deliverables: [
          "Shooting produits, mode, immobilier, hôtellerie et événements",
          "Spots publicitaires, Reels et vidéos TikTok orientés conversion",
          "Gestion publicitaire Meta (Instagram/Facebook), TikTok et Google",
          "Identité visuelle, logos, packaging, menus et catalogues",
          "Landing pages rapides et boutiques e-commerce paiement à la livraison",
          "Rapports mensuels : coût par vente, confirmation et taux de retour",
        ],
        stack: [
          "Meta Ads",
          "TikTok Ads",
          "Google Ads",
          "Tracking Serveur",
          "Production Studio",
          "CRO",
        ],
        timeline: "7 à 10 jours pour les premières campagnes",
        outcome: "Flux régulier de prospects qualifiés et mesurables",
      },
      {
        index: "03",
        id: "platform",
        title: "Packs, Tarifs & Plateforme SaaS",
        shortDesc:
          "Packs mensuels clairs, automatisations à la carte et accès anticipé à la future plateforme Insight Pro.",
        badge: "SaaS Bêta",
        summary:
          "Chaque automatisation livrée alimente notre future plateforme SaaS Insight Pro : boîte de réception IA unifiée, confirmation COD, synchronisation livreurs et suivi des marges. Démarrez dès aujourd'hui avec nos packs transparents.",
        deliverables: [],
        stack: [
          "Insight Pro Core",
          "Boîte IA Unifiée",
          "Moteur COD",
          "Sync Livreurs",
          "Tableau Live",
        ],
        timeline: "Tarification fixe et transparente",
        outcome: "Coûts maîtrisés et revenus stabilisés",
      },
    ],
    monthlyPacks: [
      {
        code: "PACK 01",
        name: "Starter — Présence digitale",
        price: "45 000 DA",
        cadence: "/ mois",
        highlight: false,
        scope:
          "8 publications, 4 Reels, 12 stories, gestion de page + réponses automatiques aux questions fréquentes.",
      },
      {
        code: "PACK 02 · LE PLUS CHOISI",
        name: "Business — Développement & IA",
        price: "75 000 DA",
        cadence: "/ mois",
        highlight: true,
        scope:
          "12 publications, 6 Reels, shooting mensuel, gestion pub + chatbot IA qui répond et prend les commandes.",
      },
      {
        code: "PACK 03",
        name: "Premium — Performance complète",
        price: "120 000 DA",
        cadence: "/ mois",
        highlight: false,
        scope:
          "16 publications, 8 Reels, shooting photo/vidéo, stratégie & pub + chatbot IA, confirmation COD & tableau de bord.",
      },
    ],
    standaloneOffers: [
      {
        code: "AUTO 01",
        name: "Réponse — Chatbot IA",
        price: "60 000 DA",
        cadence: "mise en place + 12 000 DA / mois",
        highlight: false,
        scope:
          "Instagram, Messenger & WhatsApp en darija, français et arabe : prix, stock, livraison, prise de commande.",
      },
      {
        code: "AUTO 02 · E-COMMERCE",
        name: "Commandes — Pipeline COD complet",
        price: "120 000 DA",
        cadence: "mise en place + 20 000 DA / mois",
        highlight: true,
        scope:
          "Chatbot IA inclus + confirmation WhatsApp/SMS, envoi automatique Yalidine/ZR Express, suivi retours & tableau.",
      },
      {
        code: "AUTO 03",
        name: "Sur mesure — Logiciel métier",
        price: "À partir de 200 000 DA",
        cadence: "sur devis + maintenance",
        highlight: false,
        scope:
          "Diagnostic gratuit, CRM, gestion de stock, planning ou facturation sur mesure + formation d'équipe.",
      },
    ],
    matrix: {
      col1: "Critère opérationnel",
      col2: "Agences classiques",
      col3: "Insight Pro",
      rows: [
        {
          dimension: "Contenu & publicité",
          traditional: "Oui",
          insight: "Oui — orienté conversion",
        },
        {
          dimension: "Réponse aux messages",
          traditional: "Manuelle ou absente",
          insight: "Chatbot IA 24h/24 (< 5s, Darija/FR/AR)",
        },
        {
          dimension: "Commandes, livraison & CRM",
          traditional: "Non inclus",
          insight: "Confirmation COD, API livreurs & CRM",
        },
        {
          dimension: "Mesure des résultats",
          traditional: "Likes et portée",
          insight: "Commandes confirmées, retours & coût/vente",
        },
        {
          dimension: "Logiciels sur mesure",
          traditional: "Non",
          insight: "Développés en interne sur stack moderne",
        },
      ],
    },
  },
  work: {
    index: "02 / Réalisations",
    heading: "Conçu pour le e-commerce, les cliniques et le B2B.",
    subheading:
      "Architectures de référence déployées sur nos secteurs prioritaires : création publicitaire couplée à l'automatisation des commandes, réservations et logiciels internes.",
    case1: {
      kicker: "Modèle 01",
      sector: "E-commerce & Mode",
      title: "Lina Atelier — De la pub jusqu'au livreur",
      desc: "Combinaison d'un shooting mensuel et de Reels sponsorisés avec un chatbot IA darija/français 24h/24, confirmation WhatsApp COD et création automatique des colis via l'API Yalidine.",
      metrics: [
        { value: "+140%", label: "Commandes confirmées" },
        { value: "6,1%", label: "Taux de retour COD" },
      ],
      tags: ["Production Reels", "Chatbot IA", "Confirmation WA", "API Yalidine"],
      frameStatus: "Sync auto active",
      queueTitle: "File COD automatisée",
      botLabel: "Bot WhatsApp",
      verifiedTitle: "Commande #1284 vérifiée",
      verifiedReply: 'Réponse : « 1 - Confirmer »',
      parcelLabel: "Colis",
      rateLabel: "Taux de confirmation",
      rows: [
        { id: "#1284", customer: "Amina B. · Oran", amount: "6 800 DA", state: "Chez Yalidine", active: true },
        { id: "#1283", customer: "Yacine K. · Alger", amount: "7 200 DA", state: "Confirmée WA", active: true },
        { id: "#1282", customer: "Sara M. · Sétif", amount: "4 500 DA", state: "Relance envoyée", active: false },
        { id: "#1281", customer: "Karim T. · Blida", amount: "5 600 DA", state: "Livrée", active: false },
      ],
    },
    case2: {
      kicker: "Modèle 02",
      sector: "Beauté & Esthétique",
      title: "Noor Clinic — Réservations & rappels WhatsApp",
      desc: "Remplacement de la prise de rendez-vous par téléphone par une réservation en ligne reliée aux campagnes Instagram et des rappels WhatsApp automatiques à 24h et 2h.",
      metrics: [
        { value: "-64%", label: "Absences réduites" },
        { value: "3 sem.", label: "Conception au lancement" },
      ],
      tags: ["Réservation Web", "API WhatsApp", "Branding", "Meta Ads"],
      frameStatus: "Rappels WhatsApp actifs",
      kpis: [
        { label: "Absences", value: "4,2%", delta: "-64%" },
        { label: "Réservé en ligne", value: "84%", delta: "+3,1x" },
        { label: "Fidélisation", value: "68%", delta: "+29pt" },
      ],
      cols: { time: "Heure", slot: "Rendez-vous", auto: "Automatisation WhatsApp" },
      rows: [
        { time: "10:00", slot: "Consultation — Meriem S.", auto: "Confirmé J-1", confirmed: true },
        { time: "11:30", slot: "Séance Laser — Ines R.", auto: "Confirmé H-2", confirmed: true },
        { time: "14:00", slot: "Suivi — Nadia H.", auto: "Replanifié par bot", confirmed: false },
        { time: "15:30", slot: "Soin Visage — Lina D.", auto: "Offre fidélité envoyée", confirmed: true },
      ],
    },
    case3: {
      kicker: "Modèle 03",
      sector: "Logiciel sur mesure & CRM",
      title: "Atlas Distribution — Stock, CRM & Facturation",
      desc: "Application web multi-rôles centralisant les stocks, la facturation B2B et le suivi commercial sur PostgreSQL, offrant à la direction une visibilité en temps réel.",
      metrics: [
        { value: "4 sem.", label: "Lancement MVP" },
        { value: "99,98%", label: "Disponibilité" },
      ],
      tags: ["Next.js", "PostgreSQL", "CRM sur mesure", "Rôles & accès"],
      frameStatus: "Sync PostgreSQL live",
      cols: { account: "Compte", stock: "Stock sync", vol: "Volume mensuel", status: "Statut" },
      rows: [
        { org: "Oran Retail Hub", stock: "482 SKU", vol: "1,42M DA", state: "Synchronisé" },
        { org: "Alger Centre", stock: "910 SKU", vol: "2,85M DA", state: "Synchronisé" },
        { org: "Constantine Est", stock: "340 SKU", vol: "980K DA", state: "Facturé" },
        { org: "Sétif Gros", stock: "275 SKU", vol: "740K DA", state: "Synchronisé" },
      ],
      footerNote: "Zéro rapprochement Excel · Stock temps réel",
      footerCta: "Demander une démo",
    },
  },
  process: {
    index: "03 / Méthode",
    heading: "Du diagnostic gratuit jusqu'aux ventes automatisées.",
    subheading:
      "Nous combinons des modules logiciels réutilisables et une production sur mesure pour livrer en quelques semaines.",
    deliverableLabel: "Livrable",
    steps: [
      {
        index: "01",
        title: "Découvrir",
        duration: "Audit gratuit 30 min",
        description:
          "Test « client mystère » sur vos messages, audit de vos publicités et chiffrage précis des ventes perdues et du taux de retour.",
        output: "Diagnostic & plan d'action",
      },
      {
        index: "02",
        title: "Architecturer",
        duration: "Jours 2 à 4",
        description:
          "Cahier des charges écrit, tarif fixe, délai clair et architecture complète reliant contenu, chatbot, API livreurs ou logiciel métier.",
        output: "Spécification & devis fixe",
      },
      {
        index: "03",
        title: "Construire & Lancer",
        duration: "Semaines 1 à 4",
        description:
          "Tournage des créations publicitaires et déploiement du chatbot IA, de la confirmation COD et de vos outils, avec formation de votre équipe.",
        output: "Mise en production & formation",
      },
      {
        index: "04",
        title: "Développer & Suivre",
        duration: "Suivi mensuel",
        description:
          "Pilotage des campagnes, maintenance technique continue et rapport mensuel chiffré : commandes confirmées, retours et coût par vente.",
        output: "Rapport ventes & CPA mensuel",
      },
    ],
  },
  footer: {
    ctaIndex: "04 / Diagnostic gratuit 30 min",
    ctaHeading: "Découvrez combien de commandes vous perdez chaque semaine.",
    ctaBody:
      "Réservez un diagnostic de 30 minutes. Nous analysons votre page, testons votre délai de réponse DM et vous remettons un plan d'action chiffré sous 48h.",
    ctaButton: "Réserver un diagnostic gratuit",
    brandDesc:
      "Studio d'ingénierie et de croissance réunissant production audiovisuelle, publicité digitale et logiciels d'automatisation des ventes.",
    status: "Tous les systèmes opérationnels",
    columns: [
      {
        title: "Studio",
        links: [
          { label: "Expertises", href: "#capabilities" },
          { label: "Réalisations", href: "#work" },
          { label: "Méthode", href: "#process" },
          { label: "Démarrer un projet", href: "#contact" },
        ],
      },
      {
        title: "Plateforme",
        links: [
          { label: "Documentation", href: "#contact", badge: "Bêta" },
          { label: "Tarifs", href: "#capabilities" },
          { label: "Statut", href: "#contact", statusDot: true },
          { label: "Nouveautés", href: "#contact" },
        ],
      },
      {
        title: "Légal",
        links: [
          { label: "Confidentialité", href: "#contact" },
          { label: "Conditions", href: "#contact" },
          { label: "Sécurité", href: "#contact" },
        ],
      },
    ],
    copyright: "Insight Pro. Tous droits réservés.",
    modal: {
      kicker: "Diagnostic gratuit 30 min",
      title: "Démarrer un projet avec Insight Pro",
      close: "Fermer",
      received: "Demande enregistrée",
      thanks: "Merci, {{name}}. Nous vous répondons sous 24h.",
      thanksDefault: "partenaire",
      followupPrefix: "Notre responsable technique étudie votre besoin pour",
      followupMid: "et vous contactera sur",
      returnBtn: "Retour au site",
      nameLabel: "Nom / Marque",
      namePlaceholder: "Amine · Lina Atelier",
      contactLabel: "Email ou WhatsApp",
      contactPlaceholder: "contact@marque.dz",
      trackLabel: "Offre souhaitée",
      tracks: [
        "Pack Business — Marketing + Chatbot IA",
        "Pack Premium — Pubs + Pipeline COD complet",
        "Automatisation seule — Chatbot / API Livreur",
        "Logiciel sur mesure / App Web & Mobile",
      ],
      briefLabel: "Volume actuel & objectifs",
      briefPlaceholder:
        "Partagez votre page Instagram/site, votre volume mensuel de commandes et votre priorité.",
      cancel: "Annuler",
      submit: "Demander le diagnostic gratuit",
    },
  },
} as const;
