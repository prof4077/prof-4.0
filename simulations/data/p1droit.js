/* SUJETS D'ENTRAÎNEMENT — PREMIÈRE STMG — DROIT (programme de Première uniquement).
   Format des DST de M. Pineau : Partie 1 « Mobiliser ses connaissances » (6 pts) + Partie 2 « Étude de cas » (14 pts), barème indicatif détaillé. */
var CONSP1=ch=>`<p>Ce sujet porte uniquement sur le programme de Première : <b>${ch}</b>. Il comporte deux parties : <b>mobiliser ses connaissances</b> (6 points) et une <b>étude de cas</b> (14 points).</p>
<p>Répondez en phrases complètes. Dans l'étude de cas, chaque réponse doit <b>définir la notion</b> utilisée, puis l'<b>appliquer précisément à la situation</b>, avant de conclure.</p>`;
var CASF='<p class="hint">Situation fictive, construite à des fins pédagogiques. Les textes juridiques cités sont réels ; certains ont été reformulés ou abrégés.</p>';

/* =====================================================================
   DROIT 1re — Sujet 1 : chapitres 1 et 2
   ===================================================================== */
BACS.push({
id:"p1d-1", e:"droit1", niv:"1", langue:false, epreuve:"Droit — Première", duree:90,
titre:"Sujet 1 — Les trottinettes de Vernay",
resume:"Chapitres 1 et 2 : le droit et ses fonctions, les caractères de la règle de droit, les sources du droit et la hiérarchie des normes.",
consignes:CONSP1("chapitre 1 (le droit et ses fonctions dans la société) et chapitre 2 (les sources du droit)"),
parties:[
{titre:"Partie 1 – Mobiliser ses connaissances", pts:6, dossiers:[{titre:"",docs:[],qs:[
 {id:"q1",n:1,pts:3,h:"Définissez la règle de droit et présentez ses caractères.",
  corr:`<p>La <b>règle de droit</b> est une règle de conduite qui s'applique aux personnes vivant en société et dont le respect est assuré par l'autorité publique.</p>
<p>Elle est <b>générale et impersonnelle</b> : elle ne vise pas une personne déterminée, mais toutes les personnes placées dans la même situation. Elle est <b>obligatoire</b> : elle s'impose à tous, que l'on soit d'accord ou non avec son contenu. Elle est <b>coercitive</b> (ou sanctionnée) : son non-respect peut être sanctionné par l'autorité publique, ce qui la distingue d'une règle morale ou d'une règle de politesse.</p>`,
  bar:[["Définition de la règle de droit (règle de conduite en société, respect assuré par l'autorité publique)",1,["regle de conduite","autorite publique","societe"]],
   ["Caractère général et impersonnel expliqué",0.75,["general","impersonnel"]],
   ["Caractère obligatoire expliqué",0.5,["obligatoire","s'impose"]],
   ["Caractère coercitif / sanctionné expliqué",0.75,["coercitif","sanction"]]]},
 {id:"q2",n:2,pts:3,h:"Présentez la hiérarchie des normes et expliquez son intérêt.",
  corr:`<p>Les règles de droit ne sont pas toutes de même valeur : elles sont classées selon une <b>hiérarchie des normes</b>. Au sommet se trouve la <b>Constitution</b>, puis les <b>traités internationaux et européens</b>, la <b>loi</b> votée par le Parlement, les <b>règlements</b> adoptés par le pouvoir exécutif (décrets, puis arrêtés).</p>
<p>Selon ce principe, une <b>norme inférieure doit respecter les normes supérieures</b> : un arrêté municipal ne peut pas contredire un décret ou une loi. Cette hiérarchie garantit la <b>cohérence</b> du système juridique et la <b>sécurité juridique</b> des citoyens. Son respect est contrôlé par les juges, par exemple par le Conseil constitutionnel pour la conformité des lois à la Constitution.</p>`,
  bar:[["Ordre correct : Constitution, traités, loi, décret, arrêté",1.5,["constitution","traite","loi","decret","arrete"]],
   ["Principe : une norme inférieure doit respecter la norme supérieure",1,["inferieure","superieure"]],
   ["Intérêt : cohérence, sécurité juridique, contrôle par les juges",0.5,["coherence","securite juridique","conseil constitutionnel","controle"]]]}
]}]},
{titre:"Partie 2 – Étude de cas", pts:14, intro:CASF, dossiers:[{titre:"",
 docs:[
 {ti:"Document 1 — La situation",b:`<p>Depuis 2024, la ville de Vernay, 60 000 habitants, accueille un service de trottinettes électriques en libre-service exploité par la société FlowRide. En deux ans, la mairie a reçu plus de 400 plaintes : trottinettes abandonnées sur les trottoirs, circulation sur les trottoirs, accidents impliquant des piétons.</p>
<p>Le 3 mars 2026, le maire prend un arrêté municipal qui impose aux utilisateurs de garer les trottinettes uniquement dans les 80 emplacements matérialisés au sol et interdit leur circulation dans les rues piétonnes du centre-ville. Les contrevenants s'exposent à une amende. FlowRide doit retirer les trottinettes mal stationnées dans un délai de deux heures.</p>
<p>Le 15 avril, Mathis, 22 ans, est verbalisé après avoir traversé la rue piétonne en trottinette. Il conteste : « Je ne savais pas qu'il y avait une nouvelle règle, et puis je roulais doucement. » De son côté, le directeur de FlowRide estime que « la mairie n'a pas le droit d'imposer ses propres règles à une entreprise ».</p>`},
 {ti:"Document 2 — Ce que prévoient les textes (extraits reformulés)",b:`<p><b>Code général des collectivités territoriales, article L2212-2</b> : la police municipale a pour objet d'assurer le bon ordre, la sûreté, la sécurité et la salubrité publiques. Elle comprend notamment tout ce qui intéresse la sûreté et la commodité du passage dans les rues et les places publiques.</p>
<p><b>Loi d'orientation des mobilités du 24 décembre 2019</b> : les communes peuvent soumettre à autorisation et encadrer, par des prescriptions, l'occupation du domaine public par des engins de déplacement en libre-service, notamment pour préserver la sécurité des usagers et la commodité du passage.</p>`,src:"Sources : Code général des collectivités territoriales ; loi n° 2019-1428 du 24 décembre 2019 (Légifrance)."}],
 qs:[
 {id:"q3",n:3,pts:4,h:"Montrez que l'arrêté municipal remplit les deux fonctions du droit dans la société.",
  corr:`<p>L'arrêté municipal remplit bien les deux fonctions du droit : une fonction d'organisation et une fonction de pacification.</p>
<p>La <b>fonction d'organisation</b> consiste à encadrer la vie en société en fixant des règles communes, des droits et des obligations. Ici, l'arrêté organise l'utilisation de l'espace public : il impose de garer les trottinettes dans 80 emplacements matérialisés, interdit leur circulation dans les rues piétonnes et oblige FlowRide à retirer les trottinettes mal stationnées dans un délai de deux heures.</p>
<p>La <b>fonction de pacification</b> consiste à prévenir les conflits et à y apporter une réponse. Les 400 plaintes reçues par la mairie montrent que l'usage des trottinettes créait des tensions entre utilisateurs et piétons. En fixant des règles claires et en prévoyant une amende, l'arrêté prévient ces conflits et les accidents.</p>
<p>L'arrêté permet donc d'organiser la circulation et de pacifier les relations entre les habitants.</p>`,
  bar:[["Réponse directe : les deux fonctions sont remplies",0.5,["deux fonctions","organisation","pacification"]],
   ["Fonction d'organisation définie",0.75,["organisation","regles communes","encadrer","organise"]],
   ["Application : 80 emplacements, rues piétonnes, retrait sous deux heures",1,["80","emplacement","pietonne","deux heures"]],
   ["Fonction de pacification définie",0.75,["pacification","prevenir","conflit"]],
   ["Application : 400 plaintes, tensions avec les piétons, amende",1,["400","plainte","pieton","amende","accident"]]]},
 {id:"q4",n:4,pts:4,h:"Mathis affirme qu'il ne connaissait pas la règle et qu'il roulait doucement. Montrez, à l'aide des caractères de la règle de droit, qu'il doit malgré tout respecter l'arrêté.",
  corr:`<p>Mathis doit respecter l'arrêté, car celui-ci présente les caractères de la règle de droit.</p>
<p>La règle de droit est <b>générale et impersonnelle</b> : elle s'applique à toutes les personnes placées dans la même situation. L'arrêté ne vise pas Mathis personnellement, mais tous les utilisateurs de trottinettes circulant à Vernay : il s'applique donc à lui comme aux autres.</p>
<p>La règle de droit est <b>obligatoire</b> : elle s'impose à tous, même à ceux qui ne sont pas d'accord ou qui l'ignorent. Selon l'adage « <b>nul n'est censé ignorer la loi</b> », Mathis ne peut pas se défendre en invoquant son ignorance de la règle, publiée par la commune. Le fait de rouler doucement ne change rien, car l'arrêté interdit toute circulation dans les rues piétonnes.</p>
<p>Enfin, la règle de droit est <b>coercitive</b> : son non-respect est sanctionné par l'autorité publique. L'amende infligée à Mathis en est l'illustration. Mathis devra donc payer l'amende.</p>`,
  bar:[["Caractère général et impersonnel : identification et explication",0.5,["general","impersonnel"]],
   ["Application : l'arrêté vise tous les utilisateurs, pas Mathis personnellement",0.75,["tous les utilisateurs","personnellement","tous"]],
   ["Caractère obligatoire et « nul n'est censé ignorer la loi »",0.75,["obligatoire","nul n'est cense ignorer","ignorance"]],
   ["Application : ignorance et vitesse sans effet, interdiction de toute circulation",0.75,["doucement","ignor","toute circulation"]],
   ["Caractère coercitif et application (amende)",0.75,["coercitif","sanction","amende"]],
   ["Conclusion : Mathis doit respecter l'arrêté et payer l'amende",0.5,["doit","payer","respecter"]]]},
 {id:"q5",n:5,pts:3,h:"Identifiez la source de droit que constitue l'arrêté du maire et sa place dans la hiérarchie des normes.",
  corr:`<p>L'arrêté du maire est une <b>source réglementaire</b> du droit : il est adopté par une autorité administrative, le maire, dans le cadre de son <b>pouvoir de police municipale</b>, et non par le Parlement.</p>
<p>Dans la hiérarchie des normes, l'arrêté se situe <b>en bas</b> : il est inférieur à la Constitution, aux traités, à la loi et aux décrets. Il doit donc les respecter. Ici, l'arrêté est fondé sur le Code général des collectivités territoriales, qui confie au maire la sûreté et la commodité du passage dans les rues, et sur la loi d'orientation des mobilités de 2019, qui autorise les communes à encadrer les engins en libre-service. L'arrêté respecte donc les normes supérieures.</p>`,
  bar:[["Identification : source réglementaire, arrêté municipal, pouvoir de police du maire",1,["reglementaire","police","arrete municipal","maire"]],
   ["Place : bas de la hiérarchie, inférieur à la loi et aux décrets",1,["inferieur","bas de la hierarchie","doit respecter"]],
   ["Application : fondement dans le CGCT et la loi de 2019, conformité",1,["l2212-2","2019","mobilites","conforme","fondement"]]]},
 {id:"q6",n:6,pts:3,h:"Le directeur de FlowRide estime que « la mairie n'a pas le droit d'imposer ses propres règles à une entreprise ». Montrez que son affirmation est erronée.",
  corr:`<p>L'affirmation du directeur de FlowRide est erronée.</p>
<p>La mairie n'agit pas de sa propre initiative, sans fondement : elle applique des règles <b>supérieures</b>. La loi d'orientation des mobilités, votée par le Parlement, autorise expressément les communes à encadrer l'occupation du domaine public par les engins en libre-service. Le Code général des collectivités territoriales confie par ailleurs au maire la mission d'assurer la sécurité et la commodité du passage dans les rues.</p>
<p>Comme toute personne, physique ou morale, FlowRide est soumise aux règles de droit, qui sont générales et obligatoires. L'entreprise doit donc respecter l'arrêté, et notamment retirer les trottinettes mal stationnées dans un délai de deux heures. Si elle estimait l'arrêté illégal, elle pourrait seulement le contester devant le juge, mais pas refuser de l'appliquer.</p>`,
  bar:[["Affirmation claire : le directeur a tort",0.5,["erronee","tort","faux"]],
   ["Fondement : loi de 2019 et CGCT autorisent la commune (normes supérieures)",1,["2019","loi","autorise","cgct","l2212-2"]],
   ["Toute personne, y compris une personne morale, est soumise à la règle de droit",1,["personne morale","entreprise","soumise","generale"]],
   ["Conséquence : FlowRide doit appliquer l'arrêté (ou le contester devant un juge)",0.5,["juge","conteste","appliquer","retirer"]]]}
 ]}]}
]});

/* =====================================================================
   DROIT 1re — Sujet 2 : chapitres 3 et 4
   ===================================================================== */
BACS.push({
id:"p1d-2", e:"droit1", niv:"1", langue:false, epreuve:"Droit — Première", duree:90,
titre:"Sujet 2 — Le prêt entre amis",
resume:"Chapitres 3 et 4 : le litige, la charge et les modes de preuve, les modes de résolution amiable, le recours au juge et les voies de recours.",
consignes:CONSP1("chapitre 3 (le litige et la preuve) et chapitre 4 (le recours au juge)"),
parties:[
{titre:"Partie 1 – Mobiliser ses connaissances", pts:6, dossiers:[{titre:"",docs:[],qs:[
 {id:"q1",n:1,pts:3,h:"Définissez le litige et présentez les modes de résolution amiable des litiges.",
  corr:`<p>Un <b>litige</b> est un désaccord entre deux ou plusieurs personnes qui s'opposent sur l'existence ou l'étendue d'un droit. Chaque partie formule une <b>prétention</b>, c'est-à-dire ce qu'elle réclame.</p>
<p>Un litige peut être réglé sans procès, par des <b>modes de résolution amiable</b>. La <b>négociation</b> permet aux parties de trouver seules un accord. La <b>conciliation</b> fait intervenir un tiers, le conciliateur de justice, bénévole et gratuit, qui aide les parties à trouver une solution. La <b>médiation</b> fait intervenir un médiateur, qui propose des pistes d'accord. Ces modes amiables sont plus rapides et moins coûteux qu'un procès et préservent les relations entre les parties.</p>`,
  bar:[["Définition du litige (désaccord sur un droit, prétentions)",1,["desaccord","pretention","conflit","s'opposent"]],
   ["Modes amiables : conciliation et médiation présentées",1.5,["conciliation","mediation","conciliateur","mediateur"]],
   ["Intérêt : rapidité, coût, relations préservées",0.5,["rapide","cout","gratuit","relation"]]]},
 {id:"q2",n:2,pts:3,h:"Indiquez à qui incombe la charge de la preuve et présentez les principaux modes de preuve.",
  corr:`<p>Selon l'article 1353 du Code civil, celui qui réclame l'exécution d'une obligation doit la <b>prouver</b> : la <b>charge de la preuve</b> pèse donc sur celui qui avance une prétention (le demandeur). Celui qui se prétend libéré doit, à son tour, prouver le paiement ou le fait qui a éteint son obligation.</p>
<p>Les principaux <b>modes de preuve</b> sont l'<b>écrit</b> (acte signé, écrit électronique), le <b>témoignage</b>, l'<b>aveu</b> (reconnaissance d'un fait par une partie), le <b>serment</b> et les <b>présomptions</b> (indices dont le juge déduit un fait). Pour les actes juridiques dépassant 1 500 €, un écrit est en principe exigé.</p>`,
  bar:[["Charge de la preuve : celui qui réclame doit prouver (art. 1353)",1.5,["1353","celui qui reclame","demandeur","charge de la preuve"]],
   ["Modes de preuve : écrit, témoignage, aveu, serment, présomptions",1,["ecrit","temoignage","aveu","serment","presomption"]],
   ["Exigence d'un écrit au-delà de 1 500 €",0.5,["1 500","1500"]]]}
]}]},
{titre:"Partie 2 – Étude de cas", pts:14, intro:CASF, dossiers:[{titre:"",
 docs:[
 {ti:"Document 1 — La situation",b:`<p>En février 2026, Inès, 19 ans, prête 2 000 € à son ami Théo, 20 ans, pour qu'il puisse acheter un ordinateur portable nécessaire à sa formation. Aucun contrat n'est signé : Inès effectue un virement bancaire avec le libellé « prêt ordi Théo ». Le lendemain, Théo lui envoie un SMS : « Merci, je te rembourse les 2 000 € avant l'été, promis ! »</p>
<p>En septembre 2026, Théo n'a toujours rien remboursé. Il affirme désormais qu'il s'agissait d'un cadeau d'anniversaire. Inès souhaite récupérer son argent. Avant d'aller au tribunal, une amie lui conseille de « tenter d'abord de s'arranger avec un conciliateur ».</p>`},
 {ti:"Document 2 — Extraits de textes (reformulés)",b:`<p><b>Article 1353 du Code civil</b> : celui qui réclame l'exécution d'une obligation doit la prouver. Réciproquement, celui qui se prétend libéré doit justifier le paiement ou le fait qui a produit l'extinction de son obligation.</p>
<p><b>Article 1359 du Code civil</b> : l'acte juridique portant sur une somme ou une valeur excédant 1 500 € doit être prouvé par écrit.</p>
<p><b>Article 1361 du Code civil</b> (extrait) : il peut être suppléé à l'écrit par […] un commencement de preuve par écrit corroboré par un autre moyen de preuve.</p>
<p><b>Article 1362 du Code civil</b> (extrait) : constitue un commencement de preuve par écrit tout écrit qui, émanant de celui qui conteste un acte, rend vraisemblable ce qui est allégué.</p>
<p><b>Article 1366 du Code civil</b> : l'écrit électronique a la même force probante que l'écrit sur support papier, sous réserve que puisse être dûment identifiée la personne dont il émane.</p>
<p><b>Code de procédure civile</b> : pour les litiges portant sur une somme n'excédant pas 5 000 €, la saisine du tribunal judiciaire doit, en principe, être précédée d'une tentative de conciliation, de médiation ou de procédure participative. Le jugement rendu pour une demande n'excédant pas 5 000 € est rendu en dernier ressort : il ne peut pas faire l'objet d'un appel, mais seulement d'un pourvoi en cassation.</p>`,src:"Sources : Code civil, Code de procédure civile (Légifrance)."}],
 qs:[
 {id:"q3",n:3,pts:3,h:"Qualifiez juridiquement la situation : parties, objet du litige et prétentions de chacun.",
  corr:`<p>Les parties sont deux <b>personnes physiques</b> majeures : Inès, qui serait la prêteuse, et Théo, qui aurait reçu la somme.</p>
<p>Le <b>litige</b> porte sur la nature juridique de la remise de 2 000 € : s'agit-il d'un <b>prêt</b>, qui oblige Théo à rembourser, ou d'un <b>don</b>, qui ne l'y oblige pas ?</p>
<p>Inès a pour <b>prétention</b> d'obtenir le remboursement des 2 000 €. Théo, de son côté, prétend qu'il s'agissait d'un cadeau d'anniversaire et refuse de rembourser.</p>`,
  bar:[["Parties : deux personnes physiques majeures",0.75,["personne physique","personnes physiques","majeur"]],
   ["Objet du litige : prêt ou don de 2 000 €",1.25,["pret","don","cadeau","2 000"]],
   ["Prétentions des deux parties",1,["pretention","rembours","refuse"]]]},
 {id:"q4",n:4,pts:4,h:"Montrez qu'Inès doit prouver le prêt, puis expliquez comment elle peut le faire alors qu'aucun contrat n'a été signé.",
  corr:`<p>Selon l'article 1353 du Code civil, celui qui réclame l'exécution d'une obligation doit la prouver. C'est Inès qui réclame le remboursement : la <b>charge de la preuve</b> pèse donc sur elle. Elle doit prouver l'existence d'un prêt.</p>
<p>Le prêt porte sur 2 000 €, une somme supérieure à 1 500 € : selon l'article 1359, il doit en principe être prouvé par <b>écrit</b>. Aucun contrat n'a été signé, mais Inès dispose du SMS de Théo : « je te rembourse les 2 000 € avant l'été ». Selon l'article 1366, l'<b>écrit électronique</b> a la même force probante que l'écrit papier si son auteur peut être identifié, ce qui est le cas d'un SMS envoyé depuis le téléphone de Théo. Ce message, émanant de celui qui conteste, rend au minimum vraisemblable l'existence du prêt : il constitue au moins un <b>commencement de preuve par écrit</b> (article 1362), qui doit être corroboré par un autre moyen de preuve (article 1361) : Inès peut le compléter par le <b>virement</b> portant le libellé « prêt ordi Théo ».</p>
<p>Inès dispose donc d'éléments solides pour prouver le prêt, et la thèse du cadeau d'anniversaire paraît peu crédible.</p>`,
  bar:[["Charge de la preuve sur Inès, qui réclame (art. 1353)",1,["1353","charge de la preuve","celui qui reclame"]],
   ["Écrit exigé au-delà de 1 500 € (art. 1359)",0.75,["1359","1 500","1500"]],
   ["SMS : écrit électronique (art. 1366) ou commencement de preuve par écrit (art. 1362)",1.25,["sms","ecrit electronique","1366","commencement de preuve","1362"]],
   ["Complément : virement « prêt ordi Théo » et conclusion",1,["virement","libelle","pret ordi"]]]},
 {id:"q5",n:5,pts:4,h:"Expliquez si Inès peut saisir directement le juge, puis présentez la juridiction compétente.",
  corr:`<p>Inès ne peut pas, en principe, saisir directement le juge. Le litige porte sur 2 000 €, une somme inférieure à 5 000 € : le Code de procédure civile impose alors une <b>tentative de résolution amiable préalable</b>, par une conciliation, une médiation ou une procédure participative. Le conseil de son amie est donc juridiquement fondé : Inès peut saisir gratuitement un <b>conciliateur de justice</b>, qui tentera d'amener Théo à un accord, par exemple un remboursement échelonné.</p>
<p>Si la conciliation échoue, Inès pourra saisir la <b>juridiction compétente</b>. Il s'agit d'un litige entre deux particuliers, qui relève de l'<b>ordre judiciaire</b> et, plus précisément, d'une juridiction civile : le <b>tribunal judiciaire</b>, compétent pour les litiges civils. Pour une somme de 2 000 €, la procédure est simplifiée : l'avocat n'est pas obligatoire.</p>`,
  bar:[["Tentative amiable obligatoire pour un litige ≤ 5 000 €",1.25,["5 000","5000","amiable","prealable"]],
   ["Application : conciliateur de justice, gratuit, accord possible",0.75,["conciliateur","conciliation","gratuit","accord"]],
   ["Ordre judiciaire, juridiction civile",1,["ordre judiciaire","civil"]],
   ["Tribunal judiciaire compétent, avocat non obligatoire",1,["tribunal judiciaire","avocat"]]]},
 {id:"q6",n:6,pts:3,h:"Si le tribunal donne tort à Inès, pourra-t-elle faire appel ? Justifiez.",
  corr:`<p>Non, Inès ne pourra pas faire appel.</p>
<p>L'<b>appel</b> est une voie de recours qui permet à une partie de faire rejuger l'affaire en fait et en droit par une cour d'appel. Mais il n'est pas toujours ouvert : pour les demandes n'excédant pas 5 000 €, le jugement est rendu <b>en dernier ressort</b>. Le litige d'Inès portant sur 2 000 €, le jugement du tribunal judiciaire ne pourra pas faire l'objet d'un appel.</p>
<p>Inès pourra seulement former un <b>pourvoi en cassation</b>. La Cour de cassation ne rejuge pas les faits : elle vérifie uniquement que le droit a été correctement appliqué par les juges.</p>`,
  bar:[["Réponse directe : pas d'appel possible",0.5,["pas d'appel","ne pourra pas","non"]],
   ["Appel défini et jugement en dernier ressort pour ≤ 5 000 €",1.25,["dernier ressort","5 000","5000","cour d'appel"]],
   ["Pourvoi en cassation possible, la Cour de cassation juge le droit et non les faits",1.25,["cassation","pourvoi","droit","faits"]]]}
 ]}]}
]});

/* =====================================================================
   DROIT 1re — Sujet 3 : chapitres 5, 6 et 7
   ===================================================================== */
BACS.push({
id:"p1d-3", e:"droit1", niv:"1", langue:false, epreuve:"Droit — Première", duree:90,
titre:"Sujet 3 — La famille Morel",
resume:"Chapitres 5, 6 et 7 : la personnalité juridique, la capacité et les incapacités (mineurs, majeurs protégés), le patrimoine.",
consignes:CONSP1("chapitre 5 (la personnalité juridique), chapitre 6 (la capacité et l'incapacité) et chapitre 7 (le patrimoine)"),
parties:[
{titre:"Partie 1 – Mobiliser ses connaissances", pts:6, dossiers:[{titre:"",docs:[],qs:[
 {id:"q1",n:1,pts:3,h:"Définissez la personnalité juridique et présentez les deux catégories de personnes juridiques.",
  corr:`<p>La <b>personnalité juridique</b> est l'aptitude à être titulaire de droits et d'obligations. Les personnes qui en disposent sont des <b>sujets de droit</b>.</p>
<p>On distingue les <b>personnes physiques</b>, c'est-à-dire les êtres humains, qui acquièrent la personnalité juridique à leur naissance, à condition de naître vivants et viables, et la perdent à leur décès. Les <b>personnes morales</b> sont des groupements de personnes ou de biens (sociétés, associations, État, collectivités) auxquels le droit reconnaît une personnalité juridique distincte de celle de leurs membres ; elles l'acquièrent par des formalités (immatriculation, déclaration).</p>`,
  bar:[["Définition : aptitude à être titulaire de droits et d'obligations",1,["titulaire de droits","droits et d'obligations","sujet de droit"]],
   ["Personne physique : être humain, de la naissance (vivant et viable) au décès",1,["personne physique","naissance","vivant et viable","deces"]],
   ["Personne morale : groupement doté d'une personnalité distincte, exemples",1,["personne morale","groupement","societe","association"]]]},
 {id:"q2",n:2,pts:3,h:"Distinguez la capacité de jouissance de la capacité d'exercice, puis présentez les régimes de protection des majeurs.",
  corr:`<p>La <b>capacité de jouissance</b> est l'aptitude à être titulaire de droits ; la <b>capacité d'exercice</b> est l'aptitude à exercer seul ses droits. Une personne peut avoir des droits sans pouvoir les exercer seule : c'est le cas du mineur non émancipé, frappé d'une <b>incapacité d'exercice</b>.</p>
<p>Les majeurs dont les facultés sont altérées peuvent être protégés par trois régimes, du plus léger au plus lourd. La <b>sauvegarde de justice</b> est une mesure temporaire : la personne conserve l'exercice de ses droits. La <b>curatelle</b> concerne une personne qui a besoin d'être <b>assistée</b> pour les actes importants de la vie civile. La <b>tutelle</b> concerne une personne qui doit être <b>représentée</b> de manière continue : le tuteur agit à sa place.</p>`,
  bar:[["Capacité de jouissance et capacité d'exercice distinguées",1,["capacite de jouissance","capacite d'exercice"]],
   ["Sauvegarde de justice",0.5,["sauvegarde de justice"]],
   ["Curatelle : assistance",0.75,["curatelle","assist"]],
   ["Tutelle : représentation",0.75,["tutelle","represent"]]]}
]}]},
{titre:"Partie 2 – Étude de cas", pts:14, intro:CASF, dossiers:[{titre:"",
 docs:[
 {ti:"Document 1 — La situation",b:`<p>Jules Morel, 16 ans, lycéen, souhaite souscrire seul un forfait de téléphone avec engagement de 24 mois à 29,99 € par mois, et s'acheter avec son argent de poche un livre à 12 €. Il se demande aussi s'il pourrait être émancipé pour « faire ce qu'il veut ».</p>
<p>Sa grand-mère, Mme Jeanne Morel, 82 ans, est placée sous <b>curatelle</b> depuis 2024 ; son fils, Paul Morel, est son curateur. Elle souhaite vendre seule son appartement de Saumur, évalué à 180 000 €, à un voisin. Elle possède aussi un livret d'épargne de 25 000 € et doit encore 3 000 € à son garagiste.</p>
<p>Enfin, Claire Morel, la mère de Jules, vient de fonder avec trois amis l'association « Saumur Solidaire », qui aide les familles en difficulté. Elle se demande à partir de quand l'association pourra ouvrir un compte bancaire et signer un bail à son propre nom.</p>`},
 {ti:"Document 2 — Extraits du Code civil (reformulés)",b:`<p><b>Article 388-1-1</b> : l'administrateur légal représente le mineur dans tous les actes de la vie civile, sauf les cas dans lesquels la loi ou l'usage autorise les mineurs à agir eux-mêmes.</p>
<p><b>Article 413-2</b> : le mineur, même non marié, pourra être émancipé lorsqu'il aura atteint l'âge de seize ans révolus, par décision du juge des tutelles, à la demande de ses parents.</p>
<p><b>Article 467</b> (extrait) : la personne en curatelle ne peut, sans l'assistance du curateur, faire aucun acte qui, en cas de tutelle, requerrait une autorisation du juge ou du conseil de famille. Lors de la conclusion d'un acte écrit, l'assistance du curateur se manifeste par l'apposition de sa signature à côté de celle de la personne protégée.</p>`,src:"Source : Code civil (Légifrance). Loi du 1er juillet 1901 relative au contrat d'association."}],
 qs:[
 {id:"q3",n:3,pts:4,h:"Jules peut-il souscrire seul le forfait téléphonique et acheter le livre ? Justifiez, puis indiquez s'il peut être émancipé.",
  corr:`<p>Jules est un <b>mineur non émancipé</b> : il a la capacité de jouissance, mais il est frappé d'une <b>incapacité d'exercice</b>. En principe, il doit être <b>représenté</b> par ses parents, administrateurs légaux, pour les actes de la vie civile (article 388-1-1). L'usage l'autorise toutefois à accomplir seul les <b>actes de la vie courante</b>, de faible valeur.</p>
<p>L'achat d'un livre à 12 € avec son argent de poche est un acte de la vie courante : Jules peut l'accomplir seul. En revanche, un forfait avec un engagement de 24 mois à 29,99 € par mois, soit près de 720 €, n'est pas un acte courant : il engage Jules sur une longue durée. Il ne peut pas le souscrire seul ; ses parents doivent le faire pour lui.</p>
<p>Jules a 16 ans : selon l'article 413-2, il peut être <b>émancipé</b> par décision du juge des tutelles, mais seulement <b>à la demande de ses parents</b>. Il ne peut pas obtenir seul son émancipation.</p>`,
  bar:[["Jules, mineur non émancipé : incapacité d'exercice, représentation par les parents",1,["incapacite d'exercice","mineur","represent","administrateur"]],
   ["Exception : actes de la vie courante, application au livre de 12 €",1,["vie courante","livre","12"]],
   ["Forfait de 24 mois : acte non courant (environ 720 €), signature des parents",1,["24 mois","720","non courant","pas courant","parents"]],
   ["Émancipation possible dès 16 ans, par le juge, à la demande des parents (art. 413-2)",1,["413-2","emancip","juge des tutelles","16 ans"]]]},
 {id:"q4",n:4,pts:4,h:"Mme Jeanne Morel peut-elle vendre seule son appartement ? Justifiez.",
  corr:`<p>Non, Mme Morel ne peut pas vendre seule son appartement.</p>
<p>Elle est placée sous <b>curatelle</b>, un régime de protection des majeurs qui s'applique aux personnes ayant besoin d'être <b>assistées</b> pour les actes importants. Selon l'article 467 du Code civil, la personne en curatelle ne peut accomplir sans l'assistance de son curateur les actes qui, en tutelle, nécessiteraient l'autorisation du juge : ce sont les <b>actes de disposition</b>, qui modifient durablement le patrimoine.</p>
<p>La vente d'un appartement de 180 000 € est un acte de disposition grave. Mme Morel doit donc être assistée par son curateur, son fils Paul : celui-ci doit apposer sa signature à côté de la sienne sur l'acte de vente. Contrairement à la tutelle, Mme Morel n'est pas représentée : c'est bien elle qui vend, mais avec l'assistance de son curateur.</p>`,
  bar:[["Réponse directe : elle ne peut pas vendre seule",0.5,["ne peut pas","non"]],
   ["Curatelle : régime d'assistance",1,["curatelle","assist"]],
   ["Acte de disposition (art. 467) appliqué à la vente de 180 000 €",1.25,["acte de disposition","467","180 000"]],
   ["Signature du curateur (Paul) à côté de la sienne ; différence avec la tutelle",1.25,["signature","paul","curateur","tutelle"]]]},
 {id:"q5",n:5,pts:3,h:"Expliquez à partir de quand l'association « Saumur Solidaire » pourra agir en son propre nom.",
  corr:`<p>Une association est une <b>personne morale</b> : une fois constituée, elle dispose d'une personnalité juridique distincte de celle de ses membres, ce qui lui permet d'ouvrir un compte bancaire, de signer un bail ou d'agir en justice en son propre nom.</p>
<p>Mais elle n'acquiert cette personnalité juridique qu'après l'accomplissement de <b>formalités</b> : selon la loi du 1er juillet 1901, l'association doit être <b>déclarée</b> en préfecture, et cette déclaration doit être <b>publiée</b> au Journal officiel. Tant que ces formalités ne sont pas réalisées, l'association n'est pas une personne juridique et ne peut pas contracter en son nom.</p>
<p>« Saumur Solidaire » pourra donc ouvrir un compte et signer un bail à son nom après sa déclaration en préfecture et sa publication au Journal officiel.</p>`,
  bar:[["Association = personne morale, personnalité distincte de ses membres",1,["personne morale","distincte"]],
   ["Formalités : déclaration en préfecture et publication au Journal officiel",1.25,["declaration","prefecture","journal officiel"]],
   ["Conclusion appliquée : compte bancaire et bail possibles après ces formalités",0.75,["compte","bail","apres"]]]},
 {id:"q6",n:6,pts:3,h:"Présentez la composition du patrimoine de Mme Jeanne Morel et ce qu'il deviendra à son décès.",
  corr:`<p>Le <b>patrimoine</b> est l'ensemble des droits et des obligations d'une personne qui ont une valeur pécuniaire. Il comprend un <b>actif</b>, composé des biens et des droits, et un <b>passif</b>, composé des dettes.</p>
<p>L'actif du patrimoine de Mme Morel comprend son appartement, évalué à 180 000 €, et son livret d'épargne de 25 000 €. Son passif comprend sa dette de 3 000 € envers son garagiste. Ses droits extrapatrimoniaux, comme son droit à la vie privée, ne font pas partie de son patrimoine.</p>
<p>Le patrimoine est attaché à la personne : à son décès, il sera <b>transmis à ses héritiers</b>, par la succession, avec son actif et son passif. Ses héritiers recevront l'appartement et l'épargne, mais devront aussi, s'ils acceptent la succession, payer la dette du garagiste.</p>`,
  bar:[["Définition du patrimoine : actif et passif à valeur pécuniaire",1,["actif","passif","pecuniaire","patrimoine"]],
   ["Application : actif (180 000 € + 25 000 €) et passif (3 000 €)",1,["180 000","25 000","3 000"]],
   ["Transmission aux héritiers par succession, actif et passif",1,["heritier","succession","transmis"]]]}
 ]}]}
]});

/* =====================================================================
   DROIT 1re — Sujet 4 : chapitre 8
   ===================================================================== */
BACS.push({
id:"p1d-4", e:"droit1", niv:"1", langue:false, epreuve:"Droit — Première", duree:90,
titre:"Sujet 4 — La vidéo virale",
resume:"Chapitre 8 : les droits extrapatrimoniaux (droit au respect de la vie privée, droit à l'image), leurs caractères, leurs limites et leur protection.",
consignes:CONSP1("chapitre 8 (les droits extrapatrimoniaux)"),
parties:[
{titre:"Partie 1 – Mobiliser ses connaissances", pts:6, dossiers:[{titre:"",docs:[],qs:[
 {id:"q1",n:1,pts:3,h:"Définissez les droits extrapatrimoniaux et présentez leurs caractères.",
  corr:`<p>Les <b>droits extrapatrimoniaux</b> sont des droits attachés à la personne, qui n'ont pas de valeur pécuniaire et ne font donc pas partie du patrimoine. Ils comprennent notamment les droits de la personnalité : droit au respect de la vie privée, droit à l'image, droit au respect de la dignité, droit au nom.</p>
<p>Ils sont <b>incessibles</b> (on ne peut pas les vendre), <b>intransmissibles</b> (ils ne se transmettent pas aux héritiers), <b>insaisissables</b> (les créanciers ne peuvent pas les saisir) et <b>imprescriptibles</b> (ils ne se perdent pas avec le temps).</p>`,
  bar:[["Définition : droits attachés à la personne, sans valeur pécuniaire",1,["attache","personne","pecuniaire","hors du patrimoine"]],
   ["Exemples : vie privée, image, dignité, nom",0.5,["vie privee","image","dignite","nom"]],
   ["Caractères : incessibles, intransmissibles, insaisissables, imprescriptibles",1.5,["incessible","intransmissible","insaisissable","imprescriptible"]]]},
 {id:"q2",n:2,pts:3,h:"Distinguez les droits patrimoniaux des droits extrapatrimoniaux à l'aide d'exemples.",
  corr:`<p>Les <b>droits patrimoniaux</b> ont une <b>valeur pécuniaire</b> : ils font partie du patrimoine, peuvent être vendus, transmis aux héritiers et saisis par les créanciers. C'est le cas du droit de propriété sur une voiture ou d'une créance de salaire.</p>
<p>Les <b>droits extrapatrimoniaux</b> n'ont pas de valeur pécuniaire et sont attachés à la personne : on ne peut ni les vendre ni les transmettre. C'est le cas du droit à l'image ou du droit au respect de la vie privée. Leur atteinte peut toutefois donner lieu à des <b>dommages et intérêts</b>, qui, eux, ont une valeur pécuniaire.</p>`,
  bar:[["Droits patrimoniaux : valeur pécuniaire, cessibles, transmissibles, exemple",1.25,["valeur pecuniaire","propriete","creance","cessible"]],
   ["Droits extrapatrimoniaux : sans valeur pécuniaire, attachés à la personne, exemple",1.25,["sans valeur","attache","image","vie privee"]],
   ["Nuance : atteinte réparée par des dommages et intérêts",0.5,["dommages"]]]}
]}]},
{titre:"Partie 2 – Étude de cas", pts:14, intro:CASF, dossiers:[{titre:"",
 docs:[
 {ti:"Document 1 — La situation",b:`<p>Le 6 octobre 2026, dans un supermarché de Tours, Kenza, 24 ans, s'énerve contre une caissière à cause d'une erreur sur le prix d'un produit. Lucas, 21 ans, client derrière elle, filme la scène avec son téléphone, sans lui demander son accord. Le soir même, il publie la vidéo sur un réseau social avec le commentaire « La pire cliente du monde 😂 », en indiquant le nom du magasin. Le visage de Kenza est parfaitement reconnaissable.</p>
<p>La vidéo est vue 450 000 fois. Kenza est reconnue par ses collègues et ses voisins, reçoit des messages moqueurs et n'ose plus sortir de chez elle pendant plusieurs jours. Lucas refuse de retirer la vidéo : « La scène s'est passée dans un lieu public, j'ai le droit de filmer ce que je veux, c'est la liberté d'expression. »</p>`},
 {ti:"Document 2 — Ce que prévoient les textes et la jurisprudence (reformulés)",b:`<p><b>Article 9 du Code civil</b> : chacun a droit au respect de sa vie privée. Les juges peuvent, sans préjudice de la réparation du dommage subi, prescrire toutes mesures propres à empêcher ou faire cesser une atteinte à l'intimité de la vie privée ; ces mesures peuvent, s'il y a urgence, être ordonnées en référé.</p>
<p><b>Jurisprudence</b> : sur le fondement de l'article 9, toute personne dispose sur son image d'un droit exclusif qui lui permet de s'opposer à sa diffusion sans son autorisation. Ce droit doit être concilié avec la liberté d'expression et le droit à l'information du public, qui peuvent justifier la diffusion de l'image d'une personne impliquée dans un événement d'actualité ou un débat d'intérêt général, à condition de respecter sa dignité.</p>`,src:"Sources : Code civil ; jurisprudence de la Cour de cassation."}],
 qs:[
 {id:"q3",n:3,pts:4,h:"Identifiez le droit dont Kenza peut se prévaloir et montrez qu'il a été atteint.",
  corr:`<p>Kenza peut se prévaloir de son <b>droit à l'image</b>, un droit extrapatrimonial rattaché au droit au respect de la vie privée par l'article 9 du Code civil.</p>
<p>Le droit à l'image permet à toute personne de <b>s'opposer à la diffusion de son image sans son autorisation</b>. Ici, Lucas a filmé Kenza sans lui demander son accord, puis a diffusé la vidéo sur un réseau social. Son visage est parfaitement <b>reconnaissable</b>, et la vidéo a été vue 450 000 fois. Le commentaire moqueur « La pire cliente du monde » porte en outre atteinte à sa <b>dignité</b>.</p>
<p>Le droit à l'image de Kenza a donc été atteint, ce qui lui cause un préjudice moral important : elle a été reconnue et moquée, et n'ose plus sortir de chez elle.</p>`,
  bar:[["Identification : droit à l'image (article 9, vie privée)",1,["droit a l'image","article 9"]],
   ["Définition : s'opposer à la diffusion de son image sans autorisation",1,["autorisation","accord","s'opposer"]],
   ["Application : filmée sans accord, visage reconnaissable, 450 000 vues, commentaire moqueur",1.25,["sans accord","sans son accord","reconnaissable","450 000","commentaire"]],
   ["Conséquence : préjudice moral (moqueries, isolement)",0.75,["prejudice","moral","moque","sortir"]]]},
 {id:"q4",n:4,pts:4,h:"Lucas invoque le lieu public et la liberté d'expression. Montrez que ses arguments ne suffisent pas.",
  corr:`<p>Les arguments de Lucas ne suffisent pas.</p>
<p>Le fait que la scène se soit déroulée dans un <b>lieu public</b> ne supprime pas le droit à l'image : on peut s'opposer à la diffusion de son image même lorsqu'on se trouve dans un lieu ouvert au public, dès lors qu'on est isolé et reconnaissable, comme Kenza au premier plan de la vidéo.</p>
<p>La <b>liberté d'expression</b> et le <b>droit à l'information</b> peuvent justifier la diffusion de l'image d'une personne, mais seulement si elle est impliquée dans un <b>événement d'actualité</b> ou un <b>débat d'intérêt général</b>, et à condition de respecter sa <b>dignité</b>. Or une dispute entre une cliente anonyme et une caissière à propos d'un prix ne présente aucun intérêt général : la vidéo a pour seul but de se moquer de Kenza, comme le montre le commentaire « La pire cliente du monde ».</p>
<p>Le droit à l'image de Kenza l'emporte donc sur la liberté d'expression invoquée par Lucas.</p>`,
  bar:[["Lieu public : ne supprime pas le droit à l'image (personne isolée et reconnaissable)",1.25,["lieu public","reconnaissable","isole"]],
   ["Limites : liberté d'expression et droit à l'information justifiés par l'actualité ou l'intérêt général",1.25,["liberte d'expression","droit a l'information","interet general","actualite"]],
   ["Application : dispute anonyme sans intérêt général, but moqueur, dignité",1,["anonyme","aucun interet","moque","dignite"]],
   ["Conclusion : le droit à l'image l'emporte",0.5,["l'emporte","donc","conclu"]]]},
 {id:"q5",n:5,pts:3,h:"Présentez les mesures que Kenza peut obtenir du juge.",
  corr:`<p>Selon l'article 9 du Code civil, le juge peut ordonner <b>toutes mesures propres à faire cesser l'atteinte</b>. Kenza peut demander le <b>retrait de la vidéo</b> du réseau social, sous astreinte (somme due par jour de retard). Comme la vidéo continue d'être vue, il y a <b>urgence</b> : elle peut saisir le juge des <b>référés</b>, qui statue rapidement par une décision provisoire.</p>
<p>Kenza peut aussi obtenir la <b>réparation de son préjudice moral</b> par des <b>dommages et intérêts</b>, versés par Lucas. Elle peut enfin signaler la vidéo au réseau social, qui doit retirer les contenus manifestement illicites.</p>`,
  bar:[["Cessation de l'atteinte : retrait de la vidéo (art. 9), astreinte",1,["retrait","cesser","astreinte"]],
   ["Urgence : juge des référés",1,["refere"]],
   ["Réparation : dommages et intérêts pour le préjudice moral",1,["dommages","reparation"]]]},
 {id:"q6",n:6,pts:3,h:"Montrez que le droit à l'image de Kenza présente les caractères d'un droit extrapatrimonial.",
  corr:`<p>Le droit à l'image de Kenza est un droit extrapatrimonial : il est attaché à sa personne et n'a pas de valeur pécuniaire en lui-même.</p>
<p>Il est <b>incessible</b> : Kenza ne peut pas vendre son droit à l'image (elle peut seulement autoriser, au cas par cas, l'utilisation de son image). Il est <b>intransmissible</b> : il disparaîtra avec elle et ne passera pas à ses héritiers. Il est <b>insaisissable</b> : ses créanciers ne pourraient pas le saisir. Il est enfin <b>imprescriptible</b> : Kenza ne le perd pas parce que la vidéo a déjà été vue des centaines de milliers de fois.</p>
<p>En revanche, les dommages et intérêts qu'elle obtiendra en réparation de l'atteinte entreront dans son patrimoine.</p>`,
  bar:[["Droit attaché à la personne, sans valeur pécuniaire",0.75,["attache","pecuniaire"]],
   ["Caractères appliqués à Kenza (incessible, intransmissible, insaisissable, imprescriptible)",1.75,["incessible","intransmissible","insaisissable","imprescriptible"]],
   ["Nuance : les dommages et intérêts entrent dans son patrimoine",0.5,["dommages","patrimoine"]]]}
 ]}]}
]});

/* =====================================================================
   DROIT 1re — Sujet 5 : chapitres 9 et 10
   ===================================================================== */
BACS.push({
id:"p1d-5", e:"droit1", niv:"1", langue:false, epreuve:"Droit — Première", duree:90,
titre:"Sujet 5 — La maison de Lina et son logo copié",
resume:"Chapitres 9 et 10 : le droit de propriété sur les biens corporels (attributs, démembrement) et sur les biens incorporels (droit d'auteur, marque).",
consignes:CONSP1("chapitre 9 (le droit de propriété sur les biens corporels) et chapitre 10 (le droit de propriété sur les biens incorporels)"),
parties:[
{titre:"Partie 1 – Mobiliser ses connaissances", pts:6, dossiers:[{titre:"",docs:[],qs:[
 {id:"q1",n:1,pts:3,h:"Définissez le droit de propriété et présentez ses trois attributs.",
  corr:`<p>Selon l'article 544 du Code civil, la <b>propriété</b> est le droit de jouir et de disposer des choses de la manière la plus absolue, pourvu qu'on n'en fasse pas un usage prohibé par les lois ou les règlements.</p>
<p>Le propriétaire dispose de trois attributs. L'<b>usus</b> est le droit d'utiliser le bien (habiter une maison). Le <b>fructus</b> est le droit d'en percevoir les fruits, c'est-à-dire les revenus (percevoir des loyers). L'<b>abusus</b> est le droit d'en disposer : le vendre, le donner ou le détruire.</p>`,
  bar:[["Définition : jouir et disposer de la manière la plus absolue, dans le respect des lois (art. 544)",1,["544","jouir","disposer","absolue"]],
   ["Usus expliqué avec un exemple",0.75,["usus","utiliser","habiter"]],
   ["Fructus expliqué avec un exemple",0.75,["fructus","fruits","loyer"]],
   ["Abusus expliqué avec un exemple",0.5,["abusus","vendre","donner","detruire"]]]},
 {id:"q2",n:2,pts:3,h:"Distinguez les biens corporels et incorporels, puis les biens meubles et immeubles.",
  corr:`<p>Les <b>biens corporels</b> ont une existence matérielle : on peut les toucher (une voiture, une maison). Les <b>biens incorporels</b> n'ont pas d'existence matérielle : ce sont des droits, comme les droits de propriété intellectuelle (droit d'auteur, marque, brevet) ou un fonds de commerce.</p>
<p>Parmi les biens corporels, les <b>immeubles</b> sont les biens qui ne peuvent pas être déplacés, comme un terrain ou une maison. Les <b>meubles</b> peuvent être déplacés, comme un ordinateur ou un véhicule. Cette distinction est importante, car la vente d'un immeuble obéit à des règles particulières, notamment l'intervention d'un notaire.</p>`,
  bar:[["Biens corporels / incorporels définis avec exemples",1.5,["corporel","incorporel","materiel"]],
   ["Biens immeubles / meubles définis avec exemples",1.5,["immeuble","meuble","deplace"]]]}
]}]},
{titre:"Partie 2 – Étude de cas", pts:14, intro:CASF, dossiers:[{titre:"",
 docs:[
 {ti:"Document 1 — La situation",b:`<p>Lina Dubreuil, 19 ans, étudiante en design graphique, a créé en 2025 un logo original représentant un renard stylisé pour sa petite marque de carnets illustrés, « Fox & Papier », qu'elle vend en ligne. Elle n'a accompli aucune formalité. En septembre 2026, elle découvre qu'une boutique de Nantes vend des tasses reproduisant exactement son renard, sans son autorisation.</p>
<p>Par ailleurs, au décès de sa grand-mère, en 2026, la maison familiale de Chinon a été partagée entre deux personnes : le grand-père de Lina a reçu l'<b>usufruit</b> de la maison et la mère de Lina, Sophie, la <b>nue-propriété</b>. Le grand-père souhaite louer la maison à un couple pour aller vivre en résidence pour personnes âgées ; Sophie, elle, voudrait vendre la maison.</p>`},
 {ti:"Document 2 — Ce que prévoient les textes (reformulés)",b:`<p><b>Article 578 du Code civil</b> : l'usufruit est le droit de jouir des choses dont un autre a la propriété, comme le propriétaire lui-même, mais à la charge d'en conserver la substance.</p>
<p><b>Code de la propriété intellectuelle, article L111-1</b> : l'auteur d'une œuvre de l'esprit jouit sur cette œuvre, du seul fait de sa création, d'un droit de propriété incorporelle exclusif et opposable à tous. Ce droit comporte des attributs d'ordre intellectuel et moral (droits moraux) et des attributs d'ordre patrimonial (droits patrimoniaux).</p>
<p><b>Durée</b> : les droits patrimoniaux de l'auteur durent toute sa vie et 70 ans après sa mort. Toute reproduction d'une œuvre sans le consentement de son auteur est une contrefaçon.</p>
<p><b>Marque</b> : la propriété d'une marque s'acquiert par son enregistrement auprès de l'Institut national de la propriété industrielle (INPI), pour une durée de dix ans indéfiniment renouvelable.</p>`,src:"Sources : Code civil ; Code de la propriété intellectuelle (Légifrance) ; INPI."}],
 qs:[
 {id:"q3",n:3,pts:4,h:"Expliquez le démembrement de la propriété de la maison de Chinon, puis indiquez si le grand-père peut louer la maison et si Sophie peut la vendre seule.",
  corr:`<p>La propriété de la maison est <b>démembrée</b> : ses attributs sont répartis entre deux personnes. Le grand-père, <b>usufruitier</b>, dispose de l'<b>usus</b> et du <b>fructus</b> : il peut utiliser la maison et en percevoir les fruits (article 578). Sophie, <b>nue-propriétaire</b>, dispose de l'<b>abusus</b> : elle est propriétaire du bien, mais ne peut ni l'utiliser ni en percevoir les revenus tant que dure l'usufruit.</p>
<p>Le grand-père peut donc <b>louer la maison</b> et percevoir les loyers : c'est l'exercice de son fructus. Il doit cependant en conserver la substance, c'est-à-dire l'entretenir sans la dégrader.</p>
<p>Sophie, en revanche, ne peut pas <b>vendre seule</b> la pleine propriété de la maison : elle ne détient que la nue-propriété. Elle pourrait vendre sa seule nue-propriété, ou vendre la maison entière avec l'accord de son père. À la mort de celui-ci, l'usufruit s'éteindra et Sophie deviendra pleine propriétaire.</p>`,
  bar:[["Démembrement : usufruit (usus + fructus) / nue-propriété (abusus)",1.25,["demembre","usufruit","nue-propriete","usus","fructus","abusus"]],
   ["Le grand-père peut louer et percevoir les loyers (fructus), en conservant la substance",1,["louer","loyer","fructus","substance"]],
   ["Sophie ne peut pas vendre seule la pleine propriété (accord nécessaire ou vente de la nue-propriété)",1.25,["ne peut pas vendre","accord","seule","nue-propriete"]],
   ["Fin de l'usufruit au décès : pleine propriété",0.5,["deces","pleine propriete","s'eteindra"]]]},
 {id:"q4",n:4,pts:4,h:"Montrez que Lina est titulaire d'un droit d'auteur sur son logo, malgré l'absence de formalités, et qu'elle peut agir contre la boutique.",
  corr:`<p>Le logo de Lina est un <b>bien incorporel</b> : c'est une œuvre de l'esprit, protégée par le <b>droit d'auteur</b>.</p>
<p>Selon l'article L111-1 du Code de la propriété intellectuelle, l'auteur jouit d'un droit de propriété incorporelle sur son œuvre <b>du seul fait de sa création</b> : aucune formalité n'est nécessaire, à condition que l'œuvre soit <b>originale</b>, c'est-à-dire qu'elle porte l'empreinte de la personnalité de son auteur. Le renard stylisé créé par Lina est original : elle est donc titulaire d'un droit d'auteur, malgré l'absence de dépôt.</p>
<p>Ce droit comporte des <b>droits patrimoniaux</b>, qui lui permettent d'autoriser ou d'interdire la reproduction de son œuvre et d'en tirer un revenu, et des <b>droits moraux</b>, comme le droit au respect de son œuvre et de son nom. La boutique a reproduit le renard sur des tasses sans son consentement : c'est une <b>contrefaçon</b>. Lina peut exiger l'arrêt des ventes et obtenir des dommages et intérêts.</p>`,
  bar:[["Logo = œuvre de l'esprit, bien incorporel protégé par le droit d'auteur",1,["oeuvre de l'esprit","droit d'auteur","incorporel"]],
   ["Protection du seul fait de la création, sans formalité, condition d'originalité",1.25,["seul fait de sa creation","sans formalite","aucune formalite","original"]],
   ["Droits patrimoniaux et droits moraux",0.75,["patrimoniaux","moraux","moral"]],
   ["Reproduction sans consentement = contrefaçon, arrêt des ventes et dommages et intérêts",1,["contrefacon","dommages","arret"]]]},
 {id:"q5",n:5,pts:3,h:"Expliquez pourquoi Lina aurait intérêt à déposer sa marque « Fox & Papier » à l'INPI.",
  corr:`<p>Le droit d'auteur protège le dessin du renard, mais il ne protège pas le <b>nom commercial</b> « Fox & Papier » en tant que signe distinctif de ses produits. Pour cela, Lina doit déposer une <b>marque</b>.</p>
<p>Contrairement au droit d'auteur, la propriété d'une marque ne naît pas de la création : elle s'acquiert par l'<b>enregistrement</b> auprès de l'<b>INPI</b>. Ce dépôt lui donnerait un droit exclusif d'utiliser « Fox & Papier » pour ses carnets pendant <b>dix ans</b>, indéfiniment renouvelable. Elle pourrait ainsi empêcher un concurrent d'utiliser le même nom et agir en contrefaçon. La marque deviendrait aussi un élément de valeur de son activité, qu'elle pourrait vendre ou concéder.</p>`,
  bar:[["Le droit d'auteur ne protège pas le nom comme signe distinctif : nécessité d'une marque",0.75,["marque","nom","signe distinctif"]],
   ["Propriété acquise par enregistrement à l'INPI (et non par la création)",1,["inpi","enregistrement","depot"]],
   ["Effets : monopole de dix ans renouvelable, action en contrefaçon, valeur",1.25,["dix ans","10 ans","renouvel","exclusif","contrefacon"]]]},
 {id:"q6",n:6,pts:3,h:"Indiquez combien de temps les droits patrimoniaux de Lina sur son logo seront protégés, et ce qu'ils deviendront à son décès.",
  corr:`<p>Les droits patrimoniaux de l'auteur durent <b>toute sa vie</b> et <b>70 ans après sa mort</b>. Lina pourra donc exploiter son logo, autoriser ou interdire sa reproduction et en tirer des revenus durant toute sa vie.</p>
<p>Les droits patrimoniaux ont une valeur pécuniaire : à son décès, ils seront <b>transmis à ses héritiers</b>, qui en bénéficieront pendant 70 ans. Ensuite, l'œuvre tombera dans le <b>domaine public</b> et pourra être librement utilisée, dans le respect des droits moraux. Ceux-ci, attachés à la personne de l'auteur, sont <b>perpétuels</b> : le nom de Lina devra toujours être respecté.</p>`,
  bar:[["Durée : toute la vie de l'auteur et 70 ans après sa mort",1.25,["70 ans","toute sa vie"]],
   ["Transmission des droits patrimoniaux aux héritiers",0.75,["heritier","transmis"]],
   ["Domaine public ensuite ; droits moraux perpétuels",1,["domaine public","perpetuel"]]]}
 ]}]}
]});
