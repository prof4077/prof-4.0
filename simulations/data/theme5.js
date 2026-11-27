SIM.themes.push({id:"5",lv:"1",titre:"Les marchés des biens et services sont-ils concurrentiels ?",
subs:[["5.1","Le degré de concurrence selon les marchés"],["5.2","Les stratégies pour dépasser la concurrence"]]});

SIM.situations.push(
{id:"t5-fraises",th:"5",st:"5.1",titre:"Le marché des fraises de Plougastel",
 ctx:"Sur le marché local de la fraise, de nombreux producteurs vendent un produit identique à de nombreux acheteurs. Une coopérative a relevé les quantités offertes et demandées selon le prix.",
 docs:[{t:"table",ti:"Offre et demande de fraises (en kg par jour)",h:["Prix du kg","2 €","3 €","4 €","5 €","6 €"],r:[["Quantité demandée","900","750","600","450","300"],["Quantité offerte","300","450","600","750","900"]]}],
 q:[
 {t:"num",h:"Quel est le prix d'équilibre du marché ?",a:4,u:"€ le kg",e:"Le prix d'équilibre est celui pour lequel la quantité offerte égale la quantité demandée : à 4 €, 600 kg sont offerts et 600 kg demandés."},
 {t:"num",h:"À 3 € le kg, quel est l'écart entre la demande et l'offre (en kg) ?",a:300,u:"kg",e:"Demande 750 kg − offre 450 kg = 300 kg : il y a un excès de demande (pénurie), qui pousse le prix à la hausse."},
 {t:"qcm",h:"Quand le prix augmente, la quantité demandée :",o:["Diminue et la quantité offerte augmente","Augmente ainsi que la quantité offerte","Diminue ainsi que la quantité offerte","Ne change pas"],a:0,e:"La demande est une fonction décroissante du prix (les acheteurs achètent moins) ; l'offre est une fonction croissante (les producteurs sont incités à vendre plus)."},
 {t:"red",h:"Expliquez comment le prix s'ajuste si les vendeurs fixent le prix à 5 €.",c:"À 5 €, les producteurs offrent 750 kg mais les consommateurs n'en demandent que 450 kg : il y a un excès d'offre de 300 kg. Pour écouler leurs fraises invendues, les producteurs en concurrence baissent leur prix. La baisse du prix augmente la quantité demandée et diminue la quantité offerte, jusqu'au prix d'équilibre de 4 €, où offre et demande sont égales (600 kg).",
  k:[["excès d'offre",["exces d'offre","excedent","surplus","invendu"]],["baisse du prix",["baiss"]],["prix d'équilibre",["equilibre"]],["offre et demande",["offre","demande"]]]}]},

{id:"t5-elasticite",th:"5",st:"5.1",titre:"Le cinéma Le Rex augmente ses prix",
 ctx:"Le cinéma Le Rex, seul cinéma d'une ville moyenne, a augmenté le prix de sa place de 8 € à 8,80 €. Son directeur observe la fréquentation.",
 docs:[{t:"table",ti:"Prix et fréquentation mensuelle",h:["Période","Prix de la place","Entrées par mois"],r:[["Avant","8,00 €","10 000"],["Après","8,80 €","9 200"]]}],
 q:[
 {t:"num",h:"Calculez l'élasticité prix de la demande (arrondie à 0,1).",a:-0.8,tol:0.05,e:"Variation de la quantité : (9 200 − 10 000) ÷ 10 000 = −8 %. Variation du prix : (8,80 − 8) ÷ 8 = +10 %. Élasticité = −8 ÷ 10 = −0,8."},
 {t:"qcm",h:"Comment qualifier cette demande ?",o:["Peu élastique : la quantité baisse proportionnellement moins que le prix n'augmente","Très élastique","Parfaitement rigide","Croissante avec le prix"],a:0,e:"En valeur absolue, l'élasticité (0,8) est inférieure à 1 : la demande réagit peu au prix. Le Rex est le seul cinéma de la ville, les spectateurs ont peu de substituts."},
 {t:"num",h:"Calculez la recette mensuelle après la hausse de prix.",a:80960,u:"€",tol:1,e:"8,80 × 9 200 = 80 960 €, contre 8 × 10 000 = 80 000 € avant. Avec une demande peu élastique, la hausse du prix augmente la recette."},
 {t:"red",h:"Expliquez pourquoi la demande de places au Rex est peu élastique et ce qui pourrait changer si un multiplexe ouvrait à côté.",c:"L'élasticité prix mesure la sensibilité de la demande à une variation de prix. Elle est faible ici (−0,8) car le Rex est le seul cinéma de la ville : les spectateurs n'ont pas de produit substituable proche, ils continuent de venir malgré la hausse. Si un multiplexe ouvrait, les spectateurs disposeraient d'un substitut : une hausse de prix les ferait davantage partir chez le concurrent, la demande deviendrait plus élastique.",
  k:[["élasticité",["elasticit"]],["substitut",["substitu"]],["concurrence",["concurren"]],["sensibilité au prix",["sensib","reagi"]]]}]},

{id:"t5-concentration",th:"5",st:"5.1",titre:"Le marché des forfaits mobiles en Vallonie",
 ctx:"L'autorité de la concurrence de la Vallonie, un pays fictif, étudie le marché des forfaits de téléphonie mobile, qui compte quatre opérateurs principaux.",
 docs:[{t:"table",ti:"Parts de marché des opérateurs (en %)",h:["Opérateur","Part de marché"],r:[["Telvo","32"],["Orbis","25"],["Netia","18"],["Kalo","10"],["Autres petits opérateurs","15"]]},
 {t:"text",ti:"Un marché difficile d'accès",b:"Pour entrer sur ce marché, un nouvel opérateur doit acheter une licence d'utilisation des fréquences et construire un réseau d'antennes coûtant plusieurs milliards d'euros. L'autorité soupçonne par ailleurs deux opérateurs de s'être entendus sur leurs tarifs."}],
 q:[
 {t:"num",h:"Calculez la part de marché cumulée des 4 premiers opérateurs.",a:85,u:"%",e:"32 + 25 + 18 + 10 = 85 %. Ce ratio de concentration est élevé : quelques opérateurs dominent le marché."},
 {t:"qcm",h:"Quelle est la structure de ce marché ?",o:["Un oligopole","Un monopole","Une concurrence parfaite","Un marché sans offreur"],a:0,e:"Un petit nombre d'offreurs se partage l'essentiel du marché face à de nombreux demandeurs : c'est un oligopole."},
 {t:"qcm",h:"Le coût du réseau d'antennes constitue :",o:["Une barrière à l'entrée","Un coût marginal","Une élasticité croisée","Une différenciation"],a:0,e:"Une barrière à l'entrée est un obstacle qui empêche ou décourage l'arrivée de nouveaux concurrents : coûts fixes très élevés, licences, brevets…"},
 {t:"qcm",h:"Si deux opérateurs se sont entendus sur leurs prix, ils ont formé :",o:["Un cartel (entente illicite)","Une coopérative","Un monopole naturel","Une fusion"],a:0,e:"Une entente entre concurrents pour fixer les prix est un cartel : elle supprime la concurrence au détriment des consommateurs et est sanctionnée par les autorités de la concurrence."},
 {t:"red",h:"Expliquez pourquoi un marché concentré peut être défavorable aux consommateurs.",c:"Sur un marché concentré, quelques entreprises détiennent l'essentiel des parts de marché (85 % pour les quatre premiers opérateurs). Protégées par des barrières à l'entrée qui découragent l'arrivée de concurrents, elles subissent moins la pression de la concurrence. Elles peuvent donc fixer des prix plus élevés, voire s'entendre entre elles (cartel), et sont moins incitées à innover ou à améliorer la qualité, ce qui pénalise les consommateurs.",
  k:[["concentration / oligopole",["concentr","oligopole"]],["barrières à l'entrée",["barriere"]],["prix élevés",["prix"]],["entente / cartel",["entente","cartel"]]]}]},

{id:"t5-couts",th:"5",st:"5.1",titre:"Les coûts de l'imprimerie Typo",
 ctx:"L'imprimerie Typo fabrique des livres pour des éditeurs. Un éditeur lui demande d'imprimer un exemplaire supplémentaire d'un roman déjà en production.",
 docs:[{t:"table",ti:"Coût total de production du roman",h:["Nombre d'exemplaires","Coût total (€)"],r:[["1 000","8 000"],["1 001","8 003"]]},
 {t:"text",ti:"La structure des coûts",b:"Le coût total comprend des coûts fixes de 5 000 € (préparation, calage des machines) qui ne dépendent pas du nombre d'exemplaires, et des coûts variables (papier, encre) qui augmentent avec la production."}],
 q:[
 {t:"num",h:"Calculez le coût moyen d'un exemplaire pour 1 000 exemplaires.",a:8,u:"€",e:"Coût moyen = coût total ÷ quantité = 8 000 ÷ 1 000 = 8 €."},
 {t:"num",h:"Calculez le coût marginal du 1 001e exemplaire.",a:3,u:"€",e:"Coût marginal = coût de l'unité supplémentaire = 8 003 − 8 000 = 3 €."},
 {t:"qcm",h:"L'éditeur propose de payer 5 € cet exemplaire supplémentaire. Typo a-t-elle intérêt à accepter ?",o:["Oui, car le prix (5 €) dépasse le coût marginal (3 €)","Non, car le prix est inférieur au coût moyen (8 €)","Non, car il faudrait payer à nouveau les coûts fixes","Impossible à dire"],a:0,e:"Pour une unité supplémentaire, il faut comparer le prix au coût marginal : les coûts fixes sont déjà payés. Vendre 5 € un exemplaire qui coûte 3 € de plus augmente le profit de 2 €."},
 {t:"red",h:"Expliquez pourquoi le coût moyen d'un livre diminue quand on en imprime davantage.",c:"Le coût total comprend des coûts fixes (5 000 €) qui ne dépendent pas de la quantité produite. Plus l'imprimerie produit d'exemplaires, plus ces coûts fixes sont répartis sur un grand nombre d'unités : le coût fixe par livre diminue. Comme le coût marginal (3 €) est inférieur au coût moyen (8 €), chaque exemplaire supplémentaire fait baisser le coût moyen. Ce sont des économies d'échelle.",
  k:[["coûts fixes",["fixe"]],["coût moyen",["cout moyen"]],["répartis",["repart","divis"]],["économies d'échelle",["echelle"]]]}]},

{id:"t5-strategies",th:"5",st:"5.2",titre:"Les stratégies de la chocolaterie Cacaova",
 ctx:"Face à la concurrence des grandes marques, la chocolaterie Cacaova cherche à se démarquer.",
 docs:[{t:"text",ti:"Le plan de la direction",b:"Cacaova a lancé une gamme de tablettes bio au cacao équitable, dans un emballage recyclable, vendues 20 % plus cher que ses concurrents. Elle a déposé un brevet sur un procédé qui réduit le sucre de moitié sans perte de goût. Elle constate aussi que lorsque le prix du lait augmente, ses ventes de chocolat chaud en poudre baissent, tandis que la hausse du prix des bonbons fait progresser ses ventes de chocolat."}],
 q:[
 {t:"cls",h:"Identifiez la stratégie mise en œuvre.",cats:["Différenciation","Innovation"],items:[["Gamme bio, équitable, emballage recyclable","Différenciation","rendre le produit différent pour échapper à la concurrence par les prix"],["Brevet sur un procédé réduisant le sucre","Innovation","le brevet protège l'innovation de la concurrence pendant plusieurs années"]]},
 {t:"cls",h:"Comment qualifier les relations entre ces produits ?",cats:["Produits complémentaires","Produits substituables"],items:[["Le chocolat en poudre et le lait","Produits complémentaires","ils sont consommés ensemble : si le prix de l'un monte, la demande de l'autre baisse"],["Le chocolat et les bonbons","Produits substituables","ils peuvent remplacer l'un l'autre : si le prix de l'un monte, la demande de l'autre augmente"]]},
 {t:"qcm",h:"Pourquoi Cacaova peut-elle vendre ses tablettes 20 % plus cher ?",o:["La différenciation rend la demande moins sensible au prix","Elle est en situation de concurrence parfaite","Ses coûts sont plus faibles","La loi l'y autorise"],a:0,e:"En différenciant son produit, Cacaova se crée une clientèle attachée à ses caractéristiques : la demande devient moins élastique au prix, ce qui lui permet de pratiquer des prix plus élevés."},
 {t:"red",h:"Montrez que l'innovation permet à une entreprise de dépasser l'intensité concurrentielle.",c:"L'innovation consiste à introduire un nouveau produit ou procédé. Grâce à son procédé breveté, Cacaova propose une tablette moins sucrée que ses concurrents ne peuvent pas copier : elle bénéficie d'un monopole temporaire sur cette innovation, protégé par le brevet. Elle échappe ainsi à la concurrence par les prix, peut vendre plus cher et réaliser des profits plus élevés, jusqu'à ce que les concurrents innovent à leur tour.",
  k:[["innovation",["innov"]],["brevet",["brevet"]],["monopole temporaire",["monopole"]],["concurrence",["concurren"]]]}]}
);
