# Vérifications effectuées

Session du 15 novembre 2026, Windows, Node 24.18.0, PostgreSQL 18 isolé dans ce projet. Aucun serveur externe ni base existante utilisé.

| Commande / contrôle | Résultat |
|---|---|
| `node ace migration:run` | 3 migrations appliquées sans réinitialisation |
| `node ace db:seed` | Seed local non destructif réussi, aucun client ou tarif créé |
| `npm run typecheck` | Réussi, backend et React |
| `npm run lint` | Réussi après formatage |
| `npm test` | 15 tests unitaires/HTTP réussis sur `enzoball_test` |
| `npm run test:browser` | 2 workflows Chrome réussis sur la base de test |
| `npm run test:responsive` | Accueil 360/390/430/768/1280, carrousel clavier/indicateurs, menu mobile, pages publiques, reduced motion et absence d’erreur JavaScript vérifiés |
| `npm run build` | Réussi, assets client, TypeScript et bundle SSR |
| Serveur compilé `build/bin/server.js` en mode production local | HTTP 200, titre et H1 déjà rendus dans le HTML ; même contrôle Chrome responsive/navigation réussi |
| `node ace coach:create --help` / `payments:reconcile --help` | Commandes enregistrées ; aucun compte créé ni accès Stripe externe |
| `npm audit` puis `npm audit fix` | 27 alertes transitives restantes : 26 modérées, 1 faible ; aucun downgrade majeur forcé |

Les tests serveur couvrent l’autorisation client/admin, l’isolation des séances/profils/messages et notes privées, la validation/CSRF, le contact persistant, la concurrence et l’expiration, les transitions de paiement, les webhooks signés/idempotents et le reset à usage unique avec révocation des anciennes sessions.

Les captures responsive sont dans `test-results/` et ignorées par Git. Les processus de prévisualisation sont arrêtés après contrôle ; l’instance PostgreSQL locale est conservée sur disque. Instructions de redémarrage dans le README.

Non vérifiés : véritable Checkout Stripe TEST, réception SMTP externe, Safari/iOS physique, audit complet d’accessibilité, charge importante, restauration de sauvegarde et configuration VPS/HTTPS. Les qualifications, autorisations d’encadrement, tarifs et documents juridiques nécessitent une validation humaine. Le site n’est pas déclaré prêt à vendre.
