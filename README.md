# Luxury Hotel — site vitrine multipage

Projet HTML5, CSS3 et JavaScript vanilla, inspiré de la référence visuelle fournie.

## Lancer le site
Ouvrir `index.html` dans un navigateur ou lancer un serveur local depuis ce dossier :
- VS Code : extension Live Server
- Python : `python -m http.server 8000`, puis ouvrir `http://localhost:8000`

## Pages
Accueil, Chambres, Détail d'une chambre, SPA, Restaurant, Galerie, Réservation, Contact et À propos.

## Lordicon
La bibliothèque Lordicon est chargée dans chaque page via `https://cdn.lordicon.com/lordicon.js`. Les balises `<lord-icon>` utilisent des sources JSON distantes en exemple. Remplacez-les par les URL JSON exactes des icônes choisies dans votre compte/bibliothèque Lordicon et vérifiez les droits d'utilisation avant mise en production. Le site reste utilisable si une icône distante ne charge pas.

## À personnaliser avant publication
- Nom, logo, adresse, téléphone, e-mail et réseaux sociaux.
- Photos, tarifs, descriptions, horaires et informations réelles de l'hôtel.
- URLs et fichiers JSON Lordicon validés.
- Mentions légales, politique de confidentialité et consentement applicable.

## Limites fonctionnelles importantes
Les formulaires et la recherche de dates fonctionnent côté navigateur pour la démonstration. Ils ne transmettent pas de données, ne vérifient pas une disponibilité réelle, ne bloquent pas de chambre et ne confirment aucun paiement. Connecter un backend/API de réservation et un service d'e-mail avant une utilisation commerciale.
Les photographies sont chargées depuis Unsplash et nécessitent une connexion Internet.
