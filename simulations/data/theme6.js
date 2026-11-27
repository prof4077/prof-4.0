SIM.themes.push({id:"6",lv:"T",titre:"Comment l'État peut-il intervenir dans l'économie ?",
subs:[["6.1","L'intervention de l'État"],["6.2","Défaillances des marchés et de l'État"],["6.3","Les politiques économiques de l'État et de l'Europe"],["6.4","Les politiques sociales"]]});

SIM.situations.push(
{id:"t6-place",th:"6",st:"6.1",titre:"Quelle place pour l'État en Ravénie ?",
 ctx:"La Ravénie, un pays fictif membre de la zone euro, débat de la place de l'État dans l'économie avant une élection.",
 docs:[{t:"table",ti:"Finances publiques de la Ravénie (en milliards d'euros)",h:["Indicateur","2025","2026"],r:[["Dépenses publiques","700","730"],["Recettes publiques","640","655"],["Dette publique au 31 décembre","1 520","…"],["PIB","1 300","1 340"]]},
 {t:"text",ti:"Deux visions de l'État",b:"Le parti Liberté propose de réduire l'État à ses fonctions régaliennes : police, justice, armée, diplomatie. Le parti Solidarité veut au contraire renforcer la protection sociale, les services publics de santé et d'éducation, et garder le contrôle public de la compagnie ferroviaire, détenue à 100 % par l'État. L'État détient aussi 30 % du capital du constructeur automobile national."}],
 q:[
 {t:"num",h:"Calculez le solde public de la Ravénie en 2026 (en Md€, avec son signe).",a:-75,u:"Md€",e:"Solde public = recettes − dépenses = 655 − 730 = −75 Md€ : c'est un déficit public."},
 {t:"num",h:"En supposant que ce déficit est entièrement financé par l'emprunt, calculez la dette publique fin 2026.",a:1595,u:"Md€",e:"La dette est un stock qui augmente chaque année du montant du déficit (un flux) : 1 520 + 75 = 1 595 Md€."},
 {t:"cls",h:"Rattachez chaque vision à la conception de l'État correspondante.",cats:["État gendarme","État-providence"],items:[["Réduire l'État à la police, la justice, l'armée et la diplomatie","État gendarme","l'État se limite à ses fonctions régaliennes (vision libérale)"],["Renforcer la protection sociale et les services publics","État-providence","l'État intervient pour protéger les individus et réduire les inégalités (interventionnisme)"]]},
 {t:"cls",h:"Classez les entreprises citées.",cats:["Entreprise publique","Entreprise semi-publique","Entreprise privée"],items:[["La compagnie ferroviaire (100 % État)","Entreprise publique"],["Le constructeur automobile (30 % État)","Entreprise semi-publique","l'État détient une partie du capital, aux côtés d'actionnaires privés"]]},
 {t:"red",h:"Distinguez déficit public et dette publique, à l'aide du document 1.",c:"Le déficit public est un flux : il mesure, sur une année, l'excédent des dépenses publiques sur les recettes (−75 Md€ en 2026 pour la Ravénie). La dette publique est un stock : c'est le montant total des sommes empruntées par les administrations publiques et non encore remboursées (1 520 Md€ fin 2025). Chaque déficit annuel, financé par l'emprunt, vient augmenter la dette.",
  k:[["flux",["flux"]],["stock",["stock"]],["déficit",["deficit"]],["dette",["dette"]],["chiffres",["75","1 520","1520"]]]},
 {t:"red",arg:true,h:"L'État doit-il se limiter à ses fonctions régaliennes ?",c:"Position possible : l'État ne peut pas se limiter à ses fonctions régaliennes. Arguments en ce sens : le marché seul ne protège pas contre les risques sociaux (maladie, chômage, vieillesse), d'où la protection sociale de l'État-providence ; certains services (éducation, santé) créent des externalités positives que le marché produit en quantité insuffisante ; l'État corrige les défaillances du marché (biens publics, pollution) ; il mène des politiques contracycliques pour stabiliser l'activité. Arguments en sens inverse : un État trop présent alourdit les prélèvements obligatoires et peut décourager l'activité ; il peut lui-même être défaillant (gaspillages, mauvaises décisions) ; ses dépenses creusent le déficit et la dette (75 Md€ de déficit en Ravénie).",
  k:[["régalien / gendarme",["regalien","gendarme"]],["État-providence",["providence"]],["défaillances",["defaillance"]],["protection sociale",["protection sociale","risque"]],["déficit / dette",["deficit","dette"]]]}]},

{id:"t6-defaillances",th:"6",st:"6.2",titre:"Les défis de la commune de Valbrune",
 ctx:"Le conseil municipal de Valbrune doit répondre à plusieurs problèmes que le marché ne règle pas seul.",
 docs:[{t:"text",ti:"L'ordre du jour du conseil municipal",b:"1. Une usine de peinture rejette des solvants dans la rivière, ce qui oblige la station d'eau potable à engager des traitements coûteux. 2. Aucune entreprise privée ne veut financer l'éclairage des rues : chacun en profite sans pouvoir être exclu. 3. Dans le lac communal, les pêcheurs prélèvent tant de poissons que la population s'effondre. 4. Des habitants se plaignent d'avoir acheté des voitures d'occasion dont les vendeurs avaient caché les défauts. 5. Une campagne de vaccination gratuite protège aussi les personnes non vaccinées."}],
 q:[
 {t:"cls",h:"Identifiez la défaillance de marché correspondant à chaque situation.",cats:["Externalité négative","Externalité positive","Bien public","Bien commun","Asymétrie d'information"],items:[["Les rejets de l'usine de peinture","Externalité négative","l'activité de l'usine impose un coût à des tiers sans compensation"],["L'éclairage des rues","Bien public","non rival et non excluable"],["Les poissons du lac","Bien commun","rival mais non excluable : risque de surexploitation"],["Les voitures d'occasion aux défauts cachés","Asymétrie d'information","le vendeur sait ce que l'acheteur ignore"],["La vaccination","Externalité positive","elle bénéficie aussi à des tiers"]]},
 {t:"qcm",h:"Quelle mesure corrige le mieux la pollution de l'usine selon le principe pollueur-payeur ?",o:["Une taxe proportionnelle aux rejets de solvants","Une subvention versée à l'usine","La gratuité de l'eau pour l'usine","Aucune : le marché s'en chargera"],a:0,e:"La taxe fait payer au pollueur le coût qu'il impose aux autres : elle « internalise » l'externalité et l'incite à réduire ses rejets."},
 {t:"qcm",h:"Pour éviter l'effondrement des poissons du lac, la commune peut :",o:["Fixer des quotas de pêche","Supprimer toute règle","Subventionner l'achat de filets","Augmenter le nombre de permis"],a:0,e:"Un bien commun est rival mais non excluable : sans règle, chacun prélève au maximum (tragédie des communs). Des quotas limitent les prélèvements."},
 {t:"red",h:"Expliquez pourquoi le marché ne produit pas l'éclairage public et comment la commune y remédie.",c:"L'éclairage public est un bien public : il est non rival (l'usage d'un habitant ne réduit pas celui des autres) et non excluable (on ne peut empêcher personne d'en profiter). Aucune entreprise ne peut le faire payer, car chacun a intérêt à en profiter sans payer (comportement de passager clandestin). Le marché ne le produit donc pas : c'est une défaillance de marché. La commune le produit elle-même et le finance par l'impôt.",
  k:[["bien public",["bien public"]],["non rival / non excluable",["rival","exclu"]],["passager clandestin",["passager clandestin","sans payer"]],["impôt",["impot","fiscal","financ"]]]},
 {t:"red",arg:true,h:"L'intervention de l'État est-elle toujours la bonne solution face aux défaillances du marché ?",c:"Position possible : l'intervention de l'État est souvent nécessaire, mais elle n'est pas toujours efficace. Pour : face aux externalités, l'État taxe ou réglemente (taxe sur les rejets de l'usine) ; il produit les biens publics que le marché ne produit pas (éclairage) ; il fixe des règles pour les biens communs (quotas) ; il impose des obligations d'information pour réduire les asymétries. Limites : l'État peut être défaillant à son tour : il dispose d'informations imparfaites, ses décisions peuvent être coûteuses, tardives ou influencées par des groupes de pression, et une taxe mal calibrée peut nuire à l'activité. D'autres solutions existent (marchés de droits à polluer, gestion collective des communs par les usagers).",
  k:[["défaillance de marché",["defaillance"]],["externalité",["externalit"]],["défaillance de l'État",["defaillance de l'etat","defaillances de l'etat"]],["taxe / réglementation",["taxe","regle","norme","quota"]],["exemple du document",["usine","lac","eclairage","vaccin"]]]}]},

{id:"t6-sante",th:"6",st:"6.2",titre:"Le marché de l'assurance santé en Kéladie",
 ctx:"En Kéladie, un pays fictif, l'assurance santé est entièrement privée et facultative. Le gouvernement envisage de la rendre obligatoire.",
 docs:[{t:"text",ti:"Un marché qui se grippe",b:"Les assureurs ne connaissent pas l'état de santé réel de leurs clients. Ils fixent donc une prime moyenne. Les personnes en bonne santé la jugent trop chère et renoncent à s'assurer, tandis que les personnes souvent malades s'assurent massivement. Les assureurs, confrontés à des remboursements plus élevés que prévu, augmentent leurs primes, ce qui fait partir de nouveaux clients en bonne santé. Une ancienne réforme, qui avait confié à une agence publique la fixation des prix des médicaments, avait par ailleurs provoqué des pénuries."}],
 q:[
 {t:"qcm",h:"Quelle défaillance de marché le document décrit-il ?",o:["Une asymétrie d'information","Une externalité positive","Un bien public","Un monopole naturel"],a:0,e:"L'assuré connaît mieux son état de santé que l'assureur : l'information est inégalement répartie entre les parties au contrat."},
 {t:"qcm",h:"Le phénomène qui conduit les « bons risques » à quitter le marché s'appelle :",o:["La sélection adverse (antisélection)","L'économie d'échelle","La concurrence parfaite","L'élasticité croisée"],a:0,e:"Avec une prime moyenne, seuls les « mauvais risques » restent assurés : le marché sélectionne les clients les plus coûteux, les primes montent et le marché peut disparaître."},
 {t:"qcm",h:"La réforme sur le prix des médicaments illustre :",o:["Une défaillance de l'État","Une défaillance du marché","Un bien commun","Une externalité négative"],a:0,e:"L'intervention publique peut aussi produire des effets indésirables : un prix fixé trop bas a découragé la production et provoqué des pénuries."},
 {t:"red",h:"Expliquez comment rendre l'assurance santé obligatoire peut corriger cette défaillance.",c:"Le marché est défaillant à cause d'une asymétrie d'information : l'assureur ne connaît pas l'état de santé de ses clients et fixe une prime moyenne. Les personnes en bonne santé quittent le marché (sélection adverse), les primes augmentent et le marché se réduit. Rendre l'assurance obligatoire maintient tout le monde dans le système : les primes des bien-portants compensent les dépenses des malades, ce qui stabilise les prix et garantit l'accès de tous à l'assurance.",
  k:[["asymétrie d'information",["asymetrie"]],["sélection adverse",["selection adverse","antiselection","anti-selection"]],["obligatoire",["obligatoire"]],["mutualisation",["mutualis","compens","tout le monde"]]]}]},

{id:"t6-impot",th:"6",st:"6.4",titre:"Le barème de l'impôt en Morvanie",
 ctx:"La Morvanie, un pays fictif, a adopté un nouveau barème d'impôt sur le revenu pour réduire les inégalités.",
 docs:[{t:"table",ti:"Barème de l'impôt sur le revenu (par tranche)",h:["Tranche de revenu annuel","Taux appliqué à la tranche"],r:[["Jusqu'à 10 000 €","0 %"],["De 10 000 € à 25 000 €","10 %"],["Au-delà de 25 000 €","30 %"]]},
 {t:"text",ti:"Deux contribuables",b:"Lina gagne 20 000 € par an. Bruno gagne 40 000 € par an. Les recettes de l'impôt financent notamment un revenu minimum versé aux personnes sans ressources."}],
 q:[
 {t:"num",h:"Calculez l'impôt payé par Bruno.",a:6000,u:"€",tol:1,e:"0 € sur les 10 000 premiers euros, 10 % × 15 000 = 1 500 € sur la 2e tranche, 30 % × 15 000 = 4 500 € sur la 3e : total 6 000 €."},
 {t:"num",h:"Calculez le taux moyen d'imposition de Lina, en %.",a:5,u:"%",tol:0.1,e:"Impôt de Lina : 10 % × (20 000 − 10 000) = 1 000 €. Taux moyen = 1 000 ÷ 20 000 × 100 = 5 %. Celui de Bruno est de 6 000 ÷ 40 000 = 15 %."},
 {t:"qcm",h:"Cet impôt est :",o:["Progressif : le taux moyen augmente avec le revenu","Proportionnel : le taux est le même pour tous","Dégressif : les riches paient un taux plus faible","Forfaitaire : tout le monde paie la même somme"],a:0,e:"Le taux moyen passe de 5 % pour Lina à 15 % pour Bruno : plus le revenu est élevé, plus la part prélevée est importante."},
 {t:"qcm",h:"Financer un revenu minimum par cet impôt est une redistribution :",o:["Verticale","Horizontale","Primaire","Marchande"],a:0,e:"La redistribution verticale transfère des revenus des ménages aisés vers les ménages modestes, pour réduire les inégalités."},
 {t:"red",arg:true,h:"La progressivité de l'impôt est-elle un bon moyen de réduire les inégalités ?",c:"Position possible : oui, mais avec des limites. Pour : un impôt progressif prélève une part plus importante des revenus élevés (15 % pour Bruno contre 5 % pour Lina), ce qui réduit directement les écarts de revenus après impôt ; ses recettes financent une redistribution verticale (revenu minimum) et des services publics accessibles à tous. Limites : des taux trop élevés peuvent décourager le travail ou l'investissement et inciter à l'évasion fiscale ; l'impôt sur le revenu ne représente qu'une partie des prélèvements obligatoires, dont certains (TVA, cotisations) ne sont pas progressifs ; les inégalités de patrimoine sont peu touchées.",
  k:[["progressivité",["progressi"]],["taux moyen",["taux moyen","taux"]],["redistribution verticale",["redistribution"]],["inégalités",["inegalit"]],["limites / désincitation",["decourag","desinci","evasion","fuite"]]]}]},

{id:"t6-protection",th:"6",st:"6.4",titre:"La protection sociale de la famille Benali",
 ctx:"La famille Benali a reçu plusieurs prestations sociales au cours de l'année.",
 docs:[{t:"text",ti:"Une année chargée",b:"Rachid a été hospitalisé une semaine : ses frais ont été remboursés par l'Assurance maladie. Licencié en mars, il a perçu des allocations chômage calculées sur ses anciens salaires, grâce aux cotisations qu'il avait versées. Sa mère, retraitée, touche une pension de vieillesse. Le couple perçoit des allocations familiales pour ses trois enfants. Leur voisine, sans emploi depuis longtemps et sans droits au chômage, touche un revenu minimum sous condition de ressources."}],
 q:[
 {t:"cls",h:"Associez chaque prestation au risque social couvert.",cats:["Maladie","Chômage","Vieillesse","Famille"],items:[["Remboursement de l'hospitalisation","Maladie"],["Allocations chômage de Rachid","Chômage"],["Pension de la mère","Vieillesse"],["Allocations familiales","Famille"]]},
 {t:"cls",h:"Selon quelle logique ces prestations sont-elles versées ?",cats:["Logique d'assurance","Logique d'assistance"],items:[["Allocations chômage calculées sur les anciens salaires","Logique d'assurance","versées en contrepartie de cotisations"],["Revenu minimum de la voisine","Logique d'assistance","versé sous condition de ressources, sans cotisation préalable, financé par l'impôt"]]},
 {t:"qcm",h:"Les allocations familiales, versées à toutes les familles ayant des enfants, réalisent une redistribution :",o:["Horizontale","Verticale","Primaire","Fiscale uniquement"],a:0,e:"La redistribution horizontale transfère des ressources entre ménages selon leur situation (avec ou sans enfants, malades ou bien-portants), et non selon leur revenu."},
 {t:"red",h:"Distinguez la logique d'assurance et la logique d'assistance à partir du document.",c:"La logique d'assurance (ou bismarckienne) réserve les prestations à ceux qui ont cotisé, et leur montant dépend souvent des cotisations versées : les allocations chômage de Rachid sont calculées sur ses anciens salaires. La logique d'assistance verse des prestations à ceux qui en ont besoin, sous condition de ressources et sans cotisation préalable ; elles sont financées par l'impôt : c'est le cas du revenu minimum de la voisine.",
  k:[["assurance",["assurance"]],["assistance",["assistance"]],["cotisations",["cotis"]],["condition de ressources",["condition","ressource","besoin"]],["impôt",["impot"]]]}]}
);

{
const PHASES={expansion:"Expansion",crise:"Crise",recession:"Récession",depression:"Dépression",reprise:"Reprise"};
const PHASE_EXPL={
 expansion:"La croissance est positive et régulière trimestre après trimestre : l'activité progresse, c'est une phase d'expansion.",
 crise:"Après plusieurs trimestres de croissance, le PIB chute brutalement sur un seul trimestre : c'est un retournement brutal de la conjoncture, une crise.",
 recession:"Le PIB baisse pendant au moins deux trimestres consécutifs : on parle de récession.",
 depression:"La baisse du PIB est durable et forte, le chômage s'envole et les prix baissent : c'est une dépression.",
 reprise:"Après des trimestres de baisse, la croissance redevient positive : c'est la reprise."};
const KALDOR={croissance:"La croissance économique",emploi:"Le plein-emploi",prix:"La stabilité des prix",exterieur:"L'équilibre extérieur"};
const CATS=["Relance budgétaire","Relance monétaire","Rigueur budgétaire","Rigueur monétaire","Politique structurelle"];
const CAT_EXPL={
 "Relance budgétaire":"L'État augmente ses dépenses ou baisse des impôts pour soutenir la demande.",
 "Relance monétaire":"La BCE baisse ses taux ou injecte des liquidités : le crédit devient moins cher.",
 "Rigueur budgétaire":"L'État réduit ses dépenses ou augmente des impôts pour limiter le déficit.",
 "Rigueur monétaire":"La BCE relève ses taux : le crédit devient plus cher, ce qui freine la demande et l'inflation.",
 "Politique structurelle":"La mesure agit à long terme sur les capacités de production (formation, innovation, infrastructures…)."};

const S=[
{id:"valmorie",pays:"Valmorie",annee:2027,contexte:"La Valmorie est un pays membre de la zone euro. Après plusieurs années de hausse rapide des prix de l'immobilier, deux grandes banques font faillite en septembre.",
 trim:[0.6,0.5,0.4,-2.7],chom:[7.1,7.4],infl:2.1,ext:-0.8,phase:"crise",kaldor:"croissance",
 kaldorExpl:"Le PIB vient de reculer de 2,7 % en un trimestre alors que les autres indicateurs restent proches de leur niveau habituel : la croissance est l'objectif le plus menacé.",
 article:"Face à l'effondrement du marché immobilier, le gouvernement valmorien annonce une hausse de 20 milliards d'euros des dépenses publiques, notamment pour les chantiers de rénovation. De son côté, la BCE a abaissé son taux directeur d'un demi-point. Le ministre de l'Économie a également présenté un fonds public destiné à financer les jeunes entreprises innovantes.",
 mesures:[["Hausse de 20 Md€ des dépenses publiques","Relance budgétaire"],["Baisse d'un demi-point du taux directeur de la BCE","Relance monétaire"],["Fonds public pour les jeunes entreprises innovantes","Politique structurelle"]],
 R:412,D:466,PIB:1520,
 redac:{q:"Expliquez pourquoi les pouvoirs publics mènent une politique de relance en Valmorie, puis présentez une limite de cette politique.",
  corrige:"La Valmorie traverse une crise : son PIB a reculé de 2,7 % au dernier trimestre après une croissance régulière. Les pouvoirs publics mènent donc une politique conjoncturelle de relance pour soutenir la demande. La hausse des dépenses publiques (relance budgétaire) soutient directement l'activité, et la baisse du taux directeur de la BCE (relance monétaire) rend le crédit moins coûteux, ce qui encourage consommation et investissement. Limite : cette relance creuse le déficit public, déjà de 3,55 % du PIB, au-dessus de la valeur de référence européenne de 3 %.",
  mots:[["crise",["crise"]],["relance",["relance"]],["conjoncturelle",["conjoncturel"]],["demande",["demande"]],["déficit",["deficit"]],["taux",["taux"]]]}},

{id:"lusitavie",pays:"Lusitavie",annee:2028,contexte:"La Lusitavie, pays de la zone euro, subit la baisse de ses exportations vers ses principaux partenaires commerciaux depuis le printemps.",
 trim:[0.3,0.1,-0.4,-0.5],chom:[8.2,9.0],infl:1.4,ext:-1.0,phase:"recession",kaldor:"emploi",
 kaldorExpl:"Le chômage atteint 9 % et progresse de 0,8 point en un an : c'est l'objectif le plus éloigné de sa cible. La croissance est aussi touchée, mais l'inflation et le solde extérieur restent proches de l'équilibre.",
 article:"Pour enrayer la hausse du chômage, le gouvernement lusitavien a décidé une baisse temporaire de la TVA sur les biens d'équipement de la maison. Il finance aussi un programme national de formation aux métiers de la transition écologique, qui doit qualifier 200 000 personnes en cinq ans.",
 mesures:[["Baisse temporaire de la TVA sur les biens d'équipement","Relance budgétaire"],["Programme national de formation aux métiers de la transition écologique","Politique structurelle"]],
 R:285,D:327,PIB:1100,
 redac:{q:"Montrez que la Lusitavie est en récession, puis expliquez comment la baisse de la TVA peut agir sur l'activité économique.",
  corrige:"La Lusitavie est en récession car son PIB a baissé pendant deux trimestres consécutifs (-0,4 % puis -0,5 %). La baisse temporaire de la TVA est une mesure de relance budgétaire : elle fait baisser le prix des biens, ce qui augmente le pouvoir d'achat des ménages et soutient la consommation. Les entreprises vendent davantage, produisent plus et peuvent embaucher, ce qui doit freiner la hausse du chômage.",
  mots:[["récession",["recession"]],["deux trimestres",["deux trimestres","2 trimestres"]],["relance",["relance"]],["pouvoir d'achat",["pouvoir d'achat","pouvoir d achat"]],["consommation",["consomm"]]]}},

{id:"norvalie",pays:"Norvalie",annee:2026,contexte:"La Norvalie, membre de la zone euro, connaît une croissance soutenue depuis trois ans. Les entreprises peinent à recruter et les prix augmentent fortement.",
 trim:[0.9,1.0,1.1,1.0],chom:[5.0,4.6],infl:5.2,ext:-3.1,phase:"expansion",kaldor:"prix",
 kaldorExpl:"L'inflation atteint 5,2 %, plus de deux fois l'objectif de 2 % de la BCE : la stabilité des prix est l'objectif le plus menacé. Le solde extérieur se dégrade aussi, mais moins fortement.",
 article:"Pour freiner la hausse des prix, la BCE a relevé ses taux directeurs de 0,75 point. Le gouvernement norvalien a de son côté annoncé un gel des dépenses de l'État pour l'année prochaine. Une réforme de la formation professionnelle doit enfin aider les chômeurs à se qualifier pour les métiers en tension.",
 mesures:[["Hausse de 0,75 point des taux directeurs de la BCE","Rigueur monétaire"],["Gel des dépenses de l'État","Rigueur budgétaire"],["Réforme de la formation professionnelle","Politique structurelle"]],
 R:520,D:535,PIB:1800,
 redac:{q:"Expliquez pourquoi une politique de rigueur est adaptée à la situation de la Norvalie.",
  corrige:"La Norvalie est en phase d'expansion : la croissance dépasse 0,9 % chaque trimestre et le chômage recule à 4,6 %. Mais cette forte demande provoque une inflation de 5,2 %, bien au-dessus de l'objectif de 2 %. Une politique de rigueur (ou de stabilisation) est adaptée : la hausse des taux de la BCE rend le crédit plus cher et freine la demande, et le gel des dépenses publiques limite la demande de l'État. Moins de demande, c'est moins de pression sur les prix. C'est une politique contracyclique : on freine l'économie quand elle surchauffe.",
  mots:[["expansion",["expansion"]],["inflation",["inflation","prix"]],["rigueur",["rigueur","stabilisation"]],["taux",["taux"]],["demande",["demande"]],["contracyclique",["contracyclique","contra-cyclique"]]]}},

{id:"esterie",pays:"Estérie",annee:2029,contexte:"L'Estérie, pays de la zone euro, connaît sa troisième année consécutive de baisse d'activité. Les faillites d'entreprises se multiplient.",
 trim:[-0.8,-1.1,-0.9,-1.2],chom:[12.5,14.1],infl:-0.6,ext:0.5,phase:"depression",kaldor:"emploi",
 kaldorExpl:"Le chômage atteint 14,1 % : c'est le déséquilibre le plus grave, très loin du plein-emploi. La croissance est négative et les prix baissent (déflation), mais l'emploi reste l'urgence sociale.",
 article:"Le gouvernement estérien lance un grand plan d'investissement public de 30 milliards d'euros dans les écoles et les hôpitaux. La BCE maintient son taux directeur à 0 % et rachète des titres pour injecter des liquidités. L'Estérie va aussi bénéficier des fonds européens de cohésion pour moderniser ses routes et ses réseaux numériques.",
 mesures:[["Plan d'investissement public de 30 Md€","Relance budgétaire"],["Taux directeur à 0 % et rachats de titres par la BCE","Relance monétaire"],["Fonds européens de cohésion pour moderniser routes et réseaux","Politique structurelle"]],
 R:190,D:236,PIB:700,
 redac:{q:"Caractérisez la situation de l'Estérie, puis montrez que l'Union européenne participe à la réponse apportée.",
  corrige:"L'Estérie est en dépression : son PIB baisse depuis trois ans, le chômage atteint 14,1 % et les prix diminuent (-0,6 %). L'Union européenne intervient de deux façons. La BCE, qui conduit la politique monétaire commune de la zone euro, mène une relance monétaire en maintenant son taux à 0 % et en rachetant des titres. L'UE finance aussi, par sa politique de cohésion, des infrastructures (routes, réseaux numériques) : c'est une politique structurelle de long terme. En revanche, le déficit de 6,57 % du PIB dépasse largement la valeur de référence de 3 %.",
  mots:[["dépression",["depression"]],["BCE",["bce","banque centrale"]],["cohésion",["cohesion"]],["structurelle",["structurel"]],["chômage",["chomage"]]]}},

{id:"bellandie",pays:"Bellandie",annee:2027,contexte:"La Bellandie, pays de la zone euro, sort d'une période difficile. Les commandes des entreprises repartent depuis quelques mois.",
 trim:[-0.9,-0.4,0.3,0.6],chom:[9.8,9.5],infl:1.6,ext:-0.5,phase:"reprise",kaldor:"emploi",
 kaldorExpl:"La croissance redevient positive et les prix sont stables, mais le chômage reste à 9,5 % : le plein-emploi est l'objectif le plus éloigné.",
 article:"Le gouvernement bellandais prolonge d'un an les aides à l'embauche des jeunes, entièrement financées par le budget de l'État. Il engage aussi une réforme de l'apprentissage pour mieux adapter les formations aux besoins des entreprises. La BCE, quant à elle, maintient ses taux à un niveau bas.",
 mesures:[["Prolongation des aides à l'embauche financées par l'État","Relance budgétaire"],["Réforme de l'apprentissage","Politique structurelle"],["Maintien de taux directeurs bas par la BCE","Relance monétaire"]],
 R:340,D:372,PIB:1250,
 redac:{q:"Distinguez, à partir du document, une mesure conjoncturelle et une mesure structurelle, en justifiant.",
  corrige:"Les aides à l'embauche sont une mesure conjoncturelle : elles agissent à court terme, pour soutenir l'emploi pendant la reprise, et sont financées par le budget de l'État (relance budgétaire). La réforme de l'apprentissage est une mesure structurelle : elle agit à long terme en améliorant les qualifications de la main-d'œuvre et donc les capacités de production de l'économie.",
  mots:[["conjoncturelle",["conjoncturel"]],["structurelle",["structurel"]],["court terme",["court terme"]],["long terme",["long terme"]],["qualification / formation",["qualif","formation"]]]}},

{id:"corvane",pays:"Corvane",annee:2028,contexte:"La Corvane, membre de la zone euro, importe la quasi-totalité de son énergie. Le prix du gaz a triplé en un an.",
 trim:[0.2,0.1,0.2,0.0],chom:[7.0,7.2],infl:7.8,ext:-2.9,phase:null,kaldor:"prix",
 kaldorExpl:"L'inflation atteint 7,8 %, près de quatre fois l'objectif de 2 % : la stabilité des prix est l'objectif le plus dégradé. La facture énergétique pèse aussi sur le solde extérieur.",
 article:"Pour lutter contre l'inflation, la BCE relève une nouvelle fois ses taux directeurs. Le gouvernement de Corvane annonce une réduction de 5 % des dépenses de fonctionnement des ministères. Il lance aussi un plan de rénovation énergétique des bâtiments sur dix ans pour réduire durablement la dépendance au gaz.",
 mesures:[["Nouvelle hausse des taux directeurs de la BCE","Rigueur monétaire"],["Réduction de 5 % des dépenses de fonctionnement des ministères","Rigueur budgétaire"],["Plan de rénovation énergétique des bâtiments sur dix ans","Politique structurelle"]],
 R:600,D:672,PIB:2000,
 redac:{q:"Expliquez comment la hausse des taux de la BCE peut faire baisser l'inflation en Corvane, puis présentez un risque de cette politique.",
  corrige:"Quand la BCE relève ses taux directeurs, les banques empruntent plus cher et augmentent à leur tour les taux des crédits. Les ménages et les entreprises empruntent moins : la consommation et l'investissement ralentissent. La demande baisse, ce qui réduit la pression sur les prix et donc l'inflation. Risque : la croissance de la Corvane est déjà quasi nulle (0,0 % au dernier trimestre) ; freiner la demande peut la faire basculer en récession et augmenter le chômage.",
  mots:[["taux",["taux"]],["crédit",["credit","emprunt"]],["demande",["demande"]],["inflation",["inflation","prix"]],["récession / croissance",["recession","croissance"]]]}},

{id:"medrie",pays:"Médrie",annee:2026,contexte:"La Médrie, membre de la zone euro, a une croissance correcte mais des finances publiques dégradées. La Commission européenne surveille son budget.",
 trim:[0.4,0.5,0.4,0.5],chom:[9.6,9.4],infl:2.3,ext:-1.2,phase:"expansion",kaldor:"emploi",
 kaldorExpl:"La croissance est régulière et l'inflation proche de 2 %, mais le chômage reste à 9,4 % : le plein-emploi est l'objectif le plus éloigné.",
 article:"Visée par une procédure pour déficit excessif, la Médrie présente un budget de redressement : hausse de l'impôt sur les sociétés et non-remplacement d'une partie des fonctionnaires partant à la retraite. Le gouvernement maintient toutefois un vaste programme d'investissement dans le réseau ferroviaire.",
 mesures:[["Hausse de l'impôt sur les sociétés","Rigueur budgétaire"],["Non-remplacement d'une partie des fonctionnaires","Rigueur budgétaire"],["Programme d'investissement dans le réseau ferroviaire","Politique structurelle"]],
 R:450,D:525,PIB:1500,
 redac:{q:"Expliquez pourquoi la Médrie mène une politique de rigueur alors que son chômage reste élevé.",
  corrige:"Le déficit public de la Médrie atteint 5 % du PIB (75 Md€ sur 1 500 Md€), au-dessus de la valeur de référence de 3 % fixée par les traités européens. La Médrie fait donc l'objet d'une procédure pour déficit excessif et doit réduire son déficit : c'est pourquoi elle mène une politique de rigueur budgétaire (hausse d'impôts, baisse des dépenses). Les politiques budgétaires nationales sont encadrées par l'UE. Cette rigueur peut freiner la demande et l'emploi, alors que le chômage atteint 9,4 %.",
  mots:[["déficit",["deficit"]],["3 %",["3 %","3%","3 pour"]],["rigueur",["rigueur"]],["Union européenne",["union europeenne","ue ","europe","traite"]],["chômage",["chomage","emploi"]]]}},

{id:"ardenie",pays:"Ardénie",annee:2027,contexte:"L'Ardénie, pays de la zone euro, est frappée par une épidémie. Le gouvernement a imposé la fermeture des commerces non essentiels pendant deux mois.",
 trim:[0.4,0.3,0.2,-6.1],chom:[6.8,7.9],infl:1.2,ext:-0.6,phase:"crise",kaldor:"croissance",
 kaldorExpl:"Le PIB s'effondre de 6,1 % en un trimestre : c'est un choc brutal sur la croissance. Le chômage augmente, mais beaucoup moins vite grâce aux mesures prises.",
 article:"Pour éviter les licenciements massifs, l'État ardénien prend en charge le chômage partiel des salariés. Il garantit aussi les prêts bancaires accordés aux entreprises en difficulté. La BCE achète massivement des titres de dette pour maintenir des conditions de crédit favorables. Un plan d'équipement numérique des écoles est également lancé.",
 mesures:[["Prise en charge du chômage partiel par l'État","Relance budgétaire"],["Achats massifs de titres par la BCE","Relance monétaire"],["Plan d'équipement numérique des écoles","Politique structurelle"]],
 R:380,D:488,PIB:1400,
 redac:{q:"Montrez que les mesures prises en Ardénie sont des mesures contracycliques, puis présentez leur principale conséquence sur les finances publiques.",
  corrige:"Une politique contracyclique soutient l'économie quand l'activité ralentit. Or l'Ardénie traverse une crise : son PIB a chuté de 6,1 % en un trimestre. La prise en charge du chômage partiel et la garantie des prêts (relance budgétaire) ainsi que les achats de titres par la BCE (relance monétaire) soutiennent les revenus et le crédit pour limiter la chute de l'activité. Conséquence : le déficit public se creuse fortement, 108 Md€ soit 7,71 % du PIB, bien au-delà des 3 %.",
  mots:[["contracyclique",["contracyclique","contra-cyclique"]],["crise",["crise"]],["relance",["relance"]],["déficit",["deficit"]],["3 %",["3 %","3%"]]]}},

{id:"solmarie",pays:"Solmarie",annee:2028,contexte:"La Solmarie, membre de la zone euro, achète à l'étranger beaucoup plus qu'elle ne vend. Ses entreprises industrielles perdent des parts de marché.",
 trim:[0.3,0.4,0.3,0.3],chom:[7.9,7.8],infl:2.0,ext:-4.5,phase:"expansion",kaldor:"exterieur",
 kaldorExpl:"Le solde extérieur atteint -4,5 % du PIB : c'est le déséquilibre le plus marqué. Croissance, chômage et inflation sont modérés.",
 article:"Pour redresser la compétitivité de son industrie, la Solmarie crée un crédit d'impôt pour les entreprises qui investissent dans la recherche et l'innovation. Elle développe aussi un réseau d'aide à l'exportation pour les PME. En parallèle, le gouvernement annonce une maîtrise stricte des dépenses de l'État.",
 mesures:[["Crédit d'impôt recherche et innovation","Politique structurelle"],["Réseau d'aide à l'exportation pour les PME","Politique structurelle"],["Maîtrise stricte des dépenses de l'État","Rigueur budgétaire"]],
 R:300,D:324,PIB:1000,
 redac:{q:"Expliquez pourquoi la Solmarie choisit surtout des politiques structurelles pour répondre à son déséquilibre extérieur.",
  corrige:"Le déficit extérieur de la Solmarie (-4,5 % du PIB) vient d'un problème de compétitivité : ses entreprises industrielles perdent des parts de marché. Ce problème ne se règle pas à court terme par une relance de la demande, qui augmenterait même les importations. La Solmarie choisit donc des politiques structurelles, qui agissent à long terme sur l'offre : le crédit d'impôt recherche favorise l'innovation (politique de recherche et d'innovation), et l'aide à l'exportation soutient les PME (politique industrielle).",
  mots:[["compétitivité",["competitiv"]],["structurelle",["structurel"]],["long terme",["long terme"]],["innovation",["innovation","recherche"]],["offre",["offre"]]]}},

{id:"tirvane",pays:"Tirvane",annee:2029,contexte:"La Tirvane, membre de la zone euro, sort d'une récession. L'activité repart nettement depuis le début de l'année.",
 trim:[-2.1,0.4,0.9,1.2],chom:[9.1,8.6],infl:2.4,ext:-1.1,phase:"reprise",kaldor:"emploi",
 kaldorExpl:"La croissance repart fortement et l'inflation reste proche de 2 %, mais le chômage atteint encore 8,6 % : le plein-emploi est l'objectif le plus éloigné.",
 article:"L'activité étant repartie, le gouvernement de Tirvane supprime progressivement les aides d'urgence versées pendant la récession. La BCE relève légèrement son taux directeur pour prévenir une remontée de l'inflation. Le pays investit aussi dans une filière nationale de production d'hydrogène.",
 mesures:[["Suppression progressive des aides d'urgence","Rigueur budgétaire"],["Légère hausse du taux directeur de la BCE","Rigueur monétaire"],["Investissement dans une filière hydrogène","Politique structurelle"]],
 R:455,D:505,PIB:1600,
 redac:{q:"Expliquez pourquoi les pouvoirs publics de Tirvane réduisent leur soutien à l'économie, et présentez un risque de ce choix.",
  corrige:"La Tirvane est en reprise : après une baisse de 2,1 % du PIB, la croissance est redevenue positive et s'accélère (+1,2 %). Le soutien d'urgence n'est plus nécessaire ; l'État le supprime pour réduire son déficit (3,13 % du PIB, au-dessus des 3 %) et la BCE relève son taux pour éviter que l'inflation (2,4 %) ne dépasse durablement 2 %. C'est une logique contracyclique. Risque : retirer le soutien trop tôt peut casser la reprise alors que le chômage reste élevé (8,6 %).",
  mots:[["reprise",["reprise"]],["déficit",["deficit"]],["inflation",["inflation"]],["contracyclique",["contracyclique","contra-cyclique"]],["chômage",["chomage"]]]}}
];


/* ---- 6.3 : conversion des 10 situations du chapitre « Politiques économiques » au format commun ---- */
const la=s=>(/^[AEIOUÉÈ]/.test(s.pays)?"l'":"la ")+s.pays,La=s=>{const t=la(s);return t[0].toUpperCase()+t.slice(1)};
const fr2=(n,d)=>n.toLocaleString("fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d});
const sg=n=>(n>0?"+":"")+fr2(n,1);
const ARG={
 relance:{h:"Une politique de relance permet-elle à un pays de sortir d'une crise ?",c:"Position possible : la relance est efficace à court terme, mais elle a des limites. Pour : la hausse des dépenses publiques et la baisse des impôts soutiennent la demande, donc la production et l'emploi (politique contracyclique) ; la baisse des taux de la BCE rend le crédit moins cher et relance consommation et investissement ; en évitant les faillites et les licenciements, elle limite les effets durables de la crise. Limites : la relance budgétaire creuse le déficit et la dette, et les règles européennes (3 % du PIB) encadrent les marges de manœuvre ; une partie de la demande supplémentaire profite aux importations ; une relance mal calibrée peut provoquer de l'inflation ; ses effets peuvent être tardifs.",k:[["relance",["relance"]],["demande",["demande"]],["déficit / dette",["deficit","dette"]],["règle des 3 %",["3 %","3%","europe","ue "]],["importations / inflation",["import","inflation"]]]},
 rigueur:{h:"Une politique de rigueur est-elle favorable à l'économie ?",c:"Position possible : la rigueur est parfois nécessaire mais elle a un coût. Pour : elle réduit le déficit et stabilise la dette, ce qui permet de respecter le cadre européen (3 % du PIB) et de garder la confiance des prêteurs ; la hausse des taux de la BCE freine la demande et ramène l'inflation vers 2 % ; elle évite la surchauffe de l'économie (politique contracyclique). Limites : en freinant la demande, elle ralentit la croissance et peut augmenter le chômage ; appliquée au mauvais moment (pendant un ralentissement), elle peut provoquer une récession ; la baisse des dépenses publiques peut réduire les investissements utiles à long terme.",k:[["rigueur / stabilisation",["rigueur","stabilis"]],["déficit / dette",["deficit","dette"]],["inflation",["inflation"]],["croissance / chômage",["croissance","chomage"]],["contracyclique",["contracyclique","contra-cyclique"]]]},
 structure:{h:"Les politiques structurelles sont-elles plus efficaces que les politiques conjoncturelles ?",c:"Position possible : elles sont complémentaires. Pour les politiques structurelles : elles agissent à long terme sur l'offre (innovation, formation, infrastructures) et améliorent durablement la compétitivité, ce qui corrige des déséquilibres comme le déficit extérieur ; une relance de la demande, au contraire, peut augmenter les importations. Pour les politiques conjoncturelles : elles agissent vite face à un choc (crise, récession) alors que les effets des politiques structurelles sont lents et incertains ; elles sont indispensables pour stabiliser l'activité à court terme.",k:[["structurelle",["structurel"]],["conjoncturelle",["conjoncturel"]],["long terme / court terme",["long terme","court terme"]],["compétitivité / offre",["competitiv","offre"]],["exemple",["credit d'impot","export","innovation"]]]}};
const KIND={valmorie:"relance",lusitavie:"relance",esterie:"relance",bellandie:"relance",ardenie:"relance",norvalie:"rigueur",corvane:"rigueur",medrie:"rigueur",tirvane:"rigueur",solmarie:"structure"};
const PK=Object.keys(PHASES),KK=Object.keys(KALDOR);
S.forEach(s=>{
  const solde=s.R-s.D,pct=Math.round(Math.abs(solde)/s.PIB*10000)/100,respect=pct<=3;
  const q=[];
  if(s.phase)q.push({t:"qcm",keep:true,h:"À l'aide du document 1, identifiez la phase du cycle économique traversée par "+la(s)+".",o:PK.map(k=>PHASES[k]),a:PK.indexOf(s.phase),e:PHASE_EXPL[s.phase]});
  q.push({t:"qcm",keep:true,h:"Quel objectif du carré magique de Kaldor est le plus préoccupant pour "+la(s)+" ?",o:KK.map(k=>KALDOR[k]),a:KK.indexOf(s.kaldor),e:s.kaldorExpl});
  q.push({t:"cls",h:"Identifiez la nature de chaque mesure présentée dans le document 3.",cats:CATS,items:s.mesures.map(([m,c])=>[m,c,CAT_EXPL[c]])});
  q.push({t:"num",h:"Calculez le solde budgétaire de "+la(s)+" (en milliards d'euros, avec son signe).",u:"Md€",a:solde,tol:0.5,e:"Solde budgétaire = recettes − dépenses = "+s.R+" − "+s.D+" = "+solde+" Md€. Le solde est négatif : c'est un déficit."});
  q.push({t:"num",h:"Calculez le déficit public en pourcentage du PIB (arrondi à 0,01).",u:"% du PIB",a:pct,tol:0.05,e:"Déficit en % du PIB = "+Math.abs(solde)+" ÷ "+fr2(s.PIB,0)+" × 100 = "+fr2(pct,2)+" %."});
  q.push({t:"qcm",keep:true,h:La(s)+" respecte-t-elle la valeur de référence européenne en matière de déficit public ?",o:["Oui, son déficit ne dépasse pas 3 % du PIB","Non, son déficit dépasse 3 % du PIB"],a:respect?0:1,e:"Le cadre budgétaire européen fixe un déficit public de référence de 3 % du PIB. Ici, le déficit est de "+fr2(pct,2)+" % : "+(respect?"la valeur de référence est respectée.":"la valeur de référence est dépassée.")});
  q.push({t:"red",h:s.redac.q,c:s.redac.corrige,k:s.redac.mots});
  const A=ARG[KIND[s.id]];q.push({t:"red",arg:true,h:A.h,c:A.c,k:A.k});
  const tr=s.trim;
  SIM.situations.push({id:"t6-"+s.id,th:"6",st:"6.3",titre:La(s)+" face à la conjoncture ("+s.annee+")",ctx:s.contexte,
   docs:[{t:"table",ti:"Indicateurs économiques de "+la(s),h:["Indicateur","T1","T2","T3","T4"],r:[["Croissance du PIB par rapport au trimestre précédent, en %"].concat(tr.map(sg))]},
         {t:"table",ti:"Indicateurs annuels",h:["Indicateur","Année précédente",String(s.annee)],r:[["Taux de chômage, en %",fr2(s.chom[0],1),fr2(s.chom[1],1)],["Taux d'inflation, en %","–",fr2(s.infl,1)],["Solde extérieur, en % du PIB","–",sg(s.ext)],["Recettes de l'État, en Md€","–",String(s.R)],["Dépenses de l'État, en Md€","–",String(s.D)],["PIB, en Md€","–",fr2(s.PIB,0)]],src:"Objectif d'inflation de la BCE : 2 %."},
         {t:"text",ti:"Les mesures annoncées",b:s.article}],q});
});
}
