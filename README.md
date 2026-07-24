# Résonance

Jeu de soirée entre amis, 3 à 8 joueurs, à jouer sur un seul appareil qu'on se passe.

## Concept

À chaque manche, un mot s'affiche (ex : « Nostalgie »). Chaque joueur, en secret, écrit le
premier mot ou la courte expression qui lui vient en tête, puis passe l'appareil au suivant.
Une fois tout le monde passé, les réponses sont révélées : les joueurs qui ont écrit la même
chose entrent en **résonance** et marquent des points ensemble.

Le twist : plus le mot est facile et évident, moins une correspondance rapporte de points
(c'était prévisible). Plus le mot est abstrait ou rare, plus matcher dessus prouve une vraie
connexion — et rapporte gros.

## Lancer le projet

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run preview
```

## Structure

- `src/data/words.ts` — banque de mots classés par difficulté (facile / moyen / difficile / expert)
- `src/game/engine.ts` — normalisation des réponses, détection des correspondances, calcul des scores
- `src/game/GameContext.tsx` — état du jeu et déroulé des manches (reducer React)
- `src/screens/` — les écrans du jeu (accueil, règles, configuration, tour de jeu, révélation, classement, podium)
