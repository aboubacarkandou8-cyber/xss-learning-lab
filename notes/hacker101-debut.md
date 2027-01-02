# Hacker101 — début du parcours débutant

Note simple de mes deux premières leçons Hacker101, expliquées en français avec Luciole le 2 janvier 2027.

## Introduction

- Hacker101 est l'école gratuite de HackerOne pour apprendre la sécurité web.
- Le but : trouver des failles avec autorisation, les comprendre, puis expliquer comment les corriger.
- Le défenseur doit protéger toutes les portes. L'attaquant cherche une seule porte faible.
- Burp Proxy sert à voir et modifier les demandes entre le navigateur et le serveur. C'est plus confortable sur ordinateur.
- Un bon rapport de faille explique le titre, la gravité, les étapes pour reproduire, l'impact et la correction.
- Exemple vu : le XSS réfléchi. Le site remet ce que l'utilisateur écrit dans la page sans bien le nettoyer, donc du JavaScript peut s'exécuter dans le navigateur.

## Le Web en profondeur

- Le navigateur envoie une requête au serveur. Le serveur répond avec la page.
- GET sert à lire. POST sert à envoyer des données, par exemple un formulaire.
- HTTP ne se souvient de rien tout seul. Chaque requête est indépendante.
- Quand je me connecte, le serveur donne un cookie de session à mon navigateur, comme un badge.
- Mon navigateur renvoie ce cookie automatiquement au site pour prouver que c'est moi.
- Si quelqu'un vole mon cookie de session, il peut parfois se faire passer pour moi sans mon mot de passe.

## Protéger le cookie

- HttpOnly : JavaScript ne peut pas lire le cookie. Ça aide contre le vol de cookie par XSS.
- Secure : le cookie voyage seulement en HTTPS.
- SameSite : le navigateur limite l'envoi du cookie depuis un autre site. Ça aide contre le CSRF.
- CSRF : un site malveillant essaie de faire envoyer une demande par mon navigateur vers un site où je suis connecté. La défense : SameSite et un jeton CSRF secret.

## Same-Origin Policy

- C'est une règle du navigateur : un site ne doit pas lire les données d'un autre site.
- Une origine = protocole + domaine + port.
- Exemple : https://example.com et https://autre.com ne sont pas la même origine, car le domaine change.
- https://example.com et http://example.com ne sont pas la même origine non plus, car le protocole change.

## À retenir

Je ne dois pas tout retenir par cœur. Je dois comprendre les idées, puis pratiquer petit à petit, seulement sur mes propres laboratoires ou des plateformes autorisées.
