# Les codes des missions XSS, expliqués

Codes de mon laboratoire `index.html`, expliqués ligne par ligne pour réviser.
Pratiqués le 19 décembre 2026 dans mon laboratoire GitHub Pages.

> ⚠️ Laboratoire éducatif : tests uniquement en local et sur des plateformes autorisées.

## Le principe commun

Chaque mission injecte le même payload de deux façons :

- **Vulnérable** avec `innerHTML` : le navigateur interprète le payload.
- **Sécurisé** avec `textContent` : le navigateur affiche le payload en texte brut.

Toute la XSS tient dans cette différence : **interpréter** ou **afficher**.

## La fonction centrale

```js
function injecter(mission, payload) {
  document.getElementById(mission + '-vuln').innerHTML = payload;
  document.getElementById(mission + '-safe').textContent = payload;
}
```

- `document.getElementById(...)` veut dire « va chercher l'élément qui porte cet identifiant ».
- Première ligne : le payload va dans le cadre rouge avec `innerHTML`, le navigateur l'interprète.
- Deuxième ligne : le même payload va dans le cadre vert avec `textContent`, le navigateur l'affiche en brut.

Une seule fonction sert pour toutes les missions : on change juste le payload.

## Mission 1 : Boké en vert et en grand

```html
<button onclick="injecter('m1', '<span style=&quot;color:green;font-size:30px&quot;>Boké</span>')">Injecter</button>
<div class="vuln" id="m1-vuln">En attente</div>
<div class="safe" id="m1-safe">En attente</div>
```

- Le bouton : `onclick` lance `injecter` avec le nom de la mission (`m1`) et le payload.
- Les deux cadres ont chacun un identifiant, `m1-vuln` (rouge) et `m1-safe` (vert) : c'est leur adresse dans la page.
- Résultat : dans le rouge, Boké s'affiche en vert et en grand ; dans le vert, les balises restent en texte brut.

## Mission 2 : les styles

```html
<button onclick="injecter('m2', '<b>Boké en gras</b>')">Gras</button>
<button onclick="injecter('m2', '<i>Boké en italique</i>')">Italique</button>
<button onclick="injecter('m2', '<u>Boké souligné</u>')">Souligné</button>
<button onclick="injecter('m2', '<span style=&quot;color:red&quot;>Boké en rouge</span>')">Rouge</button>
<div class="vuln" id="m2-vuln">Choisis un style</div>
<div class="safe" id="m2-safe">Choisis un style</div>
```

- `<b>` = gras (*bold*), `<i>` = italique (*italic*), `<u>` = souligné (*underline*).
- La balise avec le slash, comme `</b>`, ferme l'effet : « le gras s'arrête ici ».
- `<span style="color:red">` : `span` est un conteneur vide, c'est l'attribut `style` qui colore le texte en rouge.
- Résultat : dans le rouge, le style s'applique ; dans le vert, les balises restent en brut.

## Mission 3 : l'attribut dangereux onerror

```html
<button onclick="injecterOnerror()">Injecter</button>
<div class="vuln" id="m3-vuln">En attente</div>
<div class="safe" id="m3-safe">En attente</div>
```

```js
function injecterOnerror() {
  var payload = '<img src=x onerror="this.parentNode.style.background=\'#ffe3e3\';this.parentNode.innerHTML=\'JavaScript exécuté par onerror\'">';
  document.getElementById('m3-vuln').innerHTML = payload;
  document.getElementById('m3-safe').textContent = payload;
}
```

- `<img>` demande au navigateur d'afficher une image.
- `src=x` donne une adresse d'image qui n'existe pas : le chargement échoue.
- `onerror` veut dire « quand il y a une erreur » : dès que l'image échoue, le navigateur exécute le JavaScript écrit dans l'attribut.
- Personne ne clique : le code se lance tout seul en affichant la page.
- Dans le vert, `textContent` affiche le payload en brut et rien ne s'exécute.

### Pourquoi pas simplement `<script>alert(1)</script>` ?

Quand un site affiche du contenu avec `innerHTML`, le navigateur refuse d'exécuter les balises `<script>` insérées de cette façon. Les attributs d'événement comme `onerror`, eux, fonctionnent toujours : c'est le contournement du blocage des scripts.
Si le contenu piégé est enregistré puis affiché par le serveur dans le HTML de la page, la balise `<script>` s'exécuterait : tout dépend de comment le site affiche les données.

## Ce que j'ai retenu

- `innerHTML` interprète, `textContent` affiche : c'est la frontière entre vulnérable et sécurisé.
- Les attributs comme `style` changent l'apparence, les attributs d'événement comme `onerror` exécutent du code.
- Une seule fonction bien pensée peut servir à toutes les missions.
