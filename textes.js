// Chaque paire contient le français puis l’anglais.
const words = {
inn:["La Taverne","The Tavern"], title:["Le Comptoir","The Counter"],
menu:["☰ Menu","☰ Menu"], list:["Objets du comptoir","At the counter"],
close:["Fermer ×","Close ×"], hint:["Touche un objet marqué ✦","Tap an object marked ✦"],
pause:["Suspendre les animations","Pause animations"], play:["Reprendre les animations","Resume animations"],
bell:["Cloche · Aide","Bell · Help"], scroll:["Parchemin · Accueil","Scroll · Welcome"],
board:["Tableau · Annonce","Board · Notice"], book:["Livre · Guide","Book · Guide"], beads:["Boulier · Calculateur","Abacus · Calculator"],
next:["Page suivante →","Next page →"], back:["← Page précédente","← Previous page"],
stock:["Stock actuel","Current stock"], goal:["Objectif total","Target total"], gain:["Gain net par jour","Net daily gain"],
invalid:["Entre trois entiers de 0 à 999 999 999 999, sans espaces.","Enter three whole numbers from 0 to 999,999,999,999 without separators."],
done:["Objectif déjà atteint.","Target already reached."], zero:["Sans gain, l’objectif reste hors de portée.","With no gain, the target is out of reach."],
day:["jour","day"], days:["jours","days"], total:["Stock final","Final stock"]
};

const pages = {
scroll:["Bienvenue à la Taverne ! Entre deux batailles de Last War: Survival, pose tes comptes ici. Le livre te propose un exercice et le boulier te laisse essayer tes propres chiffres.","Welcome to the Tavern! Between battles in Last War: Survival, take a moment to plan your supplies. The book offers a practice problem and the abacus lets you try your own numbers."],
board:["Essai de publication. Avec 18 jetons en réserve, combien de jours te faut-il pour en réunir 50 si tu en gagnes 7 par jour ? Vérifie ton idée dans le livre. Ces chiffres sont fictifs.","Trial update. With 18 tokens in reserve, how many days will it take to reach 50 if you earn 7 a day? Check your guess in the book. These numbers are fictional."],
bell:["Touche une étoile ou ouvre le menu pour choisir un objet par son nom. Au clavier, utilise Tab puis Entrée. Fermer ou Échap te ramène au comptoir. Le bouton FR / EN change la langue.","Tap a star or open the menu to choose an object by name. On a keyboard, use Tab and Enter. Close or Escape takes you back to the counter. FR / EN switches languages."],
book:["Démonstration fictive · Estimer une attente\n\nTu vises 50 jetons et tu en as 18. Il t’en manque 32. Tu reçois 7 jetons chaque soir et tu ne dépenses rien. Quatre soirs suffiront-ils ?","Fictional example · Estimate the wait\n\nYou need 50 tokens and have 18. That leaves 32 to collect. You receive 7 tokens each evening and spend none. Will four evenings be enough?"],
answer:["Après quatre soirs, tu as 46 jetons. Au cinquième, tu en as 53. Divise le manque par le gain quotidien et arrondis à l’entier supérieur.\n\nEt si tu dépenses 2 jetons chaque jour ? Essaie un gain net de 5 sur le boulier.","After four evenings you have 46 tokens. On the fifth you have 53. Divide the shortfall by the daily gain and round up to a whole day.\n\nWhat if you spend 2 tokens each day? Try a net gain of 5 on the abacus."],
beads:["Simulation fictive. Le gain après dépenses est constant et ajouté en fin de journée.","Fictional scenario. The gain after expenses is constant and added at the end of each day."]
};
