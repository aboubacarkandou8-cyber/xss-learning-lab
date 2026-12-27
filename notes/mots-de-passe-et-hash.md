# Mots de passe et hash

- Un site sérieux ne garde pas le mot de passe en clair, il garde son hash, une empreinte calculée.
- Sans sel, le même mot de passe donne toujours la même empreinte.
- Le sel (salt) est un morceau aléatoire différent pour chaque personne, mélangé au mot de passe avant le calcul : même mot de passe, empreintes différentes.
- John the Ripper et Hashcat essaient des mots, calculent chaque empreinte et cherchent celle qui correspond. Hashcat utilise la carte graphique, donc il est très rapide.
- Hydra essaie les mots de passe directement sur un service en ligne.
- Une phrase longue résiste beaucoup mieux qu'un mot court comme `boke2026`.
- Un site qui limite le mot de passe à 8 caractères maximum, c'est un mauvais signe de sécurité.
- Règle d'or : mot de passe long, unique pour chaque compte, authentification à deux facteurs.
- Pratique uniquement en labo autorisé ou sur ses propres comptes.
