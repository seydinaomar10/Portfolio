# TESTS - Portfolio Web

Ce fichier liste les tests à réaliser pour valider les fonctionnalités du portfolio et suivre l'avancement étape par étape.

## ✅ Test fonctionnel - Formulaire de contact
- [x] Soumettre un message via le formulaire de contact (réponse JSON attendue)
- [ ] Vérifier que le message est bien sauvegardé dans `data/messages/`
- [ ] Vérifier que la limite anti-spam (5 messages/jour par IP) fonctionne
- [ ] Vérifier l'affichage des erreurs de validation (champs vides, email invalide, sujet trop court, message trop court)
- [ ] Vérifier l'affichage des warnings (SMTP non configuré en local)

## ✅ Tests UI / Responsivité
- [x] Vérifier la navigation (liens de menu) sur desktop
- [x] Vérifier le menu mobile (hamburger) sur écran < 768px
- [x] Tester le mode sombre / clair et sa persistance (localStorage)
- [x] Vérifier les animations de scroll et fade-in sur les sections
- [x] Vérifier la lisibilité des titres en mode sombre (h1, h2, h3, h4)

## ✅ Tests de contenu
- [x] Vérifier l'affichage des sections : Accueil, À propos, Compétences, Projets, Certifications, CV, Contact
- [x] Vérifier que les liens CV, GitHub, LinkedIn et WhatsApp fonctionnent (ou sont bien indiqués comme TODO)

## ✅ Tests de fichiers / logs
- [ ] Vérifier que `data/logs/ip_logs/` contient un fichier par IP après envoi de formulaire
- [ ] Vérifier que `data/messages/` contient un fichier TXT par message envoyé

## 🧪 Tests avancés suggérés (pour un portfolio professionnel)
- [ ] **Performance** : Vérifier le temps de chargement (< 3s), taille des images optimisée
- [ ] **Accessibilité** : Navigation au clavier, contraste des couleurs (WCAG), alt texts sur images
- [ ] **Sécurité** : Vérifier que le formulaire est protégé contre XSS, injection SQL (bien que PHP gère ça)
- [ ] **Cross-browser** : Tester sur Chrome, Firefox, Edge, Safari
- [ ] **SEO** : Balises meta complètes, structure sémantique (h1-h6), URLs propres
- [ ] **Mobile UX** : Touch gestures, swipe entre sections, zoom adapté

## 🧪 Étapes suivantes / Déploiement
- [ ] Préparer le dépôt Git (commits, README à jour)
- [ ] Déployer sur GitHub Pages ou hébergeur (InfinityFree, Netlify, etc.)
- [ ] Tester le formulaire en production (avec SMTP configuré si nécessaire)

---

> Astuce : Cochez chaque case lorsque le test est validé. Utilisez ce fichier comme checklist pour suivre le statut et les prochaines étapes.

