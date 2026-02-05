# 🎯 Suivi Certification Quiz — Guide complet

## 📋 Vue d'ensemble

Le Quiz de Certification Suivi est un module interactif de 30 questions couvrant l'intégralité du produit Suivi, basé sur la documentation officielle (doc.suivi.work) et le fichier de pricing.

---

## 🏆 Les 5 niveaux de certification

| Niveau | Nom | Score | Badge | Description |
|--------|-----|-------|-------|-------------|
| A | 🐣 Petit Poussin | 0-19% | Œuf doré | Découvre Suivi, tout le monde commence ici |
| B | 🧭 Explorateur Curieux | 20-39% | Boussole | Connait les bases, commence à trouver ses repères |
| C | 🏗️ Bâtisseur Aguerri | 40-59% | Grue | Construit des solutions solides, bonne maîtrise |
| D | 🧙 Maître Architecte | 60-79% | Baguette magique | Configurateur avancé, vrai référent Suivi |
| E | 🦄 Légende Suivi | 80-100% | Licorne | Expert ultime, pourrait former les autres |

---

## 📊 Structure du Quiz (30 questions)

### Catégories et répartition

| Catégorie | Nb questions | Difficulté | Sujets couverts |
|-----------|-------------|------------|-----------------|
| Fondamentaux | 6 | ⭐ | SaaS, workspace, board, book, éléments, Visiativ |
| Vues | 8 | ⭐⭐ | 13 vues (Tableau, Kanban, Bento, Matrice, etc.) |
| Attributs | 6 | ⭐⭐⭐ | 3 familles, Lookup, Vote, Checklist, Nombre |
| Pricing & Plans | 5 | ⭐⭐⭐⭐ | Free/Team/Business/Enterprise, Guest access |
| Avancé | 5 | ⭐⭐⭐⭐⭐ | Book, connecteurs, API, templates métier, Azure DevOps |

---

## 🔌 Intégration avec Discourse — 3 options

### Option 1 : Embed via iframe (Recommandée ✅)

La plus simple. Tu héberges le quiz sur un sous-domaine (ex: `quiz.suivi.work`) et tu l'intègres dans Discourse.

**Étapes :**

1. **Déployer le quiz** sur Vercel, Netlify ou un sous-domaine Suivi
2. **Configurer Discourse** pour autoriser l'iframe :
   - Admin → Settings → Content Security Policy → ajouter le domaine du quiz dans `content security policy script src`
   - Ou utiliser un thème Discourse custom
3. **Créer un topic épinglé** avec l'embed :

```html
<!-- Dans un topic Discourse (nécessite un admin) -->
<iframe 
  src="https://quiz.suivi.work" 
  width="100%" 
  height="800" 
  frameborder="0"
  allow="clipboard-write"
></iframe>
```

4. **Activer les iframes** dans Discourse :
   - Admin → Settings → Posting → `allowed iframes` → ajouter `https://quiz.suivi.work`

### Option 2 : Plugin Discourse Surveys

Discourse a un plugin natif [discourse-surveys](https://github.com/discourse/discourse-surveys) qui permet de créer des sondages en Markdown.

**Limites :**
- Pas de scoring automatique
- Pas de badges automatiques liés au score
- Format plus basique (pas de timer, pas d'explications)

**Avantage :** 100% natif dans Discourse

### Option 3 : Solution hybride (Quiz externe + Discourse API)

L'approche la plus riche : le quiz tourne en standalone et communique avec Discourse via son API.

**Architecture :**

```
Quiz React (hébergé) 
    ↓ score + email
Backend API (Node/Python)
    ↓ 
Discourse API
    ├── Attribuer un badge au user
    ├── Créer un post avec le résultat
    └── Mettre à jour le profil utilisateur
```

**Badges Discourse :**
1. Créer 5 badges dans Admin → Badges → New Badge
2. Utiliser l'API Discourse pour attribuer automatiquement :

```bash
# Attribuer un badge via l'API Discourse
curl -X POST "https://forum.suivi.work/user_badges" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Api-Username: system" \
  -F "username=jean.dupont" \
  -F "badge_id=42"
```

---

## 🎨 Badges visuels (suivant la brand guideline Suivi)

Les badges respectent la charte Suivi :
- **Typographies** : Inter (titres) + IBM Plex Mono (données/codes)
- **Couleurs** : Caribbean Current (#006D77), Shamrock (#0E9F6E), Tiffany Blue (#71D6C3)
- **Style** : Cercle avec emoji + barre de couleur de niveau

### Spécifications des badges pour Discourse

Discourse accepte les badges en **PNG 256×256px**. Pour chaque niveau :

| Badge | Couleur principale | Couleur fond | Emoji |
|-------|-------------------|-------------|-------|
| Petit Poussin | #FBEA75 (Maize) | #FFFDE7 | 🐣 |
| Explorateur Curieux | #A3E0FF (Uranian Blue) | #E8F8FF | 🧭 |
| Bâtisseur Aguerri | #71D6C3 (Tiffany Blue) | #E6FAF5 | 🏗️ |
| Maître Architecte | #B868FD (Lavender) | #F3E8FF | 🧙 |
| Légende Suivi | #0E9F6E (Shamrock) | #E6FFF0 | 🦄 |

---

## 💾 Stockage des résultats

### Option simple : Google Sheets / Airtable

Le quiz envoie les résultats à un Google Form ou un webhook :

```javascript
// Webhook après completion du quiz
fetch("https://hooks.zapier.com/hooks/catch/xxx/yyy/", {
  method: "POST",
  body: JSON.stringify({
    email: userEmail,
    score: scorePct,
    level: levelName,
    date: new Date().toISOString(),
    answers: detailedAnswers
  })
});
```

### Option avancée : Backend dédié

Un petit serveur Node.js/Express qui :
1. Reçoit le score
2. Stocke en base (PostgreSQL/MongoDB)
3. Appelle l'API Discourse pour attribuer le badge
4. Envoie un email de certification

---

## 🚀 Plan de déploiement recommandé

### Phase 1 : MVP (1-2 semaines)
- [ ] Déployer le quiz React sur Vercel/Netlify
- [ ] Configurer l'iframe dans un topic Discourse épinglé
- [ ] Webhook vers Google Sheets pour stocker les résultats
- [ ] Créer les 5 badges manuellement dans Discourse

### Phase 2 : Automatisation (2-4 semaines)
- [ ] Backend API pour attribution automatique des badges
- [ ] Email de certification automatique (SendGrid/Resend)
- [ ] Leaderboard dans un topic Discourse dédié

### Phase 3 : Gamification (optionnel)
- [ ] Classement mensuel des meilleurs scores
- [ ] Quiz thématiques (ex: "Quiz Vues", "Quiz Attributs")
- [ ] Système de re-certification annuelle
- [ ] Intégration avec le profil utilisateur Suivi

---

## 📐 Notes techniques

- **Framework** : React (JSX artifact, facilement déployable)
- **Fonts** : Inter + IBM Plex Mono (conformes brand guidelines Suivi)
- **Couleurs** : Palette officielle Suivi (Caribbean Current, Shamrock, Tiffany Blue, etc.)
- **Questions** : 30 questions basées sur doc.suivi.work et Pricing.xlsx
- **Scoring** : Pourcentage simple (bonnes réponses / total)
- **Ordre** : Questions mélangées aléatoirement à chaque tentative
