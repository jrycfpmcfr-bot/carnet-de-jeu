# Carnet de jeu

Carnet de scores pour jeux de société, pensé pour le téléphone. Un seul fichier : `index.html`.

## Jeux inclus
Odin, Sea Salt & Paper, Uno, Codenames, Carnaval, Skyjo, 6 qui prend !, Flip 7, Yams, 7 Wonders,
Les Aventuriers du Rail, Wingspan, Belote, Tarot, Rami, Papayoo, Mölkky, Scrabble, Dixit, Carcassonne,
Azul, Splendor, Love Letter, Dutch, Phase 10, Catan, Kingdomino, Saboteur, Time's Up, 6 qui prend ! Junior,
et un « Jeu libre ».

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

## Saisie par joueur
Dans chaque partie, un grand champ par joueur : écris le score (12, douze, moins 3), Entrée passe au joueur suivant, puis valide la manche.
Pour les feuilles de décompte (Yams…), écris la catégorie et les points (« brelan 18 »).

## Calculatrice de points
À côté du champ de chaque joueur : on touche les cartes ou les bonus, le total s'ajoute tout seul, puis « Mettre ».
Valeurs propres à chaque jeu (Uno, Skyjo, Flip 7 avec x2, Azul, Dutch, Phase 10…), boutons +1 / +5 / +10 pour les autres.

## Pendant et après la partie
- 🎲 Tirage au sort de qui commence (avant la première manche).
- « Supprimer la manche N » retire la dernière manche saisie.
- Confettis à la victoire, bouton « Revanche » (même jeu, mêmes joueurs) et « Partager le résultat » (image du classement).
- Onglets « Historique » (parties terminées) et « Stats » (victoires, jeu préféré, meilleur score par joueur).

## Suivi en direct
Dans une partie, « 📤 Partager le lien » envoie un lien aux joueurs (par message ou dans un groupe).
En l'ouvrant, chacun choisit « Qui es-tu ? » parmi les joueurs de la partie et suit son score et le classement,
mis à jour toutes les 5 secondes. Seul le téléphone qui a créé la partie peut la modifier.
Passe par le même script Google que la boîte à idées (onglet « Parties » du tableau).

## Synchronisation entre appareils
Roue crantée › Synchronisation › « Activer sur cet appareil » : un code est créé et les parties et joueurs sont sauvegardés
dans le Google Sheets (onglet « Carnets »). Sur l'autre appareil (ou dans l'appli installée, qui a sa propre mémoire
sur iPhone), colle ce code dans « J'ai déjà un code » : les deux carnets sont fusionnés puis restent à jour.

## Installer sur le téléphone
Depuis GitHub Pages : Safari › Partager › « Sur l'écran d'accueil » (ou Chrome › « Installer l'application »).
L'appli s'ouvre alors en plein écran et marche hors connexion (sauf la boîte à idées).

## Règles et assistant

Onglet **Règles** (ou bouton « 📖 Règles et assistant » dans une partie) : pour chaque jeu, la règle de score et un résumé de la règle complète (fichier `regles.js` ; Carnaval reste « Bientôt » faute de règle).
L'**assistant des règles** répond seulement aux questions sur les règles, avec Google Gemini (gratuit, sans crédits Claude), via le script Google : voir « Assistant des règles » en tête de `apps-script/boite-a-idees.gs`.
Tant que l'assistant n'est pas activé, ou s'il ne peut pas répondre, l'appli cherche les phrases de la règle qui correspondent à la question (fonctionne aussi hors connexion).

## Boîte à idées
Onglet « Boîte à idées » : chacun propose une idée et vote 👍 / 👎 / 🤷, sans compte.
Les idées sont gardées gratuitement dans un Google Sheets.
Administration : avec le code CODE_ADMIN du script, saisi dans l'onglet « Qui es-tu ? », on peut changer le statut d'une idée, y répondre ou la supprimer depuis l'appli.
Installation : suivre les étapes en tête de `apps-script/boite-a-idees.gs`, puis coller l'URL de l'application Web
dans `const IDEES_URL=''` en haut du script de `index.html`.

## Réglages
Bouton en haut à droite : couleur principale (jaune, bleu, vert, rose, orange, violet) et thème (Auto, Clair, Sombre), gardés sur le téléphone.

---
© 2026 · Fait par Kévin Steinlein pour ma Chlo ♥
