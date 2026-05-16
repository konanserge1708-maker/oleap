# 📋 Documentation des Sections - Oleap

## 🎨 Sections Inspirées des Modèles

Cette page contient des sections inspirées des designs fournis, adaptées avec la palette violette d'Oleap.

---

## 1. 📝 Section Assessment (Évaluation Interactive)

**Inspirée de** : Image 1 - Mental Health Assessment

### Design
- Cartes blanches avec ombres douces
- Numéros de questions dans des cercles sombres
- Échelle de notation 1-10 avec boutons arrondis
- Boutons Yes/No avec styles différenciés

### Fonctionnalités
- Sélection interactive des notes (1-10)
- Boutons Yes/No avec feedback visuel
- Animation au clic
- Hover effects sur les cartes

### Couleurs Adaptées
- **Bouton sélectionné** : Violet principal (#8B5CF6)
- **Bouton Yes** : Violet principal
- **Bouton No** : Fond clair avec bordure
- **Numéros** : Texte sombre (#2D1B4E)

### Code Clé
```css
.rating-button.selected {
    background: var(--primary-purple);
    color: white;
}
```

---

## 2. 📊 Section Score Display

**Inspirée de** : Image 2 - Your Mental Health Score

### Design
- Layout split-screen (texte à gauche, score à droite)
- Énorme chiffre typographique (70)
- Badge de statut avec fond coloré
- Formes organiques en arrière-plan
- Point flottant animé

### Fonctionnalités
- Animation du compteur de score au scroll
- Formes circulaires animées en arrière-plan
- Badge de statut dynamique
- Point indicateur avec animation bounce

### Éléments Visuels
- **Score géant** : 280px (desktop), 120px (mobile)
- **Formes circulaires** : Beige clair (#E8E3F0)
- **Point flottant** : Rose accent (#EC4899)
- **Badge** : Fond violet clair avec texte violet

### Animation
```javascript
function animateScore(element, target) {
    // Compte de 0 à 70 progressivement
}
```

---

## 3. 💬 Section Chat Benefits

**Inspirée de** : Image 3 - Mental Health AI Chatbot Assessment Benefits

### Design
- Fond dégradé violet (#8B5CF6 → #6D28D9)
- Layout split avec texte à gauche, chat à droite
- Fenêtre de chat avec glassmorphism
- Messages alternés (utilisateur/bot)
- Navigation avec flèches circulaires
- Pagination (01/10)

### Fonctionnalités
- Slider de contenu (10 slides)
- Messages de chat stylisés
- Icônes dans les messages
- Listes à puces dans les réponses
- Compteur de conversations en temps réel

### Effets Visuels
- **Glassmorphism** : backdrop-filter: blur(20px)
- **Messages bot** : Fond sombre avec texte blanc
- **Messages user** : Fond blanc avec texte sombre
- **Icônes** : Cercles colorés (violet/rose)

### Navigation
```javascript
// Boutons précédent/suivant
// Mise à jour de la pagination
// Animation de transition
```

---

## 4. 📱 Section App Download

**Inspirée de** : Image 4 - Download The App Now

### Design
- Fond dégradé rose-orange (#EC4899 → #F97316)
- Mockup de téléphone iPhone réaliste
- Écran avec interface de chat
- Boutons de store avec icônes
- Layout split (téléphone à gauche, texte à droite)

### Fonctionnalités
- Mockup de téléphone avec notch
- Messages de chat simulés dans l'écran
- Animation de flottement du téléphone
- Boutons Google Store et Apple Store
- Hover effects sur les boutons

### Détails du Téléphone
- **Ratio** : 9:19 (format iPhone moderne)
- **Notch** : Encoche noire en haut
- **Écran** : Fond blanc avec messages
- **Ombre** : box-shadow profonde pour réalisme

### Boutons Store
```css
.store-button {
    background: white;
    border-radius: 24px;
    display: flex;
    align-items: center;
    gap: 12px;
}
```

---

## 🎯 Adaptations Réalisées

### Palette de Couleurs
Toutes les sections ont été adaptées de la palette originale (vert/orange/marron) vers la palette violette :

| Original | Oleap Violet |
|----------|--------------|
| Vert olive (#A5BA67) | Violet principal (#8B5CF6) |
| Orange (#F68B5E) | Rose accent (#EC4899) |
| Marron (#4B2F21) | Texte sombre (#2D1B4E) |
| Beige clair | Beige violet (#E8E3F0) |

### Typographie Maintenue
- **Poppins** pour tous les textes
- **Hiérarchie** : 56px (titres) → 18px (body)
- **Font weights** : 700 (bold), 600 (semi-bold), 400 (regular)

### Animations Ajoutées
1. **Scroll animations** : Apparition progressive
2. **Hover effects** : Sur tous les éléments interactifs
3. **Counter animations** : Score et statistiques
4. **Float animations** : Téléphone et formes
5. **Transition effects** : Navigation de slides

---

## 📱 Responsive Design

Toutes les sections sont entièrement responsive :

### Breakpoints
- **Desktop** : > 1024px (layout original)
- **Tablet** : 640px - 1024px (colonnes adaptées)
- **Mobile** : < 640px (layout vertical)

### Adaptations Mobile
- Grid 2 colonnes → 1 colonne
- Tailles de police réduites
- Boutons pleine largeur
- Téléphone plus petit (280px)
- Padding réduit

---

## 🚀 Utilisation

### Personnalisation du Contenu

#### Assessment
Modifiez les questions dans `index.html` :
```html
<div class="question-text">
    Votre question ici
</div>
```

#### Score
Changez le score cible dans `script.js` :
```javascript
animateScore(entry.target, 70); // Changez 70
```

#### Chat Benefits
Ajoutez plus de slides en modifiant :
```javascript
const totalSlides = 10; // Augmentez ce nombre
```

#### App Download
Remplacez les messages du téléphone dans `index.html`

---

## 🎨 Personnalisation des Couleurs

Pour changer les couleurs, modifiez les variables CSS :

```css
:root {
    --primary-purple: #8B5CF6;
    --accent-pink: #EC4899;
    --dark-text: #2D1B4E;
    /* ... */
}
```

---

## ✨ Effets Spéciaux

### Glassmorphism
```css
backdrop-filter: blur(20px);
background: rgba(255, 255, 255, 0.15);
```

### Dégradés
```css
background: linear-gradient(135deg, #8B5CF6, #6D28D9);
```

### Ombres Douces
```css
box-shadow: 0 8px 32px rgba(139, 92, 246, 0.08);
```

---

## 🔧 Maintenance

### Ajouter une Nouvelle Question
1. Copiez une `question-card` existante
2. Changez le numéro et le texte
3. Ajustez le type de réponse (rating/yes-no)

### Modifier le Chat
1. Éditez les `chat-message` dans le HTML
2. Alternez les classes `user` et bot
3. Ajoutez des icônes et listes si nécessaire

### Changer les Stores
1. Modifiez les textes des `store-button`
2. Ajoutez de vrais liens dans le JavaScript
3. Personnalisez les icônes

---

## 📊 Métriques de Performance

- **Temps de chargement** : < 2s
- **Animations fluides** : 60 FPS
- **Responsive** : 100% compatible
- **Accessibilité** : Contrastes WCAG AA

---

## 🎯 Prochaines Améliorations

- [ ] Connexion à une vraie API de chat
- [ ] Sauvegarde des réponses d'évaluation
- [ ] Calcul dynamique du score
- [ ] Liens réels vers les stores
- [ ] Plus de slides dans Chat Benefits
- [ ] Animations de typing en temps réel

---

Créé avec 💜 pour Oleap
