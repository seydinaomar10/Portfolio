/* ============================================
   script.js - Portfolio Omar DIOP
   Fonctionnalités JavaScript principales
   ============================================ */

// ===== 1. MENU MOBILE INTERACTIF =====
// Cette section gère le menu déroulant sur mobile

// Créer le bouton hamburger dynamiquement au chargement
document.addEventListener('DOMContentLoaded', function() {
    // DOMContentLoaded = événement qui se déclenche quand la page HTML est complètement chargée
    
    // Créer l'élément bouton hamburger
    const hamburger = document.createElement('button');
    hamburger.id = 'hamburger-btn';
    hamburger.innerHTML = '☰'; // le symbole du hamburger
    hamburger.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        position: fixed;
        top: 1rem;
        right: 1rem;
        z-index: 1001;
    `;
    
    // Ajouter le bouton au début de la navigation
    const nav = document.getElementById('main-nav');
    nav.parentElement.insertBefore(hamburger, nav);
    
    // Afficher le bouton seulement sur mobile (écrans < 768px)
    function toggleHamburgerVisibility() {
        if (window.innerWidth <= 768) {
            hamburger.style.display = 'block';
        } else {
            hamburger.style.display = 'none';
            nav.style.display = 'flex'; // afficher le menu sur desktop
        }
    }
    
    // Vérifier la taille de l'écran au démarrage et au redimensionnement
    toggleHamburgerVisibility();
    window.addEventListener('resize', toggleHamburgerVisibility);
    
    // Au clic sur le hamburger, afficher/masquer le menu
    hamburger.addEventListener('click', function() {
        // .style.display vérifie ou change si l'élément est visible
        if (nav.style.display === 'flex') {
            nav.style.display = 'none'; // masquer le menu
        } else {
            nav.style.display = 'flex'; // afficher le menu
        }
    });
    
    // Fermer le menu quand on clique sur un lien
    const navLinks = document.querySelectorAll('#main-nav a');
    // querySelectorAll = sélectionne tous les éléments qui correspondent au sélecteur
    
    navLinks.forEach(link => {
        // forEach = boucle sur chaque lien
        link.addEventListener('click', function() {
            // Si on est sur mobile, fermer le menu après clic
            if (window.innerWidth <= 768) {
                nav.style.display = 'none';
            }
        });
    });
    
    // Fermer le menu quand on clique en dehors (sur le body)
    document.addEventListener('click', function(event) {
        // Vérifier si le clic n'est pas sur le hamburger ou dans le menu
        if (!hamburger.contains(event.target) && !nav.contains(event.target)) {
            // Fermer le menu si ouvert
            if (window.innerWidth <= 768 && nav.style.display === 'flex') {
                nav.style.display = 'none';
            }
        }
    });
});

// ===== 2. MODE SOMBRE / CLAIR =====
// Cette section permet de basculer entre le mode clair et sombre

// Créer le bouton pour basculer le mode
const darkModeBtn = document.createElement('button');
darkModeBtn.id = 'dark-mode-toggle';
darkModeBtn.innerHTML = '🌙'; // la lune pour le mode sombre
darkModeBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    background-color: var(--primary-color);
    border: none;
    color: white;
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    z-index: 999;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
`;

document.body.appendChild(darkModeBtn);

// Effet au survol du bouton
darkModeBtn.addEventListener('mouseover', function() {
    this.style.transform = 'scale(1.1)'; // agrandir légèrement
});

darkModeBtn.addEventListener('mouseout', function() {
    this.style.transform = 'scale(1)'; // revenir à la taille normale
});

// Charger le mode sauvegardé depuis localStorage
// localStorage = espace de stockage dans le navigateur qui persiste après fermeture
const savedMode = localStorage.getItem('darkMode');
if (savedMode === 'enabled') {
    document.body.classList.add('dark-mode');
    darkModeBtn.innerHTML = '☀️'; // afficher le soleil en mode sombre
}

// Ajouter l'événement click au bouton de mode sombre
darkModeBtn.addEventListener('click', function() {
    // Basculer la classe dark-mode sur le body
    document.body.classList.toggle('dark-mode');
    // toggle = ajoute la classe si elle n'existe pas, la supprime si elle existe
    
    // Changer l'icône du bouton
    if (document.body.classList.contains('dark-mode')) {
        // contains = vérifie si la classe existe
        darkModeBtn.innerHTML = '☀️'; // afficher le soleil
        localStorage.setItem('darkMode', 'enabled'); // sauvegarder le choix
    } else {
        darkModeBtn.innerHTML = '🌙'; // afficher la lune
        localStorage.setItem('darkMode', 'disabled'); // sauvegarder le choix
    }
});

// ===== 3. ANIMATIONS AU SCROLL =====
// Cette section ajoute des animations quand on scroll et éléments deviennent visibles

// Intersection Observer = détecte quand un élément devient visible en scrollant
const observerOptions = {
    threshold: 0.1, // déclencher quand 10% de l'élément est visible
    rootMargin: '0px 0px -100px 0px' // ajuste la zone de détection
};

const observer = new IntersectionObserver(function(entries) {
    // entries = liste des éléments observés
    entries.forEach(entry => {
        // entry = chaque élément
        if (entry.isIntersecting) {
            // isIntersecting = vrai si l'élément est visible
            entry.target.style.opacity = '1'; // rendre visible (opacité 100%)
            entry.target.style.transform = 'translateY(0)'; // position normal
            
            // Ajouter une animation fade-in aux h2
            if (entry.target.tagName === 'H2') {
                entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            }
        }
    });
}, observerOptions);

// Observer toutes les sections
const sections = document.querySelectorAll('.section');
sections.forEach(section => {
    section.style.opacity = '0'; // invisible au départ
    section.style.transform = 'translateY(20px)'; // légèrement plus bas
    section.style.transition = 'all 0.6s ease'; // transition smooth
    observer.observe(section); // commencer à observer cet élément
});

// ===== 4. LISSAGE DU SCROLL POUR LES ANCRES =====
// Cette section améliore l'expérience quand on clique sur un lien de navigation

// Fonction pour smooth scroll (défilement lisse)
function smoothScroll(e) {
    e.preventDefault(); // empêcher le scroll par défaut
    
    // Récupérer l'ID de la section vers laquelle on veut aller
    const href = this.getAttribute('href');
    // getAttribute = récupère la valeur d'un attribut HTML
    
    // Trouver l'élément avec cet ID
    const section = document.querySelector(href);
    
    if (section) {
        // Calculer la position de l'élément par rapport au haut de la page
        const offsetTop = section.offsetTop - 60; // -60 pour le menu fixe
        
        // Scroller jusqu'à là avec une animation
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth' // comportement smooth = animation fluide
        });
    }
}

// Appliquer cette fonction à tous les liens de navigation
document.querySelectorAll('#main-nav a').forEach(link => {
    link.addEventListener('click', smoothScroll);
});

// ===== 5. SURLIGNER LE LIEN DE NAVIGATION ACTIF =====
// Mettre en évidence le lien du menu correspondant à la section visible

function highlightActiveLink() {
    // Récupérer la position actuelle du scroll
    const scrollPosition = window.scrollY + 100; // +100 pour compenser le menu
    
    // Parcourir toutes les sections
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        // Vérifier si le scroll est dans cette section
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Récupérer l'ID de la section
            const sectionId = section.getAttribute('id');
            
            // Retirer la classe active de tous les liens
            document.querySelectorAll('#main-nav a').forEach(link => {
                link.style.backgroundColor = ''; // enlever le fond
            });
            
            // Ajouter la classe active au lien correspondant
            const activeLink = document.querySelector(`#main-nav a[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.style.backgroundColor = 'var(--secondary-color)'; // surligner
            }
        }
    });
}

// Déclencher la fonction au scroll
window.addEventListener('scroll', highlightActiveLink);

// ===== 6. PARALLAX EFFECT LÉGER =====
// Effet subtil de parallaxe sur la section hero

window.addEventListener('scroll', function() {
    const hero = document.getElementById('accueil');
    
    // Créer un effet de parallaxe en déplaçant le fond
    const scrolled = window.scrollY;
    const offset = scrolled * 0.5; // les éléments bougent à 50% de la vitesse de scroll
    
    hero.style.backgroundPosition = `center ${offset}px`;
});

// ===== 7. COMPTEUR VISIBLE =====
// Animation d'un compteur visible pour les statistiques (optionnel)

function animateCounter(element, target, duration = 2000) {
    // element = l'élément HTML à modifier
    // target = le nombre vers lequel compter
    // duration = la durée en millisecondes
    
    const start = 0;
    const startTime = Date.now(); // enregistrer le temps de départ
    
    function updateCount() {
        // Calculer combien de temps s'est écoulé
        const elapsed = Date.now() - startTime;
        
        // Calculer le nombre actuel en fonction du progrès
        const progress = Math.min(elapsed / duration, 1); // entre 0 et 1
        const currentCount = Math.floor(start + (target - start) * progress);
        
        // Mettre à jour l'élément
        element.textContent = currentCount;
        
        // Continuer jusqu'à ce qu'on atteigne la cible
        if (progress < 1) {
            requestAnimationFrame(updateCount);
            // requestAnimationFrame = optimisé pour les animations (60fps)
        }
    }
    
    updateCount();
}

// ===== 8. EFFETS INTERACTIFS AUX BOUTONS =====
// Ajouter des effets créatifs au survol des boutons

document.querySelectorAll('.btn').forEach(btn => {
    // Ajouter une animation de pulse au survol
    btn.addEventListener('mouseenter', function() {
        // mouseenter = déclenché quand la souris entre sur l'élément
        this.style.animation = 'pulse 0.6s ease';
    });
});

// Ajouter l'animation pulse au CSS (elle n'existe pas par défaut)
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// ===== 9. GESTION DU FORMULAIRE DE CONTACT =====
// Traitement du formulaire avec AJAX (sans recharger la page)

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    // Écouter le submit du formulaire
    contactForm.addEventListener('submit', function(e) {
        // e = l'événement
        e.preventDefault(); // Empêcher le rechargement de la page
        
        // Créer un message de retour s'il n'existe pas
        let messageDiv = document.querySelector('.form-message');
        if (!messageDiv) {
            messageDiv = document.createElement('div');
            messageDiv.className = 'form-message';
            contactForm.parentElement.insertBefore(messageDiv, contactForm);
        }
        
        // Masquer les messages précédents
        messageDiv.style.display = 'none';
        messageDiv.classList.remove('success', 'error');
        
        // Récupérer les données du formulaire
        const formData = new FormData(this);
        // FormData = objet qui contient toutes les données du formulaire
        // this = le formulaire courant
        
        // Afficher un message de chargement
        const btnSubmit = contactForm.querySelector('button[type="submit"]');
        const btnTexteOriginal = btnSubmit.textContent;
        btnSubmit.textContent = '⏳ Envoi en cours...';
        btnSubmit.disabled = true; // Désactiver le bouton
        
        // Envoyer les données au serveur (utilise l'action du formulaire pour la bonne URL)
        const endpoint = contactForm.getAttribute('action') || 'src/php/traiter_contact.php';

        fetch(endpoint, {
            method: 'POST',
            body: formData
        })
        .then(async response => {
            // Récupérer la réponse textuelle (peut être JSON ou HTML en cas d'erreur)
            const text = await response.text();

            if (!response.ok) {
                // En cas d'erreur HTTP, afficher un message plus clair
                const cleanText = text.replace(/<[^>]*>/g, '').trim();
                throw new Error(`Erreur serveur (${response.status}) : ${cleanText || response.statusText}`);
            }

            try {
                return JSON.parse(text);
            } catch (err) {
                // Afficher une partie de la réponse pour aider au débogage
                const snippet = text.length > 500 ? text.slice(0, 500) + '...' : text;
                throw new Error('Réponse inattendue du serveur (non JSON) : ' + snippet);
            }
        })
        .then(data => {
            // data = les données JSON retournées par le serveur PHP
            
            // Restaurer le bouton
            btnSubmit.textContent = btnTexteOriginal;
            btnSubmit.disabled = false;
            
            // Afficher le message approprié
            if (data.success) {
                // Succès
                messageDiv.className = 'form-message success';
                messageDiv.innerHTML = '<p>✅ ' + data.message + '</p>';

                if (data.warning) {
                    messageDiv.innerHTML += '<p style="margin-top: 0.5rem; font-size: 0.9rem;">⚠️ ' + data.warning + '</p>';
                }

                // Réinitialiser le formulaire
                contactForm.reset(); // reset() = vider tous les champs

                // Retirer le message après 5 secondes
                setTimeout(function() {
                    messageDiv.style.display = 'none';
                }, 5000);
            } else {
                // Erreur
                messageDiv.className = 'form-message error';

                if (data.erreurs && data.erreurs.length > 0) {
                    // Si on a une liste d'erreurs
                    let htmlErreurs = '<p>❌ Des erreurs ont été détectées:</p><ul>';
                    data.erreurs.forEach(erreur => {
                        htmlErreurs += '<li>' + erreur + '</li>';
                    });
                    htmlErreurs += '</ul>';
                    messageDiv.innerHTML = htmlErreurs;
                } else {
                    // Erreur générique
                    messageDiv.innerHTML = '<p>❌ ' + (data.message || 'Une erreur est survenue') + '</p>';
                }
            }

            messageDiv.style.display = 'block';
        })
        .catch(error => {
            // catch() = si une erreur se produit
            // error = l'erreur
            
            btnSubmit.textContent = btnTexteOriginal;
            btnSubmit.disabled = false;
            
            messageDiv.className = 'form-message error';
            messageDiv.innerHTML = '<p>❌ Erreur de connexion: ' + error.message + '</p>';
            messageDiv.style.display = 'block';
            
            console.error('Erreur lors de l\'envoi:', error);
        });
    });
}

// ===== 10. LOGS POUR LE DÉBOGAGE =====
// Messages utiles pour comprendre ce qui se passe

console.log('✅ Script.js chargé avec succès');
console.log('✅ Menu mobile configuré');
console.log('✅ Mode sombre/clair activé');
console.log('✅ Animations au scroll activées');
console.log('✅ Formulaire de contact géré avec AJAX');
console.log('💡 Conseil: Ouvrez la console (F12) pour voir les messages');

// ===== 11. GESTION DES ERREURS =====
// Attraper les erreurs pour ne pas casser le site

window.addEventListener('error', function(e) {
    // error = événement qui se déclenche si une erreur JS survient
    console.error('⚠️ Erreur détectée:', e.message);
    // Vous pouvez envoyer cet erreur à un serveur de logging
});

// ===== FIN DU SCRIPT =====
// Tous les commentaires et explications complètes pour l'apprentissage.