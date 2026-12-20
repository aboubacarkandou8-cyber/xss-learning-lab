# Défenses avancées : CSP et cookies HttpOnly

## Les couches de défense contre la XSS

Aucun site n'est invulnérable à 100 %. Le but est d'empiler
plusieurs couches, pour qu'une faille dans l'une soit rattrapée
par les autres.

1. `textContent` au lieu de `innerHTML` : le navigateur affiche
   le texte de l'utilisateur comme du texte, jamais comme du code.
2. HTTPS : la connexion entre le visiteur et le site est chiffrée.
3. Site statique : pas de base de données, pas de comptes,
   donc moins de choses à voler ou à casser.
4. CSP : le navigateur refuse les scripts non autorisés.
5. Cookies HttpOnly : JavaScript ne peut pas lire le cookie
   de session, donc une XSS ne peut pas le voler.

## La CSP (Content Security Policy)

La CSP est une règle que le site donne au navigateur :
« voici les scripts qui ont le droit de tourner sur ma page ».

Sur un serveur, elle s'envoie dans un en-tête HTTP :

    Content-Security-Policy: default-src 'self'; script-src 'self'

- `default-src 'self'` : par défaut, tout doit venir de mon site.
- `script-src 'self'` : les scripts doivent venir de mon site.

Sur GitHub Pages, on ne peut pas régler les en-têtes du serveur,
mais on peut mettre la même règle dans une balise meta du `<head>` :

    <meta http-equiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self'">

Attention : avec `script-src 'self'`, le JavaScript écrit
directement dans la page (inline) est bloqué, même le sien.
Il faut donc déplacer le JavaScript dans un fichier séparé,
par exemple `script.js`, appelé par la page :

    <script src="script.js"></script>

C'est comme ça que font les vrais sites : le HTML d'un côté,
le JavaScript de l'autre, et la CSP qui surveille.

## Les cookies HttpOnly

Quand tu te connectes à un site, le serveur te donne souvent
un cookie de session : c'est ta carte d'identité temporaire.
Si une XSS peut lire ce cookie avec `document.cookie`,
l'attaquant peut le voler et se connecter à ta place.

Un cookie HttpOnly règle ce problème : le navigateur l'envoie
au serveur, mais JavaScript n'a pas le droit de le lire.

Il se crée côté serveur, dans un en-tête :

    Set-Cookie: session=...; HttpOnly; Secure; SameSite=Strict

- `HttpOnly` : invisible pour JavaScript.
- `Secure` : envoyé seulement en HTTPS.
- `SameSite=Strict` : pas envoyé depuis un autre site.

Limite importante : HttpOnly ne peut pas être créé en JavaScript,
et GitHub Pages ne peut pas l'envoyer, car il ne sert que des
fichiers statiques, sans serveur à moi. C'est un concept à
connaître pour le jour où je gérerai mon propre serveur.

## À retenir

- `textContent` empêche l'injection de devenir du code.
- La CSP empêche le code non autorisé de tourner.
- HttpOnly empêche le vol du cookie de session.
- Chaque couche rattrape les erreurs des autres.
