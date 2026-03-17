# Portfolio Web - Omar DIOP

## 📋 Description du Projet

Portfolio web professionnel d'Omar DIOP, développeur en formation. Site one-page responsive avec formulaire de contact sécurisé, mode sombre/clair et animations fluides.

**Développé avec** : HTML5 • CSS3 • JavaScript (ES6+) • PHP 7.4+

---

## 🎯 Caractéristiques principales

✅ **Design moderne et responsive** - Adapté desktop, tablette, mobile  
✅ **Formulaire de contact** - Sécurisé avec validation front/back  
✅ **Mode sombre/clair** - Persistance via localStorage  
✅ **Menu mobile** - Navigation hamburger fluide  
✅ **Animations** - Scroll, transitions, effets interactifs  
✅ **Anti-spam** - Protection par IP tracking  

---

## 📁 Structure du projet

```
Portfolio/
│
├── 📄 index.html                    # Page principale
├── 📄 README.md                     # Ce fichier
├── 📄 .gitignore                    # Fichiers à ignorer
│
├── 📁 src/                          # Code source
│   ├── css/
│   │   └── style.css               # Stylesheet principal (400+ lignes)
│   ├── js/
│   │   └── script.js               # Logique interactive (200+ lignes)
│   └── php/
│       └── traiter_contact.php     # Backend formulaire (200+ lignes)
│
├── 📁 assets/                       # Ressources statiques
│   ├── images/                     # Photos, logos, icônes
│   └── files/
│       └── CV.pdf                  # CV à télécharger
│
├── 📁 data/                         # Données et logs
│   ├── messages/                   # Messages du formulaire (auto-créé)
│   └── logs/
│       └── ip_logs/                # Anti-spam: tracking IPs
│
└── 📁 docs/                         # Documentation
    ├── PRD.md                      # Product Requirements Document
    ├── TASKS.md                    # Suivi des tâches
    ├── CHANGELOG.md                # Historique des versions
    └── archive/                    # Documents archivés
```

---

## ⚙️ Installation et utilisation

### Prérequis
- **Serveur web local** : WAMP64, XAMPP ou équivalent
- **PHP 7.4+** avec fonction `mail()` activée

### Démarrage rapide

1. **Cloner/télécharger le projet**
   ```bash
   git clone https://github.com/omardiop/portfolio.git
   cd Portfolio
   ```

2. **Démarrer le serveur local**
   ```bash
   # WAMP64: Démarrer WAMP via l'icon système
   # XAMPP: xampp_start.exe
   ```

3. **Accéder au site**
   ```
   http://localhost/Portfolio/
   ```

### Configuration

#### Email (PHP)
Modifier le fichier `src/php/traiter_contact.php` :
```php
// Ligne ~100 - Définir votre email destinataire
$to = "votre.email@example.com";
```

#### Anti-spam
Configurable dans `src/php/traiter_contact.php` :
```php
$MAX_MESSAGES_PER_IP = 5;        // Messages par IP
$TIME_WINDOW = 24 * 60 * 60;     // Fenêtre (24h)
```

---

## 🎨 Personnalisation

### Couleurs
Éditer `src/css/style.css` - Variables CSS :
```css
:root {
    --primary-color: #002b5c;      /* Bleu marine */
    --secondary-color: #0047ab;    /* Bleu clair */
    --accent-color: #ff6b35;       /* Orange */
}
```

### Contenu
Modifier `index.html` - Sections :
- **Accueil** : Titre, sous-titre, photo (ligne ~30)
- **À propos** : Bio personnelle (ligne ~65)
- **Compétences** : Liste des skills (ligne ~90)
- **Projets** : Portfolio personnel (ligne ~115)
- **Formations** : Diplômes, certifications (ligne ~140)

---

## 🔐 Sécurité

✅ **Validation front-end** - HTML5 natif  
✅ **Validation back-end** - PHP stricte  
✅ **Sanitization** - htmlspecialchars(), filter_var()  
✅ **Anti-XSS** - Nettoyage des entrées utilisateur  
✅ **Anti-spam** - IP tracking et limite de messages  
✅ **Gestion d'erreurs** - Logging sécurisé

---

## 📊 Phases de développement

| Phase | Statut | Détails |
|-------|--------|---------|
| 1 | ✅ Conception | PRD, structure, architecture |
| 2 | ✅ HTML | Structure et sections |
| 3 | ✅ CSS | Styling et responsive |
| 4 | ✅ JavaScript | Interactivité, animations |
| 5 | ✅ PHP | Backend, formulaire, emails |
| 6 | ✅ Contenu | Infos CV, remplissage sections |
| 7 | ⏳ Test | Desktop/Mobile, formulaire |
| 8 | ⏳ Déploiement | GitHub Pages, hosting |

**Progression** : 75% ✅

---

## 📝 TODO - À compléter

- [ ] Remplacer photo placeholder SVG par vraie photo
- [ ] Ajouter objectif professionnel
- [ ] Détailler projets réalisés
- [ ] Ajouter certifications informatiques
- [ ] Lier profil GitHub
- [ ] Lier profil LinkedIn
- [ ] Tester sur navigateurs multiples
- [ ] Déployer en ligne

---

## 🧪 Tests

### Affichage
- [ ] Desktop (1920x1080, 1440x900, 1024x768)
- [ ] Tablette (768x1024, 834x1194)
- [ ] Mobile (375x667, 414x896, 360x800)

### Navigateurs
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Fonctionnalités
- [ ] Navigation menu
- [ ] Menu mobile (hamburger)
- [ ] Mode dark/light
- [ ] Formulaire de contact
- [ ] Scroll animations
- [ ] Liens internes (ancres)

---

## 📞 Contact & Liens

**Email** : o.d74@zig.univ.sn  
**Téléphone** : +221 76 257 76 94  
**Localisation** : Guédiawaye, Sénégal  

**À ajouter** :
- GitHub : [lien](https://github.com)
- LinkedIn : [lien](https://linkedin.com)

---

## 📚 Ressources

- [HTML5 MDN](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [CSS3 Guide](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [JavaScript ES6](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [PHP Documentation](https://www.php.net/docs.php)

---

## 📄 Licence

Ce projet est personnel. Libre d'utilisation pour des fins éducatives ou professionnelles.

---

## ✍️ Auteur

**Omar DIOP** - Développeur en formation  
Licence Management Informatisé des Organisations (UASZ)

---

**Dernière mise à jour** : 12 mars 2026
