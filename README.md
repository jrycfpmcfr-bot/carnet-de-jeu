# Carnet de jeu

Carnet de scores pour jeux de société, pensé pour le téléphone. Un seul fichier : `index.html`.

## Jeux inclus
Odin, Sea Salt & Paper, Uno, Codenames, Carnaval, Skyjo, 6 qui prend !, Flip 7, Yams, 7 Wonders,
Les Aventuriers du Rail, Wingspan, Belote, Tarot, Rami, Papayoo, Mölkky, Scrabble, Dixit, Carcassonne, et un « Jeu libre ».

## Remplir à la voix
Appuie sur le micro (ou tape la phrase) :
- « Alice 12, Bob 5, valider » : remplit la manche puis la valide
- « Alice 2, les autres 0 » / « tout le monde 10 »
- « Bob moins 3 », nombres en chiffres ou en lettres (« quatre-vingt-dix-sept »)
- « Rouge gagne » (Codenames)
- Feuilles de décompte : « Alice brelan 18 full », « Bob les 6 24 », « Alice trajets 54 ratés 8 »
- « annuler » : annule la dernière action

Le micro utilise la reconnaissance vocale du navigateur (Safari, Chrome, Edge).
Sans micro disponible, la dictée du clavier du téléphone dans le champ texte marche aussi.

## Lancer
Ouvre `index.html` dans un navigateur, ou héberge-le (GitHub Pages, Netlify…). Les parties sont gardées dans le navigateur.

## Notes par joueur
Sous le classement de chaque partie : une zone de texte par joueur, gardée avec la partie.

## Boîte à idées
Onglet « Boîte à idées » : chacun propose une idée et vote 👍 / 👎 / 🤷, sans compte.
Les idées sont stockées dans un projet Supabase séparé :
1. Créer un projet sur supabase.com.
2. SQL Editor › New query : coller `supabase/boite-a-idees.sql`, puis Run.
3. Project Settings › API : copier la Project URL et la clé publique (« publishable »)
   dans `const SUPA={url:'',key:''}` en haut du script de `index.html`. Jamais la clé secrète.
Le statut (En cours, Réalisée, Pas retenue), la réponse et la suppression des idées se gèrent dans Supabase › Table Editor › jeu_idees.
