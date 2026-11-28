/* ============================================================
   content.js : contenu modifiable du portfolio de Joyce Dahudi.
   Médias : déposer les fichiers dans assets/images/ ou assets/videos/
   puis renseigner leur chemin dans les champs src correspondants.
   ============================================================ */
window.CONTENT = {
  images: { logo: "", logoEmitech: "assets/logos/Dark Modern Bold Gym and Fitness Logo_20261030_114858_0000.png", portrait: "assets/images/WhatsApp Image 2026-11-28 at 15.31.23.jpeg" },

  // Coordonnées publiques
  contact: { email: "jdahudi@gmail.com", whatsapp: "243974273202", formspree: "" },

  // Profils sociaux : liens complets, icônes affichées par le site.
  social: [
    { type: "linkedin", nom: "Joyce Dahudi", url: "https://www.linkedin.com/in/joyce-d-644085275" },
    { type: "facebook", nom: "Joyce Dahudi", url: "https://www.facebook.com/joyce.dahudi" },
    { type: "instagram", nom: "Joyce Dahudi", url: "https://www.instagram.com/joyce_dahudi" }
  ],

  // Ajouter le lien YouTube ou le chemin MP4 dans src.
  videos: [
    { id: "presentation", zone: "accueil", titre: "Vidéo de présentation", src: "", poster: "" },
    { id: "emitech", zone: "emitech", titre: "Présentation vidéo d’EMITECH", src: "", poster: "" },
    { zone: "galerie", titre: "Démonstration de MAINT.AI", src: "", poster: "" },
    { zone: "galerie", titre: "Simulation IoT de la sous-station Masina", src: "", poster: "" },
    { zone: "galerie", titre: "Démonstration technique", src: "", poster: "" },
    { zone: "galerie", titre: "Extrait de formation", src: "", poster: "" }
  ],

  photos: [
    { categorie: "Terrain et interventions", src: "", legende: "" },
    { categorie: "Stages professionnels", src: "", legende: "" },
    { categorie: "Formation et transmission", src: "", legende: "" },
    { categorie: "Projets techniques", src: "", legende: "" },
    { categorie: "Événements et engagements", src: "", legende: "" },
    { categorie: "Création digitale", src: "", legende: "" }
  ],

  experiences: [
    {
      lieu: "Collège Yves Marcel",
      date: "Février à avril 2026",
      photo: "",
      texte: "Stage pédagogique : mise en pratique des connaissances pédagogiques ; préparation et animation de séances d’enseignement ; gestion de classe et évaluation des apprenants."
    },
    {
      lieu: "SNEL",
      date: "Avril à juin 2025",
      photo: "",
      texte: "Stage en environnement électrique : découverte des installations et équipements du réseau ; participation aux activités de localisation des défauts électriques souterrains afin de contribuer à la prévention des risques ; observation des opérations de dépannage et de maintenance."
    },
    {
      lieu: "INPP",
      date: "Février à mars 2024",
      photo: "",
      texte: "Stage technique : dépannage et maintenance des installations de l’institut ; travaux sur les moteurs asynchrones triphasés, notamment leur démarrage et leur maintien en fonctionnement ; installation et maintenance des locaux."
    },
    {
      lieu: "SDA Consulting",
      date: "",
      photo: "",
      texte: "Assistante technique : appui aux activités techniques et administratives, préparation de documents et accompagnement du suivi des activités."
    },
    {
      lieu: "Femme Ambitieuse",
      date: "",
      photo: "",
      texte: "Responsable marketing : participation à la communication digitale, à la gestion des pages et publications et au développement de la visibilité sur les réseaux sociaux."
    },
    {
      lieu: "U-Report / UNICEF",
      date: "Engagement bénévole",
      photo: "",
      texte: "Bénévole et secrétaire adjointe : participation aux initiatives citoyennes et aux activités d’engagement des jeunes."
    }
  ],

  formations: [
    { lieu: "ISPT-Kin", titre: "Diplôme en électrotechnique A0", date: "Août 2026" }
  ],

  certifications: [
    { titre: "Leadership", organisme: "", date: "", fichier: "" },
    { titre: "Employabilité", organisme: "", date: "", fichier: "" },
    { titre: "Installation photovoltaïque", organisme: "", date: "", fichier: "" },
    { titre: "Marketing digital", organisme: "", date: "", fichier: "" }
  ],

  projets: [
    {
      titre: "Gestion intelligente d’une sous-station électrique via l’IoT",
      badge: "Travail de fin de cycle — étude et simulation",
      image: "",
      texte: [
        "<b>Contexte :</b> étude appliquée à la sous-station Masina, portant sur la supervision et la gestion intelligente d’une installation électrique.",
        "<b>Problématique :</b> les relevés manuels et les déplacements fréquents rendent la surveillance des paramètres de la sous-station moins réactive.",
        "<b>Solution étudiée :</b> architecture IoT autour d’un ESP32, avec visualisation via Blynk, historique des mesures dans Google Sheets et alertes en cas de dépassement des seuils.",
        "<b>Fonctions envisagées :</b> suivi de paramètres électriques et thermiques, alertes Wi-Fi/SMS, signalisation par LED et buzzer et commande d’un ventilateur selon la température.",
        "<b>État du projet :</b> étude et simulation ; aucune installation industrielle réelle n’a été réalisée."
      ]
    },
    {
      titre: "MAINT.AI — agent de maintenance prédictive",
      badge: "Prototype développé dans un contexte de hackathon",
      image: "",
      texte: [
        "<b>Objectif :</b> exploiter les données de fonctionnement de moteurs électriques triphasés afin d’identifier les anomalies et d’aider à anticiper les pannes.",
        "<b>Technologies :</b> n8n, Claude via API Anthropic et Google Sheets ; canaux de restitution envisagés via une interface web et Telegram.",
        "<b>Fonctionnement :</b> collecte des paramètres du moteur, analyse selon des règles et génération d’un diagnostic avec niveau de risque et recommandations.",
        "<b>État :</b> prototype en développement, non commercialisé."
      ]
    },
    {
      titre: "EMITECH — Engineers Mindset Technology",
      badge: "Initiative entrepreneuriale en développement",
      image: "",
      texte: [
        "<b>Vision :</b> mettre le développement au service de la jeunesse à travers des services techniques, numériques et des initiatives de développement des compétences.",
        "<b>Domaines :</b> installations et maintenance électriques, solutions photovoltaïques, réfrigération et climatisation, vidéosurveillance, outils bureautiques, création digitale et accompagnement numérique.",
        "<b>Valeurs :</b> savoir-faire, savoir-être, savoir-vivre, discipline, responsabilité, constance, leadership et épanouissement humain.",
        "<b>Signature :</b> « Toute transformation commence par l’esprit » — Think. Build. Lead."
      ],
      lien: "#emitech",
      lienTexte: "Découvrir EMITECH"
    }
  ],

  engagement: [
    { date: "2022 à ce jour", photo: "", titre: "Bénévolat et engagement citoyen avec U-Report / UNICEF" },
    { date: "2025", photo: "", titre: "Participation au concours Minzoto Star" },
    { date: "2025 à ce jour", photo: "", titre: "Engagement dans le développement des compétences et le leadership" },
    { date: "2026 à ce jour", photo: "", titre: "Transmission des connaissances et activités de formation" },
    { date: "", photo: "", titre: "Promotion des compétences et de la visibilité des femmes dans les domaines techniques" }
  ],

  distinctions: [
    "1re place en littérature — Concours Minzoto Star 2025",
    "3e place au pitch de projet — Concours Minzoto Star 2025"
  ]
};
