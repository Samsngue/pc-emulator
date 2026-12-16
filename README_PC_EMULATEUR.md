# Projet PC Emulateur iOS

Ce dossier contient le code source officiel de Porthole (GPL-3.0), utilisé comme base pour faire tourner des jeux Windows localement sur iPhone. Les sous-modules du moteur sont inclus. Les paramètres locaux définissent le bundle ID `com.pcemu.emulator`.

## Générer une IPA non signée avec Codemagic

Le workflow [`codemagic.yaml`](codemagic.yaml) télécharge le moteur précompilé publié par le projet source, vérifie son SHA-256, prépare StikJIT, compile l’application sur un Mac et empaquette une IPA non signée. Il n’a besoin d’aucun certificat Apple. L’audit utilise le mode privé car le bundle ID de cette version est personnalisé (`com.pcemu.emulator`).

1. Publie `codemagic.yaml` sur la branche `porthole-source` de GitHub.
2. Dans Codemagic, connecte le dépôt `Samsngue/pc-emulator` et sélectionne le workflow `ios-unsigned`.
3. Lance le build. Télécharge `PC-Emulator-...-unsigned.ipa` dans les artefacts du build terminé.

Cette IPA n’est pas installable telle quelle sur iPhone : il faudra la signer avec un outil de sideload et un certificat adapté. Le build Codemagic produit uniquement le fichier non signé.

## Générer et compiler le projet Xcode

La compilation iOS doit être faite sur un Mac avec Xcode et XcodeGen. Le fichier `app/project.yml` est la définition XcodeGen ; le projet `.xcodeproj` est généré sur le Mac.

Suivre la procédure complète et les scripts de moteur dans [`docs/SOURCE.md`](docs/SOURCE.md). À la fin, les commandes de génération et de build sans signature sont :

```sh
cd app
xcodegen generate
xcodebuild -project Porthole.xcodeproj -scheme Porthole -configuration Release -destination 'generic/platform=iOS' CODE_SIGNING_ALLOWED=NO build
```

La préparation du moteur (Wine, FEX, DXMT et bibliothèques iOS) est également nécessaire avant le build. Le dépôt indique ses étapes dans `docs/SOURCE.md`. Cette copie n’a pas été compilée ici : cet environnement est Windows et ne possède pas Xcode.

Le code source et les licences des composants sont dans `LICENSE`, `LICENSE-EXCEPTION.md`, `CREDITS.md` et `docs/`.
