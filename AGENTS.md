# ENZOBALL — Règles permanentes pour Codex

Ce dépôt est celui de la plateforme de coaching football ENZOBALL. Lire `CAHIER_DES_CHARGES.md` avant toute modification significative, puis `PROMPT_CODEX.md` si le développement initial n'est pas terminé.

- Ne modifier que les fichiers de ce dépôt. Ne jamais toucher aux projets voisins ni à un serveur réel sans demande spécifique.
- Préserver les données et migrations existantes ; pas de `migrate:fresh`, reset, suppression de base ou action destructive sur données réelles.
- Priorité : mobile first, UX soignée, fonctionnement métier complet, sécurité, puis optimisation.
- Jamais de faux avis clients, faux diplômes, fausses photos d'Enzo, fausses transactions, faux tarifs présentés comme officiels.
- Secrets uniquement dans les variables d'environnement ; `.env` hors Git ; `.env.example` documenté sans secret.
- Chaque écriture qui concerne un compte, réservation, paiement ou message doit vérifier l'authentification ET l'autorisation côté serveur.
- Les dates sont stockées en UTC et affichées en Europe/Paris ; prix stockés en centimes entiers.
- Les réservations doivent être atomiques et les webhooks Stripe signés et idempotents ; ne jamais confirmer le paiement depuis la seule URL de retour.
- Animation légère et accessible, avec prise en charge `prefers-reduced-motion`.
- Privilégier Node + AdonisJS React/Inertia + PostgreSQL et dépendances légères ; respecter les versions réellement installées.
- Après tout travail, exécuter au maximum les vérifications applicables, et documenter les limites non testées.
- Faire apparaître clairement les bloqueurs de mise en production : statut légal, qualification du coach, encadrement de mineurs, CGV, tarifs, assurance, photos, Stripe, emailing.
