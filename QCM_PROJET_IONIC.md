# QCM - Projet Ionic React - Application de Gestion de Films

## Instructions
Répondez aux 10 questions suivantes en cochant la ou les bonnes réponses. Certaines questions peuvent avoir plusieurs bonnes réponses.

---

Question 1
Quel framework permet de créer des applications mobiles en utilisant React et des composants web natifs ?

- A) React Native
- B) Ionic React
- C) Flutter
- D) Vue.js

---

Question 2
Quelle bibliothèque de navigation est compatible avec Ionic React et permet de gérer le routage dans une application React ?

- A) React Navigation
- B) React Router avec @ionic/react-router
- C) Vue Router
- D) Angular Router

---

Question 3
Quel plugin Capacitor permet d'accéder à la caméra de l'appareil mobile pour prendre des photos ?

- A) @capacitor/camera
- B) @capacitor/geolocation
- C) @capacitor/filesystem
- D) @capacitor/storage

---

Question 4
Quel hook React est le plus couramment utilisé pour gérer un état local simple dans un composant fonctionnel ?

- A) useState
- B) useReducer
- C) useContext
- D) useMemo

---

Question 5
Quel composant Ionic permet de créer un bouton d'action flottant (FAB - Floating Action Button) ?

- A) IonButton
- B) IonFab avec IonFabButton
- C) IonItem
- D) IonCard

---

Question 6
Quelle méthode de React Router v5 permet de naviguer programmatiquement vers une autre route dans un composant ?

- A) `useNavigate()` de React Router v6
- B) `useHistory()` avec `history.push()`
- C) `router.push()` de Next.js
- D) Navigation directe avec window.location

---

Question 7
Quel type d'état est généralement utilisé pour gérer un bouton toggle (comme un bouton like/unlike) dans un composant React ?

- A) Un état boolean géré avec `useState(false)`
- B) Un état de type string
- C) Un état de type number
- D) Aucun état local, c'est géré globalement

---

Question 8
Quel composant Ionic permet de créer un menu déroulant (select) avec plusieurs options prédéfinies ?

- A) IonInput
- B) IonSelect avec IonSelectOption
- C) IonCheckbox
- D) IonRadio

---

Question 9
Quelle propriété dans la configuration Capacitor (`capacitor.config.ts`) définit le répertoire où se trouvent les fichiers web compilés ?

- A) `buildDir: 'build'`
- B) `webDir: 'dist'`
- C) `outputDir: 'output'`
- D) `publicDir: 'public'`

---

Question 10
Quelle fonction doit être appelée une seule fois au démarrage d'une application Ionic React pour initialiser correctement le framework ?

- A) `initIonic()`
- B) `setupIonicReact()`
- C) `configureIonic()`
- D) `startIonic()`

---

## Correction

Barème
- 10 points par bonne réponse
- Total : 100 points

Notes
- 90-100 points : Excellent ! Vous maîtrisez parfaitement le projet Ionic.
- 70-89 points : Très bien ! Vous avez une bonne compréhension du projet.
- 50-69 points : Bien ! Quelques révisions nécessaires.
- Moins de 50 points : À revoir les concepts de base d'Ionic React.

---

## Réponses

Question 1
Réponse correcte : B

Ionic React combine React avec des composants web natifs pour créer des applications mobiles multiplateformes.

---

Question 2
Réponse correcte : B

React Router avec le package `@ionic/react-router` est la solution recommandée pour la navigation dans les applications Ionic React, offrant des composants comme `IonReactRouter` et `IonRouterOutlet`.

---

Question 3
Réponse correcte : A

Le plugin `@capacitor/camera` fournit l'API `Camera.getPhoto()` pour accéder à la caméra et capturer des images.

---

Question 4
Réponse correcte : A

`useState` est le hook standard pour gérer un état local simple dans un composant fonctionnel React.

---

Question 5
Réponse correcte : B

`IonFab` avec `IonFabButton` est le composant Ionic dédié pour créer des boutons flottants, généralement positionnés en bas à droite de l'écran.

---

Question 6
Réponse correcte : B

Dans React Router v5, le hook `useHistory()` retourne un objet `history` qui permet d'utiliser `history.push()` pour naviguer vers une nouvelle route.

---

Question 7
Réponse correcte : A

Un état boolean avec `useState(false)` est la solution la plus simple et appropriée pour gérer un état toggle (activé/désactivé).

---

Question 8
Réponse correcte : B

`IonSelect` avec `IonSelectOption` permet de créer un menu déroulant avec des options prédéfinies dans Ionic.

---

Question 9
Réponse correcte : B

La propriété `webDir` dans `capacitor.config.ts` spécifie le répertoire contenant les fichiers web compilés (généralement `dist` pour Vite).

---

Question 10
Réponse correcte : B

La fonction `setupIonicReact()` doit être appelée une fois au démarrage de l'application pour initialiser Ionic React et permettre l'utilisation des composants Ionic.

---

## Réponses détaillées (Résumé)

1. B - Ionic React est un framework qui combine React avec des composants web natifs pour créer des applications mobiles multiplateformes.
2. B - React Router v5 avec @ionic/react-router est la solution recommandée pour la navigation dans les applications Ionic React.
3. A - @capacitor/camera est le plugin officiel Capacitor pour accéder à la caméra de l'appareil mobile.
4. A - useState est le hook React standard pour gérer un état local simple dans un composant fonctionnel.
5. B - IonFab avec IonFabButton est le composant Ionic dédié pour créer des boutons d'action flottants.
6. B - useHistory() avec history.push() est la méthode de React Router v5 pour la navigation programmatique.
7. A - Un état boolean avec useState(false) est la solution standard pour gérer un bouton toggle dans React.
8. B - IonSelect avec IonSelectOption est le composant Ionic pour créer des menus déroulants avec options prédéfinies.
9. B - La propriété webDir dans capacitor.config.ts définit le répertoire des fichiers web compilés.
10. B - setupIonicReact() est la fonction d'initialisation requise pour utiliser Ionic React dans une application.
