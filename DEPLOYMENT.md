# Déploiement en production

Le front compilé et l'API sont servis par le même processus Node.js. Le front appelle donc `/api/quotes` sur la même origine.

## Variables à configurer sur l'hébergeur

- `MONGODB_URI` : URI d'une base MongoDB accessible depuis l'hébergeur. Une adresse locale telle que `mongodb://127.0.0.1:27017` ne fonctionne pas depuis un hébergement distant.
- `MONGODB_DB_NAME` : nom de base, par exemple `electriciter`.
- `PORT` : port fourni par l'hébergeur. Le serveur écoute sur `0.0.0.0`.
- `FRONTEND_ORIGIN` : laisser vide lorsque le front et l'API partagent le même domaine. Pour des domaines séparés, saisir l'origine exacte du front.

Ne pas ajouter `.env` à l'image ou au dépôt. Configurer les secrets dans le gestionnaire de variables de l'hébergeur.

## Commandes de déploiement

- Installation : `npm ci`
- Construction : `npm run build`
- Démarrage : `npm start`

L'image Docker du dépôt exécute ces étapes de construction puis démarre l'API et le front ensemble.
