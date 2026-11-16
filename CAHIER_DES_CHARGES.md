# ENZOBALL — Cahier des charges fonctionnel et technique

Version de cadrage : 15 novembre 2026. Statut : projet à développer, **pas** site déjà réalisé.

## 1. Origine et objectif

Source : croquis manuscrit fourni par le porteur du projet. Conserver fidèlement les concepts du croquis, en ajoutant les fonctionnalités indispensables à un service commercial opérationnel.

**Nom** : ENZOBALL. **Promesse éditoriale de travail** : « Passe au niveau supérieur. » (modifiable par Enzo).

**Objectif** : une plateforme de coaching football mobile first sur laquelle un joueur (ou son représentant légal) découvre le coach, sélectionne une prestation, réserve un créneau disponible, paie en ligne, reçoit une confirmation, consulte ses séances et discute avec le coach. Enzo gère tout depuis un tableau de bord privé.

**Public** : joueurs souhaitant progresser. Ne pas présumer du niveau, des qualifications, des tarifs, du lieu exact, des résultats obtenus ou de la tranche d'âge réellement acceptée tant que ces données ne sont pas confirmées.

## 2. Contenu strictement inspiré du dessin

### Rubrique « Articles » (5 éléments de navigation)
1. Qui est Enzo ?
2. Manière de travailler
3. Réserver une séance
4. Échanger avec Enzo
5. En savoir plus

Le croquis montre un téléphone, une barre « Enzo », des flèches précédent/suivant pour naviguer dans les articles, et des sections sous forme de cartes/boutons. Implémenter un carrousel horizontal « Articles » mobile avec boutons, swipe, scroll-snap, indicateurs de position et liens accessibles ; sur grand écran, privilégier une grille lisible. Les articles sont des rubriques/panneaux de présentation, pas nécessairement des articles de blog datés.

### Rubrique « Sections » (3 entrées)
1. Vos derniers cours
2. Conversation avec le coach
3. Compléter votre profil

Ces éléments sont personnalisés pour un utilisateur connecté. Si l'utilisateur est anonyme, présenter l'aperçu avec invitation claire à créer un compte/se connecter et ne jamais afficher de données personnelles.

### Animations
- Ballon dans/près du titre ENZOBALL : rotation et petite impulsion « bong » à chaque clic sur le ballon, déclenchée uniquement à l'interaction ; ne pas perturber les autres liens.
- Silhouette de footballeur en arrière-plan : au scroll, le personnage tire dans un ballon ; animation discrète, non bloquante, décorative, sans dégradation des performances et sans obligation d'animation pour accéder au contenu.
- Prévoir arrêt ou version statique via `prefers-reduced-motion`. SVG/CSS et IntersectionObserver, éviter les animations lourdes, respecter l'accessibilité.

## 3. Identité visuelle proposée (non issue directement du croquis)

- Univers sport premium, énergique mais lisible. Vert très foncé #101B16, surfaces #1B2B23, accent vert électrique #C5F248, blanc #F6F8F5.
- Typographies robustes, titres expressifs, texte français naturel ; pas de cliché de template SaaS, ni emoji omniprésents.
- Photos véritables d'Enzo et de ses séances à intégrer après fourniture ; pendant le développement, utiliser des placeholders graphiques soignés, neutres et clairement provisoires. Aucun témoignage, diplôme, client ou résultat fictif présenté comme réel.
- Approche mobile first : mise en page conçue en 360–430 px, puis tablette et desktop. CTA de réservation visible rapidement, navigation pouce, minimum 44 px pour zones tactiles, textes contrastés, responsive sans débordement horizontal.
- Prendre en compte états de chargement/erreur/vide et animations réduites.

## 4. Arborescence des écrans

### Public
- `/` — accueil : hero ENZOBALL, présentation, carrousel « Articles », méthode, prestations, CTA, FAQ concise.
- `/enzo` — présentation du coach : bio, photo, qualifications vérifiées seulement, approche.
- `/methode` — déroulement d'une séance, objectifs possibles, pour qui, questions fréquentes.
- `/seances` — types de prestations, durée, description, prix TTC lorsqu'il est renseigné.
- `/reserver` — sélection du type de séance + créneau ; récapitulatif avant paiement.
- `/contact` — contact (formulaire sécurisé) et ouverture de conversation pour clients connectés.
- `/connexion`, `/inscription`, `/mot-de-passe-oublie` — compte et authentification.
- `/paiement/retour`, `/paiement/annule` — états du paiement sans fausse confirmation.
- `/mentions-legales`, `/confidentialite`, `/cgv` — pages éditables, à faire valider avant publication.

### Client connecté
- `/mon-espace` — prochaine séance, dernier cours, actions rapides et complétude du profil.
- `/mes-seances` — à venir, passées, annulées ; détail de chaque séance ; suivi et notes visibles du coach.
- `/messages` — conversation privée avec Enzo, historique et indicateur de non-lu.
- `/profil` — coordonnées et profil sportif (poste, niveau, objectifs). Possibilité d'un profil « joueur bénéficiaire » distinct du payeur si un parent inscrit son enfant.

### Enzo (administrateur)
- `/admin` — tableau de bord chiffres simples (séances du jour, à venir, en attente, messages non lus).
- `/admin/disponibilites` — créer, modifier ou bloquer des créneaux ; dates/horaires en Europe/Paris.
- `/admin/reservations` — lire, filtrer, annuler et gérer les séances et leur statut de paiement.
- `/admin/joueurs` — consulter joueurs et historique dans le respect des permissions.
- `/admin/messages` — voir/répondre aux conversations.
- `/admin/prestations` — éditer noms, durées, descriptions, prix et activation.
- `/admin/contenus` — changer les textes, FAQ et photos sans modifier le code.
- `/admin/reglages` — informations commerciales (lieux, politique d'annulation, coordonnées affichées).

## 5. Parcours clés

**Parcours réservation** : arrivée sur l'accueil → lire les prestations → choisir séance → choisir créneau réel → créer compte / se connecter → vérifier informations joueur → confirmer montant et conditions → Stripe Checkout → retour du navigateur EN ATTENTE de confirmation serveur si nécessaire → webhook Stripe vérifié → séance confirmée → courriel de confirmation et affichage dans « Mes séances ».

**Parcours Enzo** : se connecter → créer des créneaux → recevoir réservation payée → consulter profil joueur → échanger → marquer séance comme réalisée → rédiger compte rendu privé ou partagé.

**Parcours joueur** : inscription → renseigner profil sportif → réserver → consulter dernières séances → écrire au coach → voir son évolution qualitative via les retours, sans promettre un score de progression non mesuré.

## 6. Règles métier indispensables

- Les prix sont stockés en **centimes entiers** et calculés côté serveur ; pas de confiance dans un prix transmis par le navigateur.
- Horaires stockés en UTC, présentés en fuseau **Europe/Paris** ; gestion des changements d'heure et des créneaux passés.
- Créneaux d'un seul coach Enzo pour la V1 ; jamais deux réservations confirmées pour le même créneau exclusif.
- Réservation provisoire/hold pendant une durée configurable (proposition : 15 min) ; expiration automatique et vérification de validité lors du paiement ; gestion des paiements tardifs et de leurs cas de remboursement manuel si nécessaire.
- Utiliser une transaction/verrouillage ou une contrainte fiable pour éviter les doubles réservations concurrentes.
- Paiement Stripe Checkout. Validation via **webhook authentifié/idempotent**, pas simplement via redirection « succès ». Traiter échec, annulation, expiration et webhooks dupliqués.
- La messagerie est privée entre le client concerné et Enzo. Pour limiter la complexité du serveur, actualisation raisonnable ou rafraîchissement manuel ; pas besoin de WebSockets en V1.
- Gestion sûre des messages (validation, limite de taille, échappement du rendu, rate limit).
- Les notes internes d'Enzo ne doivent pas être visibles du client ; les comptes rendus « partagés » peuvent l'être.
- Un utilisateur ne consulte que ses propres réservations/profils/messages ; Enzo accède selon ses fonctions.
- Emails transactionnels : inscription (si vérification activée), confirmation de réservation, annulation, notification de nouveau message ; en dev, fournisseur mail de test/log pour éviter des envois réels.
- Ne pas créer de factures ou reçus fiscaux fictifs : prévoir les données et un document commercial à configurer selon le statut réel du professionnel.

## 7. Utilisateurs, mineurs et données personnelles

- Comptes « client » et « coach/admin ». Un client peut être payeur et réserver pour un « joueur bénéficiaire » rattaché à son compte.
- Pour les mineurs, inscription/achat par parent ou représentant légal, selon les modalités qui seront validées avant lancement. Ne pas créer de comptes mineurs autonomes par défaut, ne pas demander de données médicales ou sensibles et ne pas publier les photos des clients sans autorisations nécessaires.
- Champs profil : prénom/nom, contact, poste préféré, niveau déclaré, objectifs, historique de séances. Champ club facultatif ; date de naissance seulement si justifiée par la gestion des âges.
- Informer sur finalités et durée de conservation ; prévoir droit d'accès, modification et demande de suppression, avec conservation légale des données commerciales à gérer.
- Consentement cookies pour traceurs non indispensables seulement si effectivement utilisés ; ne pas installer d'analytics publicitaire par défaut.

## 8. Stack technique proposée

- Node.js compatible avec les prérequis officiels AdonisJS au moment de l'installation ; `npm`.
- AdonisJS **starter kit React + Inertia** : backend, routes, auth, sessions, pages React dans un même projet ; TypeScript strict ; Vite.
- Lucid ORM, migrations, PostgreSQL. Base locale à fournir au projet ; Docker Compose PostgreSQL **optionnel** et non obligatoire, pour conserver une installation légère sur machine de 8 Go de RAM.
- CSS avec tokens et composants réutilisables ; ajouter un framework CSS seulement s'il apporte un bénéfice réel. Lucide pour les icônes. Pas de dépendances lourdes pour les animations.
- Stripe Checkout en mode test ; secrets côté serveur ; webhook traité sur corps brut vérifié.
- Tests : tests backend d'autorisation, disponibilité, conflits de réservation, paiement webhooks, authentification et workflows ; smoke tests responsive et E2E si la configuration le permet.
- VPS existant envisageable pour déploiement : service systemd distinct, configuration Nginx distincte, variables d'environnement protégées, sauvegardes DB et SSL. **Ne jamais modifier les autres applications du VPS** sans action explicitement demandée.

## 9. Entités de base (indicatives, à adapter au starter kit choisi)

| Entité | Champs clés |
|---|---|
| users | id, nom, email unique, hash mot de passe, role, email_verified_at |
| player_profiles | id, owner_user_id, identité joueur, poste, niveau, objectifs, mineur/parent selon règles validées |
| session_types | id, libellé, description, duree_minutes, prix_centimes, actif |
| availability_slots | id, coach_id, debut_utc, fin_utc, actif/bloque |
| bookings | id, user_id, player_profile_id, session_type_id, slot_id, prix_centimes, statut, hold_expires_at, timestamps |
| payments | id, booking_id, stripe_checkout_session_id unique, id paiement, montant, devise, statut |
| processed_stripe_events | stripe_event_id unique, type, date de traitement |
| conversations | id, client_id, coach_id, timestamps |
| messages | id, conversation_id, auteur_id, contenu, lu_at, timestamps |
| session_notes | id, booking_id, coach_id, contenu, visible_client, timestamps |
| site_contents | clé unique, texte/contenu validé, date de modification |
| contact_requests | id, email, contenu, statut, timestamps |

Ne pas stocker de numéros de carte bancaire dans l'application.

## 10. Qualité et critères d'acceptation

1. Le site est agréable et complet en 360/390/430 px, 768 px, 1280+ px ; aucun scroll horizontal parasite.
2. Toutes les rubriques du croquis existent et les cinq liens « Articles » fonctionnent au clic, au swipe et au clavier.
3. Les animations sont activables sans gêner, et désactivées par `prefers-reduced-motion`.
4. Un client s'inscrit, complète son profil, sélectionne une séance et ne peut réserver que des créneaux réels.
5. Deux réservations concurrentes d'un créneau exclusif ne produisent jamais deux séances confirmées.
6. La réservation n'est « confirmée/payée » qu'après notification serveur Stripe validée et traitement idempotent.
7. Un client ne peut lire ni les messages ni les séances d'un autre client.
8. Enzo peut administrer ses horaires, tarifs, réservations, textes et messages sans coder.
9. Les états vides sont soignés : « aucune séance », « aucun message », « aucun créneau », etc.
10. Les formulaires ont une validation serveur et des erreurs lisibles, avec protection CSRF/rate limiting adapté.
11. Les tests/lint/typecheck/build passent ou les limites techniques sont consignées honnêtement.
12. Le dépôt comporte README, `.env.example`, scripts d'installation/test, migrations et seeds de dev sûrs.

## 11. Décisions nécessaires AVANT mise en production

- Photo(s), vraie présentation du coach et qualification professionnelle autorisant l'encadrement rémunéré ; vérification de sa carte professionnelle et des assurances adaptées.
- Adresse/zone d'entraînement, séance à domicile/terrain/club, capacité par créneau.
- Liste des prestations, durées, prix TTC, règles de réservation/annulation/remboursement.
- Activité destinée aux adultes seulement ou aussi aux mineurs, avec parcours adapté.
- Coordonnées, identité/statut de l'entreprise et mentions légales, CGV/rétractation, confidentialité, éventuel médiateur de la consommation.
- Compte Stripe et compte d'envoi d'email à fournir par le professionnel.
- Nom de domaine, vérification de marque ENZOBALL et droits sur photos/logos.

## 12. Ordre de réalisation recommandé

**Phase 1 — Vitrine mobile first** : pages publiques, composants, carrousel, animations, faux contenus signalés, responsive, SEO de base.

**Phase 2 — Auth et espace joueur** : inscription, profil, tableau de bord, historique, messagerie, autorisations.

**Phase 3 — Réservations/paiements** : types de séances, disponibilité, sécurité concurrence, Stripe test, emails, gestion administration.

**Phase 4 — Robustesse/lancement** : tests, correction UX, textes réels, vérifications juridiques, déploiement isolé, sauvegarde et suivi.

**Statut de cadrage** : les éléments non indiqués dans le croquis sont des **propositions de conception**, pas des faits confirmés sur Enzo ou son activité.
