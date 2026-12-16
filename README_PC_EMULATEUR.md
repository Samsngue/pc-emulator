# Projet PC Emulateur iOS

Ce dossier contient le code source officiel de Porthole (GPL-3.0), utilisé comme base pour faire tourner des jeux Windows localement sur iPhone. Les sous-modules du moteur sont inclus. Les paramètres locaux définissent le bundle ID `com.pcemu.emulator`.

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
