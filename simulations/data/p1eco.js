/* SUJETS D'ENTRAÎNEMENT — PREMIÈRE STMG — ÉCONOMIE (programme de Première uniquement).
   Format des DST de M. Pineau : une étude de cas, 5 questions de 4 points, barème indicatif détaillé. */
var CONSE1=ch=>`<p>Ce sujet porte uniquement sur le programme de Première : <b>${ch}</b>. Il s'agit d'une étude de cas notée sur 20 points (5 questions de 4 points).</p>
<p>Répondez en phrases complètes : <b>définissez</b> les notions utilisées, <b>appuyez-vous</b> sur les documents (chiffres, exemples), puis <b>concluez</b>. Les calculs doivent être présentés avec la formule, l'application numérique et le résultat accompagné de son unité.</p>`;

/* =====================================================================
   ÉCONOMIE 1re — Sujet 1 : chapitres 1, 2 et 3
   ===================================================================== */
BACS.push({
id:"p1e-1", e:"eco1", niv:"1", langue:false, epreuve:"Économie — Première", duree:90,
titre:"Sujet 1 — Le festival Les Rives Sonores",
resume:"Chapitres 1 à 3 : besoins, biens et services, agents économiques, rareté, arbitrage et coût d'opportunité, échanges marchands et non marchands, monnaie.",
consignes:CONSE1("chapitre 1 (l'économie, science de la rareté), chapitre 2 (les décisions du consommateur et du producteur) et chapitre 3 (les échanges économiques)"),
parties:[{titre:"Étude de cas", pts:20,
 intro:'<p class="hint">Situation fictive, construite à des fins pédagogiques.</p>',
 dossiers:[{titre:"",
 docs:[
 {ti:"Document 1 — Un festival sur les bords de Loire",b:`<p>Chaque été, l'association Les Rives Sonores organise à Saumur un festival de musique de trois jours. En 2026, il a accueilli 18 000 festivaliers. Le pass trois jours coûte 89 €. Sur place, les festivaliers achètent boissons et repas auprès de food-trucks, des entreprises indépendantes qui louent un emplacement à l'association.</p>
<p>Le festival mobilise 35 salariés (techniciens, agents de sécurité, chargés de production), 420 bénévoles qui assurent l'accueil, le tri des déchets ou la tenue du bar en échange d'un pass gratuit, et du matériel loué à une société spécialisée : scènes, sonorisation, éclairages. La commune de Saumur met gratuitement à disposition le terrain et finance un concert gratuit, ouvert à tous, le dimanche après-midi. Une banque locale a accordé à l'association un prêt pour acheter de nouveaux équipements.</p>
<p>Sur le site, les paiements se font uniquement avec un bracelet rechargeable « cashless » : les festivaliers y chargent de l'argent par carte bancaire, puis paient en approchant le bracelet du terminal des commerçants. Les sommes non dépensées sont remboursées après le festival.</p>`},
 {ti:"Document 2 — Le choix d'Emma",b:`<p>Emma, 19 ans, étudiante, hésite à acheter un pass pour le festival. Le même week-end, la boulangerie où elle travaille parfois lui propose trois journées de travail de 8 heures, payées 12 € net de l'heure. Elle dispose de 150 € d'économies, qu'elle souhaite aussi utiliser pour payer son permis de conduire.</p>`}],
 qs:[
 {id:"q1",n:1,pts:4,h:"Identifiez les besoins satisfaits par le festival, puis distinguez les biens et les services qui y sont proposés.",
  corr:`<p>Un <b>besoin</b> est un sentiment de manque que l'on cherche à satisfaire. Le festival satisfait des besoins de <b>loisirs</b> et de <b>culture</b> (écouter de la musique), des besoins <b>sociaux</b> (partager un moment avec ses amis) et des besoins <b>physiologiques</b> (manger et boire grâce aux food-trucks).</p>
<p>Pour satisfaire ces besoins, le festival propose des <b>biens</b> et des <b>services</b>. Un <b>bien</b> est un produit matériel, que l'on peut stocker : les boissons et les repas vendus par les food-trucks sont des biens. Un <b>service</b> est une prestation immatérielle, consommée au moment de sa production : les concerts, la sécurité ou l'accueil des festivaliers sont des services.</p>
<p>On peut aussi distinguer les <b>biens de consommation</b>, qui satisfont directement un besoin (un repas), et les <b>biens de production</b>, qui servent à produire d'autres biens ou services : la scène, la sonorisation et les éclairages permettent de produire les concerts.</p>`,
  bar:[["Notion de besoin définie et besoins identifiés (loisirs, culture, sociaux, physiologiques)",1,["besoin","loisir","culture","physiolog","social"]],
   ["Bien défini (matériel, stockable) et illustré (boissons, repas)",1,["bien","materiel","boisson","repas"]],
   ["Service défini (immatériel) et illustré (concerts, sécurité)",1,["service","immateriel","concert","securite"]],
   ["Biens de production identifiés (scène, sonorisation, éclairages)",1,["bien de production","biens de production","scene","sonorisation","eclairage"]]]},
 {id:"q2",n:2,pts:4,h:"Montrez que le festival met en relation plusieurs catégories d'agents économiques ayant des fonctions différentes.",
  corr:`<p>Les <b>agents économiques</b> sont des acteurs qui participent à l'activité économique et que l'on regroupe selon leur fonction principale.</p>
<p>Les festivaliers, Emma et les bénévoles sont des <b>ménages</b> : leur fonction principale est de <b>consommer</b> des biens et des services. Les food-trucks, la société qui loue le matériel et la banque sont des <b>entreprises</b> : leur fonction est de <b>produire</b> des biens et services marchands ; la banque, <b>institution financière</b>, a plus précisément pour fonction de <b>financer</b> l'économie, ici par un prêt à l'association. L'association Les Rives Sonores est une <b>institution sans but lucratif au service des ménages (ISBLSM)</b> : elle produit un service sans rechercher le profit. Enfin, la commune de Saumur fait partie des <b>administrations publiques</b> : elle produit des services <b>non marchands</b>, comme le concert gratuit, financés par les prélèvements obligatoires.</p>
<p>Le festival met donc en relation des agents aux fonctions différentes et complémentaires.</p>`,
  bar:[["Ménages et fonction de consommation (festivaliers, Emma)",1,["menage","consomm"]],
   ["Entreprises et fonction de production (food-trucks, location de matériel)",0.75,["entreprise","produ"]],
   ["Institution financière : fonction de financement (prêt de la banque)",0.75,["institution financiere","financ","banque"]],
   ["ISBLSM (association) et administrations publiques (commune, services non marchands)",1.5,["isblsm","sans but lucratif","administration","commune","non marchand"]]]},
 {id:"q3",n:3,pts:4,h:"À partir du document 2, calculez ce que gagnerait Emma si elle travaillait ce week-end, puis montrez qu'elle doit effectuer un arbitrage. Précisez le coût d'opportunité de chaque choix.",
  corr:`<p><span class="formula">Gain du travail = nombre d'heures × salaire horaire = 3 × 8 × 12 = 288 €</span></p>
<p>Emma est confrontée à la <b>rareté</b> : ses ressources, en <b>temps</b> (un seul week-end) et en <b>argent</b> (150 € d'économies), sont limitées, alors que ses besoins sont multiples (se divertir, financer son permis). Elle doit donc faire un <b>arbitrage</b>, c'est-à-dire choisir entre plusieurs possibilités en renonçant à certaines.</p>
<p>Le <b>coût d'opportunité</b> d'un choix est la valeur de la meilleure option à laquelle on renonce. Si Emma va au festival, elle renonce aux 288 € qu'elle aurait gagnés et dépense 89 €, qui ne serviront pas à son permis : son choix lui « coûte » donc bien plus que le prix du pass. Si elle travaille, elle renonce au plaisir du festival et aux moments partagés avec ses amis, mais elle augmente ses ressources pour financer son permis.</p>
<p>Son choix dépendra de ses préférences et de ses priorités : un consommateur rationnel compare la satisfaction qu'il retire de chaque option à ce qu'elle lui coûte.</p>`,
  bar:[["Calcul : 3 × 8 × 12 = 288 €",1,["288"]],
   ["Rareté des ressources (temps, argent) et besoins multiples",1,["rarete","limite","temps"]],
   ["Arbitrage défini et appliqué",0.75,["arbitrage","choisir","renonc"]],
   ["Coût d'opportunité défini et appliqué aux deux choix (288 € + 89 € ou renoncement au festival)",1.25,["cout d'opportunite","288","89","renonc"]]]},
 {id:"q4",n:4,pts:4,h:"Distinguez les échanges marchands et non marchands réalisés lors du festival.",
  corr:`<p>Un <b>échange marchand</b> est un échange réalisé sur un marché, à un <b>prix</b> qui couvre au moins le coût de production. Au festival, l'achat du pass à 89 €, l'achat de boissons et de repas auprès des food-trucks, la location du matériel ou la location des emplacements aux food-trucks sont des échanges marchands.</p>
<p>Un <b>échange non marchand</b> est réalisé <b>gratuitement</b> ou à un prix très inférieur au coût de production. Le concert gratuit du dimanche, financé par la commune grâce aux impôts, et la mise à disposition gratuite du terrain sont des productions non marchandes des administrations publiques. Le travail des 420 <b>bénévoles</b>, qui n'est pas rémunéré par un salaire, relève aussi d'un échange non marchand, même s'ils reçoivent un pass en contrepartie.</p>
<p>Le festival combine donc échanges marchands et non marchands, ce qui permet de réduire ses coûts et de rendre la culture accessible à tous.</p>`,
  bar:[["Échange marchand défini (prix couvrant au moins le coût de production)",0.75,["marchand","prix","cout de production"]],
   ["Exemples marchands : pass, food-trucks, location du matériel ou des emplacements",1,["pass","89","food-truck","location"]],
   ["Échange non marchand défini (gratuit ou prix très inférieur au coût)",0.75,["non marchand","gratuit"]],
   ["Exemples non marchands : concert gratuit, terrain, bénévolat, financement par l'impôt",1.5,["concert gratuit","terrain","benevol","impot"]]]},
 {id:"q5",n:5,pts:4,h:"Montrez que le bracelet « cashless » utilise la monnaie et présentez les fonctions de la monnaie qu'il illustre.",
  corr:`<p>La <b>monnaie</b> est un instrument de paiement accepté par tous, qui permet d'acquérir des biens et des services. Le bracelet n'est pas une monnaie en lui-même : c'est un <b>moyen de paiement</b> qui permet d'utiliser de la <b>monnaie scripturale</b>, chargée par carte bancaire.</p>
<p>Il illustre d'abord la fonction d'<b>intermédiaire des échanges</b> : grâce à lui, les festivaliers échangent de la monnaie contre des boissons et des repas, sans recourir au troc. Il illustre aussi la fonction d'<b>unité de compte</b> : tous les produits sont exprimés en euros, ce qui permet de comparer leurs prix. Enfin, le remboursement des sommes non dépensées après le festival montre que la monnaie est une <b>réserve de valeur</b> : elle conserve sa valeur et peut être utilisée plus tard.</p>`,
  bar:[["Monnaie définie, bracelet = moyen de paiement (monnaie scripturale)",1,["monnaie","moyen de paiement","scripturale"]],
   ["Fonction d'intermédiaire des échanges appliquée",1,["intermediaire des echanges","troc"]],
   ["Fonction d'unité de compte appliquée",1,["unite de compte","comparer"]],
   ["Fonction de réserve de valeur appliquée (remboursement)",1,["reserve de valeur","rembours"]]]}
 ]}]}]
});

/* =====================================================================
   ÉCONOMIE 1re — Sujet 2 : chapitres 4 et 5
   ===================================================================== */
BACS.push({
id:"p1e-2", e:"eco1", niv:"1", langue:false, epreuve:"Économie — Première", duree:90,
titre:"Sujet 2 — Le Fournil du Lac et la mesure de la production",
resume:"Chapitres 4 et 5 : facteurs de production, combinaison productive, productivité, progrès technique, valeur ajoutée, PIB et ses limites.",
consignes:CONSE1("chapitre 4 (la combinaison des facteurs de production) et chapitre 5 (la mesure de la production)"),
parties:[{titre:"Étude de cas", pts:20,
 intro:'<p class="hint">L\'entreprise est fictive ; les données sur le PIB de la France sont réelles (Insee).</p>',
 dossiers:[{titre:"",
 docs:[
 {ti:"Document 1 — Le Fournil du Lac",b:`<p>Le Fournil du Lac est une boulangerie artisanale située près d'Angers. Elle emploie trois boulangers, deux vendeuses et un apprenti. Elle dispose de deux fours, d'un pétrin, d'une chambre froide, d'un local commercial et d'une camionnette de livraison. Chaque jour, elle utilise de la farine, de la levure, du beurre, de l'électricité et des emballages.</p>
<p>Début 2026, la gérante a investi 38 000 € dans un pétrin et une diviseuse automatiques. Les boulangers consacrent moins de temps au pétrissage et au façonnage, et davantage à la création de nouveaux pains. Le nombre total d'heures travaillées par les boulangers est resté le même.</p>`},
 {ti:"Document 2 — Production et comptes de la boulangerie",
  table:{h:["Données annuelles","2025","2026 (prévision)"],r:[["Heures travaillées par les trois boulangers","5 400 h","5 400 h"],["Nombre de baguettes et pains produits","108 000","129 600"],["Chiffre d'affaires","486 000 €","540 000 €"],["Consommations intermédiaires (farine, énergie, emballages…)","198 000 €","216 000 €"]]}},
 {ti:"Document 3 — Le PIB de la France",b:`<p>Selon l'Insee, le produit intérieur brut (PIB) de la France a augmenté de 0,8 % en volume en 2025, après +1,5 % en 2024. Le PIB est égal à la somme des valeurs ajoutées produites sur le territoire, augmentée des impôts sur les produits et diminuée des subventions sur les produits.</p>
<p>Le PIB ne mesure pas certaines activités, comme le travail domestique ou le bénévolat, et ne tient pas compte des dégradations de l'environnement liées à la production.</p>`,src:"Source : Insee, Les comptes de la Nation en 2025, mai 2026."}],
 qs:[
 {id:"q1",n:1,pts:4,h:"Identifiez les facteurs de production utilisés par le Fournil du Lac, en distinguant capital fixe et capital circulant.",
  corr:`<p>Les <b>facteurs de production</b> sont les ressources combinées par une organisation pour produire des biens et des services. On distingue le travail et le capital.</p>
<p>Le <b>facteur travail</b> correspond à l'activité humaine mise en œuvre dans la production : au Fournil du Lac, il s'agit des trois boulangers, des deux vendeuses et de l'apprenti.</p>
<p>Le <b>facteur capital</b> comprend le <b>capital fixe</b>, c'est-à-dire les biens de production durables, utilisés pendant plusieurs cycles de production : les fours, le pétrin, la chambre froide, le local commercial et la camionnette. Il comprend aussi le <b>capital circulant</b>, composé des biens transformés ou détruits au cours d'un seul cycle de production, qu'on appelle consommations intermédiaires : la farine, la levure, le beurre, l'électricité et les emballages.</p>`,
  bar:[["Facteurs de production définis",0.5,["facteurs de production","ressources"]],
   ["Facteur travail identifié (boulangers, vendeuses, apprenti)",1,["travail","boulanger","vendeuse","apprenti"]],
   ["Capital fixe défini et illustré (fours, pétrin, local, camionnette)",1.25,["capital fixe","four","petrin","camionnette","durable"]],
   ["Capital circulant défini et illustré (farine, énergie, emballages)",1.25,["capital circulant","farine","emballage","consommations intermediaires"]]]},
 {id:"q2",n:2,pts:4,h:"Calculez la productivité horaire des boulangers en 2025 et en 2026, puis son taux d'évolution. Interprétez le résultat.",
  corr:`<p><span class="formula">Productivité horaire = production ÷ nombre d'heures travaillées</span></p>
<p><span class="formula">2025 : 108 000 ÷ 5 400 = 20 pains par heure ; 2026 : 129 600 ÷ 5 400 = 24 pains par heure</span></p>
<p><span class="formula">Taux d'évolution = (24 − 20) ÷ 20 × 100 = 20 %</span></p>
<p>La <b>productivité</b> mesure l'efficacité d'un facteur de production : ici, la quantité produite par heure de travail. Elle augmente de <b>20 %</b> : chaque heure de travail des boulangers permet de produire 4 pains de plus. Cette hausse s'explique par l'investissement dans un pétrin et une diviseuse automatiques : grâce à ce nouveau capital, les boulangers produisent davantage avec le même nombre d'heures. Ces gains de productivité peuvent permettre de baisser les coûts, d'augmenter les salaires ou de dégager du temps pour créer de nouveaux produits.</p>`,
  bar:[["Formule de la productivité horaire (absence : −0,5 point)",0.5,["production /","production ÷","÷ nombre d'heures","/ nombre d'heures","÷ 5 400","/ 5 400"]],
   ["Résultats : 20 et 24 pains par heure",1,["20 pains","24 pains","24 par heure","20 par heure"]],
   ["Taux d'évolution : +20 % (formule et résultat)",1,["20 %","20%"]],
   ["Interprétation : notion de productivité, rôle de l'investissement, conséquences",1.5,["productivite","investissement","petrin","cout","temps"]]]},
 {id:"q3",n:3,pts:4,h:"Montrez que l'investissement de 2026 modifie la combinaison des facteurs de production et constitue un progrès technique.",
  corr:`<p>La <b>combinaison productive</b> est la manière dont une organisation associe le travail et le capital pour produire. Les facteurs peuvent être <b>complémentaires</b>, lorsqu'ils doivent être utilisés ensemble (un boulanger a besoin d'un four), ou <b>substituables</b>, lorsque l'un peut remplacer l'autre.</p>
<p>En achetant un pétrin et une diviseuse automatiques, la gérante a <b>substitué du capital au travail</b> pour certaines tâches : les machines réalisent désormais une partie du pétrissage et du façonnage. La boulangerie utilise une combinaison plus <b>capitalistique</b>, avec plus de capital pour un même nombre d'heures de travail.</p>
<p>Il s'agit d'un <b>progrès technique</b>, c'est-à-dire d'une amélioration des méthodes de production qui permet de produire plus ou mieux avec les mêmes ressources : la productivité augmente de 20 %. Ce progrès transforme aussi le travail : les boulangers consacrent plus de temps à la création de nouveaux pains, des tâches plus qualifiées.</p>`,
  bar:[["Combinaison productive définie (complémentarité / substituabilité)",1,["combinaison productive","complementaire","substituable"]],
   ["Application : substitution du capital au travail (pétrin, diviseuse)",1,["substitu","capital au travail","machine"]],
   ["Progrès technique défini",1,["progres technique","ameliorat"]],
   ["Effets : hausse de la productivité (+20 %), évolution des tâches",1,["20 %","productivite","creation","qualifi"]]]},
 {id:"q4",n:4,pts:4,h:"Calculez la valeur ajoutée du Fournil du Lac en 2025 et en 2026, puis expliquez ce qu'elle mesure et son lien avec le PIB.",
  corr:`<p><span class="formula">Valeur ajoutée = chiffre d'affaires − consommations intermédiaires</span></p>
<p><span class="formula">2025 : 486 000 − 198 000 = 288 000 € ; 2026 : 540 000 − 216 000 = 324 000 €</span></p>
<p>La <b>valeur ajoutée</b> mesure la richesse réellement <b>créée</b> par l'entreprise : on retire de la valeur de sa production celle des biens et services achetés à d'autres entreprises et détruits ou transformés au cours de la production. La boulangerie crée 288 000 € de richesse en 2025, puis 324 000 € en 2026, soit une hausse de 12,5 %.</p>
<p>Cette valeur ajoutée sert à rémunérer les facteurs de production : salaires des employés, impôts versés à l'État, intérêts versés à la banque, bénéfice de l'entreprise. Le <b>PIB</b> est égal à la somme des valeurs ajoutées produites sur le territoire (augmentée des impôts sur les produits et diminuée des subventions) : la valeur ajoutée du Fournil du Lac contribue donc au PIB de la France.</p>`,
  bar:[["Formule de la valeur ajoutée (absence : −0,5 point)",0.5,["chiffre d'affaires -","chiffre d'affaires −","- consommations intermediaires","− consommations intermediaires"]],
   ["Résultats : 288 000 € et 324 000 €",1,["288 000","324 000"]],
   ["Signification : richesse créée par l'entreprise, répartition entre les acteurs",1.25,["richesse","creee","salaire","repartit"]],
   ["Lien avec le PIB : somme des valeurs ajoutées",1.25,["pib","somme des valeurs ajoutees"]]]},
 {id:"q5",n:5,pts:4,h:"À partir du document 3, présentez l'évolution récente du PIB de la France, puis montrez que le PIB ne mesure qu'imparfaitement la richesse d'un pays.",
  corr:`<p>Le <b>PIB</b> mesure la richesse produite sur le territoire national au cours d'une année. Selon l'Insee, il a augmenté de <b>0,8 % en volume en 2025</b>, après <b>1,5 % en 2024</b> : la croissance économique de la France ralentit, ce qui signifie que la production continue d'augmenter, mais moins vite.</p>
<p>Le PIB est toutefois un indicateur <b>imparfait</b>. Il ne mesure que les activités qui donnent lieu à une production marchande ou non marchande comptabilisée : il ignore le <b>travail domestique</b> (cuisine, ménage, garde des enfants) et le <b>bénévolat</b>, comme celui des 420 bénévoles d'un festival, qui créent pourtant de la richesse. Il ne tient pas compte non plus des <b>dégradations de l'environnement</b> : une production polluante augmente le PIB, même si elle détruit des ressources naturelles. Enfin, il ne dit rien de la <b>répartition</b> de la richesse entre les habitants ni de leur bien-être.</p>
<p>D'autres indicateurs, comme l'indice de développement humain (IDH), complètent donc le PIB.</p>`,
  bar:[["Définition du PIB",0.5,["pib","richesse produite","territoire"]],
   ["Évolution chiffrée : +0,8 % en 2025 après +1,5 % en 2024, ralentissement",1,["0,8","1,5","ralenti"]],
   ["Limite : travail domestique et bénévolat non comptés",1,["domestique","benevol"]],
   ["Limite : environnement non pris en compte",0.75,["environnement","pollu"]],
   ["Limite : répartition, bien-être ; autre indicateur (IDH)",0.75,["repartition","bien-etre","idh","inegal"]]]}
 ]}]}]
});

/* =====================================================================
   ÉCONOMIE 1re — Sujet 3 : chapitres 6 et 7
   ===================================================================== */
BACS.push({
id:"p1e-3", e:"eco1", niv:"1", langue:false, epreuve:"Économie — Première", duree:90,
titre:"Sujet 3 — Les revenus et l'épargne de la famille Benali",
resume:"Chapitres 6 et 7 : répartition primaire, redistribution et revenu disponible, consommation, épargne, taux d'épargne et pouvoir d'achat (avec graphique).",
consignes:CONSE1("chapitre 6 (la répartition des revenus) et chapitre 7 (l'utilisation du revenu des ménages)"),
parties:[{titre:"Étude de cas", pts:20,
 intro:'<p class="hint">La famille est fictive ; les données nationales sont réelles (Insee).</p>',
 dossiers:[{titre:"",
 docs:[
 {ti:"Document 1 — Le budget mensuel de la famille Benali",
  table:{h:["Élément (par mois)","Montant"],r:[["Salaire de Karim (technicien)","2 450 €"],["Salaire de Nadia (infirmière)","2 200 €"],["Loyer perçu pour un studio loué","450 €"],["Impôts et cotisations sociales (impôt sur le revenu, CSG, etc.)","920 €"],["Allocations familiales","150 €"],["Dépenses de consommation","3 410 €"]]},
  b:`<p>Karim et Nadia ont deux enfants. Ils souhaitent constituer une épargne pour financer les études de leurs enfants et faire face à d'éventuels imprévus.</p>`},
 {ti:"Document 2 — Le taux d'épargne des ménages en France",
  chart:{type:"line",titre:"Taux d'épargne des ménages en France",unite:"% du revenu disponible brut",labels:["2019","2020","2021","2022","2023","2024","2025"],series:[{nom:"Taux d'épargne",val:[14.6,20.4,19.1,16.9,17.0,18.5,17.9]}],valeurs:true,ymin:10},
  src:"Source : Insee, comptes nationaux annuels, base 2020."},
 {ti:"Document 3 — Le pouvoir d'achat en 2025",b:`<p>Selon l'Insee, le revenu disponible brut des ménages a augmenté de 0,5 % en 2025, tandis que les prix de la consommation des ménages ont progressé de 0,8 %. Le pouvoir d'achat du revenu disponible brut a ainsi diminué de 0,4 % (−0,7 % par unité de consommation), après une hausse de 2,7 % en 2024.</p>`,src:"Source : Insee, revenu disponible brut et pouvoir d'achat, données annuelles de 1960 à 2025."}],
 qs:[
 {id:"q1",n:1,pts:4,h:"Identifiez les revenus primaires de la famille Benali, en précisant leur nature.",
  corr:`<p>Les <b>revenus primaires</b> sont les revenus perçus en contrepartie d'une participation à la production : ils résultent de la <b>répartition primaire</b> de la valeur ajoutée.</p>
<p>Les salaires de Karim (2 450 €) et de Nadia (2 200 €) sont des <b>revenus d'activité</b> : ils rémunèrent leur travail de salariés. Le loyer perçu pour le studio (450 €) est un <b>revenu de la propriété</b> (ou du patrimoine) : il rémunère la mise à disposition d'un bien qu'ils possèdent. Il existe aussi des <b>revenus mixtes</b>, perçus par les entrepreneurs individuels et qui rémunèrent à la fois leur travail et leur capital, mais la famille n'en perçoit pas.</p>
<p>Les revenus primaires de la famille s'élèvent donc à 2 450 + 2 200 + 450 = <b>5 100 €</b> par mois.</p>`,
  bar:[["Revenus primaires définis (participation à la production, répartition primaire)",1,["revenus primaires","production","repartition primaire"]],
   ["Revenus d'activité : salaires de Karim et Nadia",1,["revenus d'activite","salaire","travail"]],
   ["Revenu de la propriété / du patrimoine : loyer du studio",1,["propriete","patrimoine","loyer"]],
   ["Total des revenus primaires : 5 100 €",1,["5 100","5100"]]]},
 {id:"q2",n:2,pts:4,h:"Calculez le revenu disponible de la famille Benali, puis montrez que la redistribution modifie ses revenus.",
  corr:`<p><span class="formula">Revenu disponible = revenus primaires − prélèvements obligatoires + prestations sociales</span></p>
<p><span class="formula">5 100 − 920 + 150 = 4 330 € par mois</span></p>
<p>Le <b>revenu disponible</b> est le revenu dont les ménages disposent pour consommer et épargner, après l'intervention de l'État. Il résulte de la <b>redistribution</b>, c'est-à-dire de l'ensemble des opérations par lesquelles les administrations publiques prélèvent une partie des revenus primaires et versent des <b>prestations sociales</b>.</p>
<p>La famille Benali verse 920 € de <b>prélèvements obligatoires</b> (impôts et cotisations sociales) et reçoit 150 € d'<b>allocations familiales</b>. Au total, la redistribution diminue son revenu de 770 € par mois : comme ses revenus sont relativement élevés, elle contribue davantage au financement de la protection sociale qu'elle ne reçoit de prestations. La redistribution permet ainsi de réduire les inégalités et de protéger les ménages contre les risques sociaux (maladie, chômage, charges de famille).</p>`,
  bar:[["Formule du revenu disponible (absence : −0,5 point)",0.5,["revenus primaires -","revenus primaires −","+ prestations"]],
   ["Résultat : 4 330 € par mois",1,["4 330","4330"]],
   ["Redistribution définie : prélèvements obligatoires et prestations sociales",1.25,["redistribution","prelevements obligatoires","prestations sociales"]],
   ["Application et finalité : −770 €, réduction des inégalités, protection contre les risques",1.25,["770","inegalites","risques","protection"]]]},
 {id:"q3",n:3,pts:4,h:"Calculez l'épargne et le taux d'épargne de la famille Benali, puis comparez ce taux à celui de l'ensemble des ménages français en 2025.",
  corr:`<p><span class="formula">Épargne = revenu disponible − consommation = 4 330 − 3 410 = 920 € par mois</span></p>
<p><span class="formula">Taux d'épargne = épargne ÷ revenu disponible × 100 = 920 ÷ 4 330 × 100 ≈ 21,25 %</span></p>
<p>L'<b>épargne</b> est la partie du revenu disponible qui n'est pas consommée. Le <b>taux d'épargne</b> mesure la part du revenu disponible consacrée à l'épargne. La famille Benali épargne environ <b>21,25 %</b> de son revenu disponible.</p>
<p>Ce taux est <b>supérieur</b> à celui de l'ensemble des ménages français, qui atteint <b>17,9 %</b> en 2025 selon l'Insee. Cela s'explique par le niveau relativement élevé de ses revenus : plus le revenu est élevé, plus la part consacrée à l'épargne tend à augmenter, une fois les besoins essentiels satisfaits. La famille épargne aussi pour un <b>motif précis</b> : financer les études de ses enfants et faire face aux imprévus (<b>épargne de précaution</b>).</p>`,
  bar:[["Épargne : 4 330 − 3 410 = 920 €",1,["920"]],
   ["Taux d'épargne : formule et résultat (environ 21,25 %)",1.25,["21,2","21,25","21 %"]],
   ["Comparaison avec 17,9 % en 2025",0.75,["17,9"]],
   ["Explication : niveau de revenu, motifs d'épargne (études, précaution)",1,["revenu eleve","precaution","etudes","motif"]]]},
 {id:"q4",n:4,pts:4,h:"Analysez l'évolution du taux d'épargne des ménages français depuis 2019 et proposez une explication.",
  corr:`<p>Selon l'Insee, le taux d'épargne des ménages était de <b>14,6 %</b> en 2019. Il a fortement augmenté en <b>2020</b>, jusqu'à <b>20,4 %</b>, puis il a reculé à 16,9 % en 2022, avant de remonter à 18,5 % en 2024 et de s'établir à <b>17,9 % en 2025</b>. Il reste nettement supérieur à son niveau d'avant 2020.</p>
<p>Le pic de 2020 s'explique par la crise sanitaire : pendant les confinements, les ménages n'ont pas pu consommer (commerces fermés, voyages impossibles), alors que leurs revenus étaient largement maintenus grâce au chômage partiel. Il s'agit d'une <b>épargne forcée</b>.</p>
<p>Le maintien d'un taux élevé depuis s'explique surtout par une <b>épargne de précaution</b> : face aux incertitudes (inflation de 2022-2023, situation économique et politique), les ménages préfèrent mettre de l'argent de côté pour faire face à d'éventuelles difficultés. La hausse des taux d'intérêt a aussi rendu l'épargne plus rémunératrice.</p>`,
  bar:[["Évolution chiffrée : 14,6 % en 2019, pic de 20,4 % en 2020, 17,9 % en 2025",1.5,["14,6","20,4","17,9"]],
   ["Explication du pic de 2020 : confinements, épargne forcée, revenus maintenus",1.25,["confinement","forcee","crise sanitaire","covid"]],
   ["Explication du niveau élevé : épargne de précaution, incertitude, taux d'intérêt",1.25,["precaution","incertitude","taux d'interet"]]]},
 {id:"q5",n:5,pts:4,h:"À partir du document 3, définissez le pouvoir d'achat et expliquez pourquoi il a diminué en 2025 alors que le revenu disponible a augmenté.",
  corr:`<p>Le <b>pouvoir d'achat</b> désigne la quantité de biens et de services qu'un revenu permet d'acheter. Il dépend de deux éléments : l'évolution du <b>revenu</b> et l'évolution des <b>prix</b>.</p>
<p>En 2025, selon l'Insee, le revenu disponible brut des ménages a augmenté de <b>0,5 %</b>, mais les prix de la consommation ont progressé de <b>0,8 %</b>. Les revenus ont donc augmenté moins vite que les prix : avec leur revenu, les ménages peuvent acheter un peu moins de biens et de services qu'en 2024. Le pouvoir d'achat a ainsi diminué de <b>0,4 %</b>, et de 0,7 % par unité de consommation.</p>
<p>Une hausse du revenu ne suffit donc pas à améliorer le niveau de vie : c'est l'évolution du revenu <b>réel</b>, c'est-à-dire corrigé de la hausse des prix, qui compte. Cette baisse, après une hausse de 2,7 % en 2024, peut conduire les ménages à réduire leur consommation ou leur épargne.</p>`,
  bar:[["Pouvoir d'achat défini (quantité de biens et services qu'un revenu permet d'acheter)",1,["quantite de biens","pouvoir d'achat","permet d'acheter"]],
   ["Dépendance au revenu et aux prix",0.75,["revenu","prix"]],
   ["Application : revenu +0,5 % < prix +0,8 %, pouvoir d'achat −0,4 %",1.5,["0,5","0,8","0,4"]],
   ["Conclusion : revenu réel, conséquences sur la consommation ou l'épargne",0.75,["reel","consommation","epargne","niveau de vie"]]]}
 ]}]}]
});

/* =====================================================================
   ÉCONOMIE 1re — Sujet 4 : chapitres 8 et 9
   ===================================================================== */
BACS.push({
id:"p1e-4", e:"eco1", niv:"1", langue:false, epreuve:"Économie — Première", duree:90,
titre:"Sujet 4 — Financer un projet : ménages, entreprises et État",
resume:"Chapitres 8 et 9 : capacité et besoin de financement, financement direct et indirect, autofinancement, emprunt, taux d'intérêt.",
consignes:CONSE1("chapitre 8 (la situation financière des agents économiques) et chapitre 9 (les modalités de financement de l'activité économique)"),
parties:[{titre:"Étude de cas", pts:20,
 intro:'<p class="hint">Le ménage et l\'entreprise sont fictifs ; les données sur les taux d\'intérêt et le déficit public sont réelles (Banque de France, Insee).</p>',
 dossiers:[{titre:"",
 docs:[
 {ti:"Document 1 — Deux agents, deux situations",b:`<p><b>Le couple Martin</b> dispose d'un revenu disponible de 52 000 € par an. Il consomme 43 000 € et n'a prévu aucun investissement cette année : il place son épargne sur un livret bancaire.</p>
<p><b>L'Atelier Bois Vivant</b>, une SARL de menuiserie de 12 salariés, souhaite acheter en 2026 une machine à commande numérique d'une valeur de 120 000 €. Elle dispose de 30 000 € de bénéfices mis en réserve les années précédentes. Pour le reste, elle hésite entre un emprunt bancaire au taux de 4,5 % et l'entrée au capital d'un nouvel associé, qui apporterait 90 000 € en échange de 30 % des parts sociales.</p>`},
 {ti:"Document 2 — Le coût du crédit en France",
  table:{h:["Taux moyen des nouveaux crédits aux particuliers","Septembre 2025","Septembre 2026"],r:[["Crédits à l'habitat (hors renégociations)","3,09 %","3,32 %"]]},
  b:`<p>En septembre 2026, le taux moyen des crédits à la consommation s'établit à 6,09 %.</p>`,src:"Source : Banque de France, statistiques des crédits aux particuliers, novembre 2026."},
 {ti:"Document 3 — Le besoin de financement de l'État",b:`<p>En 2025, le déficit public de la France s'élève à 152,5 milliards d'euros, soit 5,1 % du PIB. Pour le financer, l'État émet des titres de dette, les obligations assimilables du Trésor (OAT), achetés par des banques, des compagnies d'assurance ou des investisseurs étrangers.</p>`,src:"Source : Insee, Informations rapides n° 78, 27 mars 2026."}],
 qs:[
 {id:"q1",n:1,pts:4,h:"Définissez la capacité et le besoin de financement, puis montrez que les ménages et l'État sont généralement dans des situations opposées.",
  corr:`<p>Un agent économique dégage une <b>capacité de financement</b> lorsque son épargne est supérieure à ses investissements : il dispose de ressources qu'il peut prêter aux autres agents. Il a un <b>besoin de financement</b> lorsque son épargne est insuffisante pour financer ses investissements ou ses dépenses : il doit trouver des ressources extérieures.</p>
<p>Les <b>ménages</b> dégagent en général une capacité de financement : ils épargnent une partie de leur revenu, plus qu'ils n'investissent. C'est le cas du couple Martin, qui place son épargne sur un livret.</p>
<p>L'<b>État</b>, comme les entreprises, est généralement en besoin de financement : ses dépenses sont supérieures à ses recettes. En 2025, le déficit public atteint 152,5 milliards d'euros, soit 5,1 % du PIB, selon l'Insee. L'État doit donc emprunter, notamment en émettant des obligations du Trésor. Le système financier permet de faire circuler les ressources des agents à capacité de financement vers ceux qui ont un besoin de financement.</p>`,
  bar:[["Capacité de financement définie (épargne > investissement)",1,["capacite de financement","epargne superieure","epargne > "]],
   ["Besoin de financement défini",1,["besoin de financement"]],
   ["Ménages en capacité de financement (couple Martin)",0.75,["menages","martin","livret"]],
   ["État en besoin de financement (déficit de 152,5 Md€, OAT)",1.25,["etat","152,5","deficit","oat","obligation"]]]},
 {id:"q2",n:2,pts:4,h:"Calculez l'épargne du couple Martin et son taux d'épargne, puis expliquez comment cette épargne contribue au financement de l'économie.",
  corr:`<p><span class="formula">Épargne = revenu disponible − consommation = 52 000 − 43 000 = 9 000 €</span></p>
<p><span class="formula">Taux d'épargne = épargne ÷ revenu disponible × 100 = 9 000 ÷ 52 000 × 100 ≈ 17,31 %</span></p>
<p>Le couple n'ayant prévu aucun investissement, son épargne de 9 000 € constitue une <b>capacité de financement</b>.</p>
<p>En plaçant cette somme sur un livret, le couple la confie à sa <b>banque</b>, qui joue le rôle d'<b>intermédiaire financier</b> : elle collecte l'épargne des ménages et l'utilise pour accorder des crédits aux agents qui ont un besoin de financement, comme les entreprises qui investissent ou d'autres ménages qui achètent un logement. C'est le <b>financement indirect</b>. L'épargne des Martin contribue ainsi, sans qu'ils le sachent, au financement de l'investissement dans l'économie.</p>`,
  bar:[["Épargne : 9 000 € (formule)",1,["9 000","9000"]],
   ["Taux d'épargne : environ 17,31 %",1,["17,3","17,31"]],
   ["Capacité de financement du couple",0.5,["capacite de financement"]],
   ["Rôle de la banque : intermédiaire financier, crédit aux agents en besoin de financement (financement indirect)",1.5,["intermediaire","credit","financement indirect","banque"]]]},
 {id:"q3",n:3,pts:4,h:"Présentez les différentes possibilités de financement de la machine de l'Atelier Bois Vivant, en distinguant financement interne et externe, direct et indirect.",
  corr:`<p>L'Atelier Bois Vivant a un <b>besoin de financement</b> : son investissement (120 000 €) dépasse ses ressources disponibles (30 000 €).</p>
<p>Il peut d'abord recourir au <b>financement interne</b>, c'est-à-dire à l'<b>autofinancement</b> : il utilise les 30 000 € de bénéfices mis en réserve. Ce financement ne coûte rien et préserve l'indépendance de l'entreprise, mais il est insuffisant ici.</p>
<p>Pour les 90 000 € restants, il doit recourir au <b>financement externe</b>. Il peut emprunter auprès d'une banque : c'est un <b>financement indirect</b>, car la banque sert d'intermédiaire entre les épargnants et l'entreprise. Il peut aussi faire entrer un nouvel associé, qui apporte 90 000 € en capital : il s'agit d'un <b>financement direct</b> par augmentation de capital, sans intermédiaire, qui ne crée pas de dette mais donne à l'associé 30 % des parts, donc une partie du pouvoir de décision et des bénéfices futurs.</p>`,
  bar:[["Besoin de financement de l'entreprise : 120 000 − 30 000 = 90 000 €",0.5,["90 000","besoin de financement"]],
   ["Financement interne : autofinancement (30 000 €), avantages et limite",1.25,["autofinancement","interne","30 000"]],
   ["Financement externe indirect : emprunt bancaire",1,["emprunt","indirect","banque"]],
   ["Financement externe direct : apport en capital du nouvel associé, conséquences (30 % des parts)",1.25,["capital","associe","direct","30 %"]]]},
 {id:"q4",n:4,pts:4,h:"Calculez le montant des intérêts de la première année si l'entreprise emprunte 90 000 € au taux de 4,5 %, puis comparez les deux solutions de financement externe.",
  corr:`<p><span class="formula">Intérêts de la première année = montant emprunté × taux d'intérêt = 90 000 × 4,5 % = 4 050 €</span></p>
<p>Le <b>taux d'intérêt</b> est le prix de l'argent emprunté. En empruntant, l'entreprise devra verser environ 4 050 € d'intérêts la première année, en plus du remboursement du capital emprunté. Elle s'<b>endette</b>, mais conserve l'intégralité de ses parts et donc son <b>indépendance</b> : les associés actuels gardent seuls le pouvoir de décision et les bénéfices.</p>
<p>L'entrée d'un nouvel associé ne crée pas de dette et n'entraîne pas de remboursement ni d'intérêts. En revanche, l'associé détiendra 30 % des parts : il participera aux décisions et percevra une part des bénéfices futurs, parfois bien supérieure au coût d'un emprunt. Le choix dépend donc des priorités de l'entreprise : limiter son endettement ou préserver le contrôle de ses associés actuels.</p>`,
  bar:[["Formule et calcul : 90 000 × 4,5 % = 4 050 €",1.5,["4 050","4050"]],
   ["Taux d'intérêt défini comme prix de l'argent emprunté",0.5,["prix de l'argent","taux d'interet"]],
   ["Emprunt : endettement, intérêts et remboursement, mais indépendance préservée",1,["endett","rembours","independance","controle"]],
   ["Associé : pas de dette, mais partage du pouvoir et des bénéfices ; conclusion",1,["pas de dette","pouvoir","benefices","partage"]]]},
 {id:"q5",n:5,pts:4,h:"À partir du document 2, analysez l'évolution des taux des crédits à l'habitat et expliquez ses conséquences possibles pour les ménages.",
  corr:`<p>Selon la Banque de France, le taux moyen des nouveaux crédits à l'habitat est passé de <b>3,09 %</b> en septembre 2025 à <b>3,32 %</b> en septembre 2026, soit une hausse de 0,23 point. Le crédit à la consommation est encore plus coûteux, à 6,09 %.</p>
<p>Le taux d'intérêt étant le <b>prix de l'argent emprunté</b>, sa hausse renchérit le coût du crédit : pour un même montant emprunté, les ménages paient plus d'intérêts, donc des mensualités plus élevées. Certains ménages, notamment les plus modestes ou les jeunes primo-accédants, peuvent ne plus pouvoir emprunter la somme nécessaire pour acheter un logement, ou devoir se contenter d'un logement plus petit.</p>
<p>La hausse des taux peut donc freiner les achats immobiliers et la consommation financée à crédit. À l'inverse, elle rend l'épargne plus rémunératrice, ce qui peut inciter les ménages à épargner davantage.</p>`,
  bar:[["Évolution chiffrée : 3,09 % → 3,32 % (+0,23 point), crédit à la consommation à 6,09 %",1.5,["3,09","3,32","0,23","6,09"]],
   ["Taux d'intérêt = prix de l'argent, hausse du coût du crédit et des mensualités",1,["prix de l'argent","cout du credit","mensualit","interets"]],
   ["Conséquences : accès au crédit plus difficile, achats immobiliers freinés",1,["acces","freine","primo","logement"]],
   ["Nuance : épargne plus rémunératrice",0.5,["epargne","remunerat"]]]}
 ]}]}]
});

/* =====================================================================
   ÉCONOMIE 1re — Sujet 5 : chapitres 10 et 11
   ===================================================================== */
BACS.push({
id:"p1e-5", e:"eco1", niv:"1", langue:false, epreuve:"Économie — Première", duree:90,
titre:"Sujet 5 — Les gendarmes de la concurrence",
resume:"Chapitres 10 et 11 : structures de marché, pouvoir de marché, ententes et abus de position dominante, stratégies des entreprises et rôle de l'Autorité de la concurrence.",
consignes:CONSE1("chapitre 10 (l'intensité de la concurrence selon les marchés) et chapitre 11 (les stratégies pour dépasser l'intensité concurrentielle)"),
parties:[{titre:"Étude de cas", pts:20,
 intro:'<p class="hint">Les données et les décisions présentées sont réelles (Autorité de la concurrence) ; l\'annexe 3 est un texte rédigé pour le sujet.</p>',
 dossiers:[{titre:"",
 docs:[
 {ti:"Document 1 — Une année de sanctions",b:`<p>En 2025, l'Autorité de la concurrence a rendu 9 décisions contentieuses, dont 5 décisions de sanction, pour un montant total d'environ 379 millions d'euros. Parmi les décisions marquantes figurent :</p>
<p>• une sanction de <b>150 millions d'euros</b> infligée à Apple pour avoir <b>abusé de sa position dominante</b> dans le secteur de la publicité sur les applications mobiles de ses terminaux iOS ;</p>
<p>• une sanction de <b>187,4 millions d'euros</b> visant une <b>entente</b> dans le secteur de la distribution des carburants en Corse.</p>
<p>En avril 2026, l'Autorité a également sanctionné, à hauteur de 12,67 millions d'euros, une entente entre des distributeurs spécialisés de produits biologiques visant à répartir des marques entre canaux de distribution.</p>`,src:"Sources : Autorité de la concurrence, communiqués du 8 janvier 2026 et du 16 avril 2026."},
 {ti:"Document 2 — Un record de concentrations",b:`<p>En 2025, l'Autorité de la concurrence a rendu un nombre record de 328 décisions de contrôle des concentrations, en hausse de 11 % par rapport au précédent record de 2024, pour un montant global de transactions de 31 milliards d'euros.</p>`,src:"Source : Autorité de la concurrence, rapport annuel 2025."},
 {ti:"Document 3 — Pourquoi protéger la concurrence ?",b:`<p>Lorsque plusieurs entreprises sont en concurrence, chacune est incitée à proposer des prix bas, une meilleure qualité et des produits innovants pour attirer les clients. Mais les entreprises peuvent chercher à échapper à cette pression : en s'entendant entre elles sur les prix ou en se répartissant les marchés, en profitant de leur taille pour évincer leurs concurrents, ou en se regroupant. Elles peuvent aussi se différencier, par la qualité, la marque ou l'innovation, pour rendre leur offre unique. Sur un marché où quelques entreprises seulement se partagent l'offre, comme la distribution de carburants sur une île, les ententes sont plus faciles à organiser et plus coûteuses pour les consommateurs.</p>`,src:"Texte rédigé pour le sujet."}],
 qs:[
 {id:"q1",n:1,pts:4,h:"Présentez les différentes structures de marché selon le nombre d'offreurs.",
  corr:`<p>Un <b>marché</b> est le lieu, réel ou virtuel, de rencontre entre l'offre et la demande d'un bien ou d'un service. Son intensité concurrentielle dépend notamment du <b>nombre d'offreurs</b>.</p>
<p>En situation de <b>concurrence</b> (dite parfaite dans le modèle théorique), un grand nombre d'offreurs proposent des produits identiques : aucun ne peut imposer son prix. En situation d'<b>oligopole</b>, quelques entreprises seulement se partagent le marché : chacune doit tenir compte des décisions des autres, et elles peuvent être tentées de s'entendre. En situation de <b>monopole</b>, une seule entreprise offre le produit : elle dispose d'un fort <b>pouvoir de marché</b> et peut fixer un prix élevé. Entre ces situations, la <b>concurrence monopolistique</b> réunit de nombreuses entreprises qui différencient leurs produits.</p>`,
  bar:[["Marché défini",0.5,["rencontre","offre et la demande"]],
   ["Concurrence : nombreux offreurs, aucun ne fixe le prix",1,["concurrence","grand nombre","nombreux"]],
   ["Oligopole : quelques offreurs, interdépendance",1.25,["oligopole","quelques"]],
   ["Monopole : un seul offreur, pouvoir de marché ; concurrence monopolistique",1.25,["monopole","un seul","pouvoir de marche","monopolistique"]]]},
 {id:"q2",n:2,pts:4,h:"Expliquez ce qu'est une entente et pourquoi elle est plus facile à organiser dans la distribution de carburants en Corse.",
  corr:`<p>Une <b>entente</b> est un accord, explicite ou tacite, entre des entreprises concurrentes pour limiter la concurrence entre elles : fixer ensemble les prix, se répartir les clients ou les territoires, limiter la production. C'est une pratique <b>anticoncurrentielle</b> interdite.</p>
<p>La distribution de carburants sur une île comme la Corse relève d'un <b>oligopole</b> : quelques entreprises seulement se partagent l'offre, et l'arrivée de nouveaux concurrents est difficile (dépôts de stockage, approvisionnement par bateau). Il est plus facile pour un petit nombre d'entreprises de se coordonner et de surveiller le respect de leur accord. Les consommateurs, qui ne peuvent pas aller s'approvisionner ailleurs, subissent alors des <b>prix plus élevés</b>. C'est ce qui explique l'ampleur de la sanction de 187,4 millions d'euros prononcée par l'Autorité de la concurrence.</p>`,
  bar:[["Entente définie (accord entre concurrents : prix, répartition), pratique interdite",1.25,["entente","accord","prix","repart","interdit"]],
   ["Structure : oligopole, peu d'entreprises, barrières à l'entrée",1.25,["oligopole","peu d'entreprises","quelques","barriere"]],
   ["Mécanisme : coordination facile, consommateurs captifs, prix plus élevés",1,["coordin","captif","prix plus eleves","prix eleves"]],
   ["Illustration : sanction de 187,4 millions d'euros",0.5,["187,4"]]]},
 {id:"q3",n:3,pts:4,h:"Montrez que la sanction d'Apple illustre un abus de position dominante.",
  corr:`<p>Une entreprise est en <b>position dominante</b> lorsqu'elle détient un pouvoir de marché tel qu'elle peut se comporter de manière indépendante de ses concurrents et de ses clients. Être dominant n'est pas interdit : c'est le fait d'<b>abuser</b> de cette position, par exemple en imposant des conditions déloyales ou en évinçant ses concurrents, qui est sanctionné.</p>
<p>Apple contrôle le système d'exploitation iOS de ses iPhone et l'accès à ses utilisateurs : les éditeurs d'applications et les annonceurs ne peuvent pas atteindre ces utilisateurs sans passer par ses règles. Elle se trouve donc en position dominante. Selon l'Autorité de la concurrence, Apple a <b>abusé</b> de cette position dans le secteur de la publicité sur applications mobiles, ce qui lui a valu une sanction de <b>150 millions d'euros</b>.</p>
<p>Cette sanction vise à protéger les autres entreprises du secteur et, au-delà, les consommateurs, contre les effets d'un pouvoir de marché excessif.</p>`,
  bar:[["Position dominante définie (pouvoir de marché, indépendance vis-à-vis des concurrents)",1.25,["position dominante","pouvoir de marche"]],
   ["Distinction : la domination n'est pas interdite, l'abus l'est",1,["abus","n'est pas interdit","pas interdit"]],
   ["Application : contrôle d'iOS, accès aux utilisateurs, publicité sur applications",1,["ios","iphone","publicite","application"]],
   ["Sanction de 150 millions d'euros et finalité (protéger concurrents et consommateurs)",0.75,["150","consommateur","proteger"]]]},
 {id:"q4",n:4,pts:4,h:"Présentez les stratégies légales dont disposent les entreprises pour échapper à l'intensité concurrentielle.",
  corr:`<p>Les entreprises peuvent échapper à la pression de la concurrence par des stratégies légales.</p>
<p>La <b>différenciation</b> consiste à rendre son offre unique aux yeux des clients, par la qualité, le design, la marque ou les services associés : le client accepte alors de payer plus cher, et l'entreprise retrouve un pouvoir de marché. L'<b>innovation</b> permet de proposer un produit nouveau, protégé par un brevet : l'entreprise bénéficie d'un monopole temporaire sur ce produit.</p>
<p>Les entreprises peuvent aussi se <b>concentrer</b>, en fusionnant ou en rachetant des concurrents : elles augmentent leur taille, réalisent des économies d'échelle et réduisent le nombre de concurrents. Ces opérations sont nombreuses : en 2025, l'Autorité de la concurrence a rendu un nombre record de 328 décisions de contrôle des concentrations. Elle contrôle ces opérations pour éviter qu'elles ne créent une position dominante nuisible aux consommateurs.</p>`,
  bar:[["Différenciation expliquée (qualité, marque, design), effet sur le prix",1.25,["differenci","qualite","marque"]],
   ["Innovation expliquée (produit nouveau, brevet, monopole temporaire)",1.25,["innovation","brevet","monopole temporaire"]],
   ["Concentration expliquée (fusion, rachat, économies d'échelle)",1,["concentration","fusion","rachat","economies d'echelle"]],
   ["Illustration : 328 décisions de contrôle des concentrations en 2025",0.5,["328"]]]},
 {id:"q5",n:5,pts:4,h:"Expliquez pourquoi l'État cherche à protéger la concurrence, en présentant le rôle de l'Autorité de la concurrence.",
  corr:`<p>La concurrence est bénéfique aux consommateurs et à l'économie : elle incite les entreprises à proposer des <b>prix plus bas</b>, une <b>meilleure qualité</b> et des produits <b>innovants</b> pour attirer les clients. Lorsque la concurrence disparaît, les entreprises peuvent augmenter leurs prix et réduire leurs efforts, au détriment du <b>pouvoir d'achat</b> des consommateurs.</p>
<p>L'<b>Autorité de la concurrence</b> est une autorité administrative indépendante chargée de veiller au bon fonctionnement de la concurrence. Elle <b>sanctionne les pratiques anticoncurrentielles</b>, comme les ententes et les abus de position dominante : elle a prononcé environ 379 millions d'euros de sanctions en 2025, dont 150 millions contre Apple et 187,4 millions pour l'entente sur les carburants en Corse. Elle <b>contrôle les concentrations</b>, qu'elle peut autoriser, soumettre à conditions ou interdire, avec un record de 328 décisions en 2025.</p>
<p>Ces sanctions ont aussi un effet dissuasif : elles incitent les entreprises à respecter les règles de la concurrence.</p>`,
  bar:[["Intérêt de la concurrence : prix bas, qualité, innovation, pouvoir d'achat",1.25,["prix","qualite","innov","pouvoir d'achat"]],
   ["Autorité de la concurrence : autorité administrative indépendante",0.75,["autorite administrative independante","independante"]],
   ["Missions : sanctionner les pratiques anticoncurrentielles (379 M€, Apple, carburants)",1.25,["sanction","379","anticoncurrentiel"]],
   ["Mission : contrôler les concentrations (328 décisions) ; effet dissuasif",0.75,["concentration","328","dissuasi"]]]}
 ]}]}]
});
