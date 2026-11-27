SIM.themes.push({id:"3",lv:"1",titre:"Comment les ménages décident-ils d'affecter leur revenu ?",
subs:[["3.1","Consommation et épargne"],["3.2","Le pouvoir d'achat"],["3.3","La structure de la consommation"]]});

SIM.situations.push(
{id:"t3-martin",th:"3",st:"3.1",titre:"Le budget de la famille Martin",
 ctx:"En 2026, Sophie Martin a obtenu une promotion. Le revenu disponible de la famille a augmenté.",
 docs:[{t:"table",ti:"Revenu, consommation et épargne mensuels de la famille Martin (en €)",h:["Année","Revenu disponible","Consommation","Épargne"],r:[["2025","3 000","2 550","450"],["2026","3 400","2 850","550"]]}],
 q:[
 {t:"num",h:"Calculez la propension moyenne à consommer en 2025 (arrondie à 0,01).",a:0.85,tol:0.005,e:"PMC = consommation ÷ revenu disponible = 2 550 ÷ 3 000 = 0,85. La famille consacre 85 % de son revenu à la consommation."},
 {t:"num",h:"Calculez le taux d'épargne en 2025.",a:15,u:"%",tol:0.1,e:"Taux d'épargne = épargne ÷ revenu disponible × 100 = 450 ÷ 3 000 × 100 = 15 %."},
 {t:"num",h:"Calculez la propension marginale à consommer entre 2025 et 2026 (arrondie à 0,01).",a:0.75,tol:0.005,e:"PmC = variation de la consommation ÷ variation du revenu = (2 850 − 2 550) ÷ (3 400 − 3 000) = 300 ÷ 400 = 0,75. Sur 100 € de revenu supplémentaire, 75 € sont consommés."},
 {t:"qcm",h:"Que montrent ces résultats ?",o:["Quand le revenu augmente, la part consacrée à l'épargne augmente","Quand le revenu augmente, la famille épargne moins","La famille consomme tout son revenu supplémentaire","Le revenu n'a aucune influence sur l'épargne"],a:0,e:"La PmC (0,75) est inférieure à la PMC (0,85) : une part croissante du revenu supplémentaire est épargnée. Le taux d'épargne passe de 15 % à environ 16,2 % (550 ÷ 3 400)."},
 {t:"red",h:"Présentez deux déterminants de l'épargne des ménages autres que le revenu.",c:"Le revenu est le premier déterminant de l'épargne : plus il est élevé, plus le ménage peut épargner. Mais d'autres facteurs comptent : le taux d'intérêt (une rémunération élevée de l'épargne incite à épargner), l'incertitude sur l'avenir (crainte du chômage : épargne de précaution), les projets du ménage (achat d'un logement, études des enfants) ou encore la préparation de la retraite.",
  k:[["taux d'intérêt",["taux d'interet","taux d interet","interet"]],["précaution / incertitude",["precaution","incertitude","peur","crainte"]],["projet",["projet","logement","retraite"]],["épargne",["epargne"]]]}]},

{id:"t3-pa",th:"3",st:"3.2",titre:"Nadia a-t-elle gagné du pouvoir d'achat ?",
 ctx:"Nadia, technicienne de maintenance, a obtenu une augmentation de salaire de 3 % en 2026. Pourtant, elle a l'impression de vivre moins bien.",
 docs:[{t:"table",ti:"Salaire et prix",h:["Indicateur","Évolution en 2026"],r:[["Salaire net de Nadia","+3 %"],["Indice des prix à la consommation (IPC)","+5 %"]]},
 {t:"text",ti:"Comment mesure-t-on l'inflation ?",b:"L'indice des prix à la consommation est calculé chaque mois par l'institut statistique à partir des prix de plusieurs centaines de milliers de produits. Chaque produit pèse dans l'indice selon sa place dans les dépenses moyennes des ménages."}],
 q:[
 {t:"num",h:"Calculez l'évolution du pouvoir d'achat du salaire de Nadia, en % (arrondie à 0,1).",a:-1.9,u:"%",tol:0.1,e:"Pouvoir d'achat = (1,03 ÷ 1,05 − 1) × 100 ≈ −1,9 %. Les prix augmentent plus vite que le salaire : Nadia peut acheter moins de biens et services qu'avant."},
 {t:"qcm",h:"Le pouvoir d'achat correspond :",o:["À la quantité de biens et services qu'un revenu permet d'acheter","Au montant du salaire net","Au total des dépenses d'un ménage","À l'épargne disponible"],a:0,e:"Le pouvoir d'achat dépend à la fois du revenu et des prix : un revenu qui augmente moins vite que les prix fait baisser le pouvoir d'achat."},
 {t:"qcm",h:"Pourquoi l'impression de Nadia peut-elle différer de l'IPC officiel ?",o:["Ses dépenses ne correspondent pas au panier moyen des ménages","L'IPC ne prend en compte que les produits de luxe","L'IPC est calculé une fois tous les dix ans","L'IPC mesure le salaire et non les prix"],a:0,e:"L'IPC repose sur un panier moyen de biens et services. Un ménage qui dépense davantage pour les produits dont les prix augmentent le plus (énergie, alimentation…) ressent une inflation supérieure."},
 {t:"red",h:"Expliquez pourquoi une hausse de salaire ne se traduit pas toujours par une hausse du pouvoir d'achat.",c:"Le pouvoir d'achat mesure la quantité de biens et services qu'un revenu permet d'acheter. Il dépend donc de l'évolution du revenu mais aussi de celle des prix. Si les prix (mesurés par l'IPC) augmentent plus vite que le revenu, le pouvoir d'achat baisse malgré la hausse du salaire. C'est le cas de Nadia : son salaire augmente de 3 % mais les prix de 5 %, son pouvoir d'achat recule d'environ 1,9 %.",
  k:[["pouvoir d'achat",["pouvoir d'achat","pouvoir d achat"]],["prix / inflation",["prix","inflation"]],["IPC",["ipc","indice"]],["chiffres du document",["3 %","5 %","1,9","3%","5%"]]]}]},

{id:"t3-coef",th:"3",st:"3.3",titre:"Où va le budget d'un jeune couple ?",
 ctx:"Thomas et Yasmine, en couple depuis un an, disposent d'un revenu de 2 500 € par mois. Ils ont noté leurs dépenses de consommation du mois d'octobre.",
 docs:[{t:"table",ti:"Les dépenses du couple en octobre (en €)",h:["Poste","Montant"],r:[["Logement (loyer, énergie)","700"],["Alimentation","450"],["Transports","350"],["Loisirs et culture","200"],["Autres dépenses","300"],["Total","2 000"]]}],
 q:[
 {t:"num",h:"Calculez le coefficient budgétaire du logement (en % des dépenses de consommation).",a:35,u:"%",tol:0.1,e:"Coefficient budgétaire = dépense du poste ÷ dépenses totales de consommation × 100 = 700 ÷ 2 000 × 100 = 35 %."},
 {t:"num",h:"Calculez l'épargne du couple en octobre.",a:500,u:"€",e:"Épargne = revenu − consommation = 2 500 − 2 000 = 500 €."},
 {t:"qcm",h:"Selon la loi d'Engel, si le revenu du couple augmente fortement, la part de l'alimentation dans son budget :",o:["Diminue","Augmente","Reste identique","Devient nulle"],a:0,e:"La loi d'Engel montre que lorsque le revenu augmente, la part des dépenses alimentaires (besoins de base) diminue, au profit des loisirs, de la santé ou de la culture."},
 {t:"qcm",h:"Le prix des téléviseurs baisse fortement tandis que celui des loyers augmente. On parle d'une évolution :",o:["Des prix relatifs","Du pouvoir d'achat","Du coefficient budgétaire","Du taux d'épargne"],a:0,e:"Le prix relatif compare le prix d'un bien à celui des autres. Quand il baisse, la consommation de ce bien tend à augmenter en volume."},
 {t:"red",h:"Expliquez pourquoi la structure de consommation des ménages se transforme quand leur revenu augmente.",c:"La structure de consommation correspond à la répartition des dépenses entre les postes, mesurée par les coefficients budgétaires. Quand le revenu augmente, les besoins de base (alimentation) sont satisfaits et leur part diminue (loi d'Engel). Les ménages consacrent une part plus importante de leur budget à des dépenses moins essentielles : loisirs, culture, santé, communication. L'évolution des prix relatifs joue aussi : les biens dont le prix baisse sont consommés davantage.",
  k:[["coefficient budgétaire",["coefficient"]],["loi d'Engel",["engel"]],["alimentation",["aliment"]],["loisirs / santé",["loisir","culture","sante"]]]}]},

{id:"t3-valeur",th:"3",st:"3.3",titre:"Les dépenses en smartphones",
 ctx:"Un magazine de consommation étudie l'évolution des dépenses des ménages de la Calvanie, un pays fictif, en smartphones et en électricité entre 2020 et 2025.",
 docs:[{t:"table",ti:"Évolution entre 2020 et 2025",h:["Produit","Prix","Quantités achetées (volume)"],r:[["Smartphones","−10 %","+30 %"],["Électricité","+40 %","−5 %"]]}],
 q:[
 {t:"num",h:"Calculez l'évolution des dépenses en valeur pour les smartphones, en %.",a:17,u:"%",tol:0.1,e:"Valeur = prix × volume. Coefficient multiplicateur : 0,90 × 1,30 = 1,17, soit +17 %."},
 {t:"num",h:"Calculez l'évolution des dépenses en valeur pour l'électricité, en %.",a:33,u:"%",tol:0.1,e:"1,40 × 0,95 = 1,33, soit +33 %. Les ménages consomment moins d'électricité en volume mais dépensent plus en valeur, car le prix a fortement augmenté."},
 {t:"qcm",h:"Une évolution « en volume » mesure :",o:["L'évolution des quantités, sans l'effet des prix","L'évolution des dépenses en euros courants","L'évolution des prix uniquement","L'évolution du nombre de consommateurs"],a:0,e:"La valeur mélange l'effet des quantités et celui des prix. Le volume neutralise l'effet des prix pour ne garder que l'évolution des quantités."},
 {t:"red",h:"Montrez qu'une hausse des dépenses en valeur ne signifie pas forcément que les ménages consomment davantage.",c:"Les dépenses en valeur dépendent des quantités achetées (volume) et des prix. Une hausse en valeur peut donc venir d'une hausse des prix et non des quantités. Pour l'électricité, les dépenses augmentent de 33 % en valeur alors que les quantités consommées baissent de 5 % : c'est la hausse du prix (+40 %) qui explique l'augmentation. Il faut donc raisonner en volume pour savoir si les ménages consomment réellement plus.",
  k:[["valeur",["valeur"]],["volume / quantités",["volume","quantit"]],["prix",["prix"]],["exemple chiffré",["33","40","5 %","5%"]]]}]}
);
