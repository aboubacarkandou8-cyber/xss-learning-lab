# Mission 4 : mes premiers payloads

Le 20 décembre 2026, j'ai ajouté à mon laboratoire une Mission 4
« champ libre » : c'est moi qui tape le payload, comme dans un
vrai champ de commentaire, puis je compare l'affichage
vulnérable (`innerHTML`) et l'affichage sécurisé (`textContent`).

## Les portes d'entrée d'une XSS

Un site reçoit ce que l'utilisateur écrit : champ de recherche,
commentaire, pseudo, paramètre dans l'URL. Le problème arrive
quand le site réaffiche cette entrée sans la nettoyer, avec
`innerHTML` : le navigateur de la victime interprète le code
de l'attaquant comme du code du site.

## Les 3 types de XSS

- **Réfléchie** : le payload est dans un lien, il s'exécute
  quand la victime clique. Rien n'est enregistré.
- **Stockée** : le payload est enregistré (commentaire, pseudo)
  et s'exécute pour tous les visiteurs. La plus dangereuse.
- **DOM** : le JavaScript de la page injecte lui-même avec
  `innerHTML`, tout se passe dans le navigateur. C'est le cas
  de mon laboratoire.

## Mes défis réussis

1. Texte normal : les deux cases affichent la même chose.
   Sans balise, `innerHTML` et `textContent` font le même travail.
2. Gras : `<b>Le jour viendras inchallah</b>`
   Case rouge : texte en gras, balises disparues.
   Case verte : balises affichées en toutes lettres.
3. Couleur et taille :
   `<span style="color:green;font-size:30px">Boké</span>`
   Puis ma propre variante en rouge, en changeant un seul mot.
4. JavaScript avec `onerror` :
   `<img src=x onerror="alert('XSS réussie bro')">`
   L'image n'existe pas, le chargement échoue, et mon
   JavaScript s'exécute dans la case vulnérable.
5. Cookie : `<img src=x onerror="alert(document.cookie)">`
   Alerte vide : mon site statique n'a ni compte ni session,
   donc aucun cookie à voler.

## Ce qu'un attaquant ferait à la place de l'alerte

L'alerte est juste la preuve que le code tourne. En vrai,
le code injecté peut voler le cookie de session (si pas
HttpOnly), lire le contenu de la page, agir à la place de
la victime, ou afficher un faux formulaire de connexion.

## La défense

- `textContent` : afficher sans jamais interpréter.
- CSP : le navigateur refuse les scripts non autorisés.
- Cookies HttpOnly : JavaScript ne peut pas lire la session.

Tests faits uniquement dans mon propre laboratoire.
