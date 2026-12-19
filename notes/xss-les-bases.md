# Les bases de la XSS (Cross-Site Scripting)

Leçon apprise le 19 décembre 2026, dans mon laboratoire local.

> ⚠️ Tous les tests sont réalisés uniquement en local ou sur des plateformes d'entraînement autorisées, jamais sur de vrais sites sans autorisation.

## Le principe

Une faille XSS apparaît quand un site prend ce qu'un utilisateur écrit et l'affiche dans la page **sans le nettoyer**. Si l'utilisateur écrit du HTML ou du JavaScript au lieu d'un texte normal, le navigateur des visiteurs l'interprète comme si le site lui-même l'avait écrit.

## L'expérience de mon laboratoire

Le même message, `<h1>Boké</h1>`, affiché de deux façons :

- **Version vulnérable (`innerHTML`)** : le navigateur interprète la balise, le texte s'affiche en gros et en gras, comme un titre. L'utilisateur contrôle l'apparence de la page.
- **Version sécurisée (`textContent`)** : le navigateur affiche les balises en texte brut, sans les interpréter. L'utilisateur ne contrôle rien.

Si l'attaquant injecte du JavaScript au lieu d'un titre, par exemple avec une image piégée, la version vulnérable exécute ce code dans le navigateur des visiteurs : vol de cookies de session, redirection vers un faux site de connexion, modification de la page...

## Les trois types de XSS

| Type | Comment ça marche | Qui est touché |
|---|---|---|
| **Stockée** | Le payload est enregistré dans la base de données (ex. un commentaire piégé) | Tous les visiteurs qui ouvrent la page |
| **Réfléchie** | Le payload est dans un lien piégé | La personne qui clique sur le lien |
| **DOM** | Le JavaScript de la page affiche les données avec `innerHTML` | Les visiteurs de la page concernée |

La XSS stockée est la plus dangereuse : un seul commentaire piégé peut toucher tous les visiteurs.

## La défense

- Afficher les données des utilisateurs en texte brut avec `textContent`, jamais avec `innerHTML`.
- Valider et nettoyer tout ce qui entre dans l'application.
- Ne jamais faire confiance à ce qu'un utilisateur tape.
- Utiliser des cookies `HttpOnly` pour limiter le vol de session, et une Content Security Policy (CSP) en défense supplémentaire.

## Ce que j'ai retenu

La XSS n'est pas un jeu d'affichage : c'est l'exécution du code de l'attaquant dans le navigateur des victimes, avec la confiance qu'elles accordent au site.
