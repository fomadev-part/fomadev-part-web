export type Plan = {
  id: string;
  name: string;
  price: number;
  altPrice?: { label: string; price: number };
  description: string;
  features: string[];
  popular?: boolean;
};

export const creationPlans: Plan[] = [
  {
    id: "solo",
    name: "Solo",
    price: 9.9,
    altPrice: { label: "Mobile ou desktop", price: 12.9 },
    description: "Une seule cible : web, mobile (iOS + Android) ou desktop.",
    features: ["Jusqu'à 8 écrans ou pages", "Code livré à votre nom", "Livraison en moins de 5 jours"],
  },
  {
    id: "duo",
    name: "Duo",
    price: 19.9,
    popular: true,
    description: "Mobile + Web, Web + Desktop ou Desktop + Mobile.",
    features: ["Deux cibles au choix", "Une seule base de données", "Livraison en moins de 7 jours"],
  },
  {
    id: "trio",
    name: "Trio",
    price: 27.9,
    description: "Mobile + Web + Desktop.",
    features: ["Toutes les plateformes", "Expérience identique partout", "Livraison en moins de 12 jours"],
  },
];

export const maintenancePlans: Plan[] = [
  { id: "essentiel", name: "Essentiel", price: 15, description: "Pour garder l'application en vie.",
    features: ["Corrections de bugs", "Correctifs livrés en versions numérotées", "Support (réponse sous 48 h)", "Surveillance automatique 24h/24", "Sauvegarde mensuelle"] },
  { id: "pro", name: "Pro", price: 30, description: "Pour une application qui évolue.",
    features: ["Tout l'Essentiel", "Mises à jour de sécurité", "3 h d'améliorations par mois", "Journal des modifications à chaque version", "Réponse sous 24 h"] },
  { id: "premium", name: "Premium", price: 50, description: "Pour les applications publiées sur les stores.",
    features: ["Tout le Pro", "Suivi des avis Play Store et App Store", "Suivi des plantages", "Publication des versions sur les stores"] },
  { id: "partenaire", name: "Partenaire", price: 80, description: "Un vrai partenariat technique.",
    features: ["Tout le Premium", "Support prioritaire (sous 4 h)", "1 nouveauté par mois", "Planification des versions majeures", "Audit de sécurité trimestriel"] },
];

export const notIncludedNote =
  "Non inclus : nom de domaine, serveur (VPS), paquets npm, compte App Store (99 $/an) et compte Play Store (25 $, une seule fois). Nous vous aidons à les acheter, gratuitement.";