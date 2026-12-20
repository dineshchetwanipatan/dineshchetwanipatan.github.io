# Answers for the Play Console forms (draft: check each answer against what you finally ship)

## Data safety
* Does your app collect or share any of the required user data types? **No** for the game itself. Everything (name, optional photo, scores, coins, settings) stays on the device and is never sent anywhere.
* The optional profile photo is picked by the player, shrunk and kept on the device only.
* Purchases: payments are handled by Google Play. The app receives only a purchase token.
* **If you add real ads (AdMob):** answer YES to collecting/sharing "Device or other IDs" (advertising ID), "App activity" and "Diagnostics" as the AdMob data disclosure page tells you, mark "Data shared with third parties", and update the privacy policy.
* Data is encrypted in transit: yes (HTTPS). Deletion: all data is on the device and is removed by uninstalling.

## App content
* Ads: **No** in the TWA build (ad buttons are hidden). **Yes** if you connect AdMob.
* In-app purchases: **Yes**. Random items: chests are earned by playing, not bought; their odds are shown in the app.
* Government / news / health / financial features: **No**.
* Target audience: **13 and over** (younger ages bring the Families Policy and stricter ad rules).
* Content rating (IARC): No to violence with blood, sexual content, bad language, drugs, gambling, user chat, location sharing. Answer YES to digital purchases. Expect "Everyone" (cartoon action only, such as tanks and bombs). Do not describe chests as gambling: nothing is bought with real money to open them.
* Permissions: vibration only.
