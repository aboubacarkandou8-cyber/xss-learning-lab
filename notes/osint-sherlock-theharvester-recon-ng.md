# OSINT : Sherlock, theHarvester, Recon-ng

L'OSINT, c'est la reconnaissance à partir d'informations publiques, sans mot de passe.

- Sherlock : on lui donne un pseudo, il vérifie sur des centaines de sites si un compte avec ce pseudo existe. Même pseudo partout = comptes reliés entre eux, risque de phishing ciblé. Trouver un pseudo ne prouve pas que c'est la même personne.
  Commande : `python3 sherlock mon-pseudo`
- theHarvester : il récolte ce qui est public sur un domaine, e-mails publics, sous-domaines, noms d'hôtes, depuis les moteurs de recherche et les sources publiques. Aucun mot de passe nécessaire.
  Commande : `theHarvester -d example.com -b duckduckgo`
- Recon-ng : boîte à outils modulaire de reconnaissance, résultats rangés dans une base de données organisée.
  Commandes : `recon-ng`, puis `modules load ...`, `options set SOURCE example.com`, `run`

Défense :
- Profil personnel privé, pseudos différents pour les comptes sensibles
- Mot de passe long et unique pour chaque compte
- Authentification à deux facteurs
- Ne pas publier d'informations sensibles, fermer les sous-domaines inutilisés

Pratique uniquement sur ses propres comptes, son labo ou une cible autorisée.
