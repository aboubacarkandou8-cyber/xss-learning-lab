# XSS Learning Lab

Bienvenue dans mon laboratoire de cybersécurité éthique. Ce dépôt rassemble mes exercices et mes notes d'apprentissage en sécurité des applications web et en cybersécurité offensive et défensive.

> ⚠️ **Cadre éthique** : tous les tests présentés ici sont réalisés uniquement en local ou sur des plateformes d'entraînement autorisées (TryHackMe, Root-Me). Ne jamais tester ces techniques sur des systèmes sans autorisation explicite.

## Objectifs

- Comprendre les vulnérabilités XSS (Cross-Site Scripting).
- Apprendre à identifier les injections JavaScript.
- Étudier les méthodes de protection des applications web.
- Documenter ma progression en cybersécurité, room après room.

## Contenu du dépôt

| Fichier | Description |
|---|---|
| `index.html` | Page de démonstration locale : saisie d'un message affichée de façon sécurisée avec `textContent`. |
| `notes/tryhackme-zerologon.md` | Notes sur la room TryHackMe « Zero Logon » (CVE-2020-1472). |

## Le point clé de la démo

Dans `index.html`, le message saisi est affiché avec `textContent` et non avec `innerHTML` :

```js
document.getElementById("resultat").textContent = message;
```

`textContent` traite la saisie comme du texte brut : même si l'utilisateur tape du HTML ou du JavaScript, le navigateur l'affiche sans l'exécuter. C'est une des protections de base contre les XSS stockées et réfléchies.

## Environnement

Laboratoire éducatif destiné aux tests locaux et autorisés. Aucune installation requise : ouvrir `index.html` dans un navigateur suffit.

## Plateformes d'entraînement

- [TryHackMe](https://tryhackme.com)
- [Root-Me](https://www.root-me.org)

## Progression

- ✅ Room TryHackMe « Zero Logon » : théorie terminée (Tasks 1 et 3), labo en cours.
- 🔄 XSS : compréhension des injections et des protections de base.
