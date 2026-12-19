# Reconnaître les encodages

## La méthode

1. Décoder une première fois.
2. Regarder le résultat :
   - phrase lisible : terminé ;
   - résultat encore codé : ajouter une deuxième opération.
3. Dans CyberChef, l'opération Magic peut proposer des décodages probables.

## Les signes

### Base64
- Lettres majuscules et minuscules, chiffres, parfois + et /
- Souvent un ou deux signes = à la fin
- Aucun espace
- Longueur souvent multiple de 4
- Opération : From Base64

### Hexadécimal
- Uniquement les chiffres 0 à 9 et les lettres a à f
- Longueur paire
- Opération : From Hex

### ROT13
- Des mots séparés par des espaces, mais qui ne veulent rien dire
- Chaque lettre est décalée de 13 places dans l'alphabet
- Appliquer ROT13 deux fois redonne le texte d'origine

## Attention au sens

- From = décoder
- To = encoder
- From Base64 suivi de To Base64 s'annule

## Exercices réussis le 19 décembre 2026

- Base64
- Hexadécimal
- ROT13
- Double Base64
- Base64 puis Hexadécimal
- Base64 puis ROT13
