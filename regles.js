/* Carnet de jeu : résumés des règles, jeu par jeu.
   Chaque jeu : [titre, texte] dans l'ordre d'affichage. Un résumé sert à s'y retrouver ;
   en cas de doute, la règle de la boîte fait foi. */
window.REGLES = {
odin: [
 ['But', "Se débarrasser de ses cartes. Chaque carte restée en main en fin de manche vaut 1 point ; le moins de points gagne."],
 ['Matériel', "54 cartes numérotées de 1 à 9 en 6 couleurs. Chaque joueur reçoit 9 cartes."],
 ['Tour de jeu', "Le premier joueur d'un pli pose une seule carte. Ensuite, chacun doit soit passer, soit poser autant de cartes que la combinaison au centre, ou une de plus, pour former un nombre plus grand. Plusieurs cartes posées ensemble doivent être de la même couleur ou de la même valeur ; on les lit en mettant le plus grand chiffre en premier (un 5 et un 3 font 53)."],
 ['Après avoir joué', "On peut reprendre en main une des cartes de la combinaison qu'on vient de recouvrir ; les autres sont défaussées. Si tout le monde passe, le dernier à avoir joué défausse le centre et relance avec une carte."],
 ['Fin', "La manche s'arrête dès qu'un joueur pose sa dernière carte. Les autres marquent 1 point par carte en main. La partie s'arrête quand un joueur atteint 15 points (objectif réglable) ; le moins de points gagne."]
],
ssp: [
 ['But', "Marquer le plus de points avec ses cartes, manche après manche, jusqu'à l'objectif : 40 points à 2 joueurs, 35 à 3, 30 à 4."],
 ['Tour de jeu', "Pioche, au choix : les 2 premières cartes de la pioche (tu en gardes une et poses l'autre sur une des deux défausses), ou la carte du dessus d'une défausse. Ensuite tu peux poser devant toi des paires « duo » pour leur effet."],
 ['Duos', "2 crabes : prends une carte dans une défausse. 2 bateaux : rejoue un tour. 2 poissons : pioche la carte du dessus de la pioche. Requin + nageur : vole une carte au hasard à un adversaire. Chaque duo posé rapporte 1 point."],
 ['Finir la manche', "Avec au moins 7 points, on peut dire « Stop » (la manche s'arrête, chacun compte ses cartes) ou « Dernière chance » : les autres jouent encore un tour. Si celui qui a annoncé a alors au moins autant de points que chacun, il marque ses cartes plus son bonus de couleur et les autres seulement leur bonus de couleur ; sinon c'est l'inverse : il ne marque que son bonus de couleur et les autres leurs cartes."],
 ['Points', "Collections : coquillages 0/2/4/6/8/10, pieuvres 0/3/6/9, pingouins 1/3/5, marins 0/5. Multiplicateurs : phare 1 par bateau, banc de poissons 1 par poisson, colonie de pingouins 2 par pingouin, capitaine 3 par marin. Sirène : autant de points que de cartes de ta couleur la plus présente (une couleur par sirène). Bonus de couleur : nombre de cartes de ta couleur la plus présente. Quatre sirènes = victoire immédiate."]
],
uno: [
 ['But', "Être le premier à poser toutes ses cartes ; sur plusieurs manches, le premier à 500 points gagne."],
 ['Mise en place', "108 cartes, 7 par joueur. On retourne la première carte de la pioche pour commencer la défausse."],
 ['Tour de jeu', "Pose une carte de même couleur, même chiffre ou même symbole que la carte du dessus. Sinon, pioche une carte ; si elle peut être jouée, tu peux la poser tout de suite."],
 ['Cartes spéciales', "+2 : le suivant pioche 2 cartes et passe son tour. Inversion : le sens change (à 2, elle fait rejouer). Passe : le suivant saute son tour. Joker : tu choisis la couleur. +4 : tu choisis la couleur, le suivant pioche 4 et passe ; officiellement, on ne peut le jouer que si l'on n'a aucune carte de la couleur demandée (le suivant peut contester)."],
 ['Uno !', "Quand il te reste une carte, dis « Uno ! ». Si un adversaire le remarque avant le joueur suivant, tu pioches 2 cartes."],
 ['Points', "Le gagnant de la manche marque les cartes restées chez les autres : chiffres = leur valeur, +2 / Inversion / Passe = 20, Joker et +4 = 50."]
],
cn: [
 ['But', "Deux équipes (Rouge et Bleu) doivent retrouver tous leurs agents parmi 25 mots posés sur la table."],
 ['Mise en place', "Chaque équipe a un maître-espion, qui voit la carte clé : elle indique quels mots sont rouges, bleus, neutres et lequel est l'assassin. L'équipe qui commence a 9 agents, l'autre 8."],
 ['Tour de jeu', "Le maître-espion donne un seul mot et un nombre (ex. « Mer 2 »). Son équipe touche les mots un par un, et peut faire jusqu'au nombre annoncé plus un essai. Le tour s'arrête dès qu'elle touche un mot neutre ou adverse, ou quand elle décide d'arrêter."],
 ['Indices interdits', "L'indice ne doit pas être un des mots visibles ni une partie d'entre eux, et ne doit pas désigner une lettre ou une position sur la table."],
 ['Fin', "Une équipe gagne quand tous ses agents sont trouvés. Toucher l'assassin fait perdre immédiatement."]
],
skyjo: [
 ['But', "Avoir le moins de points possible. La partie s'arrête dès qu'un joueur atteint 100 points."],
 ['Mise en place', "150 cartes de -2 à 12. Chaque joueur pose 12 cartes face cachée en 3 lignes de 4 et en retourne 2. Le joueur dont les 2 cartes font le plus commence."],
 ['Tour de jeu', "Prends la carte du dessus de la défausse et échange-la avec une de tes cartes (visible ou cachée), qui part à la défausse. Ou pioche une carte : garde-la en l'échangeant de la même façon, ou défausse-la et retourne une de tes cartes cachées."],
 ['Colonnes', "Une colonne de 3 cartes visibles de même valeur est défaussée."],
 ['Fin de manche', "Quand un joueur a retourné toutes ses cartes, les autres jouent encore un tour, puis chacun retourne tout et compte. Si celui qui a fini n'a pas strictement le plus petit total, ses points de la manche sont doublés (s'ils sont positifs)."]
],
'6qp': [
 ['But', "Ramasser le moins de têtes de bœuf possible. La partie s'arrête quand un joueur atteint 66 têtes."],
 ['Mise en place', "104 cartes, chacune avec 1 à 7 têtes. 10 cartes par joueur, 4 cartes posées pour commencer 4 rangées."],
 ['Tour de jeu', "Chacun choisit une carte en secret, puis tout le monde la révèle. On les place de la plus petite à la plus grande : chaque carte va dans la rangée dont la dernière carte est la plus proche en dessous d'elle."],
 ['Ramasser', "La 6e carte d'une rangée fait ramasser les 5 premières à son joueur ; sa carte commence la rangée. Si ta carte est plus petite que toutes les fins de rangées, tu ramasses la rangée de ton choix et ta carte la remplace."],
 ['Points', "Après 10 tours, chacun compte les têtes ramassées. On rejoue des manches jusqu'à 66 ; le moins de têtes gagne."]
],
flip7: [
 ['But', "Être le premier à 200 points à la fin d'une manche."],
 ['Tour de jeu', "À ton tour, prends une carte de plus ou arrête-toi pour garder tes points. Si tu reçois un chiffre que tu as déjà, tu sautes : 0 point pour la manche."],
 ['Cartes spéciales', "Seconde chance : annule un doublon (les deux cartes partent). Gel : le joueur visé s'arrête et garde ses points. Trois à la suite : le joueur visé doit prendre 3 cartes. Bonus +2 à +10 et x2."],
 ['Flip 7', "7 chiffres différents : la manche s'arrête aussitôt et tu gagnes 15 points de bonus."],
 ['Points', "Additionne tes chiffres, double-les avec un x2, puis ajoute les bonus +2 à +10."]
],
yams: [
 ['But', "Faire le meilleur total en remplissant toutes les cases de la feuille."],
 ['Tour de jeu', "5 dés, jusqu'à 3 lancers par tour : après chaque lancer, tu gardes les dés que tu veux et relances les autres. À la fin du tour, tu remplis obligatoirement une case libre, ou tu la barres (0)."],
 ['Partie haute', "As à Six : total des dés de cette valeur. Bonus de 35 si le total du haut atteint 63."],
 ['Partie basse', "Brelan et Carré : total des dés (certaines règles maison ne comptent que les dés identiques). Full (3 + 2) : 25. Petite suite (4 qui se suivent) : 30. Grande suite (5) : 40. Yams (5 identiques) : 50. Chance : total des dés."],
 ['Fin', "Quand toutes les cases sont remplies, le plus gros total gagne."]
],
'7w': [
 ['But', "Avoir le plus de points après 3 âges en développant sa civilisation."],
 ['Tour de jeu', "Chacun reçoit 7 cartes. Tout le monde choisit une carte en même temps, puis passe le reste à son voisin (à gauche aux âges I et III, à droite à l'âge II). Avec la carte choisie : la construire (en payant ses ressources, ou en achetant celles des voisins 2 pièces), construire une étape de merveille, ou la défausser pour 3 pièces. Après 6 cartes, la 7e est défaussée."],
 ['Conflits', "À la fin de chaque âge, on compare sa force militaire avec chaque voisin : victoire 1, 3 puis 5 points selon l'âge, défaite -1."],
 ['Points', "Militaire, trésor (1 point par 3 pièces), merveille, bâtiments civils (bleus), science (pour chaque symbole, le nombre au carré, plus 7 par série de 3 symboles différents), commerce (jaunes) et guildes (violettes)."]
],
atr: [
 ['But', "Marquer le plus de points en prenant des routes et en reliant les villes de ses objectifs."],
 ['Mise en place', "45 wagons par joueur, 4 cartes wagon et 3 objectifs (en garder au moins 2)."],
 ['Tour de jeu', "Une seule action : piocher 2 cartes wagon (une locomotive visible compte pour 2), ou prendre une route en défaussant autant de cartes de sa couleur (route grise : n'importe quelle couleur, toutes pareilles ; locomotive = joker), ou piocher 3 objectifs et en garder au moins 1."],
 ['Fin', "Quand un joueur n'a plus que 0, 1 ou 2 wagons, chacun, lui compris, joue un dernier tour."],
 ['Points', "Routes : 1 wagon 1 point, 2 → 2, 3 → 4, 4 → 7, 5 → 10, 6 → 15. Objectifs réussis ajoutés, ratés retirés. Plus long chemin continu : +10. À 2 ou 3 joueurs, une seule voie des routes doubles peut être prise."]
],
wing: [
 ['But', "Attirer des oiseaux dans sa réserve et marquer le plus de points en 4 manches."],
 ['Tour de jeu', "Pose un cube d'action et fais une action : jouer un oiseau (payer sa nourriture, et des œufs selon la colonne), prendre de la nourriture (forêt), pondre des œufs (prairie) ou piocher des cartes oiseau (zone humide). Plus tu as d'oiseaux dans une zone, plus l'action est forte."],
 ['Manches', "8 actions à la 1re manche, puis 7, 6 et 5. Chaque fin de manche rapporte des points selon l'objectif de manche."],
 ['Points', "Points des oiseaux, cartes bonus, objectifs de manche, 1 par œuf, 1 par nourriture stockée sur un oiseau, 1 par carte glissée sous un oiseau."]
],
belote: [
 ['But', "En deux équipes de 2, marquer des points en remportant des plis ; la partie se joue en 1000 (ou 501) points."],
 ['Distribution', "32 cartes. 5 cartes chacun, une carte retournée. 1er tour : chacun peut prendre à la couleur retournée. 2e tour : chacun peut choisir une autre couleur d'atout. Le preneur reçoit la carte retournée ; on complète à 8 cartes."],
 ['Valeur des cartes', "Atout : Valet 20, 9 14, As 11, 10 10, Roi 4, Dame 3, 8 et 7 0. Autres couleurs : As 11, 10 10, Roi 4, Dame 3, Valet 2, 9, 8 et 7 0. Dernier pli : 10 de der. Total : 162."],
 ['Jeu de la carte', "Il faut fournir la couleur demandée. Sinon, on doit couper (sauf si son partenaire est maître du pli, selon la règle courante), et monter à l'atout si possible."],
 ['Points', "Roi + Dame d'atout : belote-rebelote, 20 points. L'équipe qui a pris doit faire plus que l'autre ; sinon elle est dedans et l'autre marque 162 (+ ses annonces). Tous les plis : capot, 250."]
],
tarot: [
 ['But', "Le preneur, seul contre les autres (à 5, avec un partenaire appelé), doit réaliser un nombre de points qui dépend de ses bouts."],
 ['Cartes', "78 cartes : 4 couleurs de 14, 21 atouts et l'Excuse. Les 3 bouts : le 1 d'atout (petit), le 21 et l'Excuse. Valeurs : bout et roi 4,5, dame 3,5, cavalier 2,5, valet 1,5, autres 0,5 (total 91)."],
 ['Contrats', "Petite ×1, Garde ×2, Garde sans le chien ×4, Garde contre le chien ×6. Le chien fait 6 cartes à 3 et 4 joueurs, 3 à 5."],
 ['Réussir', "Points à faire : 56 sans bout, 51 avec 1, 41 avec 2, 36 avec 3."],
 ['Marque', "(25 + écart avec le contrat + petit au bout 10) × coefficient, plus les poignées (20, 30, 40) et le chelem. À 4 joueurs, le preneur gagne ou paie ce montant à chacun des 3 défenseurs."]
],
rami: [
 ['But', "Poser toutes ses cartes en formant des combinaisons."],
 ['Combinaisons', "Série : 3 ou 4 cartes de même valeur et de couleurs différentes. Suite : au moins 3 cartes qui se suivent dans la même couleur. Les jokers remplacent n'importe quelle carte."],
 ['Tour de jeu', "Pioche une carte (pioche ou défausse), pose des combinaisons ou complète celles déjà posées si tu le peux, puis défausse une carte."],
 ['Première pose', "Souvent, la première pose doit valoir au moins 51 points (règle courante en France ; varie selon les familles)."],
 ['Fin', "La manche s'arrête quand un joueur pose sa dernière carte. Les cartes restées en main comptent contre leur joueur : le moins de points gagne."]
],
papayoo: [
 ['But', "Ramasser le moins de points possible dans les plis."],
 ['Cartes', "60 cartes : 4 couleurs de 1 à 10 et 20 Payoo (1 à 20). Au début de chaque manche, le dé désigne la couleur du Papayoo : le 7 de cette couleur vaut 40 points."],
 ['Tour de jeu', "On distribue toutes les cartes, chacun en donne quelques-unes à son voisin (le nombre dépend du nombre de joueurs). Il faut fournir la couleur demandée ; la plus forte carte de cette couleur remporte le pli."],
 ['Points', "Chaque Payoo vaut sa valeur, le Papayoo 40 : 250 points par manche. Le moins de points à la fin gagne."]
],
molkky: [
 ['But', "Arriver pile à 50 points."],
 ['Tour de jeu', "Lance le bâton (le mölkky) sur les 12 quilles numérotées, depuis 3 à 4 m. Une seule quille tombe : tu marques son numéro. Plusieurs quilles : tu marques le nombre de quilles tombées. Les quilles sont relevées là où elles sont tombées."],
 ['Dépasser 50', "Ton score retombe à 25 (calculé automatiquement)."],
 ['Ratés', "3 lancers ratés de suite : éliminé."]
],
scrabble: [
 ['But', "Marquer le plus de points en formant des mots sur la grille."],
 ['Tour de jeu', "Pose des lettres en ligne ou en colonne pour former un mot relié aux mots déjà posés (le premier passe par la case centrale), puis repioche jusqu'à 7 lettres. Tu peux aussi échanger des lettres ou passer."],
 ['Points', "Valeur des lettres, multipliée par les cases lettre ou mot compte double ou triple, seulement le tour où on les recouvre. Tous les mots formés comptent. Placer ses 7 lettres d'un coup (scrabble) : +50."],
 ['Fin', "Quand le sac est vide et qu'un joueur a posé toutes ses lettres (ou que personne ne peut jouer). Chacun retire la valeur de ses lettres restantes ; celui qui a fini les ajoute à son score."]
],
dixit: [
 ['But', "Être le premier à 30 points."],
 ['Tour de jeu', "Le conteur choisit une de ses cartes et dit une phrase, un mot ou un son. Chaque autre joueur donne une de ses cartes qui colle à l'indice. On mélange, on étale et chacun vote en secret pour la carte du conteur."],
 ['Points', "Si tout le monde ou personne ne trouve : le conteur 0, les autres 2. Sinon : le conteur et ceux qui ont trouvé 3. Chaque joueur (sauf le conteur) gagne 1 point par vote reçu par sa carte."],
 ['Fin', "La partie s'arrête quand un joueur atteint 30 points ou quand la pioche est vide."]
],
carca: [
 ['But', "Marquer le plus de points en construisant le paysage avec des tuiles."],
 ['Tour de jeu', "Pioche une tuile et pose-la en continuant les bords (route avec route, ville avec ville…). Tu peux ensuite poser un de tes partisans sur cette tuile, sur un élément où personne n'est déjà."],
 ['En cours de partie', "Ville finie : 2 par tuile et 2 par blason. Route finie : 1 par tuile. Abbaye entourée : 9. Les partisans reviennent alors à leur joueur. À égalité de partisans, chacun marque tout."],
 ['Fin', "Éléments inachevés : ville 1 par tuile et 1 par blason, route 1 par tuile, abbaye 1 + 1 par tuile autour. Prés : 3 par ville finie qui les touche, pour le joueur qui a le plus de paysans."]
],
azul: [
 ['But', "Avoir le plus de points en décorant son mur de tuiles."],
 ['Tour de jeu', "Prends toutes les tuiles d'une couleur sur une fabrique (le reste va au centre), ou toutes celles d'une couleur au centre (le premier qui se sert au centre prend le jeton premier joueur, qui compte au plancher). Pose-les sur une seule ligne de motif ; le surplus tombe au plancher."],
 ['Fin de manche', "Chaque ligne pleine envoie une tuile sur le mur : elle rapporte 1 point, ou autant que de tuiles alignées avec elle à l'horizontale et à la verticale. Plancher : -1, -1, -2, -2, -2, -3, -3."],
 ['Fin', "Après la manche où une ligne horizontale du mur est complète. Bonus : +2 par ligne complète, +7 par colonne, +10 par couleur posée 5 fois."]
],
splendor: [
 ['But', "Atteindre 15 points de prestige."],
 ['Tour de jeu', "Une action : prendre 3 jetons de couleurs différentes ; ou 2 jetons de la même couleur s'il en reste au moins 4 ; ou réserver une carte et prendre un or (joker), 3 réservations au maximum ; ou acheter une carte (visible ou réservée)."],
 ['Bonus', "Chaque carte achetée donne une pierre permanente qui réduit le prix des suivantes. Un noble vient tout seul (3 points) quand tu as les cartes demandées. 10 jetons au maximum en fin de tour."],
 ['Fin', "Dès qu'un joueur atteint 15, on termine le tour. Le plus de points gagne ; à égalité, celui qui a acheté le moins de cartes."]
],
love: [
 ['But', "Gagner assez de jetons d'affection : 6 à 2 joueurs, 5 à 3, 4 à 4, 3 à 5 ou 6 (édition 2019)."],
 ['Tour de jeu', "Tu as une carte : pioche-en une seconde et joue l'une des deux en appliquant son effet."],
 ['Cartes', "Espionne 0, Garde 1 (devine la carte d'un autre, sauf Garde : il est éliminé si c'est juste), Prêtre 2 (regarde une main), Baron 3 (comparez vos cartes, la plus faible est éliminée), Servante 4 (protégé jusqu'à ton tour), Prince 5 (un joueur défausse et repioche), Chancelier 6, Roi 7 (échange de mains), Comtesse 8 (à jouer si tu as aussi le Roi ou un Prince), Princesse 9 (éliminé si tu la défausses)."],
 ['Fin de manche', "Quand il ne reste qu'un joueur, ou quand la pioche est vide : la plus forte carte gagne un jeton. L'Espionne : si tu es le seul encore en jeu à en avoir joué une, +1 jeton."]
],
dutch: [
 ['But', "Avoir le moins de points possible à la fin des manches."],
 ['Mise en place', "Chaque joueur a 4 cartes face cachée et peut en regarder 2 au début."],
 ['Tour de jeu', "Pioche (pioche ou défausse) puis échange avec une de tes cartes ou défausse-la. Certaines cartes défaussées donnent un pouvoir (regarder ou échanger une carte, selon votre règle). Une carte identique à celle de la défausse peut être jetée tout de suite."],
 ['Fin', "Quand un joueur pense avoir le moins, il dit « Dutch » : les autres jouent un dernier tour, puis on compte. Valeurs courantes : As 1, 2 à 10, Valet 11, Dame 12, Roi 13, Roi rouge 0. Les règles varient beaucoup selon les familles."]
],
phase10: [
 ['But', "Réussir les 10 phases dans l'ordre ; à égalité, le moins de points gagne."],
 ['Les phases', "1 : 2 brelans. 2 : 1 brelan + 1 suite de 4. 3 : 1 carré + 1 suite de 4. 4 : 1 suite de 7. 5 : 1 suite de 8. 6 : 1 suite de 9. 7 : 2 carrés. 8 : 7 cartes de la même couleur. 9 : 5 cartes identiques + 1 paire. 10 : 5 cartes identiques + 1 brelan."],
 ['Tour de jeu', "10 cartes par joueur. Pioche, pose ta phase si tu l'as (puis complète des combinaisons posées), défausse. Joker : remplace n'importe quelle carte. Passe : fait sauter un tour à un joueur."],
 ['Fin de manche', "Quand un joueur n'a plus de cartes. Ceux qui ont posé leur phase passent à la suivante. Cartes restantes : 1 à 9 = 5 points, 10 à 12 = 10, Passe = 15, Joker = 25."]
],
catan: [
 ['But', "Être le premier à 10 points de victoire, pendant son tour."],
 ['Tour de jeu', "Lance les 2 dés : chaque terrain portant ce nombre donne sa ressource aux colonies (1) et villes (2) qui le touchent. Puis échange (avec les joueurs, ou 4 contre 1 avec la banque, mieux avec un port) et construis."],
 ['Constructions', "Route : bois + argile. Colonie : bois + argile + blé + mouton (au moins 2 routes de toute autre colonie). Ville : 2 blés + 3 minerais. Carte développement : blé + mouton + minerai."],
 ['Voleur', "Sur un 7 : chaque joueur qui a plus de 7 cartes en défausse la moitié, puis le voleur est déplacé et vole une carte."],
 ['Points', "Colonie 1, ville 2, route la plus longue (5 tronçons min.) 2, armée la plus puissante (3 chevaliers min.) 2, carte Point de victoire 1."]
],
kingdo: [
 ['But', "Construire le royaume qui rapporte le plus de points."],
 ['Tour de jeu', "Les dominos du tour sont rangés du plus petit au plus grand numéro. L'ordre de jeu suit les dominos choisis au tour précédent : chacun pose son domino et choisit le suivant."],
 ['Poser', "Un domino doit toucher le château ou un terrain du même type, et le royaume doit tenir dans un carré de 5 × 5 (7 × 7 à 2 joueurs en variante). Un domino impossible à poser est défaussé."],
 ['Points', "Chaque territoire (cases de même type qui se touchent) rapporte son nombre de cases × son nombre de couronnes. Variantes : +10 royaume complet (Harmonie), +10 château au centre (Empire du milieu)."]
],
sabot: [
 ['But', "Les chercheurs veulent atteindre le trésor, les saboteurs les en empêcher. 3 manches ; le plus de pépites à la fin gagne."],
 ['Rôles', "Chacun reçoit un rôle secret : chercheur ou saboteur."],
 ['Tour de jeu', "Joue une carte puis pioche : un chemin depuis l'échelle, une carte qui casse ou répare un outil (un joueur à l'outil cassé ne peut plus poser de chemin), un éboulement (retire un chemin) ou une carte plan (regarde une des 3 cartes d'arrivée). Ou défausse une carte."],
 ['Fin de manche', "Si un chemin atteint l'or, les chercheurs se partagent des cartes pépites (1 à 3). Sinon, quand plus personne ne peut jouer, les saboteurs gagnent des pépites."]
],
skull: [
 ['But', "Annoncer exactement le nombre de plis que l'on va gagner. Le plus de points après 10 manches gagne."],
 ['Matériel', "Cartes de 4 couleurs de 1 à 14 (le noir, le Jolly Roger, est l'atout), plus des cartes spéciales : Fuite (drapeau blanc), Pirates, Sirènes, Tigresse, Skull King, et selon l'édition Butin et Kraken / Baleine blanche."],
 ['Déroulement', "À la manche 1, chacun reçoit 1 carte, à la manche 2, 2 cartes, et ainsi de suite jusqu'à 10. Après avoir regardé ses cartes, tout le monde annonce en même temps (poing fermé, « Yo-ho-ho ! ») combien de plis il pense gagner."],
 ['Les plis', "Il faut fournir la couleur demandée si possible (les cartes spéciales peuvent toujours être jouées). La plus forte carte de la couleur demandée gagne, sauf atout noir. Les Pirates battent toutes les cartes numérotées, le Skull King bat les Pirates, et les Sirènes battent le Skull King (mais perdent contre les Pirates). Fuite : ne gagne jamais (sauf si tout le monde fuit). Tigresse : au choix Pirate ou Fuite."],
 ['Points', "Mise réussie (1 ou plus) : 20 points par pli gagné, plus les bonus. Mise ratée : −10 par pli d'écart, sans bonus. Mise 0 réussie : 10 × numéro de manche ; ratée : −10 × numéro de manche."],
 ['Bonus', "Seulement si la mise est réussie : +10 par 14 de couleur gagné, +20 pour le 14 noir, +20 par Sirène prise avec un Pirate, +30 par Pirate pris avec le Skull King, +40 pour le Skull King pris avec une Sirène. Butin : +20 à chacun des deux joueurs liés s'ils réussissent tous les deux leur mise. Les valeurs peuvent varier selon l'édition."]
],
timesup: [
 ['But', "En équipes, faire deviner le plus de cartes à son équipe en 3 manches."],
 ['Tour de jeu', "Chaque joueur a 30 secondes pour faire deviner le plus de cartes à son équipe, puis le sablier passe à l'autre équipe."],
 ['Manches', "Les mêmes cartes servent pour les 3 manches. 1 : on décrit librement, sans passer. 2 : un seul mot, on peut passer. 3 : on mime, on peut passer."],
 ['Points', "1 point par carte devinée. Le plus de points après les 3 manches gagne."]
],
'6qpj': [
 ['But', "Comme 6 qui prend !, en plus simple : éviter de ramasser des cartes."],
 ['Tour de jeu', "Chacun pose une carte en même temps ; on les place de la plus petite à la plus grande au bout des rangées, juste après une carte plus petite. La 6e carte d'une rangée fait ramasser la rangée."],
 ['Points', "Note les jetons ou têtes ramassés à chaque manche ; le moins de points gagne. Les règles de la boîte peuvent varier selon l'édition."]
]
};
