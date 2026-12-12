// ===== C'EST LE SEUL FICHIER À MODIFIER POUR METTRE LE SITE À JOUR =====
window.NOCTURNE = {
  discord: "",                       // ex : "https://discord.gg/xxxx"
  reseaux: { X: "", Instagram: "", TikTok: "", Twitch: "", YouTube: "" },
  contactPartenaires: "",            // adresse e-mail de la structure

  jeux: [
    // joueurs : { pseudo: "Pseudo", role: "Rôle", photo: "photos/pseudo.jpg" }
    { nom: "Rocket League", sigle: "RL", couleur: "#3b23a8", joueurs: [] },
    { nom: "Valorant",      sigle: "VA", couleur: "#6b1f8f", joueurs: [] },
    { nom: "Académie",      sigle: "AC", couleur: "#2f4a1c", joueurs: [] }
  ],

  // { date: "2027-01-15T21:00:00+01:00", adversaire: "Nom", jeu: "Valorant", competition: "Ligue" }
  matchs: [],
  // { date: "2027-01-08", adversaire: "Nom", jeu: "Valorant", competition: "Ligue", score: "2 – 1", victoire: true }
  resultats: [],

  actus: [
    { categorie: "Annonce", titre: "Nocturne Esports ouvre ses portes", texte: "La structure lance son projet." },
    { categorie: "Recrutement", titre: "Les candidatures sont ouvertes", texte: "Joueurs, staff et créatifs peuvent postuler." }
  ],

  staff: [
    { role: "Fondateur / CEO", nom: "" },
    { role: "Directeur sportif", nom: "" },
    { role: "Coach", nom: "" },
    { role: "Manager communication", nom: "" },
    { role: "Responsable partenariats", nom: "" }
  ],

  // { nom: "Marque", logo: "partenaires/marque.png", lien: "https://..." }
  partenaires: []
};
