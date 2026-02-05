// === README.md ===
/*
# 📦 Projet de Débogage React avec React Developer Tools

## 🎯 Objectif
Identifier et corriger les erreurs d'état ou de props dans une application React simple.

## 🛠️ Outils
- React Developer Tools (Chrome/Firefox)
- React 18+

## 🧪 Étapes suivies
1. Lancement de l'application (`npm start`).
2. Ouverture de React Developer Tools.
3. Inspection des composants `<App>`, `<Header>`, et `<Counter>`.
4. Observation du `count` qui reste à 0 malgré les clics sur le bouton.
5. Diagnostic : `setCount(count++)` ne met pas à jour correctement l'état.
6. Correction : remplacement par `setCount(prev => prev + 1)`.
7. Vérification dans React DevTools : le `state` se met bien à jour.

## 🖼️ Captures d'écran suggérées
- Vue de l'état initial dans React DevTools
- Vue après clic sur le bouton avec mauvais comportement
- Vue après correction et fonctionnement attendu

## ✅ Résultat
Application fonctionnelle avec un compteur qui s’incrémente correctement, état visible dans React Developer Tools.
*/
