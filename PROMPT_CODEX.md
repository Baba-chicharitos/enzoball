# Prompt prêt à coller dans Codex — ENZOBALL

Tu es un développeur full-stack senior, UI/UX designer spécialisé mobile et architecte logiciel. Tu dois **développer**, dans ce dépôt, une application web réellement fonctionnelle nommée **ENZOBALL**, destinée au coaching individuel de football. Ce n'est **pas** un exercice de maquettage : toutes les interactions affichées doivent être fonctionnelles ou explicitement indisponibles si elles requièrent une configuration externe.

## 0. Mission et méthode de travail

1. Inspecte le dépôt actuel AVANT de le modifier ; si vide, initialise le projet. Ne touche jamais à un dossier frère ni à un autre projet (notamment WebModif, SerranoTool, TaskFlow, etc.). N'écrase pas de données existantes.
2. Lis le fichier `CAHIER_DES_CHARGES.md` et traite-le comme source de vérité fonctionnelle. En cas de doute sur la technique, consulte la documentation officielle compatible avec les versions installées.
3. Réalise tout le travail dans le projet ENZOBALL par lots cohérents. N'attends pas une approbation entre les lots ; fais des hypothèses raisonnables, explicites dans le README. Ne fabrique ni identité professionnelle, ni tarifs « officiels », ni témoignages, ni diplômes, ni résultats réels.
4. À chaque lot, exécute les validations disponibles (typecheck, lint, tests, build), corrige les erreurs, puis passe au suivant. Si un outil externe manque, produis le code fonctionnel et documente précisément le blocage sans simuler un succès.
5. Après chaque lot, décris les fichiers clés modifiés, ce qui fonctionne et la commande de validation. À la fin, fournis un état d'avancement honnête avec la liste des éléments restant à configurer pour mise en ligne.
6. Travaille avec des composants et services maintenables. Évite les fichiers géants, le code mort, les dépendances lourdes, les credentials codés en dur, l'excès de requêtes et les abstractions inutiles.

## 1. Stack cible

- Starter officiel AdonisJS React + Inertia, TypeScript strict, Vite, Lucid ORM, auth session du starter, VineJS et tests compatibles ; Node/npm suivant prérequis officiels actuels.
- PostgreSQL pour la base de données ; migrations versionnées, contraintes SQL, index pertinents ; jeu de seeds utilisable uniquement en environnement local/test.
- CSS natif avec variables de design et composants React réutilisables (ou utilitaires déjà présents dans le starter), Lucide si déjà disponible. Ne pas installer Next.js, Socket.IO, Redis, ni Docker obligatoirement.
- Stripe Checkout pour les paiements, intégration webhook vérifiée. Aucune clé nécessaire pour construire/tester l'UI et la logique locale ; utiliser uniquement les clés de TEST fournies plus tard.
- Localisation française ; euros pour les montants ; fuseau Europe/Paris pour l'affichage des créneaux et UTC pour persistance.

## 2. Vision UX et charte de l'interface

Construis un produit **mobile first** qui ressemble à une marque de coaching football, pas à un dashboard de SaaS générique :

- Couleurs : fond profond `#101B16`, surfaces `#1B2B23`, accent vert vif `#C5F248`, blanc `#F6F8F5` ; contrastes WCAG. Mise en page sobre, premium et sportive.
- Titre ENZOBALL clair et distinctif, titres grands, belles respirations, cartes arrondies, dégradés discrets, éléments inspirés des lignes d'un terrain de foot.
- Hero au-dessus de la ligne de flottaison sur mobile : `PASSE AU NIVEAU SUPÉRIEUR.` ; sous-titre sur séances de coaching personnalisées, bouton principal `Réserver une séance`, bouton secondaire `Découvrir Enzo`.
- Header mobile compact : logo ENZOBALL, accès menu, compte ; barre d'action « Réserver » accessible au pouce sans masquer le contenu ; menu accessible. Header desktop plus complet.
- Photos : utiliser des placeholders graphiques originaux/neutres et désignés comme provisoires tant qu'aucune vraie photo n'est fournie. Ne pas afficher de photo de joueur/coaching prétendant représenter Enzo.
- Pages cohérentes à 360, 390, 430, 768 et 1280 px. Zones tactiles d'au moins 44 px, formulaires avec labels, états focus, messages d'erreur, contrastes, textes descriptifs, pas de débordement horizontal.
- Soigner les interfaces pour : chargement, erreur, vide, confirmation, authentification expirée et absence de créneaux.
- Bon SEO technique des pages publiques : titres, métadonnées, sitemap/robots si pertinent, HTML sémantique, contenu indexable, stratégie SSR ou rendu serveur compatible avec Inertia si réalisable proprement.

## 3. Respect STRICT du croquis transmis

La feuille de départ montre une maquette de téléphone avec les « Articles » parcourus par flèches gauche/droite et plusieurs « Sections ». Implémente dans cet ordre ces cinq cartes de navigation :

1. `Qui est Enzo` → `/enzo`
2. `Manière de travailler` → `/methode`
3. `Réserver une séance` → `/reserver`
4. `Échanger avec Enzo` → `/contact` ou `/messages` si connecté
5. `En savoir plus` → FAQ/prestations

Sur mobile : carrousel horizontal au swipe, boutons précédent/suivant, scroll snap et indicateurs ; sur desktop : grille ou rail adapté. Tous les éléments sont réellement cliquables et accessibles au clavier.

La feuille montre aussi les trois sections personnalisées suivantes :
1. `Vos derniers cours` → historique/derniers entraînements.
2. `Conversation avec le coach` → messagerie privée.
3. `Compléter votre profil` → profil sportif et statut de complétude.

Pour visiteurs anonymes : aperçu de ces fonctionnalités + appel à connexion/inscription ; pas de données privées.

### Animations voulues sur la feuille

A. Petit ballon associé au titre ENZOBALL : par défaut stable ou rotation légère ; lorsqu'on clique sur ce ballon précis, il fait une rotation et un petit rebond « bong ». Ne pas rejouer sans fin au simple scroll. Aucun bruit audio automatique. Prévoir l'activation par clavier.

B. Footballeur stylisé en arrière-plan (dessin SVG original, pas d'image sous copyright) : lors du scroll, une animation contrôlée lui fait frapper un ballon (le ballon part discrètement sur une trajectoire), déclenchée au passage d'une section visible et limitée pour ne pas déranger. Supporter `prefers-reduced-motion` : contenu identique, effet statique. Favoriser `transform`/`opacity` et IntersectionObserver, pas de rendu coûteux à chaque pixel de scroll.

## 4. Pages publiques fonctionnelles

- Accueil `/` : hero, 5 articles, aperçu du coach, méthode, prestations disponibles, rassurance (sans faux avis), FAQ, CTA final, footer.
- `/enzo` : photo à remplacer, biographie éditable, parcours et qualifications **non publiés tant qu'ils ne sont pas renseignés et vérifiés**, vision du coaching.
- `/methode` : diagnostic initial, objectifs, séance personnalisée, suivi, questions pratiques.
- `/seances` : catégories de prestations gérées dans l'admin, durée, prix TTC, description, bouton réserver.
- `/reserver` : véritable calendrier de disponibilités issu de la base, type de séance, horaires disponibles, détails du lieu, sélection du bénéficiaire, résumé, étape paiement.
- `/contact` : formulaire avec validation serveur, anti-spam raisonnable, messages de succès/échec ; pour client connecté, accès à la conversation privée.
- Connexion, inscription, reset mot de passe, déconnexion et affichage conditionnel du menu. Réutiliser l'auth sécurisée du starter et ne pas inventer un système maison.
- Pied de page avec liens légaux : contenus administrables, marqués « à compléter » en développement, et critères bloquant le lancement tant qu'ils sont incomplets.

## 5. Espace joueur

Routes protégées : `/mon-espace`, `/mes-seances`, `/messages`, `/profil`.

- Dashboard : prénom, prochaine séance réelle, derniers cours, accès rapide messagerie, profil à compléter.
- Profil : informations personnelles minimales + informations sportives (poste, niveau déclaré, objectifs ; club facultatif). Édition validée serveur ; tenir compte de la possibilité que le payeur soit parent d'un joueur, sans accès libre du mineur à un compte autonome en V1.
- Séances : historiques à venir/passées/annulées, date/lieu/type/prix/statut paiement, détail et compte rendu partagé s'il existe.
- Messagerie : une conversation privée client↔Enzo, messages texte, date/heure, états vide et non lu, pagination. Polling limité et seulement lorsque la page est visible si utile ; pas de WebSocket obligatoire.

## 6. Back-office d'Enzo

Routes `/admin/*` avec contrôle de rôle côté serveur et protections sur tous les objets. Ne jamais créer un accès admin public. Le compte coach initial doit être créé via commande/seed sûr en environnement dev ou procédure d'invitation documentée en production.

- `/admin` : réservations à venir, demandes, chiffres utiles, conversations non lues.
- `/admin/disponibilites` : créer/éditer/bloquer des créneaux. Éviter collisions et créneaux passés ; affichage Europe/Paris.
- `/admin/prestations` : CRUD prestations et tarifs en centimes ; statut actif/inactif ; ne pas supprimer l'historique des réservations lors d'un changement de tarif.
- `/admin/reservations` : liste/filtres/détail, statuts, annulations documentées, note privée ou compte rendu visible au joueur. Aucun statut « payé » sans validation serveur.
- `/admin/joueurs` : profils/historique autorisés.
- `/admin/messages` : conversations et réponse.
- `/admin/contenus` : textes de homepage, bio, méthode, FAQ ; prévoir upload photo sécurisée uniquement si architecture de stockage prévue, sinon champ d'URL interne sécurisé et placeholders sans fausse fonctionnalité.
- `/admin/reglages` : informations pratiques, coordonnées, politique de réservation/annulation affichée, lieu par défaut.

## 7. Domaines de données et logique serveur

Schémas indicatifs : `users`, `player_profiles`, `session_types`, `availability_slots`, `bookings`, `payments`, `processed_stripe_events`, `conversations`, `messages`, `session_notes`, `site_contents`, `contact_requests`. Adapte les noms au starter et définis les clés étrangères, index et contraintes. Préserve les conventions officielles du framework.

Règles :
- Paiement/prix uniquement décidé côté serveur, valeur en centimes entiers.
- Statuts explicites (ex. hold/pending_payment/confirmed/completed/cancelled/expired ; ne pas confondre booking et payment).
- Prise de créneau **atomique** : deux clients ne peuvent pas payer/valider le même créneau exclusif. Gérer expiration et paiement tardif ; prévoir états de résolution pour cas exceptionnels.
- Bloquer les créneaux passés, inexistants ou déjà réservés. Gérer DST Europe/Paris.
- Paiements avec Stripe Checkout Session créée côté serveur. Vérification du webhook avec corps brut et signature, évènements idempotents stockés par ID, réconciliation possible. La redirection `/paiement/retour` ne prouve JAMAIS le paiement. En dev sans clés Stripe, ne pas annoncer un paiement effectué ; afficher `Paiement non configuré en environnement local` ou utiliser un scénario de test explicitement isolé.
- Configurer l'expiration des réservations provisoires avec mécanisme robuste (nettoyage à la demande et/ou tâche planifiée documentée), pas d'attente de minuteur côté navigateur.
- Autorisation complète : impossible de consulter la réservation, le profil, le message ou les notes internes d'un autre client. Rate limit sur auth/contact/messages. Validation serveur, CSRF, échappement des contenus, cookies sécurisés, secrets dans `.env` ignoré par Git.
- Notifications email via adaptateur configuré. En local, mode log/test sans faux envoi. Prévoir confirmation de réservation, annulation et nouveau message si praticable.

## 8. Mineurs et cadre de publication

Prévoir qu'un **parent responsable** détienne le compte payeur et puisse gérer un profil sportif « joueur bénéficiaire » pour une éventuelle activité avec mineur. Ne pas exposer ni publier les données de joueurs. La décision commerciale d'accepter les mineurs doit être paramétrée et explicitement validée avant activation en production. Pas de données de santé collectées en V1.

Avant mise en ligne, signaler comme bloqueurs de configuration : qualification/carte professionnelle d'éducateur sportif autorisant les séances payantes en France ; identité/coordonnées légales, assurances applicables, CGV et droit de rétractation, politique de remboursement, confidentialité, consentement à l'image, éventuelles autorisations parentales, politique cookies si traceurs utilisés. Ne rédige pas de fausses mentions juridiques prêtes à publier.

## 9. Lots de construction (exécute successivement)

### Lot A — Base & interface publique
- Initialiser/configurer le projet, migrations principales, styles, composants, pages publiques, carrousel, animations légères, routes.
- Résultat attendu : accueil et pages publiques impeccables en mobile/desktop, navigation réelle, pas de CTA inerte, contenu provisoire explicitement indiqué.

### Lot B — Authentification, dashboard, profils, messagerie
- Auth réutilisée, rôle admin, profils, dashboard, historique, conversations persistées.
- Résultat attendu : séparation serveur des comptes et permissions vérifiée par tests.

### Lot C — Admin, disponibilité, réservation, Stripe
- CRUD prestations/créneaux, réservation transactionnelle, checkout Stripe test, webhook authentifié/idempotent, emails.
- Résultat attendu : parcours complet en TEST dès que des clés Stripe et DB sont renseignées, sans double réservation.

### Lot D — Stabilisation et documentation
- Tests automatisés, responsive, a11y de base, référencement, gestion erreurs, optimisation d'images, pages légales non publiables tant que vides.
- Fichiers livrés : `README.md` complet, `.env.example` sans secrets, migrations/seed dev, instructions `npm install`, configuration PG, démarrage, tests, build et déploiement VPS Nginx/systemd **en instructions uniquement**. Ne pas modifier un VPS ou une application tierce de ton initiative.

## 10. Conditions de validation

- Fonctionne réellement après installation des dépendances, configuration de la DB et migrations. Aucune erreur TypeScript/build connue passée sous silence.
- Tous les boutons mènent quelque part ; carrousel tactile et clavier ; animations respectant reduced motion.
- Fonctionnalités réelles derrière `/mon-espace` et `/admin` ; aucune page admin accessible sans autorisation.
- Slots non réservable deux fois, paiements vérifiés côté serveur, tests de webhook dupliqué/échoué.
- Traite les formulaires correctement côté serveur et affiche les erreurs sans perdre les valeurs déjà saisies.
- Affiche les états de chargement/vide/erreur ; expérience 360/390/430/768/1280 px.
- N'annonce jamais le site prêt à vendre tant que le compte de paiement et les obligations professionnelles/légales ne sont pas vérifiés.

## 11. Réponse finale attendue de Codex

Récapitule : (1) fonctionnalités réalisées, (2) arborescence technique utile, (3) commandes exactes pour démarrer en local, (4) tests/build exécutés et résultats, (5) variables d'environnement à définir, (6) limites et points bloquants avant mise en production. Si tu n'as pas pu terminer un lot, décris précisément ce qui manque et ne prétends pas que la fonctionnalité marche.

Commence maintenant par auditer le dépôt puis passe au Lot A, et poursuis jusqu'au Lot D tant que tes outils et le contexte le permettent.
