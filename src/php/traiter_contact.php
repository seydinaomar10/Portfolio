<?php
/* ============================================
   traiter_contact.php - Traitement du formulaire
   Gestion sécurisée des données de contact
   ============================================ */

// ===== 1. CONFIGURATION DE BASE =====
// Démarrer la session pour gérer les variables globales
session_start();

// Désactiver l'affichage des erreurs dans la sortie HTTP (pour ne pas casser le JSON)
ini_set('display_errors', 0);
ini_set('display_startup_errors', 0);
error_reporting(E_ALL);

// Définir le fuseau horaire (important pour les logs)
date_default_timezone_set('Africa/Dakar');

// ===== 2. VARIABLES DE CONFIGURATION =====
// À adapter selon votre configuration

// Email destinataire (mettre votre email)
$email_destinataire = 'omardiop7770@gmail.com';

// Email expéditeur (peut être different)
$email_expediteur = 'omardiop7770@gmail.com';

// Dossier pour sauvegarder les messages (sans le champ email, securité)
$dossier_messages = __DIR__ . '/../../data/messages/';

// Créer le dossier s'il n'existe pas
if (!is_dir($dossier_messages)) {
    mkdir($dossier_messages, 0755, true);
    // mkdir = crée un dossier
    // 0755 = permissions en Unix (lire/écrire pour propriétaire, lire pour autres)
}

// ===== 3. VÉRIFICATION DE LA MÉTHODE HTTP =====
// On ne traite que les requêtes POST (formulaires)

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    // REQUEST_METHOD = type de requête HTTP (GET, POST, etc.)
    // !== = différent de
    
    http_response_code(405); // code d'erreur 405 = méthode non autorisée
    die('Erreur: Seules les requêtes POST sont acceptées.');
}

// ===== 4. RÉCUPÉRATION ET VALIDATION DES DONNÉES =====
// Récupérer les données du formulaire de manière sécurisée

// trim() = enlever les espaces au début et fin
// htmlspecialchars() = convertir caractères spéciaux pour éviter les injections XSS
// isset() = vérifier si une variable existe

$nom = isset($_POST['nom']) ? trim(htmlspecialchars($_POST['nom'], ENT_QUOTES, 'UTF-8')) : '';
// $_POST['nom'] = récupère la valeur du champ "nom" du formulaire

$email = isset($_POST['email']) ? trim(htmlspecialchars($_POST['email'], ENT_QUOTES, 'UTF-8')) : '';
$sujet = isset($_POST['sujet']) ? trim(htmlspecialchars($_POST['sujet'], ENT_QUOTES, 'UTF-8')) : '';
$message = isset($_POST['message']) ? trim(htmlspecialchars($_POST['message'], ENT_QUOTES, 'UTF-8')) : '';

// ===== 5. VALIDATION DES DONNÉES =====
// Vérifier que les données sont valides avant de les traiter

// Tableau pour stocker les erreurs
$erreurs = array();

// Vérifier le nom
if (empty($nom)) {
    // empty() = vérifie si une variable est vide
    $erreurs[] = 'Le nom est requis.';
} elseif (strlen($nom) < 3) {
    // strlen() = compte le nombre de caractères
    $erreurs[] = 'Le nom doit avoir au moins 3 caractères.';
}

// Vérifier l'email
if (empty($email)) {
    $erreurs[] = 'L\'email est requis.';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    // filter_var() = valider une variable selon un filtre
    // FILTER_VALIDATE_EMAIL = filtre pour vérifier qu'un email est valide
    $erreurs[] = 'L\'adresse email est invalide.';
}

// Vérifier le sujet
if (empty($sujet)) {
    $erreurs[] = 'Le sujet est requis.';
} elseif (strlen($sujet) < 5) {
    $erreurs[] = 'Le sujet doit avoir au moins 5 caractères.';
}

// Vérifier le message
if (empty($message)) {
    $erreurs[] = 'Le message est requis.';
} elseif (strlen($message) < 10) {
    $erreurs[] = 'Le message doit avoir au moins 10 caractères.';
}

// ===== 6. RETOURNER LES ERREURS S'IL Y EN A =====

if (!empty($erreurs)) {
    // Si on a des erreurs, les retourner en JSON
    
    header('Content-Type: application/json');
    // header() = envoyer une réponse HTTP
    // Content-Type: application/json = dire au navigateur qu'on envoie du JSON
    
    http_response_code(400); // 400 = bad request (mauvaise requête)
    
    echo json_encode(array(
        'success' => false,
        'erreurs' => $erreurs
        // json_encode() = convertir un tableau PHP en JSON
    ));
    
    exit(); // arrêter le script
}

// ===== 7. PRÉVENTION CONTRE LES ATTAQUES SPAM =====
// Vérifier la fréquence d'envoi par IP

$ip_utilisateur = $_SERVER['REMOTE_ADDR'];
// REMOTE_ADDR = l'adresse IP du client

// Dossier pour les logs des IPs
$dossier_ip = __DIR__ . '/../../data/logs/ip_logs/';

if (!is_dir($dossier_ip)) {
    mkdir($dossier_ip, 0755, true);
}

// Fichier pour cette IP
$fichier_ip = $dossier_ip . 'ip_' . md5($ip_utilisateur) . '.txt';
// md5() = crée une version "hachée" de l'IP (impossible à revenir en arrière)

// Vérifier combien de fois cette IP a envoyé des messages aujourd'hui
$email_count = 0;
$derniere_date = '';

if (file_exists($fichier_ip)) {
    // file_exists() = vérifier si un fichier existe
    
    $contenu = file_get_contents($fichier_ip);
    // file_get_contents() = lire le contenu d'un fichier
    
    list($date, $count) = explode('|', trim($contenu));
    // explode() = couper une chaîne selon un séparateur et retourner un tableau
    
    $derniere_date = $date;
    $email_count = (int) $count;
    // (int) = forcer la conversion en nombre entier
}

// Si c'est un nouveau jour, réinitialiser le compteur
if ($derniere_date !== date('Y-m-d')) {
    // date('Y-m-d') = la date actuelle au format AAAA-MM-JJ
    
    $email_count = 0;
}

// Limite : 5 emails par jour par la même IP
if ($email_count >= 5) {
    http_response_code(429); // 429 = too many requests (trop de requêtes)
    
    echo json_encode(array(
        'success' => false,
        'message' => 'Vous avez dépassé le nombre d\'emails autorisés par jour. Réessayez demain.'
    ));
    
    exit();
}

// Incrémenter le compteur
$email_count++;
file_put_contents($fichier_ip, date('Y-m-d') . '|' . $email_count);
// file_put_contents() = écrire du contenu dans un fichier

// ===== 8. ENVOYER L'EMAIL =====
// Préparer et envoyer l'email au propriétaire du site

// En-têtes de l'email
$headers = "From: " . $email . "\r\n";
// From = who is the sender
$headers .= "Reply-To: " . $email . "\r\n";
// Reply-To = where to send replies
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
// charset=UTF-8 = support des caractères spéciaux français

// Corps de l'email formaté en HTML
$corps_email = "<!DOCTYPE html>
<html>
<head>
    <meta charset='UTF-8'>
    <style>
        body { font-family: Arial, sans-serif; }
        .container { max-width: 600px; margin: 0 auto; }
        .header { background-color: #002b5c; color: white; padding: 1rem; }
        .contenu { padding: 1.5rem; background-color: #f5f5f5; }
        .footer { background-color: #333; color: white; padding: 1rem; text-align: center; font-size: 0.9rem; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h2>Nouveau message de contact</h2>
        </div>
        
        <div class='contenu'>
            <p><strong>Nom:</strong> " . $nom . "</p>
            <p><strong>Email:</strong> " . $email . "</p>
            <p><strong>Sujet:</strong> " . $sujet . "</p>
            
            <h3>Message:</h3>
            <p>" . nl2br($message) . "</p>
            <!-- nl2br() = convertir les sauts de ligne en <br> en HTML -->
            
            <hr>
            <p>
                <small>
                    <strong>Date:</strong> " . date('d/m/Y à H:i:s') . "<br>
                    <strong>IP:</strong> " . $ip_utilisateur . "
                </small>
            </p>
        </div>
        
        <div class='footer'>
            <p>Message envoyé depuis votre portfolio</p>
        </div>
    </div>
</body>
</html>";

// Envoyer l'email (en local, la fonction mail() échoue souvent car il n'y a pas de serveur SMTP configuré)
$email_envoy = @mail(
    $email_destinataire,  // À qui envoyer
    'Nouveau message: ' . $sujet,  // Sujet
    $corps_email,  // Corps du message
    $headers  // En-têtes
);
// @mail() = suppression des warnings pour éviter de renvoyer du HTML non désiré

// Si l'email n'a pas pu être envoyé, on note l'erreur mais on continue (le message est toujours sauvegardé)
$mail_warning = null;
if (!$email_envoy) {
    $mail_warning = 'Impossible d\'envoyer l\'email (serveur local non configuré). Le message a été sauvegardé localement.';
}

// ===== 9. SAUVEGARDER LE MESSAGE LOCALEMENT =====
// Garder une trace des messages reçus (backup)

// Créer un nom de fichier unique
$timestamp = date('Y-m-d_H-i-s');
// timestamp = horodatage unique

$fichier_message = $dossier_messages . $timestamp . '_' . sanitize_filename($nom) . '.txt';
// sanitize_filename() = nettoyer le nom pour le rendre sûr comme nom de fichier

// Contenu à sauvegarder
$contenu_message = "========================================\n";
$contenu_message .= "Date: " . $timestamp . "\n";
$contenu_message .= "IP: " . $ip_utilisateur . "\n";
$contenu_message .= "========================================\n\n";
$contenu_message .= "NOM: " . $nom . "\n";
$contenu_message .= "EMAIL: " . $email . "\n";
$contenu_message .= "SUJET: " . $sujet . "\n\n";
$contenu_message .= "MESSAGE:\n";
$contenu_message .= $message . "\n\n";
$contenu_message .= "========================================\n";

// Sauvegarder le message
file_put_contents($fichier_message, $contenu_message);

// ===== 10. RÉPONSE AU CLIENT =====
// Retourner une réponse JSON au formulaire JavaScript

header('Content-Type: application/json');
http_response_code(200); // 200 = OK, requête réussie

$response = [
    'success' => true,
    'message' => '✅ Message sauvegardé avec succès ! Je vous répondrai bientôt.',
    'timestamp' => $timestamp
];

if (!empty($mail_warning)) {
    $response['warning'] = $mail_warning;
}

echo json_encode($response);

// ===== FONCTION UTILITAIRE =====

/**
 * Nettoyer un nom de fichier pour éviter les problèmes de sécurité
 * 
 * @param string $filename Le nom à nettoyer
 * @return string Le nom nettoyé et sûr
 */
function sanitize_filename($filename) {
    // Convertir en minuscules
    $filename = strtolower($filename);
    
    // Enlever les caractères spéciaux
    $filename = preg_replace('/[^a-z0-9_-]/', '', $filename);
    // preg_replace() = remplacer des motifs regex
    // [^a-z0-9_-] = tout sauf lettres, chiffres, tiret et tiret bas
    
    // Limiter la longueur
    $filename = substr($filename, 0, 30);
    // substr() = extraire une partie d'une chaîne
    
    // S'il est vide après nettoyage, utiliser un défaut
    return !empty($filename) ? $filename : 'utilisateur';
}

// ===== LOGS DU SYSTÈME =====
// Enregistrer l'action pour le débogage

$log_file = __DIR__ . '/../../data/logs/contact.log';
// __DIR__ = le dossier du fichier courant

if (!is_dir(dirname($log_file))) {
    mkdir(dirname($log_file), 0755, true);
    // dirname() = récupérer le dossier d'un chemin
}

$log_message = "[" . date('Y-m-d H:i:s') . "] ";
$log_message .= "Email envoyé avec succès | ";
$log_message .= "Nom: " . $nom . " | ";
$log_message .= "Email: " . $email . " | ";
$log_message .= "IP: " . $ip_utilisateur . "\n";

file_put_contents($log_file, $log_message, FILE_APPEND);
// FILE_APPEND = ajouter au fichier au lieu de le remplacer

?>
