import { useState, useEffect, useRef } from "react";
import { supabase } from "./lib/supabaseClient";
import AdminDashboard from "./AdminDashboard";

const BRAND = {
  caribbean: "#006D77",
  shamrock: "#0E9F6E",
  tiffany: "#71D6C3",
  uranian: "#A3E0FF",
  maize: "#FBEA75",
  mauve: "#DBB2FE",
  neon: "#5465FF",
  lavender: "#B868FD",
  brilliant: "#FFB1FD",
  thistle: "#F8CFFC",
  beaver: "#96897B",
  dark: "#1A1A1A",
  white: "#FFFFFF",
  gray: "#F5F5F5",
  grayMid: "#E0E0E0",
};

const LEVELS = [
  {
    id: "newbie",
    name: "🫠 Touriste Égaré",
    subtitle: "Tu viens d'atterrir, bienvenue !",
    min: 0, max: 19,
    color: BRAND.maize,
    bg: "#FFFDE7",
    emoji: "🫠",
    description: "Alors comme ça, on découvre Suivi ? T'inquiète, on était tous des touristes un jour. File sur la doc et reviens nous impressionner !",
  },
  {
    id: "explorer",
    name: "🐒 Singe Savant",
    subtitle: "Tu sais cliquer aux bons endroits",
    min: 20, max: 39,
    color: BRAND.uranian,
    bg: "#E8F8FF",
    emoji: "🐒",
    description: "Pas mal ! Tu commences à piger le truc. Encore quelques bananes (pardon, boards) et tu seras dangereux.",
  },
  {
    id: "builder",
    name: "🔧 Bidouilleur Pro",
    subtitle: "Tu bricoles, mais ça tient debout",
    min: 40, max: 59,
    color: BRAND.tiffany,
    bg: "#E6FAF5",
    emoji: "🔧",
    description: "On peut dire que tu gères ! Tes collègues commencent à te demander des conseils. La gloire, quoi.",
  },
  {
    id: "master",
    name: "🧙‍♂️ Sorcier des Boards",
    subtitle: "Tu fais de la magie avec des clics",
    min: 60, max: 79,
    color: BRAND.lavender,
    bg: "#F3E8FF",
    emoji: "🧙‍♂️",
    description: "Abracadabra ! Tes boards sont des œuvres d'art. Les moldus de ton équipe te vénèrent en secret.",
  },
  {
    id: "legend",
    name: "👑 Dieu du Suivi",
    subtitle: "Tu as transcendé la plateforme",
    min: 80, max: 100,
    color: BRAND.shamrock,
    bg: "#E6FFF5",
    emoji: "👑",
    description: "Prosternez-vous ! Tu connais Suivi mieux que ceux qui l'ont codé. On hésite à te proposer un job.",
  },
];

const QUESTIONS = [
  // === NIVEAU 1 : FONDAMENTAUX (questions 1-6) ===
  {
    category: "Fondamentaux",
    difficulty: 1,
    question: "Suivi est une plateforme SaaS qui permet de :",
    options: [
      "Créer des mini-applications visuelles sans coder",
      "Développer des applications mobiles natives",
      "Gérer uniquement des feuilles de calcul",
      "Faire de la comptabilité d'entreprise",
    ],
    correct: 0,
    explanation: "Suivi est une plateforme SaaS française qui permet aux équipes de créer, organiser et partager leurs données sous forme de mini-applications visuelles sans coder.",
  },
  {
    category: "Fondamentaux",
    difficulty: 1,
    question: "Quel est le concept de base qui regroupe un ensemble de boards ou de portails dans Suivi ?",
    options: [
      "Le Projet",
      "L'Espace de travail (Workspace)",
      "Le Dashboard",
      "Le Template",
    ],
    correct: 1,
    explanation: "L'Espace de travail (ou Workspace) est l'objet de base dans Suivi. Il regroupe un ensemble de boards ou de portails, avec des droits d'accès définis par invitation de membres.",
  },
  {
    category: "Fondamentaux",
    difficulty: 1,
    question: "Dans Suivi, qu'est-ce qu'un « Élément » ?",
    options: [
      "Un widget graphique du dashboard",
      "Une ligne de données (comme dans Excel ou un enregistrement de base de données)",
      "Un attribut de type texte",
      "Un connecteur vers une API externe",
    ],
    correct: 1,
    explanation: "Un Élément correspond à une ligne de données (comme dans Excel) ou un enregistrement de base de données. Selon la vue, il peut apparaître comme une carte (Kanban), une ligne (Tableau), etc.",
  },
  {
    category: "Fondamentaux",
    difficulty: 1,
    question: "Quelle est la première étape pour bien démarrer avec Suivi ?",
    options: [
      "Configurer les connecteurs API",
      "Créer un espace de travail",
      "Installer un plugin",
      "Importer une base de données SQL",
    ],
    correct: 1,
    explanation: "La première étape est de créer un espace de travail, puis de créer un board ou un portail selon vos besoins.",
  },
  {
    category: "Fondamentaux",
    difficulty: 1,
    question: "Quelle entreprise édite Suivi ?",
    options: [
      "Atlassian",
      "Visiativ",
      "Bazen Agency",
      "Microsoft",
    ],
    correct: 1,
    explanation: "Suivi est édité par Visiativ Software. Bazen Agency a conçu les brand guidelines, mais l'éditeur du produit est bien Visiativ.",
  },
  {
    category: "Fondamentaux",
    difficulty: 1,
    question: "Quels sont les 2 concepts principaux de Suivi pour structurer les données ?",
    options: [
      "Board et Portail",
      "Page et Widget",
      "Workspace et Template",
      "Vue et Attribut",
    ],
    correct: 0,
    explanation: "Le Board (ensemble d'éléments de données) et le Portail (application structurée mêlant boards et contenus) sont les 2 concepts principaux de Suivi.",
  },

  // === NIVEAU 2 : VUES (questions 7-14) ===
  {
    category: "Vues",
    difficulty: 2,
    question: "Combien de types de vues différentes Suivi propose-t-il pour un board ?",
    options: [
      "5",
      "8",
      "13",
      "20",
    ],
    correct: 2,
    explanation: "Suivi propose 13 vues différentes : Tableau, Kanban, Planning, Formulaire, Carte, Gantt, Feuille de route, Liste/Détails, Calendrier, Dashboard, Bento, Matrice, et Tableau récapitulatif.",
  },
  {
    category: "Vues",
    difficulty: 2,
    question: "Quelle vue est idéale pour afficher un nombre limité d'éléments clés (KPIs, priorités) dans un espace compact sans défilement ?",
    options: [
      "Vue Kanban",
      "Vue Matrice",
      "Vue Bento",
      "Vue Dashboard",
    ],
    correct: 2,
    explanation: "La vue Bento présente les éléments sous forme de compartiments modulaires. Elle offre une vision compacte qui s'adapte automatiquement pour ne jamais scroller, idéale pour les KPIs.",
  },
  {
    category: "Vues",
    difficulty: 2,
    question: "Pour utiliser la vue Carte (Map), quel type d'attribut est indispensable dans le board ?",
    options: [
      "Attribut Date",
      "Attribut Localisation",
      "Attribut Nombre",
      "Attribut Lien",
    ],
    correct: 1,
    explanation: "La vue Carte nécessite impérativement un attribut de type Localisation permettant de fournir un positionnement géographique de chaque élément.",
  },
  {
    category: "Vues",
    difficulty: 2,
    question: "Quelle vue est aussi appelée « swimlane » et permet de cartographier un processus ?",
    options: [
      "Vue Gantt",
      "Vue Planning",
      "Vue Feuille de route",
      "Vue Liste/Détails",
    ],
    correct: 2,
    explanation: "La vue Feuille de route (ou swimlane) permet de présenter un diagramme fonctionnel de cartographie de processus, avec un enchaînement strictement horizontal.",
  },
  {
    category: "Vues",
    difficulty: 2,
    question: "Quelle vue permet de construire des graphiques statistiques à partir de widgets ?",
    options: [
      "Vue Tableau récapitulatif",
      "Vue Dashboard",
      "Vue Matrice",
      "Vue Bento",
    ],
    correct: 1,
    explanation: "La vue Dashboard présente des graphiques de statistiques basés sur les données du board ou des données externes. Elle utilise des widgets (anneau, barres, courbes, nombre, etc.).",
  },
  {
    category: "Vues",
    difficulty: 2,
    question: "La vue Formulaire dans Suivi sert principalement à :",
    options: [
      "Afficher des statistiques",
      "Proposer un formulaire d'ajout d'éléments, y compris pour des utilisateurs externes",
      "Exporter des données en CSV",
      "Créer des relations entre boards",
    ],
    correct: 1,
    explanation: "La vue Formulaire propose un formulaire pour l'ajout de nouveaux éléments, accessible même par des utilisateurs externes. Les champs peuvent être obligatoires ou avoir des valeurs par défaut.",
  },
  {
    category: "Vues",
    difficulty: 2,
    question: "La vue Tableau récapitulatif peut se présenter sous deux formes. Lesquelles ?",
    options: [
      "Grille et Carte",
      "Tableau et Arbre",
      "Liste et Diagramme",
      "Kanban et Planning",
    ],
    correct: 1,
    explanation: "La vue Tableau récapitulatif peut se présenter sous forme de tableau (avec regroupements) ou sous forme d'arbre (avec nœuds pliables).",
  },
  {
    category: "Vues",
    difficulty: 2,
    question: "Quelle vue présente les éléments sous la forme d'un diagramme matriciel avec deux axes et une représentation graphique pondérée ?",
    options: [
      "Vue Dashboard",
      "Vue Bento",
      "Vue Matrice",
      "Vue Feuille de route",
    ],
    correct: 2,
    explanation: "La vue Matrice présente les éléments sous forme de diagramme matriciel avec deux axes valorisés et une représentation plus ou moins importante selon le poids de chaque élément.",
  },

  // === NIVEAU 3 : ATTRIBUTS (questions 15-20) ===
  {
    category: "Attributs",
    difficulty: 3,
    question: "Quelles sont les 3 familles d'attributs dans Suivi ?",
    options: [
      "Texte, Nombre, Date",
      "Contenus de données, Relationnels, Système",
      "Simples, Complexes, Calculés",
      "Primaires, Secondaires, Tertiaires",
    ],
    correct: 1,
    explanation: "Les 3 familles sont : Attributs de contenus de données (Texte, Nombre, Date...), Attributs relationnels (Relation, Lookup, Lien vers un board), Attributs système (Numéro auto, Date de création...).",
  },
  {
    category: "Attributs",
    difficulty: 3,
    question: "L'attribut « Lookup » permet de :",
    options: [
      "Rechercher du texte dans tous les boards",
      "Afficher en lecture seule une donnée provenant d'une relation avec un autre board",
      "Créer un lien hypertexte cliquable",
      "Faire un calcul automatique sur les éléments",
    ],
    correct: 1,
    explanation: "Le Lookup permet de présenter dans le board courant une donnée provenant d'une relation, en lecture seule. La donnée ne peut être modifiée que dans le board source.",
  },
  {
    category: "Attributs",
    difficulty: 3,
    question: "L'attribut « Vote » dans Suivi peut fonctionner de quelle(s) manière(s) ?",
    options: [
      "Uniquement J'aime",
      "J'aime / Je n'aime pas OU attribution d'une note",
      "Uniquement notation étoilée",
      "Vote par classement de préférences",
    ],
    correct: 1,
    explanation: "L'attribut Vote peut être de type J'aime/Je n'aime pas ou attribution d'une note. Chaque membre ne peut voter qu'une seule fois et le vote peut être clos par l'administrateur.",
  },
  {
    category: "Attributs",
    difficulty: 3,
    question: "L'attribut « Checklist / Jalons » permet de définir des éléments qui passent par combien d'états ?",
    options: [
      "2 états (fait / pas fait)",
      "3 états (à faire, en cours, terminée)",
      "4 états (planifié, en cours, en revue, terminé)",
      "5 états personnalisables",
    ],
    correct: 1,
    explanation: "Chaque jalon de la Checklist peut passer par 3 états : à faire, en cours, terminée. Les jalons peuvent prendre des apparences différentes (case cochée ou losange).",
  },
  {
    category: "Attributs",
    difficulty: 3,
    question: "L'attribut « Nombre » dans Suivi peut prendre plusieurs formes. Laquelle n'en fait PAS partie ?",
    options: [
      "Barre de progression en %",
      "Notation avec pictogrammes (étoiles)",
      "Formule de calcul type Excel",
      "Score",
    ],
    correct: 2,
    explanation: "L'attribut Nombre peut être : nombre entier/décimal, progression %, durée, notation avec pictogrammes, ou score. Les formules de calcul Excel ne font pas partie des options.",
  },
  {
    category: "Attributs",
    difficulty: 3,
    question: "Quel attribut permet d'établir un lien vers une vue d'un board dans un autre espace de travail ?",
    options: [
      "Relation",
      "Lookup",
      "Lien vers un board",
      "Lien (URL)",
    ],
    correct: 2,
    explanation: "L'attribut « Lien vers un board » permet d'établir un lien vers une vue d'un board pouvant se trouver dans un autre espace de travail.",
  },

  // === NIVEAU 4 : PRICING & PLANS (questions 21-25) ===
  {
    category: "Pricing & Plans",
    difficulty: 4,
    question: "Combien de plans tarifaires Suivi propose-t-il ?",
    options: [
      "3 (Free, Pro, Enterprise)",
      "4 (Free, Team, Business, Enterprise)",
      "2 (Free, Premium)",
      "5 (Starter, Basic, Pro, Business, Enterprise)",
    ],
    correct: 1,
    explanation: "Suivi propose 4 plans : Free (0€), Team (10€/siège/mois), Business (20€/siège/mois) et Enterprise (45€/siège/mois).",
  },
  {
    category: "Pricing & Plans",
    difficulty: 4,
    question: "Dans le plan Free de Suivi, combien d'éditeurs et de viewers maximum ?",
    options: [
      "1 éditeur, 5 viewers",
      "2 éditeurs, 20 viewers",
      "5 éditeurs, 50 viewers",
      "Illimités",
    ],
    correct: 1,
    explanation: "Le plan Free inclut jusqu'à 2 éditeurs et 20 viewers, avec 500MB de stockage, 2 workspaces et 10 boards.",
  },
  {
    category: "Pricing & Plans",
    difficulty: 4,
    question: "Le générateur PowerPoint est disponible à partir de quel plan ?",
    options: [
      "Free",
      "Team",
      "Business",
      "Enterprise",
    ],
    correct: 2,
    explanation: "Le générateur PowerPoint est disponible à partir du plan Business (20€/siège/mois). Il n'est pas inclus dans Free ni Team.",
  },
  {
    category: "Pricing & Plans",
    difficulty: 4,
    question: "L'accès API et l'intégration PowerBI sont réservés à quel plan ?",
    options: [
      "Team et supérieurs",
      "Business et supérieurs",
      "Enterprise uniquement",
      "Tous les plans",
    ],
    correct: 2,
    explanation: "L'accès API, l'intégration PowerBI, le SSO personnalisé et le Customer Success Manager sont exclusifs au plan Enterprise.",
  },
  {
    category: "Pricing & Plans",
    difficulty: 4,
    question: "Le Guest Access (accès invité éditeur) coûte combien ?",
    options: [
      "Gratuit sur tous les plans",
      "5€/guest sur Business et Enterprise",
      "12€/guest sur Business et Enterprise",
      "Uniquement en Enterprise, sans surcoût",
    ],
    correct: 2,
    explanation: "Le Guest Access éditeur est facturé 12€/guest et est disponible à partir du plan Business. L'accès guest lecteur est inclus dans Business et Enterprise.",
  },

  // === NIVEAU 5 : FONCTIONNALITÉS AVANCÉES (questions 26-30) ===
  {
    category: "Avancé",
    difficulty: 5,
    question: "Un Portail dans Suivi sert principalement à :",
    options: [
      "Stocker des fichiers PDF",
      "Réaliser une application structurée mêlant vues de boards et contenus rédactionnels",
      "Créer des modèles de documents Word",
      "Gérer les droits utilisateurs",
    ],
    correct: 1,
    explanation: "Le Portail permet de réaliser une application structurée mêlant les informations des boards et des contenus annexes, pour fournir une présentation structurée avec vues partagées et pages rédactionnelles.",
  },
  {
    category: "Avancé",
    difficulty: 5,
    question: "Pour créer un board dans Suivi, quelle méthode n'est PAS disponible ?",
    options: [
      "Créer depuis un modèle existant",
      "Importer depuis un fichier CSV",
      "Importer depuis un fichier JSON d'export",
      "Importer directement depuis une base SQL",
    ],
    correct: 3,
    explanation: "On peut créer un board depuis un modèle, par import CSV, par import JSON, ou un board vide. L'import direct depuis une base SQL n'est pas proposé.",
  },
  {
    category: "Avancé",
    difficulty: 5,
    question: "Le connecteur Azure DevOps est disponible à partir de quel plan ?",
    options: [
      "Free",
      "Team",
      "Business",
      "Enterprise",
    ],
    correct: 2,
    explanation: "Le connecteur Azure DevOps est disponible à partir du plan Business, qui inclut également les connecteurs et le générateur PowerPoint.",
  },
  {
    category: "Avancé",
    difficulty: 5,
    question: "Quel type de données peut alimenter un widget de la vue Dashboard en plus des données du board ?",
    options: [
      "Des données d'une base MongoDB",
      "Des données externes via une connexion HTTPS",
      "Des données d'un Google Sheet",
      "Des données d'un fichier Excel local",
    ],
    correct: 1,
    explanation: "La vue Dashboard peut exploiter les données des éléments du board OU des données externes issues d'une connexion HTTPS.",
  },
  {
    category: "Avancé",
    difficulty: 5,
    question: "Quel template Suivi permet de piloter la conformité aux normes ISO 27001, NIS2 et aux référentiels ANSSI ?",
    options: [
      "Template Pilotage - Plan d'action",
      "Template Gouvernance - Audit interne",
      "Template Cyber Sécurité - Mise en conformité",
      "Template Qualité - Certification ISO",
    ],
    correct: 2,
    explanation: "Le template « Cyber Sécurité - Mise en conformité » permet de piloter la conformité cybersécurité (ISO 27001, NIS2, ANSSI, DGA) avec exigences, preuves, avancement et priorisation.",
  },
];

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Badge({ level, size = 120 }) {
  const s = size;
  return (
    <div style={{
      width: s, height: s,
      borderRadius: "50%",
      background: `linear-gradient(135deg, ${level.color}, ${level.bg})`,
      border: `4px solid ${level.color}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: s * 0.4,
      boxShadow: `0 8px 32px ${level.color}44`,
      position: "relative",
      flexShrink: 0,
    }}>
      <span>{level.emoji}</span>
      <div style={{
        position: "absolute", bottom: -8, left: "50%", transform: "translateX(-50%)",
        background: level.color, color: "#fff", fontSize: 10, fontWeight: 700,
        padding: "2px 10px", borderRadius: 20, whiteSpace: "nowrap",
        fontFamily: "'IBM Plex Mono', monospace",
      }}>
        {level.id.toUpperCase()}
      </div>
    </div>
  );
}

function ProgressBar({ current, total }) {
  const pct = ((current) / total) * 100;
  return (
    <div style={{
      width: "100%", height: 6, borderRadius: 3,
      background: BRAND.grayMid, overflow: "hidden",
    }}>
      <div style={{
        height: "100%", borderRadius: 3,
        background: `linear-gradient(90deg, ${BRAND.caribbean}, ${BRAND.shamrock})`,
        width: `${pct}%`,
        transition: "width 0.5s cubic-bezier(.4,0,.2,1)",
      }} />
    </div>
  );
}

export default function SuiviQuiz() {
  const [phase, setPhase] = useState("intro");
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [animKey, setAnimKey] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    setShuffledQuestions(shuffleArray(QUESTIONS));

    // Check for admin mode
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const totalQ = QUESTIONS.length;
  const question = shuffledQuestions[currentQ];

  const getLevel = (pct) => LEVELS.find(l => pct >= l.min && pct <= l.max) || LEVELS[0];

  const validateEmail = (e) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  };

  const startQuiz = () => {
    if (!validateEmail(email)) {
      setEmailError("Merci d'entrer un email valide pour recevoir ton badge !");
      return;
    }
    setEmailError("");
    setPhase("quiz");
  };

  const selectAnswer = (idx) => {
    if (showExplanation) return;
    setSelected(idx);
    setShowExplanation(true);
    if (idx === question.correct) {
      setScore(s => s + 1);
    }
    setAnswers(a => [...a, { qIdx: currentQ, selected: idx, correct: question.correct }]);
  };

  const nextQuestion = () => {
    if (currentQ < totalQ - 1) {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setShowExplanation(false);
      setAnimKey(k => k + 1);
    } else {
      setPhase("results");
      saveResult(scorePct, getLevel(scorePct));
    }
  };

  const saveResult = async (pct, lvl) => {
    try {
      const { error } = await supabase.from('quiz_results').insert([
        {
          email: email,
          score: pct,
          total_questions: totalQ,
          level_name: lvl.name,
          level_id: lvl.id,
          answers: answers
        }
      ]);
      if (error) throw error;
      console.log("Result saved successfully");
    } catch (error) {
      console.error("Error saving result:", error.message);
    }
  };

  const resetQuiz = () => {
    setPhase("intro");
    setCurrentQ(0);
    setSelected(null);
    setShowExplanation(false);
    setScore(0);
    setAnswers([]);
    setEmail("");
    setShuffledQuestions(shuffleArray(QUESTIONS));
    setAnimKey(0);
  };

  const scorePct = Math.round((score / totalQ) * 100);
  const level = getLevel(scorePct);

  const categoryGroups = {};
  if (phase === "results") {
    answers.forEach((a, i) => {
      const q = shuffledQuestions[a.qIdx];
      if (!categoryGroups[q.category]) categoryGroups[q.category] = { correct: 0, total: 0 };
      categoryGroups[q.category].total++;
      if (a.selected === a.correct) categoryGroups[q.category].correct++;
    });
  }

  const cardStyle = {
    background: BRAND.white,
    borderRadius: 16,
    padding: "32px 28px",
    boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
    maxWidth: 680,
    width: "100%",
    margin: "0 auto",
  };

  if (isAdmin) {
    return <AdminDashboard onBack={() => {
      setIsAdmin(false);
      window.history.replaceState({}, '', window.location.pathname);
    }} />;
  }

  return (
    <div ref={containerRef} style={{
      minHeight: "100vh",
      background: `linear-gradient(160deg, #FAFAFA 0%, #F0FDFB 50%, #F5F0FF 100%)`,
      fontFamily: "'Inter', -apple-system, sans-serif",
      padding: "24px 16px",
      color: BRAND.dark,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.05); } }
        @keyframes confetti { 0% { transform:translateY(0) rotate(0deg); opacity:1; } 100% { transform:translateY(-80px) rotate(720deg); opacity:0; } }
        @keyframes slideIn { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 900,
          fontSize: 28,
          letterSpacing: -1,
          color: BRAND.dark,
          marginBottom: 4,
        }}>
          Suivi<span style={{ color: BRAND.neon }}>.</span>
        </div>
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11,
          color: BRAND.beaver,
          textTransform: "uppercase",
          letterSpacing: 2,
        }}>
          Certification Quiz
        </div>
      </div>

      {/* INTRO PHASE */}
      {phase === "intro" && (
        <div style={{ ...cardStyle, animation: "fadeInUp 0.6s ease" }}>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎯</div>
            <h1 style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 800,
              fontSize: 24,
              marginBottom: 8,
              color: BRAND.dark,
            }}>
              Es-tu un vrai expert Suivi ?
            </h1>
            <p style={{ color: BRAND.beaver, fontSize: 14, lineHeight: 1.6 }}>
              30 questions pour tester tes connaissances sur la plateforme Suivi.<br />
              Découvre ton niveau et décroche ton badge de certification !
            </p>
          </div>

          {/* Levels preview */}
          <div style={{
            display: "flex", gap: 8, justifyContent: "center",
            flexWrap: "wrap", marginBottom: 24,
          }}>
            {LEVELS.map(l => (
              <div key={l.id} style={{
                background: l.bg, border: `2px solid ${l.color}`,
                borderRadius: 12, padding: "8px 12px",
                textAlign: "center", minWidth: 100, flex: "0 1 auto",
              }}>
                <div style={{ fontSize: 22 }}>{l.emoji}</div>
                <div style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 9, fontWeight: 600,
                  color: l.color, marginTop: 4,
                }}>
                  {l.min}-{l.max}%
                </div>
                <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.dark }}>
                  {l.name.replace(l.emoji + " ", "")}
                </div>
              </div>
            ))}
          </div>

          {/* Email input */}
          <div style={{ marginBottom: 20 }}>
            <label style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11, fontWeight: 600,
              color: BRAND.beaver,
              display: "block", marginBottom: 6,
            }}>
              TON EMAIL (pour recevoir ton badge)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
              placeholder="jean@entreprise.com"
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: 10,
                border: `2px solid ${emailError ? "#E53E3E" : BRAND.grayMid}`,
                fontSize: 15,
                fontFamily: "'Inter', sans-serif",
                outline: "none",
                transition: "border 0.2s",
                background: BRAND.gray,
              }}
              onFocus={(e) => e.target.style.borderColor = BRAND.caribbean}
              onBlur={(e) => e.target.style.borderColor = emailError ? "#E53E3E" : BRAND.grayMid}
              onKeyDown={(e) => e.key === "Enter" && startQuiz()}
            />
            {emailError && (
              <p style={{ color: "#E53E3E", fontSize: 12, marginTop: 4 }}>{emailError}</p>
            )}
          </div>

          <button
            onClick={startQuiz}
            style={{
              width: "100%",
              padding: "16px 24px",
              background: BRAND.caribbean,
              color: BRAND.white,
              border: "none",
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 700,
              fontFamily: "'Inter', sans-serif",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => e.target.style.background = BRAND.shamrock}
            onMouseOut={(e) => e.target.style.background = BRAND.caribbean}
          >
            Lancer le Quiz 🚀
          </button>

          <p style={{
            textAlign: "center", fontSize: 11,
            color: BRAND.beaver, marginTop: 12,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            ⏱ Environ 10-15 minutes · 📊 30 questions · 🏆 5 niveaux
          </p>
        </div>
      )}

      {/* QUIZ PHASE */}
      {phase === "quiz" && question && (
        <div key={animKey} style={{ ...cardStyle, animation: "fadeInUp 0.4s ease" }}>
          {/* Progress */}
          <div style={{ marginBottom: 20 }}>
            <div style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "center", marginBottom: 8,
            }}>
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 12, fontWeight: 600, color: BRAND.beaver,
              }}>
                Question {currentQ + 1}/{totalQ}
              </span>
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 12, fontWeight: 600,
                color: BRAND.shamrock,
              }}>
                {score} correct{score > 1 ? "s" : ""}
              </span>
            </div>
            <ProgressBar current={currentQ + 1} total={totalQ} />
          </div>

          {/* Category & Difficulty */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            <span style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11, fontWeight: 600,
              background: BRAND.tiffany + "33",
              color: BRAND.caribbean,
              padding: "4px 10px", borderRadius: 20,
            }}>
              {question.category}
            </span>
            <span style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11, fontWeight: 600,
              background: BRAND.mauve + "33",
              color: BRAND.lavender,
              padding: "4px 10px", borderRadius: 20,
            }}>
              {"⭐".repeat(question.difficulty)}
            </span>
          </div>

          {/* Question */}
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: 18,
            lineHeight: 1.5,
            marginBottom: 20,
            color: BRAND.dark,
          }}>
            {question.question}
          </h2>

          {/* Options */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {question.options.map((opt, idx) => {
              let bg = BRAND.gray;
              let border = "transparent";
              let textColor = BRAND.dark;

              if (showExplanation) {
                if (idx === question.correct) {
                  bg = "#E6FFF0";
                  border = BRAND.shamrock;
                }
                if (idx === selected && idx !== question.correct) {
                  bg = "#FFF0F0";
                  border = "#E53E3E";
                }
              } else if (selected === idx) {
                bg = BRAND.uranian + "33";
                border = BRAND.caribbean;
              }

              return (
                <button
                  key={idx}
                  onClick={() => selectAnswer(idx)}
                  style={{
                    padding: "14px 16px",
                    background: bg,
                    border: `2px solid ${border}`,
                    borderRadius: 12,
                    textAlign: "left",
                    cursor: showExplanation ? "default" : "pointer",
                    fontSize: 14,
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    color: textColor,
                    lineHeight: 1.5,
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                  onMouseOver={(e) => { if (!showExplanation) e.currentTarget.style.background = BRAND.uranian + "22"; }}
                  onMouseOut={(e) => { if (!showExplanation) e.currentTarget.style.background = bg; }}
                >
                  <span style={{
                    width: 28, height: 28,
                    borderRadius: "50%",
                    background: showExplanation && idx === question.correct ? BRAND.shamrock : (showExplanation && idx === selected ? "#E53E3E" : BRAND.grayMid),
                    color: showExplanation ? "#fff" : BRAND.dark,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 700, flexShrink: 0,
                    fontFamily: "'IBM Plex Mono', monospace",
                  }}>
                    {showExplanation && idx === question.correct ? "✓" : showExplanation && idx === selected ? "✗" : String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div style={{
              marginTop: 16,
              background: selected === question.correct ? "#E6FFF0" : "#FFF8E6",
              borderRadius: 12,
              padding: "14px 16px",
              animation: "slideIn 0.3s ease",
              borderLeft: `4px solid ${selected === question.correct ? BRAND.shamrock : BRAND.maize}`,
            }}>
              <div style={{
                fontWeight: 700, fontSize: 13, marginBottom: 6,
                color: selected === question.correct ? BRAND.shamrock : "#B7791F",
              }}>
                {selected === question.correct ? "✅ Correct !" : "❌ Pas tout à fait..."}
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: BRAND.dark }}>
                {question.explanation}
              </p>
            </div>
          )}

          {/* Next button */}
          {showExplanation && (
            <button
              onClick={nextQuestion}
              style={{
                marginTop: 16,
                width: "100%",
                padding: "14px",
                background: BRAND.caribbean,
                color: BRAND.white,
                border: "none",
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 700,
                fontFamily: "'Inter', sans-serif",
                cursor: "pointer",
                animation: "fadeInUp 0.3s ease",
              }}
              onMouseOver={(e) => e.target.style.background = BRAND.shamrock}
              onMouseOut={(e) => e.target.style.background = BRAND.caribbean}
            >
              {currentQ < totalQ - 1 ? "Question suivante →" : "Voir mes résultats 🏆"}
            </button>
          )}
        </div>
      )}

      {/* RESULTS PHASE */}
      {phase === "results" && (
        <div style={{ ...cardStyle, animation: "fadeInUp 0.6s ease" }}>
          {/* Badge */}
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ animation: "pulse 2s infinite" }}>
              <Badge level={level} size={120} />
            </div>
            <h1 style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 800,
              fontSize: 22,
              marginTop: 20,
              marginBottom: 4,
              color: BRAND.dark,
            }}>
              {level.name}
            </h1>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 12,
              color: BRAND.beaver,
            }}>
              {level.subtitle}
            </p>
          </div>

          {/* Score */}
          <div style={{
            background: level.bg,
            border: `2px solid ${level.color}`,
            borderRadius: 16,
            padding: "20px",
            textAlign: "center",
            marginBottom: 20,
          }}>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 900,
              fontSize: 48,
              color: level.color,
            }}>
              {scorePct}%
            </div>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 13,
              color: BRAND.beaver,
              marginTop: 4,
            }}>
              {score}/{totalQ} bonnes réponses
            </div>
            <p style={{
              fontSize: 14, marginTop: 12,
              lineHeight: 1.6, color: BRAND.dark,
            }}>
              {level.description}
            </p>
          </div>

          {/* Categories breakdown */}
          <div style={{ marginBottom: 20 }}>
            <h3 style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 12,
              fontWeight: 600,
              color: BRAND.beaver,
              textTransform: "uppercase",
              letterSpacing: 1,
              marginBottom: 12,
            }}>
              Détail par catégorie
            </h3>
            {Object.entries(categoryGroups).map(([cat, data]) => {
              const pct = Math.round((data.correct / data.total) * 100);
              return (
                <div key={cat} style={{ marginBottom: 10 }}>
                  <div style={{
                    display: "flex", justifyContent: "space-between",
                    fontSize: 13, fontWeight: 600, marginBottom: 4,
                  }}>
                    <span>{cat}</span>
                    <span style={{ color: pct >= 60 ? BRAND.shamrock : "#E53E3E" }}>
                      {data.correct}/{data.total} ({pct}%)
                    </span>
                  </div>
                  <div style={{
                    height: 8, borderRadius: 4, background: BRAND.grayMid, overflow: "hidden",
                  }}>
                    <div style={{
                      height: "100%", borderRadius: 4,
                      width: `${pct}%`,
                      background: pct >= 80 ? BRAND.shamrock : pct >= 50 ? BRAND.maize : "#E53E3E",
                      transition: "width 1s ease",
                    }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Certificate box */}
          <div style={{
            background: `linear-gradient(135deg, ${BRAND.caribbean}10, ${BRAND.shamrock}10)`,
            border: `1px dashed ${BRAND.caribbean}`,
            borderRadius: 12,
            padding: 16,
            marginBottom: 20,
            textAlign: "center",
          }}>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 10, fontWeight: 600,
              color: BRAND.beaver,
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
            }}>
              Certificat Suivi
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: BRAND.dark }}>
              {email}
            </div>
            <div style={{
              fontSize: 12, color: BRAND.beaver, marginTop: 4,
              fontFamily: "'IBM Plex Mono', monospace",
            }}>
              Niveau : {level.name} · Score : {scorePct}%
              <br />
              {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              onClick={resetQuiz}
              style={{
                flex: 1,
                minWidth: 140,
                padding: "14px",
                background: BRAND.caribbean,
                color: BRAND.white,
                border: "none",
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 700,
                fontFamily: "'Inter', sans-serif",
                cursor: "pointer",
              }}
              onMouseOver={(e) => e.target.style.background = BRAND.shamrock}
              onMouseOut={(e) => e.target.style.background = BRAND.caribbean}
            >
              🔄 Retenter le Quiz
            </button>
            <button
              onClick={() => {
                const text = `🏆 J'ai obtenu le badge "${level.name}" au Quiz Suivi avec ${scorePct}% ! Testez vos connaissances sur suivi.work`;
                if (navigator.clipboard) navigator.clipboard.writeText(text);
              }}
              style={{
                flex: 1,
                minWidth: 140,
                padding: "14px",
                background: BRAND.white,
                color: BRAND.caribbean,
                border: `2px solid ${BRAND.caribbean}`,
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 700,
                fontFamily: "'Inter', sans-serif",
                cursor: "pointer",
              }}
            >
              📋 Partager mon résultat
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        textAlign: "center",
        marginTop: 24,
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 10,
        color: BRAND.beaver,
      }}>
        Suivi Certification Quiz · Propulsé par Visiativ · doc.suivi.work
      </div>
    </div>
  );
}
