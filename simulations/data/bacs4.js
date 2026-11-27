/* BACS BLANCS — lot 3 : MSGN, sujets 3, 4 et 5 (organisations fictives).
   Méthode de M. Pineau : constat → explication → conséquence → solution / limites ; actifs stables = emplois stables, ressources stables = passif stable. */
var CONSM=n=>`<p>Le sujet s'appuie sur la situation de ${n}. <b>Cette organisation est fictive</b> : les informations ont été construites pour le sujet et ne doivent pas être considérées comme des données réelles. Les textes réglementaires cités sont réels et ont été reformulés.</p>
<p>Le sujet comporte trois dossiers, notés sur 18 points. Deux points sont consacrés à la <b>maîtrise de la langue</b> sur l'ensemble de la copie. Les calculs doivent être présentés avec la formule générale, l'application numérique et le résultat accompagné de son unité.</p>`;
var NIVM=[["insuffisant","Liste d'idées ou récitation du cours sans lien avec l'organisation"],["partiel","Notions présentes mais peu expliquées, exemples absents"],["satisfaisant","Raisonnement structuré, exemples ou limites incomplets"],["très satisfaisant","Réponse complète : notions définies, mécanismes expliqués, exemples dont l'organisation étudiée, limites, conclusion"]];
var PARTM="Une réponse qui se limite à l'organisation étudiée sans mobiliser de connaissances générales, ou une liste d'idées non rédigée, ne peut atteindre le niveau maximal. Les limites sont attendues par la consigne.";

/* =====================================================================
   MSGN — Sujet 3 : une association de l'économie sociale et solidaire
   ===================================================================== */
BACS.push({
id:"msgn-3", e:"msgn", epreuve:"Management, sciences de gestion et numérique", duree:240,
titre:"Sujet 3 — Les Jardins de la Vallée, un chantier d'insertion",
resume:"Étude de gestion d'une association de l'économie sociale et solidaire : financement et territoire, ressources humaines (insertion, bénévolat, motivation), qualité et communication.",
consignes:CONSM("l'association Les Jardins de la Vallée")+`<p class="hint">Problématique : comment Les Jardins de la Vallée peuvent-ils assurer leur mission sociale tout en garantissant leur pérennité financière ?</p>`,
parties:[{titre:"Étude de gestion", pts:18,
 intro:`<div class="annexe"><h4>Présentation de l'organisation</h4><p>Les Jardins de la Vallée est une association régie par la loi de 1901, créée en 2009 près de Saumur. Elle gère un <b>atelier et chantier d'insertion</b> : elle emploie chaque année une trentaine de personnes éloignées de l'emploi (chômeurs de longue durée, bénéficiaires du RSA, jeunes sans qualification) dans le cadre de contrats à durée déterminée d'insertion de 26 heures par semaine, pour cultiver des légumes biologiques sur six hectares. Les légumes sont vendus sous forme de paniers hebdomadaires à 420 adhérents. L'association emploie aussi cinq salariés permanents (une directrice, trois encadrants techniques, une conseillère en insertion) et s'appuie sur une quarantaine de bénévoles. Sa mission est de permettre aux salariés en insertion de retrouver un emploi durable ou une formation.</p></div>`,
 dossiers:[
 {titre:"Dossier 1 — Une organisation ancrée dans son territoire (6 points)",
 docs:[
 {ti:"Annexe 1 — Les ressources de l'association en 2025",
  chart:{type:"bar",titre:"Ressources des Jardins de la Vallée en 2025",unite:"milliers d'euros",labels:["Ventes de paniers","Aides de l'État au poste d'insertion","Subventions des collectivités","Dons et mécénat"],series:[{nom:"2025",val:[186,310,99.2,24.8]}],ymin:0},
  b:`<p>Total des ressources 2025 : 620 000 €. Les subventions des collectivités (99 200 €) comprennent 64 000 € versés par le conseil départemental et 35 200 € versés par la communauté d'agglomération. En 2026, le conseil départemental annonce une baisse de 25 % de sa subvention.</p>`},
 {ti:"Annexe 2 — Un réseau de partenaires locaux",b:`<p>Les salariés en insertion sont orientés vers l'association par France Travail, la mission locale et les services sociaux du département. Les paniers sont livrés dans six points de dépôt : la mairie, deux entreprises du parc d'activités, une pharmacie, la médiathèque et une boulangerie. Plusieurs entreprises locales accueillent des salariés en insertion pour des stages d'immersion ; trois d'entre elles en ont embauché en 2025. La cuisine centrale de la ville achète chaque semaine 80 kg de légumes pour les cantines scolaires. Enfin, l'association participe à un projet alimentaire territorial piloté par la communauté d'agglomération, qui vise à développer les circuits courts.</p>`}],
 qs:[
 {id:"m1",n:"1.1",pts:2,h:"Caractérisez l'organisation Les Jardins de la Vallée.",
  corr:`<p>Les Jardins de la Vallée est une <b>organisation privée</b> à <b>but non lucratif</b> : c'est une <b>association</b> régie par la loi de 1901, qui ne cherche pas à réaliser de bénéfices pour les partager entre ses membres. Elle appartient à l'<b>économie sociale et solidaire (ESS)</b>. Sa <b>finalité</b> est sociale : permettre à des personnes éloignées de l'emploi de retrouver un emploi durable ou une formation.</p>
<p>Elle produit des <b>biens marchands</b>, des légumes biologiques vendus en paniers, mais ses <b>ressources</b> sont <b>mixtes</b> : elles proviennent pour 30 % des ventes, et pour l'essentiel d'aides publiques et de dons. Avec 5 salariés permanents, une trentaine de salariés en insertion et une quarantaine de bénévoles, c'est une <b>petite organisation</b>. Son <b>champ d'action est local</b> : elle travaille avec les acteurs de son territoire, autour de Saumur.</p>`,
  bar:[["Statut et but : association loi 1901, organisation privée à but non lucratif",0.5,["association","non lucratif","loi de 1901","loi 1901"]],
   ["Finalité sociale (insertion) et appartenance à l'ESS",0.5,["insertion","ess","economie sociale"]],
   ["Activité et ressources : production marchande de légumes, ressources mixtes (ventes, aides publiques, dons)",0.5,["ressources mixtes","subvention","aide","dons","ventes"]],
   ["Taille et champ d'action : petite organisation, champ d'action local",0.5,["petite","local","territoire"]]],
  part:"Chaque critère cité sans être justifié par les informations de l'organisation ne vaut que la moitié des points prévus."},
 {id:"m2",n:"1.2",pts:2,h:"Calculez la part de chaque ressource dans le total des ressources de 2025, puis la part des ressources propres (ventes et dons). Commentez la situation financière de l'association, en tenant compte de l'annonce du conseil départemental.",
  corr:`<p><span class="formula">Part d'une ressource = montant de la ressource ÷ total des ressources × 100</span></p>
<p><span class="formula">Ventes : 186 000 ÷ 620 000 × 100 = 30 % ; aides de l'État : 310 000 ÷ 620 000 × 100 = 50 % ; subventions des collectivités : 99 200 ÷ 620 000 × 100 = 16 % ; dons et mécénat : 24 800 ÷ 620 000 × 100 = 4 %</span></p>
<p><span class="formula">Ressources propres : (186 000 + 24 800) ÷ 620 000 × 100 = 34 %</span></p>
<p>Les ressources propres de l'association ne représentent que <b>34 %</b> de ses ressources : elle dépend pour <b>66 %</b> de <b>financements publics</b> (aides de l'État et subventions). Cette dépendance s'explique par sa mission : les salariés en insertion, encore peu productifs, ne peuvent pas être rémunérés par les seules ventes, et l'État finance une partie de leur poste en contrepartie de l'accompagnement réalisé.</p>
<p>Cette situation rend l'association <b>vulnérable</b> aux décisions publiques. La baisse de 25 % de la subvention départementale lui fera perdre 16 000 € (64 000 × 0,25), soit environ 2,6 % de ses ressources. Pour y faire face, elle pourrait augmenter ses ressources propres : développer les ventes (nouveaux adhérents, cantines scolaires), rechercher du mécénat d'entreprises ou des dons.</p>`,
  bar:[["Formule générale de la part (absence : −0,5 point)",0.5,["÷ total","/ total","montant / total","montant ÷ total","× 100"]],
   ["Résultats : 30 %, 50 %, 16 %, 4 %",0.5,["30 %","50 %","16 %","4 %"]],
   ["Ressources propres : 34 % (dépendance publique de 66 %)",0.5,["34 %","66 %"]],
   ["Commentaire : dépendance aux financements publics, perte de 16 000 €, solutions",0.5,["dependance","dependante","16 000","vulnerab"]]]},
 {id:"m3",n:"1.3",pts:2,h:"Montrez que l'association s'inscrit dans un écosystème territorial et présentez ce que ce réseau lui apporte.",
  corr:`<p>Un <b>écosystème territorial</b> désigne l'ensemble des acteurs d'un territoire (entreprises, collectivités, associations, services publics) qui coopèrent et créent ensemble de la valeur. Les Jardins de la Vallée en font pleinement partie.</p>
<p>L'association travaille avec des <b>acteurs publics</b> : France Travail, la mission locale et le département lui orientent les salariés en insertion, et la communauté d'agglomération l'associe à son projet alimentaire territorial. Elle coopère aussi avec des <b>entreprises locales</b>, qui servent de points de dépôt des paniers, accueillent des stagiaires et en ont embauché trois en 2025, et avec la <b>cuisine centrale</b> de la ville, qui lui achète 80 kg de légumes par semaine.</p>
<p>Ce réseau lui apporte des <b>ressources</b> : un recrutement facilité, des débouchés commerciaux et des points de distribution sans coût, et surtout des <b>opportunités d'emploi</b> pour ses salariés en insertion, ce qui sert directement sa mission. En retour, l'association contribue au <b>développement de son territoire</b> : elle crée de l'emploi, développe les circuits courts et fournit des produits locaux aux cantines. Ce partenariat renforce sa <b>légitimité</b> auprès des financeurs publics.</p>`,
  bar:[["Notion : écosystème territorial / acteurs d'un territoire qui coopèrent",0.5,["ecosysteme","territoire","cooper","partenaire"]],
   ["Constat : acteurs publics (France Travail, mission locale, département, agglomération) et entreprises locales",0.5,["france travail","mission locale","agglomeration","entreprises locales","cuisine centrale"]],
   ["Apports pour l'association : recrutement, débouchés, points de dépôt, emplois pour les salariés en insertion",0.5,["debouch","depot","embauch","emploi"]],
   ["Conséquence : contribution au développement du territoire, circuits courts, légitimité",0.5,["circuits courts","developpement","legitim"]]]}
 ]},
 {titre:"Dossier 2 — Accompagner et mobiliser les personnes (6 points)",
 docs:[
 {ti:"Annexe 3 — Les sorties du chantier d'insertion en 2025",
  table:{h:["Situation à la sortie","Nombre de personnes"],r:[["Emploi durable (CDI ou CDD de 6 mois et plus)","7"],["Emploi de transition (CDD de moins de 6 mois, intérim)","6"],["Formation qualifiante","4"],["Recherche d'emploi","5"],["Autres (déménagement, raisons de santé)","2"],["Total des sorties","24"]]},
  b:`<p>Les sorties dans un emploi durable, un emploi de transition ou une formation qualifiante sont appelées « sorties dynamiques ». L'objectif fixé par l'État dans la convention de l'association est un taux de sorties dynamiques d'au moins 60 %.</p>`},
 {ti:"Annexe 4 — Paroles de bénévoles et de salariés",b:`<p>« Je suis retraitée, ancienne maraîchère. Ici je transmets ce que je sais, et quand un salarié décroche un emploi, je me dis que j'y suis pour quelque chose. » (Monique, bénévole depuis 2016)</p>
<p>« Avant, je ne sortais plus de chez moi. Ici, on m'a confié la responsabilité de la serre aux tomates. Ma cheffe d'équipe me demande mon avis sur les plantations. Je me sens utile. » (Sofiane, salarié en insertion)</p>
<p>« Les bénévoles viennent moins souvent qu'avant, et nous en avons perdu une dizaine en deux ans. Certains m'ont dit qu'ils ne savaient plus vraiment à quoi ils servaient depuis que l'organisation a changé. » (Élodie, directrice)</p>
<p>La directrice réunit chaque semaine l'équipe des encadrants pour décider ensemble de l'organisation des cultures ; elle a confié à chaque encadrant la gestion autonome de sa parcelle et de son équipe.</p>`}],
 qs:[
 {id:"m4",n:"2.1",pts:1.5,h:"Calculez le taux de sorties dynamiques de l'association en 2025 et commentez-le.",
  corr:`<p><span class="formula">Taux de sorties dynamiques = nombre de sorties dynamiques ÷ nombre total de sorties × 100</span></p>
<p><span class="formula">Sorties dynamiques : 7 + 6 + 4 = 17 ; taux = 17 ÷ 24 × 100 ≈ 70,83 %</span></p>
<p>Près de <b>71 %</b> des personnes sorties du chantier ont trouvé un emploi ou une formation, soit un résultat <b>supérieur de près de 11 points</b> à l'objectif de 60 % fixé par l'État. L'association remplit donc efficacement sa mission sociale, ce qui est un argument fort auprès de ses financeurs. On peut toutefois noter que seules 7 personnes, soit moins d'un tiers, ont accédé à un emploi durable.</p>`,
  bar:[["Formule générale (absence : −0,5 point)",0.5,["÷ nombre total","/ nombre total","sorties dynamiques /","sorties dynamiques ÷","÷ 24","/ 24"]],
   ["Résultat : 17 ÷ 24 ≈ 70,83 %",0.5,["70,8","70,83","71 %"]],
   ["Commentaire : supérieur à l'objectif de 60 %, mission remplie, nuance sur l'emploi durable",0.5,["60 %","objectif","superieur","durable"]]]},
 {id:"m5",n:"2.2",pts:2,h:"Identifiez les facteurs de motivation des bénévoles et des salariés en insertion, puis expliquez la baisse de l'engagement des bénévoles.",
  corr:`<p>La <b>motivation</b> désigne l'ensemble des forces qui poussent une personne à agir et à s'investir. Les bénévoles ne sont pas rémunérés : leur motivation repose uniquement sur des facteurs <b>non financiers</b>. Monique est motivée par le <b>sentiment d'utilité sociale</b>, la <b>transmission</b> de ses compétences et la <b>reconnaissance</b> de sa contribution au retour à l'emploi des salariés. Pour Sofiane, la <b>responsabilité</b> qui lui est confiée et le fait d'être consulté nourrissent l'<b>estime de soi</b> et le sentiment d'appartenance.</p>
<p>Selon la pyramide de Maslow, ces personnes cherchent à satisfaire des besoins d'<b>appartenance</b>, d'<b>estime</b> et d'<b>accomplissement</b>. Selon Herzberg, la reconnaissance, la responsabilité et l'intérêt du travail sont des <b>facteurs de motivation</b>.</p>
<p>La baisse de l'engagement des bénévoles s'explique par la perte de <b>sens</b> : depuis la réorganisation, certains ne savent plus « à quoi ils servent ». Lorsque le rôle des bénévoles n'est plus clair et que leur contribution n'est plus reconnue, leur besoin d'utilité n'est plus satisfait et ils se désengagent. L'association pourrait leur confier des missions précises, les associer aux décisions et valoriser leur action.</p>`,
  bar:[["Notion : motivation, facteurs non financiers des bénévoles",0.5,["motivation","non financier","benevole"]],
   ["Facteurs identifiés : utilité sociale, transmission, reconnaissance, responsabilité, estime de soi",0.5,["utilite","reconnaissance","responsabilite","estime"]],
   ["Mobilisation d'un auteur (Maslow ou Herzberg) appliqué aux témoignages",0.5,["maslow","herzberg"]],
   ["Explication de la baisse : perte de sens après la réorganisation, solutions",0.5,["sens","reorganis","a quoi ils servent","role"]]]},
 {id:"m6",n:"2.3",pts:2.5,h:"Caractérisez le style de direction de la directrice et montrez ses effets sur le fonctionnement de l'association.",
  corr:`<p>Le <b>style de direction</b> désigne la manière dont un dirigeant exerce son autorité et prend ses décisions. La directrice adopte un style <b>participatif</b> : elle réunit chaque semaine les encadrants pour décider <b>ensemble</b> de l'organisation des cultures. Elle pratique aussi la <b>délégation</b>, en confiant à chaque encadrant la gestion autonome de sa parcelle et de son équipe. Ce style se diffuse dans l'organisation : la cheffe d'équipe de Sofiane lui confie une responsabilité et lui demande son avis.</p>
<p>Ce style a des effets positifs. Il <b>motive</b> les encadrants et les salariés, qui se sentent reconnus et responsables. Il améliore la <b>qualité des décisions</b>, car les encadrants connaissent le terrain. Il favorise l'<b>autonomie</b> des salariés en insertion, ce qui les prépare au monde du travail et contribue au bon taux de sorties dynamiques.</p>
<p>Ce style présente cependant des <b>limites</b> : les décisions collectives prennent plus de temps, et la délégation exige une bonne coordination. La perte de repères des bénévoles montre que la réorganisation n'a pas suffisamment intégré tous les acteurs : la directrice devrait étendre cette démarche participative aux bénévoles.</p>`,
  bar:[["Notion : style de direction défini",0.5,["style de direction","style de management","leadership"]],
   ["Identification justifiée : style participatif (décisions collectives) et délégation",0.5,["participatif","delegation","ensemble","autonom"]],
   ["Effets positifs : motivation, qualité des décisions, autonomie des salariés en insertion",1,["motiv","qualite des decisions","autonomie","terrain"]],
   ["Limites : temps de décision, coordination, bénévoles insuffisamment associés",0.5,["temps","coordination","benevoles","limite"]]]}
 ]},
 {titre:"Dossier 3 — Qualité et communication (6 points)",
 docs:[
 {ti:"Annexe 5 — Une démarche qualité",b:`<p>Les légumes de l'association sont certifiés « agriculture biologique » : un organisme certificateur contrôle chaque année le respect du cahier des charges (absence de pesticides de synthèse, rotation des cultures, traçabilité). Depuis 2025, chaque panier comporte une fiche indiquant la parcelle d'origine et la date de récolte. Un questionnaire de satisfaction est envoyé deux fois par an aux adhérents : en 2025, 87 % se déclarent satisfaits, mais 31 % jugent le choix de légumes trop limité en hiver. 34 adhérents n'ont pas renouvelé leur adhésion, souvent faute de diversité.</p>`},
 {ti:"Annexe 6 — Faire connaître l'association",b:`<p>L'association souhaite atteindre 500 adhérents en 2027. Elle communique aujourd'hui surtout par le bouche-à-oreille et une page sur un réseau social, peu mise à jour. La directrice envisage d'organiser des portes ouvertes au printemps, de publier chaque semaine les « portraits » de salariés qui ont retrouvé un emploi, avec leur accord, et de proposer aux entreprises du parc d'activités un panier pour leurs salariés.</p>`}],
 qs:[
 {id:"m7",n:"3.1",pts:2,h:"Montrez que l'association met en œuvre une démarche qualité, puis proposez une amélioration à partir des résultats de l'enquête de satisfaction.",
  corr:`<p>La <b>qualité</b> est l'aptitude d'un produit ou d'un service à satisfaire les besoins des clients. Les Jardins de la Vallée mettent en œuvre une véritable <b>démarche qualité</b>. Le label <b>agriculture biologique</b> garantit le respect d'un cahier des charges contrôlé chaque année par un organisme indépendant : c'est une <b>certification</b> qui rassure les adhérents. La fiche jointe à chaque panier assure la <b>traçabilité</b> des légumes. Enfin, le <b>questionnaire de satisfaction</b> permet de mesurer la qualité perçue et d'identifier les axes d'amélioration, dans une logique d'<b>amélioration continue</b>.</p>
<p>L'enquête montre une satisfaction élevée (87 %), mais 31 % des adhérents jugent l'offre d'hiver trop limitée, ce qui explique une partie des 34 non-renouvellements. L'association pourrait <b>diversifier ses cultures d'hiver</b>, par exemple en développant des cultures sous serre, ou compléter ses paniers par des produits d'autres producteurs locaux, comme des œufs ou du pain, afin d'améliorer la fidélisation.</p>`,
  bar:[["Notion : qualité, démarche qualité / amélioration continue",0.5,["qualite","amelioration continue","demarche qualite"]],
   ["Éléments identifiés : certification agriculture biologique, contrôle, traçabilité",0.5,["biologique","certif","tracabilite"]],
   ["Mesure de la satisfaction : questionnaire, 87 % de satisfaits, 31 % insatisfaits de l'offre d'hiver",0.5,["87","31","questionnaire","satisfaction"]],
   ["Amélioration proposée et justifiée : diversification des cultures d'hiver, fidélisation",0.5,["diversif","hiver","serre","fidelis"]]]},
 {id:"m8",n:"3.2",pts:1.5,h:"Identifiez les cibles, les messages et les moyens de la communication envisagée par la directrice.",
  corr:`<p>La communication envisagée vise plusieurs <b>cibles</b> : les habitants du territoire, susceptibles de devenir adhérents, et les <b>entreprises</b> du parc d'activités, pour qu'elles proposent des paniers à leurs salariés.</p>
<p>Les <b>messages</b> mettent en avant la <b>mission sociale</b> de l'association, à travers les portraits de salariés qui ont retrouvé un emploi, et la <b>qualité</b> de ses produits locaux et biologiques. Acheter un panier, c'est ainsi à la fois bien manger et soutenir l'insertion.</p>
<p>Les <b>moyens</b> combinent une communication <b>numérique</b> (publications régulières sur le réseau social), une communication <b>événementielle</b> (portes ouvertes) et une démarche commerciale directe auprès des entreprises. Cette communication devrait permettre d'atteindre l'objectif de 500 adhérents en 2027.</p>`,
  bar:[["Cibles : habitants / futurs adhérents et entreprises du parc d'activités",0.5,["cible","habitants","entreprises","adherents"]],
   ["Messages : mission sociale (portraits) et qualité des produits locaux et biologiques",0.5,["message","mission sociale","portrait","qualite","local"]],
   ["Moyens : réseau social, portes ouvertes, démarche auprès des entreprises",0.5,["reseau social","portes ouvertes","numerique","evenement"]]]},
 {id:"m9",n:"3.3",pts:2.5,h:"En une quinzaine de lignes, à partir de vos connaissances et en vous appuyant sur des exemples d'organisations parmi lesquelles Les Jardins de la Vallée, montrez qu'une organisation de l'économie sociale et solidaire peut être performante, puis présentez les limites de cette performance.",
  corr:`<p>La <b>performance</b> d'une organisation est sa capacité à atteindre ses objectifs de manière efficace et efficiente. Pour une organisation de l'<b>économie sociale et solidaire</b>, dont la finalité n'est pas le profit, la performance est d'abord <b>sociale</b>, mais elle doit aussi être <b>économique</b> pour assurer sa pérennité.</p>
<p>Une organisation de l'ESS peut être très performante sur le plan <b>social</b>. Les Jardins de la Vallée affichent un taux de sorties dynamiques de près de 71 %, supérieur à l'objectif de 60 % fixé par l'État : l'association atteint pleinement sa mission. De nombreuses structures de l'ESS, comme les Restos du cœur ou les entreprises adaptées, rendent ainsi des services que ni le marché ni l'État n'assurent seuls. Cette performance repose aussi sur la <b>qualité</b> (certification biologique, 87 % de satisfaits) et sur la <b>mobilisation des personnes</b> grâce à un management participatif et au bénévolat.</p>
<p>Cette performance connaît cependant des <b>limites</b>. Sur le plan <b>économique</b>, l'association ne couvre que 34 % de ses ressources par ses ventes et ses dons : elle dépend des financements publics, comme le montre la baisse annoncée de la subvention départementale. Sa performance <b>organisationnelle</b> est aussi fragile, car elle repose sur l'engagement de bénévoles qui peuvent se désengager. Une organisation de l'ESS doit donc concilier mission sociale et équilibre financier, en développant ses ressources propres.</p>`,
  bar:[["Définitions : performance (efficacité, efficience), économie sociale et solidaire",0.5,["performance","efficac","economie sociale"]],
   ["Performance sociale expliquée et illustrée (71 % de sorties dynamiques, autre organisation de l'ESS)",0.5,["71","sociale","restos","mission"]],
   ["Autres sources de performance : qualité, mobilisation des personnes, management participatif",0.5,["qualite","benevol","participatif","motiv"]],
   ["Limites expliquées : dépendance financière (34 %, subvention), engagement des bénévoles fragile",0.5,["34 %","dependance","subvention","limite","fragile"]],
   ["Conclusion : concilier mission sociale et équilibre financier",0.5,["concilier","equilibre","donc","ainsi"]]],
  niv:NIVM,part:PARTM}
 ]}
]}]
});

/* =====================================================================
   MSGN — Sujet 4 : une PME industrielle
   ===================================================================== */
BACS.push({
id:"msgn-4", e:"msgn", epreuve:"Management, sciences de gestion et numérique", duree:240,
titre:"Sujet 4 — Menuiseries Ardouin, une PME industrielle en transformation",
resume:"Étude de gestion d'une PME industrielle : lean management et qualité, coût complet avec tableau de répartition, délégation et télétravail.",
consignes:CONSM("l'entreprise Menuiseries Ardouin")+`<p class="hint">Problématique : comment Menuiseries Ardouin peut-elle améliorer sa compétitivité face à une concurrence accrue, sans dégrader les conditions de travail de ses salariés ?</p>`,
parties:[{titre:"Étude de gestion", pts:18,
 intro:`<div class="annexe"><h4>Présentation de l'entreprise</h4><p>Menuiseries Ardouin est une société par actions simplifiée familiale créée en 1987 à Cholet. Elle fabrique des fenêtres et des portes-fenêtres en bois et en aluminium, sur mesure, pour des artisans poseurs et des constructeurs de maisons individuelles du Grand Ouest. L'entreprise emploie 62 salariés (50 en atelier, 12 dans les services administratifs, commerciaux et au bureau d'études) et a réalisé en 2025 un chiffre d'affaires de 2,7 millions d'euros. Sa dirigeante, Anne Ardouin, petite-fille du fondateur, doit faire face à l'arrivée de concurrents qui proposent des fenêtres fabriquées à l'étranger, moins chères.</p></div>`,
 dossiers:[
 {titre:"Dossier 1 — Produire mieux grâce au lean management (6 points)",
 docs:[
 {ti:"Annexe 1 — La démarche lean engagée en 2025",b:`<p>Chaque fenêtre est fabriquée à la commande, selon les dimensions fournies par le client. En 2025, l'entreprise a engagé une démarche de <b>lean management</b> avec l'aide d'un consultant : réorganisation de l'atelier selon la méthode des 5S (débarrasser, ranger, nettoyer, standardiser, maintenir), approvisionnement des postes par cartes kanban, réunion quotidienne de dix minutes devant un tableau d'indicateurs et boîte à idées : 46 suggestions des opérateurs ont été mises en œuvre.</p>`},
 {ti:"Annexe 2 — Les indicateurs de l'atelier",
  table:{h:["Indicateur","2024","2025"],r:[["Délai moyen de livraison","6 semaines","4 semaines"],["Nombre de fenêtres produites (effectif d'atelier constant)","2 600","3 000"],["Taux de non-conformité (fenêtres retouchées)","4,8 %","2,1 %"],["Arrêts de travail pour troubles musculosquelettiques","5","8"]]},
  b:`<p>Lors d'une réunion du CSE, des représentants du personnel ont signalé « une accélération des cadences » et le sentiment, chez certains opérateurs, d'être « surveillés en permanence par les indicateurs ».</p>`}],
 qs:[
 {id:"m1",n:"1.1",pts:1.5,h:"Identifiez le mode de production de Menuiseries Ardouin et justifiez-le.",
  corr:`<p>Menuiseries Ardouin produit <b>à la commande</b>, selon une logique de <b>flux tirés</b> : la fabrication d'une fenêtre ne démarre qu'à la réception de la commande du client, avec ses dimensions. Il s'agit d'une production <b>sur mesure</b>, en petites séries, voire à l'unité.</p>
<p>Ce mode de production est justifié par la nature de la demande : chaque chantier exige des dimensions particulières, qu'il serait impossible de produire à l'avance. Il permet aussi de <b>limiter les stocks</b> de produits finis et le risque d'invendus. Il exige en revanche une organisation réactive pour respecter les délais.</p>`,
  bar:[["Identification : production à la commande, flux tirés, sur mesure",0.5,["a la commande","flux tire","sur mesure"]],
   ["Justification par la demande : dimensions propres à chaque chantier",0.5,["dimension","chantier","client"]],
   ["Intérêts et contrainte : stocks réduits, pas d'invendus, besoin de réactivité",0.5,["stock","invendu","reactiv","delai"]]]},
 {id:"m2",n:"1.2",pts:2,h:"Calculez le taux d'évolution du délai moyen de livraison et du nombre de fenêtres produites entre 2024 et 2025, puis appréciez les effets de la démarche lean sur la performance de l'atelier.",
  corr:`<p><span class="formula">Taux d'évolution = (valeur d'arrivée − valeur de départ) ÷ valeur de départ × 100</span></p>
<p><span class="formula">Délai : (4 − 6) ÷ 6 × 100 ≈ −33,33 % ; production : (3 000 − 2 600) ÷ 2 600 × 100 ≈ +15,38 %</span></p>
<p>Le délai de livraison a diminué d'un tiers et la production a augmenté de plus de 15 % avec le même effectif : la <b>productivité</b> de l'atelier progresse. Le taux de non-conformité a été divisé par plus de deux, passant de 4,8 % à 2,1 %, soit une baisse de 2,7 points : la <b>qualité</b> s'améliore, ce qui réduit les coûts de retouche.</p>
<p>Ces résultats s'expliquent par les outils du lean : les 5S réduisent les recherches et les déplacements inutiles, le kanban évite les ruptures d'approvisionnement, et la boîte à idées associe les opérateurs à l'<b>amélioration continue</b>. La démarche renforce ainsi la <b>compétitivité</b> de l'entreprise face à des concurrents moins chers, notamment par la réduction des délais.</p>`,
  bar:[["Formule générale du taux d'évolution (absence : −0,5 point)",0.5,["valeur d'arrivee","valeur de depart","va - vd","valeur finale"]],
   ["Résultats : délai −33,33 % et production +15,38 %",0.5,["33,33","33,3","15,38","15,4"]],
   ["Analyse : productivité et qualité (4,8 % → 2,1 %, −2,7 points)",0.5,["productivite","qualite","2,7","2,1"]],
   ["Explication par les outils lean (5S, kanban, amélioration continue) et compétitivité",0.5,["5s","kanban","amelioration continue","competitiv"]]]},
 {id:"m3",n:"1.3",pts:2.5,h:"Montrez que la démarche lean présente aussi des limites pour les salariés, en la comparant à l'organisation scientifique du travail, puis proposez une action pour y remédier.",
  corr:`<p>Le <b>lean management</b> vise à éliminer tous les gaspillages pour produire plus vite, avec une meilleure qualité et à moindre coût. Il se distingue de l'<b>organisation scientifique du travail</b> de Taylor, qui séparait strictement la conception et l'exécution, car il associe les opérateurs à l'amélioration continue, comme le montrent les 46 suggestions mises en œuvre.</p>
<p>Il présente toutefois des points communs avec le <b>taylorisme</b> : la standardisation des postes et la recherche permanente de productivité peuvent conduire à une <b>intensification du travail</b>. Les représentants du personnel signalent une accélération des cadences, et les arrêts pour troubles musculosquelettiques sont passés de 5 à 8. Le suivi permanent des indicateurs crée aussi un sentiment de <b>contrôle</b> et une pression qui peuvent dégrader la <b>qualité de vie au travail</b>, la motivation, et à terme la performance, par l'absentéisme.</p>
<p>L'entreprise pourrait instaurer une <b>rotation des postes</b> pour limiter les gestes répétitifs, étudier l'ergonomie des postes avec la médecine du travail et associer le CSE au choix des indicateurs, afin que ceux-ci servent à améliorer l'organisation plutôt qu'à surveiller les salariés.</p>`,
  bar:[["Notions : lean management (élimination des gaspillages) et organisation scientifique du travail",0.5,["lean","gaspillage","taylor","organisation scientifique"]],
   ["Différence : participation des opérateurs à l'amélioration continue",0.5,["participation","suggestion","46","boite a idees"]],
   ["Limites expliquées : intensification, TMS (5 → 8), pression des indicateurs, qualité de vie au travail",1,["intensif","cadence","troubles musculo","tms","pression","qualite de vie"]],
   ["Action proposée et justifiée : rotation des postes, ergonomie, association du CSE",0.5,["rotation","ergonom","cse"]]]}
 ]},
 {titre:"Dossier 2 — Calculer le coût complet d'une fenêtre (7 points)",
 docs:[
 {ti:"Annexe 3 — Tableau de répartition des charges indirectes (extrait, année 2025)",
  table:{h:["","Approvisionnement","Usinage","Assemblage","Distribution"],r:[["Total après répartition secondaire","36 000 €","216 000 €","168 000 €","54 000 €"],["Nature de l'unité d'œuvre","kg de bois acheté","heure-machine","heure de main-d'œuvre directe","100 € de chiffre d'affaires"],["Nombre d'unités d'œuvre","120 000","9 000","7 000","27 000"],["Coût de l'unité d'œuvre","?","?","?","?"]]}},
 {ti:"Annexe 4 — Données relatives à la fenêtre Oxalis (par fenêtre)",
  table:{h:["Élément","Donnée"],r:[["Bois acheté et consommé","18 kg à 6 € le kg"],["Vitrage et quincaillerie","142 €"],["Usinage","0,75 heure-machine"],["Main-d'œuvre directe d'assemblage","1,5 heure à 30 € de l'heure (charges sociales comprises)"],["Prix de vente hors taxes","450 €"],["Quantité vendue en 2025","3 000 fenêtres"]]},
  b:`<p>Un concurrent propose une fenêtre comparable, fabriquée à l'étranger, au prix de 430 € hors taxes. Les commerciaux demandent un alignement du prix.</p>`}],
 qs:[
 {id:"m4",n:"2.1",pts:1.5,h:"Calculez le coût de l'unité d'œuvre de chaque centre d'analyse.",
  corr:`<p><span class="formula">Coût de l'unité d'œuvre = total du centre après répartition secondaire ÷ nombre d'unités d'œuvre</span></p>
<p><span class="formula">Approvisionnement : 36 000 ÷ 120 000 = 0,30 € par kg ; usinage : 216 000 ÷ 9 000 = 24 € par heure-machine ; assemblage : 168 000 ÷ 7 000 = 24 € par heure de MOD ; distribution : 54 000 ÷ 27 000 = 2 € pour 100 € de chiffre d'affaires</span></p>`,
  bar:[["Formule générale (absence : −0,5 point)",0.5,["÷ nombre d'unites","/ nombre d'unites","total du centre","total / nombre","total ÷ nombre"]],
   ["Approvisionnement 0,30 € et usinage 24 €",0.5,["0,30","0,3 ","24 €","24€"]],
   ["Assemblage 24 € et distribution 2 € pour 100 € de CA",0.5,["2 €","2€","2 euros"]]]},
 {id:"m5",n:"2.2",pts:3,h:"Calculez le coût de revient unitaire de la fenêtre Oxalis, en présentant le coût d'achat du bois, le coût de production et le coût de distribution.",
  corr:`<p><span class="formula">Coût de revient = coût de production + coût de distribution</span></p>
<p><b>Coût d'achat du bois</b> : prix d'achat 18 × 6 = 108 € + charges indirectes d'approvisionnement 18 × 0,30 = 5,40 €, soit <b>113,40 €</b>.</p>
<p><b>Coût de production</b> : coût d'achat du bois 113,40 € + vitrage et quincaillerie 142 € + main-d'œuvre directe 1,5 × 30 = 45 € + centre usinage 0,75 × 24 = 18 € + centre assemblage 1,5 × 24 = 36 €, soit <b>354,40 €</b>.</p>
<p><b>Coût de distribution</b> : 450 ÷ 100 × 2 = <b>9 €</b>.</p>
<p><span class="formula">Coût de revient unitaire = 354,40 + 9 = 363,40 €</span></p>
<p>La fabrication et la vente d'une fenêtre Oxalis coûtent donc 363,40 € à l'entreprise. Le coût de production en représente l'essentiel, et les matières (bois, vitrage, quincaillerie) près de 70 %.</p>`,
  bar:[["Formule générale du coût de revient (absence : −0,5 point)",0.5,["cout de production +","cout de production + cout de distribution"]],
   ["Coût d'achat du bois : 108 + 5,40 = 113,40 €",0.5,["113,40","113,4"]],
   ["Coût de production : 354,40 € (MOD 45 €, usinage 18 €, assemblage 36 €)",1,["354,40","354,4"]],
   ["Coût de distribution 9 € et coût de revient 363,40 €",1,["363,40","363,4"]]],
  part:"Chaque étape juste est valorisée même si un résultat intermédiaire est faux (pas de double sanction). Le tableau de calcul du coût complet est accepté à la place de la rédaction."},
 {id:"m6",n:"2.3",pts:2.5,h:"Calculez le résultat unitaire, le résultat global et le taux de marge de la fenêtre Oxalis. Calculez ensuite le résultat unitaire si l'entreprise s'aligne sur le prix du concurrent, puis donnez votre avis argumenté sur cet alignement.",
  corr:`<p><span class="formula">Résultat unitaire = prix de vente − coût de revient = 450 − 363,40 = 86,60 €</span></p>
<p><span class="formula">Résultat global = résultat unitaire × quantité vendue = 86,60 × 3 000 = 259 800 €</span></p>
<p><span class="formula">Taux de marge = résultat unitaire ÷ coût de revient × 100 = 86,60 ÷ 363,40 × 100 ≈ 23,83 %</span></p>
<p>Avec un prix de 430 €, le coût de distribution devient 430 ÷ 100 × 2 = 8,60 €, et le coût de revient 354,40 + 8,60 = 363 €. <span class="formula">Résultat unitaire = 430 − 363 = 67 €, soit un taux de marge d'environ 18,46 %.</span></p>
<p>La fenêtre Oxalis reste <b>rentable</b> même en cas d'alignement : le résultat unitaire baisserait de 19,60 €, soit 58 800 € sur 3 000 fenêtres, mais resterait positif. L'alignement permettrait de préserver les volumes face à la concurrence. Toutefois, l'entreprise peut aussi miser sur une stratégie de <b>différenciation</b> : fabrication locale et sur mesure, délai réduit à 4 semaines, qualité améliorée. Ces avantages peuvent justifier un prix plus élevé auprès des artisans. Un alignement partiel, ou une remise réservée aux gros clients, serait un compromis prudent.</p>`,
  bar:[["Résultat unitaire 86,60 € et résultat global 259 800 €",0.5,["86,60","86,6","259 800"]],
   ["Taux de marge avec formule : environ 23,83 %",0.5,["23,83","23,8"]],
   ["Résultat en cas d'alignement : coût de revient 363 €, résultat 67 € (≈ 18,46 %)",0.5,["67 €","67€","18,46","18,5","363 €"]],
   ["Avis argumenté : rentabilité maintenue, mais différenciation possible (local, délai, qualité)",1,["rentable","differenci","delai","qualite","local"]]]}
 ]},
 {titre:"Dossier 3 — Faire évoluer l'organisation du travail (5 points)",
 docs:[
 {ti:"Annexe 5 — Télétravail et délégation",b:`<p>Depuis 2025, les salariés du bureau d'études et de l'administration des ventes peuvent télétravailler deux jours par semaine, selon un accord signé avec le CSE. Un sondage interne indique que 90 % d'entre eux sont satisfaits ; le temps de trajet économisé atteint en moyenne 50 minutes par jour. Les chefs d'atelier, en revanche, se plaignent de ne plus pouvoir obtenir rapidement une réponse du bureau d'études en cas de problème sur une cote.</p>
<p>Anne Ardouin souhaite par ailleurs déléguer au chef d'atelier la planification de la production et la gestion des congés des opérateurs, qu'elle assurait elle-même. « Je passe mes journées à gérer des détails, et je n'ai plus le temps de rencontrer nos clients ni de réfléchir à la stratégie », explique-t-elle.</p>`}],
 qs:[
 {id:"m7",n:"3.1",pts:2,h:"Présentez les avantages et les limites du télétravail pour les salariés et pour l'entreprise.",
  corr:`<p>Le <b>télétravail</b> est une forme d'organisation du travail dans laquelle le salarié exerce son activité hors des locaux de l'entreprise, grâce aux outils numériques.</p>
<p>Pour les <b>salariés</b>, il réduit le temps de trajet, ici de 50 minutes par jour en moyenne, et améliore l'<b>équilibre entre vie professionnelle et vie personnelle</b>, d'où un taux de satisfaction de 90 %. Pour l'<b>entreprise</b>, il améliore la <b>qualité de vie au travail</b> et l'<b>attractivité</b>, ce qui facilite le recrutement de profils qualifiés, comme les dessinateurs du bureau d'études, et il peut accroître la concentration sur les tâches complexes.</p>
<p>Il présente cependant des <b>limites</b>. La <b>coordination</b> entre services devient plus difficile : les chefs d'atelier n'obtiennent plus rapidement de réponse en cas de problème, ce qui peut retarder la production. Le télétravail peut aussi réduire les échanges informels, isoler certains salariés et créer un sentiment d'inégalité avec les opérateurs d'atelier, qui ne peuvent pas en bénéficier. L'entreprise pourrait organiser une permanence du bureau d'études et des outils de messagerie instantanée.</p>`,
  bar:[["Notion : télétravail défini",0.5,["teletravail","hors des locaux","distance"]],
   ["Avantages pour les salariés : trajets (50 minutes), équilibre de vie, satisfaction de 90 %",0.5,["50 minutes","trajet","equilibre","90 %"]],
   ["Avantages pour l'entreprise : qualité de vie au travail, attractivité, recrutement",0.5,["attractiv","recrut","qualite de vie"]],
   ["Limites : coordination avec l'atelier, isolement, inégalité avec les opérateurs, solution",0.5,["coordination","isol","inegal","atelier","permanence"]]]},
 {id:"m8",n:"3.2",pts:3,h:"En une quinzaine de lignes, à partir de vos connaissances et en vous appuyant sur des exemples d'organisations parmi lesquelles Menuiseries Ardouin, montrez que la délégation peut améliorer la performance d'une organisation, puis présentez ses limites.",
  corr:`<p>La <b>délégation</b> consiste, pour un responsable, à confier à un subordonné une partie de ses tâches et de son pouvoir de décision, tout en restant responsable des résultats. La <b>performance</b> est la capacité d'une organisation à atteindre ses objectifs de manière efficace et efficiente.</p>
<p>La délégation peut d'abord améliorer la <b>performance managériale</b> : libérée des tâches opérationnelles, la dirigeante peut se consacrer aux <b>décisions stratégiques</b>, comme la relation avec les clients ou la réponse à la concurrence étrangère, ce qu'Anne Ardouin n'a plus le temps de faire. Elle rapproche aussi la décision du terrain : le chef d'atelier connaît mieux les contraintes de production et peut planifier plus vite et plus finement.</p>
<p>La délégation améliore ensuite la <b>performance sociale</b> : en confiant des responsabilités, elle reconnaît les compétences des salariés et renforce leur <b>motivation</b> et leur autonomie, comme l'ont montré de nombreuses entreprises qui ont réduit leurs niveaux hiérarchiques, à l'image de l'entreprise FAVI, célèbre pour avoir confié l'organisation de la production à des équipes autonomes.</p>
<p>La délégation présente cependant des <b>limites</b>. Elle suppose que le délégataire dispose des <b>compétences</b> et des moyens nécessaires : le chef d'atelier devra être formé à la planification et à la gestion des congés. Elle exige aussi un <b>contrôle</b> des résultats et une coordination, sinon les décisions risquent de manquer de cohérence. Enfin, certains dirigeants ont du mal à « lâcher prise ». La délégation est donc un levier de performance, à condition d'être préparée et accompagnée.</p>`,
  bar:[["Définitions : délégation et performance",0.5,["delegation","performance"]],
   ["Apport 1 expliqué : dirigeante recentrée sur la stratégie, décision proche du terrain",0.5,["strateg","terrain","clients","rapidite","plus vite"]],
   ["Apport 2 expliqué : motivation, reconnaissance, autonomie des salariés",0.5,["motiv","reconnaiss","autonomie","competences"]],
   ["Exemples : Menuiseries Ardouin et une autre organisation",0.5,["ardouin","favi","exemple","entreprise"]],
   ["Limites : compétences et formation du délégataire, contrôle, coordination",0.5,["formation","controle","coordination","limite","lacher prise"]],
   ["Conclusion : levier de performance s'il est préparé et accompagné",0.5,["donc","ainsi","condition","en conclusion"]]],
  niv:NIVM,part:PARTM}
 ]}
]}]
});

/* =====================================================================
   MSGN — Sujet 5 : une plateforme numérique
   ===================================================================== */
BACS.push({
id:"msgn-5", e:"msgn", epreuve:"Management, sciences de gestion et numérique", duree:240,
titre:"Sujet 5 — Partâge, la plateforme de location entre particuliers",
resume:"Étude de gestion d'une jeune entreprise du numérique : économie collaborative et modèle de plateforme, algorithmes, IA et RGPD, financement par levée de fonds et greenwashing.",
consignes:CONSM("l'entreprise Partâge")+`<p class="hint">Problématique : comment Partâge peut-elle financer sa croissance tout en conservant la confiance de ses utilisateurs ?</p>`,
parties:[{titre:"Étude de gestion", pts:18,
 intro:`<div class="annexe"><h4>Présentation de l'entreprise</h4><p>Partâge est une société par actions simplifiée créée en 2022 à Nantes par deux anciennes étudiantes en école de commerce. Elle exploite une application qui permet à des particuliers de louer, pour quelques heures ou quelques jours, des objets dont ils se servent rarement : perceuses, tentes, appareils à raclette, poussettes, vélos cargo. Le propriétaire fixe le prix de location ; Partâge prélève une commission de 15 % sur chaque transaction et propose une assurance en cas de casse. L'entreprise compte 18 salariés et 210 000 utilisateurs inscrits. Elle n'est pas encore bénéficiaire.</p></div>`,
 dossiers:[
 {titre:"Dossier 1 — Un modèle d'économie collaborative (6 points)",
 docs:[
 {ti:"Annexe 1 — L'activité de la plateforme",
  table:{h:["Indicateur","2025","2026 (prévision)"],r:[["Montant total des locations réglées sur la plateforme","1 840 000 €","2 530 000 €"],["Taux de commission de Partâge","15 %","15 %"],["Charges d'exploitation de Partâge","540 000 €","610 000 €"]]}},
 {ti:"Annexe 2 — Ce que disent les utilisateurs et les commerçants",b:`<p>« Je loue ma perceuse une dizaine de fois par mois : elle m'a déjà rapporté trois fois son prix. » (Julien, propriétaire)</p>
<p>« Pour un week-end en camping, louer une tente m'a coûté 18 € au lieu d'en acheter une à 150 €. » (Amina, locataire)</p>
<p>« Les loueurs professionnels de matériel paient des impôts, une assurance professionnelle et des salariés. Certains particuliers louent plus de cinquante objets sur la plateforme : c'est une concurrence déloyale. » (un représentant des loueurs professionnels)</p>`}],
 qs:[
 {id:"m1",n:"1.1",pts:1.5,h:"Caractérisez le modèle économique de Partâge.",
  corr:`<p>Partâge est une <b>plateforme numérique</b> qui relève de l'<b>économie collaborative</b> : elle met en relation des particuliers qui possèdent des objets peu utilisés et d'autres particuliers qui en ont un besoin ponctuel. Elle privilégie l'<b>usage</b> à la <b>propriété</b>.</p>
<p>Il s'agit d'une <b>plateforme biface</b> : elle s'adresse à deux catégories d'utilisateurs, les propriétaires et les locataires, et sa valeur augmente avec le nombre d'utilisateurs de chaque côté (<b>effets de réseau</b>). Son <b>modèle de revenus</b> repose sur une <b>commission</b> de 15 % prélevée sur chaque transaction, complétée par la vente d'une assurance : Partâge ne possède pas les objets loués.</p>`,
  bar:[["Plateforme numérique d'économie collaborative, usage plutôt que propriété",0.5,["economie collaborative","plateforme","usage"]],
   ["Plateforme biface et effets de réseau",0.5,["biface","deux faces","effet de reseau","effets de reseau"]],
   ["Modèle de revenus : commission de 15 % et assurance, sans posséder les objets",0.5,["commission","15 %","assurance"]]]},
 {id:"m2",n:"1.2",pts:2,h:"Calculez le chiffre d'affaires de Partâge en 2025 et en 2026, son taux d'évolution et son résultat prévisionnel en 2026. Commentez.",
  corr:`<p><span class="formula">Chiffre d'affaires = montant des locations × taux de commission</span></p>
<p><span class="formula">2025 : 1 840 000 × 0,15 = 276 000 € ; 2026 : 2 530 000 × 0,15 = 379 500 €</span></p>
<p><span class="formula">Taux d'évolution = (379 500 − 276 000) ÷ 276 000 × 100 = 37,5 %</span></p>
<p><span class="formula">Résultat 2026 = chiffre d'affaires − charges = 379 500 − 610 000 = −230 500 €</span></p>
<p>Le chiffre d'affaires de Partâge progresse fortement, de <b>37,5 %</b>, ce qui traduit le succès de la plateforme. L'entreprise reste pourtant <b>déficitaire</b> : la perte prévue en 2026 atteint 230 500 €, même si elle diminue par rapport à 2025 (276 000 − 540 000 = −264 000 €). C'est la situation de nombreuses jeunes plateformes : elles investissent d'abord dans le développement de l'application et l'acquisition d'utilisateurs, et ne deviennent rentables qu'après avoir atteint une taille suffisante. Partâge doit donc trouver des financements pour poursuivre sa croissance.</p>`,
  bar:[["Formule générale (absence : −0,5 point)",0.5,["× taux de commission","x taux de commission","× 0,15","x 0,15","montant des locations ×"]],
   ["Chiffre d'affaires : 276 000 € et 379 500 €",0.5,["276 000","379 500"]],
   ["Taux d'évolution 37,5 % et résultat 2026 de −230 500 €",0.5,["37,5","230 500"]],
   ["Commentaire : forte croissance mais pertes, logique des jeunes plateformes, besoin de financement",0.5,["deficitaire","perte","financement","taille"]]]},
 {id:"m3",n:"1.3",pts:2.5,h:"Montrez que Partâge transforme les modes de consommation, puis présentez les limites et les controverses liées à ce modèle.",
  corr:`<p>Partâge transforme les modes de consommation en favorisant l'<b>usage</b> plutôt que la <b>propriété</b>. Plutôt que d'acheter un objet utilisé quelques fois par an, le consommateur le loue lorsqu'il en a besoin : Amina a loué une tente 18 € au lieu d'en acheter une à 150 €. Les propriétaires, eux, tirent un <b>revenu</b> de biens qui dormaient dans leurs placards. Ce modèle répond à la recherche de <b>pouvoir d'achat</b> et à une préoccupation <b>environnementale</b> : partager un objet évite d'en produire d'autres.</p>
<p>Ce modèle soulève cependant des <b>controverses</b>. Les loueurs professionnels dénoncent une <b>concurrence déloyale</b> : certains particuliers louent plus de cinquante objets et exercent en réalité une activité commerciale sans en supporter les charges (impôts, assurance professionnelle, salariés). Se pose aussi la question de la <b>fiscalité</b> des revenus tirés de la plateforme : les plateformes doivent d'ailleurs transmettre à l'administration fiscale les revenus de leurs utilisateurs. Enfin, la plateforme dépend de la <b>confiance</b> entre inconnus : une casse ou une fraude peut nuire à sa réputation.</p>`,
  bar:[["Transformation : usage plutôt que propriété, exemple de la tente (18 € au lieu de 150 €)",1,["usage","propriete","18 €","150"]],
   ["Avantages : revenu des propriétaires, pouvoir d'achat, dimension environnementale",0.5,["revenu","pouvoir d'achat","environnement"]],
   ["Controverse : concurrence déloyale des particuliers-professionnels (plus de 50 objets)",0.5,["concurrence deloyale","cinquante","50 objets","professionnel"]],
   ["Autres limites : fiscalité des revenus, confiance et réputation",0.5,["fiscal","impot","confiance","reputation"]]]}
 ]},
 {titre:"Dossier 2 — Données, algorithmes et intelligence artificielle (5 points)",
 docs:[
 {ti:"Annexe 3 — Le fonctionnement de l'application",b:`<p>Un algorithme classe les annonces affichées à chaque utilisateur selon la distance, les notes reçues, le taux de réponse du propriétaire et l'historique de recherche. Chaque utilisateur reçoit un « score de confiance » calculé automatiquement ; en dessous d'un certain seuil, son compte est suspendu sans intervention humaine. Plusieurs utilisateurs se sont plaints de suspensions qu'ils ne comprenaient pas.</p>
<p>Depuis 2026, un assistant conversationnel fondé sur l'intelligence artificielle répond aux questions des utilisateurs à toute heure et traite 70 % des demandes sans intervention d'un salarié. L'application collecte la géolocalisation des utilisateurs en continu, même lorsqu'elle n'est pas ouverte, « pour améliorer les recommandations ».</p>`},
 {ti:"Annexe 4 — Ce que prévoit le RGPD (extraits reformulés)",b:`<p>Les données à caractère personnel doivent être collectées pour des finalités déterminées, explicites et légitimes, et être adéquates, pertinentes et limitées à ce qui est nécessaire (<b>minimisation</b>). La personne concernée a le droit de ne pas faire l'objet d'une décision fondée exclusivement sur un traitement automatisé produisant des effets juridiques la concernant ou l'affectant de manière significative (article 22) ; elle peut notamment obtenir une intervention humaine et contester la décision.</p>`,src:"Source : règlement (UE) 2016/679, articles 5 et 22."}],
 qs:[
 {id:"m4",n:"2.1",pts:2,h:"Expliquez le rôle des algorithmes dans le fonctionnement de Partâge, puis montrez que le système de suspension automatique pose problème au regard du RGPD.",
  corr:`<p>Un <b>algorithme</b> est une suite d'instructions qui permet de traiter des données pour obtenir un résultat. Chez Partâge, les algorithmes <b>classent les annonces</b> selon la distance, les notes et l'historique de l'utilisateur, afin de lui proposer les objets les plus pertinents : ils améliorent l'expérience et augmentent les chances de location. Ils calculent aussi un <b>score de confiance</b> qui doit protéger la communauté contre les fraudes.</p>
<p>La suspension automatique des comptes pose cependant problème. Selon l'article 22 du <b>RGPD</b>, une personne a le droit de ne pas faire l'objet d'une <b>décision fondée exclusivement sur un traitement automatisé</b> qui l'affecte de manière significative. Or la suspension d'un compte, qui prive un propriétaire de ses revenus, est prise <b>sans intervention humaine</b>, et les utilisateurs ne comprennent pas les raisons de leur suspension : ce manque de <b>transparence</b> nuit à la confiance. Partâge devrait prévoir une vérification humaine avant toute suspension, expliquer les critères du score et permettre aux utilisateurs de contester la décision.</p>`,
  bar:[["Notion : algorithme, rôle dans le classement des annonces et le score de confiance",0.5,["algorithme","classe","score"]],
   ["Règle : article 22 du RGPD, décision exclusivement automatisée",0.5,["article 22","automatis","rgpd"]],
   ["Application : suspension sans intervention humaine, manque de transparence, perte de confiance",0.5,["intervention humaine","transparen","confiance","comprennent"]],
   ["Solution : vérification humaine, explication des critères, droit de contestation",0.5,["verification humaine","contest","expliquer","critere"]]]},
 {id:"m5",n:"2.2",pts:1.5,h:"Présentez les apports et les limites de l'assistant conversationnel fondé sur l'intelligence artificielle.",
  corr:`<p>L'<b>intelligence artificielle</b> permet à un système informatique de réaliser des tâches qui nécessitaient jusque-là l'intelligence humaine, comme comprendre une question et y répondre. L'assistant de Partâge répond aux utilisateurs <b>à toute heure</b> et traite 70 % des demandes sans salarié : il améliore la <b>réactivité</b> du service et réduit les <b>coûts</b> de la relation client, ce qui est précieux pour une entreprise déficitaire.</p>
<p>Il présente toutefois des <b>limites</b> : il peut donner des réponses erronées ou inadaptées aux situations complexes, comme un litige sur un objet cassé, et certains utilisateurs regrettent l'absence d'interlocuteur humain. Il soulève aussi des questions de protection des données échangées. Partâge doit donc permettre de joindre facilement un conseiller pour les demandes complexes.</p>`,
  bar:[["Notion : intelligence artificielle définie",0.5,["intelligence artificielle","ia"]],
   ["Apports : disponibilité, 70 % des demandes traitées, réactivité, réduction des coûts",0.5,["70 %","toute heure","reactiv","cout"]],
   ["Limites : erreurs, situations complexes, absence d'humain, données ; solution",0.5,["erreur","complexe","humain","conseiller","donnees"]]]},
 {id:"m6",n:"2.3",pts:1.5,h:"Montrez que la collecte de la géolocalisation ne respecte pas le principe de minimisation des données et proposez une mise en conformité.",
  corr:`<p>Selon le RGPD, les données collectées doivent être <b>limitées à ce qui est nécessaire</b> au regard de la finalité poursuivie : c'est le principe de <b>minimisation</b>. Or Partâge collecte la géolocalisation des utilisateurs <b>en continu</b>, même lorsque l'application n'est pas ouverte. Pour afficher les objets proches, une localisation au moment de la recherche suffit : la collecte permanente est excessive et porte atteinte à la vie privée, car elle révèle les déplacements des utilisateurs.</p>
<p>Partâge devrait limiter la collecte à l'utilisation de l'application, demander le <b>consentement</b> explicite des utilisateurs, leur permettre de choisir une localisation approximative et fixer une durée de conservation limitée de ces données.</p>`,
  bar:[["Principe de minimisation expliqué",0.5,["minimisation","necessaire","limitee"]],
   ["Application : collecte continue excessive par rapport à la finalité, atteinte à la vie privée",0.5,["continu","excessi","vie privee","deplacement"]],
   ["Mise en conformité : collecte limitée à l'usage, consentement, durée de conservation",0.5,["consentement","duree","limiter","approximative"]]]}
 ]},
 {titre:"Dossier 3 — Financer la croissance de façon responsable (7 points)",
 docs:[
 {ti:"Annexe 5 — Une levée de fonds",b:`<p>Pour financer le développement de l'application et son lancement dans cinq nouvelles villes, Partâge négocie une <b>levée de fonds</b> de 1 200 000 € auprès d'un fonds de capital-risque, en échange de 15 % de son capital. Les deux fondatrices détiennent aujourd'hui la totalité du capital. Le fonds demande un siège au comité stratégique et un objectif de rentabilité dans trois ans. Une banque a refusé de prêter cette somme, l'entreprise n'étant pas encore bénéficiaire.</p>`},
 {ti:"Annexe 6 — Une communication environnementale contestée",b:`<p>Sur sa page d'accueil, Partâge affirme : « Chaque location sauve 10 kg de CO2 » et « Partâge, l'application neutre en carbone ». Une association de consommateurs a demandé à l'entreprise de justifier ces chiffres, qui ne reposent sur aucune étude. En France, la loi Climat et résilience de 2021 encadre strictement l'affirmation selon laquelle un produit ou un service est « neutre en carbone », et une directive européenne de 2024 interdit progressivement les allégations environnementales génériques non démontrées.</p>`}],
 qs:[
 {id:"m7",n:"3.1",pts:2.5,h:"Calculez la valorisation de Partâge retenue par le fonds de capital-risque et la part du capital conservée par les fondatrices. Présentez ensuite les avantages et les inconvénients de ce mode de financement.",
  corr:`<p><span class="formula">Valorisation de l'entreprise = montant investi ÷ part du capital obtenue</span></p>
<p><span class="formula">1 200 000 ÷ 0,15 = 8 000 000 €</span></p>
<p><span class="formula">Part conservée par les fondatrices = 100 % − 15 % = 85 %</span></p>
<p>Le fonds valorise Partâge à <b>8 millions d'euros</b>, ce qui traduit sa confiance dans le potentiel de croissance de la plateforme, malgré ses pertes. Les fondatrices conservent <b>85 %</b> du capital : elles restent majoritaires.</p>
<p>La levée de fonds est un financement par <b>apport en capital</b>, qui constitue une <b>ressource stable</b> (un passif stable) : elle renforce les capitaux propres, ne doit pas être remboursée et n'entraîne pas de charges d'intérêts, ce qui est adapté à une entreprise <b>déficitaire</b> à laquelle les banques refusent de prêter. Le fonds apporte aussi son expertise et son réseau. En revanche, les fondatrices perdent une partie de leur <b>pouvoir de décision</b> : le fonds obtient un siège au comité stratégique et impose un objectif de rentabilité dans trois ans. Elles partageront aussi les bénéfices futurs, et de nouvelles levées réduiraient encore leur part du capital (dilution).</p>`,
  bar:[["Formule générale de la valorisation (absence : −0,5 point)",0.5,["montant investi /","montant investi ÷","÷ part","/ part","÷ 0,15","/ 0,15"]],
   ["Valorisation : 8 000 000 € ; part conservée : 85 %",0.5,["8 000 000","8 millions","85 %"]],
   ["Avantages : capitaux propres (ressource stable), pas de remboursement ni d'intérêts, adapté à une entreprise déficitaire",1,["capitaux propres","ressource stable","passif stable","rembours","interet","deficitaire","banque"]],
   ["Inconvénients : perte de pouvoir de décision, exigence de rentabilité, dilution",0.5,["pouvoir","decision","dilution","rentabilite","siege"]]]},
 {id:"m8",n:"3.2",pts:1.5,h:"Montrez que la communication environnementale de Partâge présente un risque d'écoblanchiment (greenwashing).",
  corr:`<p>L'<b>écoblanchiment</b> (greenwashing) consiste, pour une organisation, à se donner une image responsable sur le plan environnemental par une communication trompeuse ou exagérée, sans que ses pratiques réelles le justifient.</p>
<p>Les affirmations de Partâge présentent ce risque : les « 10 kg de CO2 » sauvés par location ne reposent sur <b>aucune étude</b>, et l'affirmation « neutre en carbone » est une <b>allégation générique</b> difficile à démontrer, puisque l'activité de la plateforme (serveurs, livraisons, déplacements) émet des gaz à effet de serre. Ces allégations sont strictement <b>encadrées par la loi</b> Climat et résilience et par le droit européen.</p>
<p>L'entreprise s'expose à des <b>sanctions</b> et surtout à une perte de <b>crédibilité</b> et de <b>confiance</b> de ses utilisateurs, alors que sa démarche de partage a réellement un intérêt environnemental. Elle devrait faire réaliser une étude d'impact et communiquer des chiffres vérifiés et précis.</p>`,
  bar:[["Notion : écoblanchiment / greenwashing défini",0.5,["greenwashing","ecoblanchiment","trompeu"]],
   ["Application : chiffres sans étude, allégation « neutre en carbone », encadrement légal",0.5,["aucune etude","neutre en carbone","climat et resilience","directive"]],
   ["Conséquences et solution : sanctions, perte de confiance, étude d'impact et chiffres vérifiés",0.5,["sanction","confiance","credibilite","etude d'impact","verifi"]]]},
 {id:"m9",n:"3.3",pts:3,h:"En une quinzaine de lignes, à partir de vos connaissances et en vous appuyant sur des exemples d'organisations parmi lesquelles Partâge, montrez que l'économie collaborative peut contribuer au développement durable, puis présentez ses limites.",
  corr:`<p>L'<b>économie collaborative</b> regroupe les activités fondées sur le partage, l'échange ou la location de biens et de services entre particuliers, le plus souvent par l'intermédiaire de plateformes numériques. Le <b>développement durable</b> vise à répondre aux besoins du présent sans compromettre ceux des générations futures, en conciliant les dimensions économique, sociale et environnementale.</p>
<p>L'économie collaborative peut d'abord contribuer à la dimension <b>environnementale</b> du développement durable. En favorisant l'usage plutôt que la propriété, elle permet d'utiliser plus intensément les objets existants et d'éviter d'en produire de nouveaux : une perceuse partagée entre dix familles remplace dix perceuses. Les plateformes de vente d'occasion, comme Leboncoin ou Vinted, prolongent de la même façon la durée de vie des produits.</p>
<p>Elle peut aussi contribuer aux dimensions <b>économique</b> et <b>sociale</b> : les locataires accèdent à des biens à moindre coût, comme Amina qui loue une tente 18 € au lieu de 150 €, et les propriétaires obtiennent un complément de revenu. Elle crée aussi du lien entre habitants d'un même quartier.</p>
<p>Elle présente cependant des <b>limites</b>. Les économies réalisées peuvent être dépensées dans d'autres achats, ce qui réduit le gain environnemental (<b>effet rebond</b>), et les livraisons ou les serveurs ont aussi un impact. Sur le plan social, certains particuliers exercent une activité professionnelle déguisée qui crée une <b>concurrence déloyale</b>, et les plateformes peuvent précariser le travail, comme l'ont montré les débats sur les livreurs et les chauffeurs. Enfin, leurs allégations environnementales relèvent parfois du greenwashing. L'économie collaborative peut donc contribuer au développement durable, à condition d'être encadrée et d'en mesurer réellement les effets.</p>`,
  bar:[["Définitions : économie collaborative et développement durable",0.5,["economie collaborative","developpement durable"]],
   ["Apport environnemental expliqué : usage plutôt que propriété, moins de production",0.5,["usage","propriete","produire","duree de vie"]],
   ["Apports économique et social : pouvoir d'achat (18 € / 150 €), revenus, lien social",0.5,["18 €","150","revenu","lien","pouvoir d'achat"]],
   ["Exemples : Partâge et une autre organisation (Vinted, Leboncoin…)",0.5,["vinted","leboncoin","blablacar","airbnb","partage"]],
   ["Limites : effet rebond, concurrence déloyale, précarisation, greenwashing",0.5,["effet rebond","concurrence deloyale","precaris","greenwashing","limite"]],
   ["Conclusion : contribution sous conditions (encadrement, mesure des effets)",0.5,["donc","ainsi","condition","encadre"]]],
  niv:NIVM,part:PARTM}
 ]}
]}]
});
