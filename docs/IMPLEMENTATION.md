# État des lots et décisions

## Lot A — Base et interface publique

Starter officiel AdonisJS 7 React/Inertia, PostgreSQL, pages publiques, FAQ/contact et accès au compte. Charte vert profond/vert vif, polices locales, SVG original provisoire, carrousel tactile/clavier, rebond au clic, tir déclenché une seule fois à l’intersection et reduced motion. SSR, métadonnées, sitemap et robots.

Fichiers clés : routes, configurations Vite/Inertia, `inertia/pages/public.tsx`, composants `marketing_sections`, `articles`, `football_art`, `layout` et CSS.

Vérifications : migrations, typecheck, build ; Chrome aux largeurs 360/390/430/768/1280, absence de débordement accueil, navigation publique et reduced motion. Captures ignorées dans `test-results/`. Pas d’audit WCAG exhaustif ni de Safari/iOS physique.

## Lot B — Compte et espace joueur

Auth session du starter, compte adulte, profil bénéficiaire privé, dashboard et historique, notes partagées, messagerie paginée et non-lus avec actualisation manuelle. Reset par jeton hashé, usage unique et expiration à 30 min ; révocation des sessions après reset. Aucune donnée de santé.

Fichiers clés : contrôleurs account/session/password/player, middleware, validateurs, pages auth/player/messages et migrations.

Vérifications : autorisations croisées, notes privées, conversation forgée, CSRF, validation, profil étranger, reset/révocation ; workflow navigateur inscription → profil → message → déconnexion.

## Lot C — Coach et réservation

Admin protégé pour toutes les lectures/écritures : prestations et tarifs, créneaux sans chevauchement, réservations filtrables, annulations motivées, notes privées/partagées, séance réalisée uniquement après sa fin, profils, contacts, messages et contenus. Tarifs/libellés réservés conservés ; dates d’un créneau immuables dès qu’un historique existe. Photo par chemin interne, aucun upload fictif.

Réservation transactionnelle : verrou de ligne + index unique partiel. Dates UTC, affichage Paris, rejet des heures inexistantes/ambiguës. Préavis de 35 min, hold 35 min et Checkout 30 min (minimum Stripe) avec marge réseau. Le créneau entier est exclusif même si la prestation est plus courte. Expiration à la demande et par commande périodique. Prix décidé serveur et clé d’idempotence Checkout.

Webhook signé sur corps brut ; référence, session, montant et devise contrôlés ; déduplication, statut et outbox dans une seule transaction. Paiement tardif en résolution manuelle, retour navigateur sans validation. Annulation payée = remboursement à traiter. Réconciliation depuis Stripe, observations `reconcile:` distinctes des véritables événements Stripe.

Fichiers clés : services booking/launch_readiness/mail/dates, contrôleurs bookings/admin, migrations, composants admin et commandes Ace.

Vérifications : concurrence, expiration, montants incohérents, échecs, paiements tardifs, événements dupliqués et webhook HTTP réellement signé avec secrets de fixtures. Navigation coach et création de prestation par navigateur. **Aucun appel Checkout réel ni SMTP externe : clés/comptes non fournis.**

## Lot D — Stabilisation et documentation

Scripts npm et lockfile, validation française, erreurs et états vides, chargements des formulaires, cookies HttpOnly/SameSite et Secure en production, CSRF, rate limit SQL partagé, historique Inertia chiffré. README, environnement documenté, instructions Nginx/systemd locales uniquement.

## Limites explicites

- Pas de biographie personnelle, photo, qualification, client, tarif officiel ou transaction inventés. Fixtures limitées à une base suffixée `_test`.
- Un seul joueur bénéficiaire par compte adulte. Mineurs désactivés par défaut. Aucun compte mineur autonome.
- Pas de vérification d’email à l’inscription ; notifications de reset dans l’outbox. Mode log sans envoi réel.
- Annulation client demandée au coach par messagerie ; décisions et remboursements opérés selon les conditions validées.
- Aucun reçu fiscal, facture officielle, remboursement automatique ou traitement des litiges Stripe. Exports/suppressions de compte par procédure opérateur à définir.
- Aucun upload, analytics, WebSocket, Redis ou Docker imposé. Vraies photos à installer dans `public/images/` par un opérateur autorisé.
- Documents juridiques toujours marqués de travail ; leur saisie ne vaut pas validation.
- 120 prochains créneaux exposés ; listes admin/conversations paginées. Historique joueur non paginé, à adapter avant un volume important.
- Rate limit : 20 requêtes/10 min par route et compte ou IP. Configurer le reverse proxy avant production.
- Outbox persistante ; un incident SMTP après envoi mais avant commit peut dupliquer un email. Rétention à définir.
- Les tests ne prouvent ni les qualifications, ni la conformité légale, ni la délivrabilité mail, ni le compte Stripe externe. Alertes npm détaillées dans le README.
- Aucun répertoire `.git` initial : aucun commit ou dépôt distant créé.
