# TryHackMe — Zero Logon (CVE-2020-1472)

Notes personnelles sur la room TryHackMe « Zero Logon », commencée le 18 décembre 2026.

## La vulnérabilité en résumé

ZeroLogon est une faille critique du protocole **Netlogon (MS-NRPC)** de Windows, utilisée par les contrôleurs de domaine Active Directory pour l'authentification des comptes machines.

- La fonction `ComputeNetlogonCredential` utilise AES-CFB8 avec un **vecteur d'initialisation (IV) codé en dur à zéro**, au lieu d'une valeur aléatoire.
- Avec un challenge client composé uniquement de zéros, il y a **1 chance sur 256** que le credential calculé soit lui aussi composé de zéros.
- En répétant la tentative quelques centaines de fois, un attaquant non authentifié finit par être accepté comme le compte machine du contrôleur de domaine lui-même.
- Il peut ensuite appeler `NetrServerPasswordSet2` pour **mettre le mot de passe du compte machine à vide**, puis effectuer un DCSync pour récupérer les hashes du domaine et devenir administrateur du domaine.

En résumé : de zéro à administrateur du domaine, sans connaître aucun mot de passe valide.

## Ce que j'ai appris (Task 3 — The Proof of Concept)

- La méthode qui permet de changer les mots de passe via NRPC : **`NetrServerPasswordSet2`**
- Son numéro d'opération (Opnum) : **30**
- Les champs requis par la documentation Microsoft :
  `PrimaryName`, `AccountName`, `SecureChannelType`, `ComputerName`, `Authenticator`, `ReturnAuthenticator`, `ClearNewPassword`

## État d'avancement

- ✅ Task 1 — The Zero Day Angle
- ⏳ Task 2 — Impacket Installation (à faire sur ordinateur, l'AttackBox n'est pas disponible sur mobile)
- ✅ Task 3 — The Proof of Concept
- ⏳ Task 4 — Lab It Up (à faire sur ordinateur)

## Défense

- Appliquer les correctifs Microsoft d'août 2020 et suivants sur les contrôleurs de domaine.
- Forcer le mode d'application du canal sécurisé Netlogon (enforcement) pour refuser les connexions non conformes.
- Surveiller les événements Netlogon anormaux et les changements de mot de passe de comptes machines.

## Références

- Room TryHackMe : https://tryhackme.com/room/zer0logon
- Documentation Microsoft MS-NRPC, section 3.5.4.4.6 : `NetrServerPasswordSet2 (Opnum 30)`
- Whitepaper Secura sur CVE-2020-1472
