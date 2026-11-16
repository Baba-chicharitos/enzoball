# Déploiement isolé — instructions uniquement

Aucun VPS, DNS, compte Stripe ou fournisseur mail n’a été modifié. Prévoir un domaine, un utilisateur système, une base PostgreSQL, un service et un port exclusivement dédiés à ENZOBALL. Ne pas réutiliser la configuration d’une application voisine.

## Préparer le livrable

Node 24+, PostgreSQL, HTTPS. Sur machine de build : `npm ci`, `npm run typecheck`, `npm run lint`, `npm test` sur une base `_test`, puis `npm run build`. Le dossier `build/` contient le serveur compilé, le bundle SSR et les assets. Dans le livrable : `npm ci --omit=dev`. Ne pas copier `.local-pg`, `.env.test`, les rapports ou les données locales.

Injecter les variables depuis un fichier protégé ou gestionnaire de secrets : nouvelle `APP_KEY`, `NODE_ENV=production`, `HOST=127.0.0.1`, port dédié (exemple 3340), `APP_URL=https://votre-domaine`, accès DB et SMTP. Garder les interrupteurs d’ouverture à `false` jusqu’aux validations. Sauvegarder avant toute migration et tester la restauration. Depuis le livrable : `node ace migration:run --force`, puis `node ace coach:create` en terminal interactif.

Ne jamais employer de reset, de migration fresh ou de suppression de base en production. Ne pas déployer la configuration trust de l’instance PostgreSQL locale.

## Service systemd indicatif

Adapter les chemins et le binaire Node. Le fichier d’environnement doit être lisible seulement par le compte de service et l’administrateur.

```ini
[Unit]
Description=ENZOBALL
After=network.target

[Service]
Type=simple
User=enzoball
WorkingDirectory=/srv/enzoball/current
EnvironmentFile=/etc/enzoball/production.env
ExecStart=/usr/bin/node bin/server.js
Restart=on-failure
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

## Nginx indicatif

À placer dans un bloc HTTPS dédié, avec les certificats du vrai domaine configurés séparément :

```nginx
server_name votre-domaine;
client_max_body_size 1m;
location / {
    proxy_pass http://127.0.0.1:3340;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Real-IP $remote_addr;
}
```

Ne pas activer de cache partagé pour les comptes. Configurer les proxies de confiance AdonisJS pour l’adresse exacte du reverse proxy, sans accepter aveuglément des en-têtes envoyés depuis Internet. Le rate limit doit voir la vraie IP ; sinon tous les visiteurs peuvent partager le quota du proxy.

## Maintenance et supervision

Exécuter **chaque minute** `node ace coaching:maintain` par un timer systemd dédié, avec le même répertoire et environnement que le serveur. La commande expire les holds, purge les anciens compteurs/jetons et traite l’outbox. Surveiller son code de sortie. `FOR UPDATE SKIP LOCKED` protège le traitement simultané des notifications.

SMTP : `MAIL_TRANSPORT=smtp`, `MAIL_FROM`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `COACH_EMAIL`. TLS direct en 465, STARTTLS requis en 587. Vérifier SPF/DKIM/DMARC et la délivrabilité. Le mode log ne contacte personne. Un crash entre envoi SMTP et commit peut dupliquer un email, jamais une réservation.

Stripe : webhook HTTPS `/stripe/webhook`, événements Checkout listés dans le README, signature et corps brut conservés. Surveiller les événements non livrés, réservations `paid_review`, paiements `review` et `refund_required`. `node ace payments:reconcile ID` relit une Checkout Session connue ; un paiement tardif reste à résoudre manuellement.

Les remboursements ne sont pas automatiques. Les effectuer dans Stripe selon les conditions validées, puis rapprocher les écritures. La V1 ne marque pas automatiquement un remboursement terminé. Si la réponse Checkout a été perdue avant stockage de son ID, retrouver la session dans Stripe par `metadata.booking_id`, faire rejouer le webhook et ne pas recréer aveuglément de paiement.

Surveiller erreurs 5xx, outbox en attente, disque, sauvegardes et restauration. Définir la rétention des messages, contacts, logs et outbox. Les liens de reset dans l’outbox sont sensibles : accès restreint et conservation courte après traitement. Les exports/suppressions de données sont une procédure opérateur contrôlée en V1.

## Autoriser l’ouverture

Après validation humaine des qualifications/carte professionnelle, statut légal, assurance, conditions d’accueil des mineurs, CGV/rétractation/remboursement, confidentialité, photos et tarifs réels : renseigner les trois contenus légaux et définir `PROFESSIONAL_REVIEW_CONFIRMED=true`, `LEGAL_REVIEW_CONFIRMED=true`, puis `BOOKINGS_ENABLED=true`. Ces indicateurs ne vérifient pas automatiquement le droit applicable.

`MINORS_ENABLED=false` reste la valeur par défaut. Un seul profil bénéficiaire par compte, détenu par un adulte. Résoudre ou accepter formellement les alertes de dépendances du README, valider Stripe TEST et SMTP, puis effectuer une revue de sécurité avant exposition publique.
