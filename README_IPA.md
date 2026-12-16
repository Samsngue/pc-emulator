# Créer l’application iPhone

Le projet web se trouve dans `index.html`, `emulator.js` et `ui.js`. Capacitor l’emballe dans une application iOS. Le dépôt ne contient pas encore de projet iOS natif : Codemagic le crée à chaque build sur son Mac.

## Générer l’IPA avec Codemagic

1. Envoyez le dossier `pc_emulator` vers un dépôt GitHub privé ou public, en incluant `package.json`, `capacitor.config.json` et `codemagic.yaml`.
2. Dans Codemagic, ajoutez ce dépôt puis choisissez le workflow `ios-release` défini dans `codemagic.yaml`.
3. Pour une IPA installable via TestFlight, configurez dans Codemagic les certificats de distribution et le profil App Store pour `com.pcemu.emulator`, soit en important ces fichiers, soit avec une intégration App Store Connect et un compte Apple Developer actif.
4. Lancez le build. Téléchargez l’IPA depuis les artefacts du build. Le workflow utilise la signature App Store, adaptée à TestFlight.

Une IPA signée « ad hoc » peut aussi être produite pour des appareils enregistrés, mais elle exige un profil et un certificat correspondants. Pour l’installation directe depuis un lien web, la distribution « entreprise » n’est pas une option générale.

## Depuis Windows

Xcode ne fonctionne que sur macOS. Windows peut héberger les sources et déclencher le build distant sur Codemagic, mais ne peut pas compiler ou signer l’IPA localement. Git doit être installé pour envoyer le dossier vers GitHub.

## Limite de l’émulateur

L’application actuelle simule un bureau et quelques commandes dans l’interface web. Elle n’exécute pas réellement les fichiers Windows `.exe` : iOS ne permet pas de les lancer comme un PC Windows.

