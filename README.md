# ENZOBALL

Application de coaching football en français : AdonisJS **7.6**, React **19.3**, Inertia **3.11** (adaptateur Adonis 5), TypeScript **6**, Lucid **22**, PostgreSQL et Stripe **23**. Node **24+** requis. Les versions exactes sont verrouillées dans `package-lock.json`.

**Développé et testé localement, pas ouvert à la vente.** Aucune prestation, qualification, photo personnelle, transaction ou donnée client inventée. Les réservations et les mineurs restent désactivés par défaut. Les documents juridiques sont des brouillons à compléter.

## Démarrage

Depuis ce dossier uniquement :

```powershell
npm ci
Copy-Item .env.example .env
node ace generate:key
```

Ne pas recopier `.env.example` sur votre `.env` si celui-ci existe déjà. Renseigner `APP_URL`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_DATABASE`. PostgreSQL doit tourner ; aucune clé Stripe n’est nécessaire pour la vitrine, les comptes ou l’administration.

Avec un administrateur PostgreSQL, créer un rôle et une base **dédiés** (pas une base existante) ; dans psql :

```sql
CREATE ROLE enzoball LOGIN;
\password enzoball
CREATE DATABASE enzoball OWNER enzoball;
CREATE DATABASE enzoball_test OWNER enzoball;
```

Puis :

```powershell
node ace migration:run
node ace db:seed
node ace coach:create
npm run dev
```

Ouvrir **http://localhost:3333**. `coach:create` demande nom, email et mot de passe masqué dans le terminal, sans identifiant par défaut ni promotion d’un compte client existant. Se connecter via `/connexion`, puis `/admin`. Le seed local ne crée ni tarifs ni clients, et n’écrase aucun texte existant.

### Installation locale préparée pendant le développement

Une instance PostgreSQL isolée a été créée **dans `.local-pg/`**, sur `127.0.0.1:55439`, avec `enzoball_dev` et `enzoball_test`. Son rôle local est `enzoball` ; l’authentification trust est réservée à cette instance de test liée à la boucle locale. **Ne jamais réutiliser cette configuration en production.** `.env` et `.env.test` locaux sont configurés et ignorés par Git.

Si cette instance est arrêtée, avec les outils PostgreSQL 18 présents dans le PATH :

```powershell
pg_ctl -D .local-pg -l .local-pg/server.log -o "-p 55439 -h 127.0.0.1" start
npm run dev
```

Arrêt de cette seule instance : `pg_ctl -D .local-pg stop`. Ne pas la réinitialiser et ne pas utiliser de commande destructive de base.

## Fonctionnalités

- Vitrine SSR, pages coach/méthode/prestations/FAQ/contact, cinq articles du croquis, trois sections d’espace joueur, menu mobile, carrousel tactile/clavier, animations SVG respectant reduced motion. Polices hébergées localement.
- Inscription adulte, auth session du starter, connexion/déconnexion, reset à usage unique, révocation des sessions après reset.
- Profil privé du joueur bénéficiaire, dashboard et historique réel, notes partagées, messagerie client/coach paginée et non-lus.
- Administration protégée : prestations, prix entiers en centimes, créneaux, réservations et notes, profils, contacts, conversations, contenus, coordonnées et politiques.
- Réservation atomique, expiration serveur, Stripe Checkout au prix serveur, webhook signé/idempotent, gestion des paiements tardifs, annulations et remboursements à traiter.
- File d’emails durable avec adaptateur log/SMTP et commandes de maintenance/réconciliation.

Un compte possède un seul joueur bénéficiaire en V1. Les données de santé sont exclues. L’accueil de mineurs est désactivé tant que les modalités d’encadrement ne sont pas validées. Le compte appartient à un adulte.

## Tests et build

Créer une base dédiée dont le nom se termine par `_test`. Copier les variables locales dans `.env.test`, modifier `NODE_ENV=test`, `DB_DATABASE=enzoball_test`, `SESSION_DRIVER=memory` et, si nécessaire, `PORT`/`APP_URL` vers un port de test libre. Le runner refuse une base sans suffixe `_test`. Les migrations sont appliquées sans réinitialisation ; les fixtures sont ajoutées uniquement à cette base.

```powershell
npm run typecheck
npm run lint
npm test
npm run test:browser
npm run build
```

Les tests navigateur utilisent Chrome installé. Pour Edge, définir `$env:BROWSER_CHANNEL='msedge'`. Aucun navigateur n’est téléchargé automatiquement. Le contrôle responsive public se lance contre le serveur local démarré avec `npm run test:responsive` ; il produit les captures ignorées dans `test-results/`.

Couverture : droits client/admin, propriété des profils/conversations/séances, notes privées, CSRF, validation, concurrence, holds expirés, DST Paris, webhook HTTP signé et dupliqué, montant incorrect, échec/paiement tardif, reset et révocation ; workflows navigateur inscription/profil/message/déconnexion et navigation/création d’une prestation coach.

**Limites externes :** aucun paiement auprès d’un vrai compte Stripe de test, aucun SMTP externe, aucun audit WCAG exhaustif, aucun appareil Safari/iOS physique. Les simulations de webhooks ne sont exécutées que sur `_test` et ne constituent pas des encaissements. Consulter [l’état détaillé des lots](docs/IMPLEMENTATION.md).

`npm audit` a signalé **27 alertes transitives (26 modérées, 1 faible)** : racines `minimatch` et `deepmerge` dans la stack officielle installée. `npm audit fix` compatible n’a pas résolu ces alertes ; les propositions `--force` rétrogradent les versions majeures d’AdonisJS. Elles n’ont pas été appliquées. Une revue et une résolution/acceptation explicite restent nécessaires avant production.

## Configuration

Voir [.env.example](.env.example), sans aucun secret :

| Variables | Usage |
|---|---|
| `NODE_ENV`, `HOST`, `PORT`, `LOG_LEVEL`, `APP_URL`, `APP_KEY` | Application, URL canonique et chiffrement ; clé distincte en production |
| `SESSION_DRIVER` | `cookie` en local/production ; `memory` pour les tests |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_DATABASE`, `DB_SSL` | PostgreSQL ; TLS vérifié si `DB_SSL=true` |
| `BOOKINGS_ENABLED` | Interrupteur final d’ouverture, `false` par défaut |
| `PROFESSIONAL_REVIEW_CONFIRMED`, `LEGAL_REVIEW_CONFIRMED` | Confirmation humaine des validations préalables ; `false` par défaut |
| `MINORS_ENABLED` | Acceptation des mineurs après validation ; `false` par défaut |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Secrets serveur ; uniquement `sk_test_…` hors production |
| `MAIL_TRANSPORT`, `MAIL_FROM`, `COACH_EMAIL` | `log` sans envoi réel ; `smtp` pour l’adaptateur externe |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` | SMTP avec TLS, port 587 ou 465 |

Ne jamais utiliser de variable `VITE_*` pour un secret. `.env*` contenant des secrets, `.local-pg/`, `node_modules/`, builds et captures sont ignorés. Les tables de sessions en base ne sont pas livrées : ne pas choisir `database` sans configurer la migration de sessions correspondante.

### Paiement Stripe en TEST

1. Créer de vraies prestations depuis `/admin/prestations` et des créneaux futurs depuis `/admin/disponibilites`. Le préavis de réservation est de 35 minutes ; le créneau entier est exclusif. Les horaires ambigus au changement d’heure sont refusés.
2. Fournir une clé Stripe de TEST et configurer le webhook `/stripe/webhook`. Événements : `checkout.session.completed`, `checkout.session.expired`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`.
3. Avec Stripe CLI si installé : `stripe listen --forward-to localhost:3333/stripe/webhook`, puis renseigner le secret `whsec_…` retourné dans l’environnement, sans le committer.
4. Pour ouvrir un parcours local de test, renseigner les trois contenus légaux en indiquant clairement leur statut de test, puis les trois indicateurs d’ouverture. Ne pas employer des données de test en production.
5. Réserver avec un compte adulte et un profil appartenant à ce compte. Checkout expire après 30 min ; hold serveur après 35 min. Seul un événement signé avec référence, session, montant et devise cohérents confirme la séance. `/paiement/retour` ne modifie jamais le paiement.

`node ace payments:reconcile ID` relit une Checkout Session connue depuis Stripe. Les observations opérationnelles sont enregistrées avec le préfixe `reconcile:`. Un paiement après expiration ou annulation nécessite une résolution manuelle ; aucun second joueur ne récupère une séance confirmée par ce mécanisme. Une annulation payée signale `refund_required` ; le remboursement reste à effectuer/vérifier dans Stripe.

### Maintenance et emails

Exécuter périodiquement **chaque minute** :

```powershell
node ace coaching:maintain
```

En mode log, les notifications sont enregistrées dans `email_outbox`, puis marquées traitées par cette commande ; aucun envoi réel n’est annoncé. Pour tester un reset local, consulter le corps de la notification correspondante **dans votre base locale**, sans publier le jeton. En SMTP, les messages sont envoyés via TLS. L’outbox peut réessayer après échec ; un crash entre SMTP et commit peut provoquer une notification en double.

## Arborescence utile

```text
app/controllers/       public, comptes, joueur, coach, réservations, reset
app/middleware/        auth, rôle admin, rate limit, partage Inertia
app/services/          réservation/Stripe, emails, dates Paris, ouverture
app/validators/        validation serveur VineJS
commands/              coach:create, coaching:maintain, payments:reconcile
database/migrations/   schéma PostgreSQL et contraintes
database/seeders/      textes locaux uniquement
inertia/pages/         pages React publiques, joueur et coach
inertia/components/    layout, carrousel, illustration, formulaires
tests/                 tests unitaires, HTTP métier et navigateur
scripts/               vérification responsive locale
docs/                  état des lots et instructions d’exploitation
```

## Avant mise en production

Statut et identité légale, coordonnées, qualification/carte professionnelle du coach, assurance, éventuel encadrement de mineurs et autorisations parentales, CGV/rétractation/remboursement, confidentialité/conservation des données, consentement à l’image, tarifs/lieux véritables, photos autorisées, compte Stripe, SMTP et alertes de dépendances : **tous restent à valider**. Aucun texte juridique prêt à publier ni qualification n’a été inventé.

Les trois indicateurs d’ouverture et trois contenus légaux renseignés sont vérifiés côté serveur avant réservation ; ils attestent une validation humaine, sans réaliser de contrôle juridique automatique. Les pages légales restent marquées documents de travail.

Instructions VPS uniquement dans [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Aucun déploiement ni service voisin modifié. Références techniques : [starter officiel](https://github.com/adonisjs/starter-kits/tree/main/inertia-react), [installation AdonisJS](https://docs.adonisjs.com/installation), [SSR Inertia](https://docs.adonisjs.com/guides/frontend/inertia).
