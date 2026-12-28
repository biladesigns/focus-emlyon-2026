# Journal SEO, focus-emlyon.com

Créé le 21/09/2026. À relire **en entier** au début de chaque revue mensuelle,
avant de regarder la moindre donnée (routine §5).

---

## Partie A, décisions engageantes

### 21/09/2026, toute donnée Search Console antérieure est inexploitable

Toutes les URLs sauf `/` renvoyaient une 404 Hostinger : `/contact`,
`/portfolio`, `/prestations`, `/mentions-legales`. Vérifié en relevant les
codes HTTP un par un. La navigation interne masquait le problème, React
Router la gère côté client, donc rien ne se voyait en naviguant sur le site.

Conséquence : Google n'a jamais pu indexer autre chose que la page d'accueil.
Toute analyse de positions ou d'impressions sur les pages internes avant la
correction porte sur des pages que Google ne pouvait pas atteindre.

**Ne pas conclure quoi que ce soit** des données antérieures au redéploiement
du `.htaccess`. Attendre un cycle de recrawl complet avant la première vraie
revue.

### 21/09/2026, pas de publication automatique d'articles

Décision de ne PAS mettre en place un cron publiant un article par jour.

Trois raisons, dans l'ordre d'importance :

1. La politique Google « scaled content abuse » est neutre sur la méthode :
   ce qui compte est le volume, l'intention et la valeur, pas l'outil. Passer
   un site de 7 pages à plus de 300 en un an, en publication automatique et
   sans relecture, avec pour objectif affiché d'obtenir des devis, c'est le
   profil exact des sites désindexés par action manuelle en mars 2024.
2. La routine §2 rend obligatoire l'examen de la SERP avant d'écrire.
   Un cron ne peut pas faire cet arbitrage. Cette règle a été écrite après un
   échec réel, la contourner par automatisation revient à la supprimer.
3. La routine §3.1 impose de vérifier qu'une page n'existe pas déjà. En
   publication automatique, la cannibalisation est une question de semaines.

**Décision révisée le 23/09/2026.** Mathieu a choisi la publication
automatique en connaissance de cause, le risque lui ayant été exposé
explicitement. La décision lui appartient, elle est donc appliquée.

Garde-fous en place, à ne pas retirer sans décision écrite :
- l'agent n'écrit QUE s'il trouve une SERP réellement faible. Ne rien
  publier un jour donné est un résultat attendu, pas un échec ;
- il vérifie l'absence de doublon avant d'écrire ;
- il lui est interdit d'inventer un tarif, un délai, un nombre de clients
  ou une référence FOCUS ;
- il doit faire passer `npm run build` avant de pousser, le build échouant
  volontairement si le frontmatter est incomplet ;
- il journalise ici la SERP observée qui justifie chaque publication.

Fait important qui réduit le risque : **le site se déploie à la main.**
L'agent pousse sur `main`, rien n'atteint la production tant que Mathieu
n'a pas fait `npm run build` puis uploadé `dist/`. La publication reste
donc sous son contrôle de fait.

Le risque résiduel assumé : la politique Google « scaled content abuse »
vise le volume et l'intention, pas l'outil. Si le rythme de publication
devient élevé et que les articles ne sont pas relus, le profil du site se
rapproche de celui des sites désindexés en mars 2024. **À surveiller au
point hebdomadaire :** si le nombre d'articles publiés dépasse nettement
ce qu'un humain peut relire, ramener la cadence.

### 21/09/2026, aucune mesure d'audience installée

Le site n'a ni Umami, ni Plausible, ni Matomo, ni GA. La routine §1bis impose
de connaître la part réelle du SEO avant d'y investir. Elle est aujourd'hui
non mesurable.

Tant que ce n'est pas corrigé, toute priorisation SEO est un pari. À traiter
avant la première revue.

### 21/09/2026, mesure d'audience : Umami, pas Google Analytics

La politique de confidentialité du site affirme qu'aucun cookie de tracking
n'est utilisé. Installer GA rendrait cette page fausse et imposerait un
bandeau de consentement, qui coûte des visiteurs.

Umami est sans cookie et sans donnée personnelle : pas de bandeau, et la
politique reste vraie. **Ne repropose pas GA sur ce site** sans avoir d'abord
réécrit la politique de confidentialité et ajouté un bandeau conforme.

### 21/09/2026, plus aucun chiffre de vues sur le site

« 68 700 vues » mesurait l'audience des clients de FOCUS, pas sa capacité à
livrer. Un prospect n'achète pas des vues, et 68 700 sur dix films fait
environ 7 000 par vidéo : trop peu pour convaincre, et intransférable à son
propre événement.

Remplacé par « 10 productions livrées », calculé depuis les données du
portfolio, donc impossible à laisser périmer. Deux projets portaient aussi
des vues écrites en dur (125K, 89K) qui n'étaient plus affichées nulle part.

**Le bon chiffre reste à trouver** : le délai de livraison d'un aftermovie
est le meilleur candidat, c'est le critère d'achat décisif sur ce produit.
En attente des chiffres réels de Mathieu.

### 23/09/2026, premier article : le creneau etudiant, pas le generique

SERP observee avant d'ecrire, comme l'impose la routine §2.

**« prix aftermovie » : mur commercial, abandonne.** La premiere page est
tenue par des agences video dediees (Global Films, Kactus, Cliple,
Mvoproduction, Komuniweb, WePlus). Elles ont des sites entiers sur ce sujet.
Aucune qualite de redaction ne comble cet ecart. **Ne repropose pas cette
requete** tant que le domaine n'a pas d'autorite.

**« aftermovie + gala etudiant / BDE » : SERP faible, retenu.** La page est
occupee par des prestataires d'evenementiel (salle, animation, photo) qui ne
font pas de video, par des agences corporate qui s'adressent a des marques, et
par des videos YouTube. Personne n'a ecrit le guide destine a une association
etudiante qui veut faire filmer son evenement.

L'angle commercial est net : les agences annoncent 5 000 a 20 000 €, un BDE
n'a pas ce budget. FOCUS est une association etudiante qui filme des
evenements etudiants, la legitimite est reelle et non fabriquee.

Article publie : `/articles/aftermovie-gala-etudiant-budget-delais`.
Requete visee : « aftermovie gala etudiant ». Longue traine assumee, faible
volume, mais trafic qualifie : le lecteur est un prospect.

**A verifier a la revue d'octobre** : impressions et position moyenne sur
cette requete. Si la page monte en impressions sans bouger en position, c'est
que Google la teste, pas qu'elle approche (routine §1). Ne pas conclure trop
tot.

Ce qui invaliderait la decision : zero impression apres six semaines
d'indexation confirmee, ce qui signifierait que la requete n'a pas de volume
reel et qu'il faut viser plus large.

### 23/09/2026, premieres donnees Search Console reelles

Relevees directement dans la GSC, periode 21/06 au 20/09/2026.

- 20 clics, 334 impressions, CTR 6 %, position moyenne 7,2.
- **Pages** : `focus-emlyon.com/` fait 20 clics et 329 impressions. La
  variante `www.` fait 5 impressions. **Aucune autre page n'a jamais recu
  une seule impression.** Ni portfolio, ni prestations, ni contact.
- **Indexation** : 1 page dans l'index, 4 non indexees (2 redirections,
  1 introuvable 404, 1 canonique). Google ne connait que 5 URLs.
- **Sitemap** : soumis le 28/12/2025, **derniere lecture le 20/01/2026**,
  soit huit mois sans relecture.
- **Requetes** : sur 17 requetes nommees, une seule est commerciale
  (« entreprise montage video lyon », 1 impression, 0 clic). Tout le reste
  est navigationnel : focus emlyon, focus lyon, focus association.

Lecture : ces chiffres confirment le diagnostic du 21/09. Google a lu le
sitemap en janvier, a trouve des 404 sur toutes les routes internes, et
n'est jamais revenu. Le site n'a donc jamais capte la moindre demande
commerciale, non par manque de contenu, mais parce qu'il n'y avait rien
d'atteignable a indexer.

Precaution de lecture : la somme des clics par requete nommee (2) est tres
inferieure au total (20), les requetes rares etant anonymisees. La part
marque contre hors-marque n'est donc PAS mesurable ici, conformement au
piege documente dans la routine. Ne pas en tirer de pourcentage.

### 24/09/2026, deuxieme article : le territoire WEI, pas encore le gala a nouveau

Territoire explore : evenements etudiants, sous-theme WEI / voyage
d'integration. Choisi pour deux raisons : different du territoire couvert
la veille (gala), et coherent avec la saisonnalite de fin septembre, periode
ou les WEI se calent pour un depart en octobre.

8 requetes candidates testees en recherche web reelle : « aftermovie WEI
weekend integration prix », « videaste WEI ecole de commerce », « aftermovie
WEI budget association etudiante », « captation video WEI integration BDE »,
« comment trouver un videaste pour son WEI », « budget videaste WEI combien
coute », « filmer voyage integration etudiant conseils », « prix aftermovie »
(deja exclue le 23/09).

**SERP observee, requete par requete :**

- « aftermovie WEI » (variantes) : uniquement des aftermovies YouTube publies
  par des ecoles elles-memes, et des sites d'organisation de sejours WEI
  (planete-wei.com, zetrip.fr, funbreak.fr) qui vendent le voyage, pas la
  video. Aucun prestataire video n'a de page dediee a ce sujet.
- « comment trouver un videaste pour son WEI » : la premiere page renvoie
  des annuaires generalistes de freelances (Gens de Confiance, Linkaband,
  FlashBiz) et des guides pour choisir un videaste de mariage ou
  d'entreprise. Rien ecrit pour une association etudiante qui organise un
  WEI specifiquement.
- « budget videaste WEI combien coute » : melange de guides de prix videaste
  mariage/entreprise (hors sujet pour un BDE) et d'un article funbreak.fr
  sur le cout global du sejour WEI, pas de la video. Aucune page ne repond
  a la question posee.
- Fait interessant trouve en cours de recherche : zetrip.fr, dans son
  article « Tendances WEI 2026 », affirme qu'un videaste ou photographe
  professionnel suit desormais la quasi-totalite des WEI, pour un budget
  moyen annonce de 500 a 800 €. Chiffre attribue explicitement a cette
  source dans l'article, ce n'est pas une donnee FOCUS.

**Mur commercial : aucun.** Pas d'agence video avec un site entier sur ce
sujet, contrairement a « prix aftermovie » generique. SERP faible, retenue.

Article publie : `/articles/aftermovie-wei-budget-videaste`. Requete visee :
« aftermovie WEI ». Angle : ce qui differe d'un gala (duree de presence sur
plusieurs jours, hebergement du videaste, droit a l'image plus sensible en
contexte de soiree, format vertical pour Instagram/TikTok).

Maillage : lien ajoute depuis le nouvel article vers l'article gala du
23/09, et reciproquement, un lien a ete ajoute a la fin de l'article gala
vers le nouvel article WEI, pour qu'aucun des deux ne reste orphelin.

**A verifier a la revue d'octobre**, comme pour l'article du 23/09 :
impressions et position sur « aftermovie WEI ». Meme reserve : une hausse
d'impressions sans hausse de position veut dire que Google teste la page,
pas qu'elle progresse.

### 25/09/2026, troisième article : territoire recrutement, plus l'événementiel

Territoire exploré : associations et clubs, sous thème recrutement de
nouveaux membres, différent des deux premiers articles qui portaient sur
la couverture d'un événement (gala le 23/09, WEI le 24/09). Choisi pour
deux raisons : territoire encore non traité, et cohérent avec la
saisonnalité de fin septembre, période de campagne d'adhésion et de forum
des assos dans la quasi totalité des écoles.

10 requêtes candidates testées en recherche web réelle : « vidéo de
recrutement association étudiante BDE », « comment recruter nouveaux
membres association étudiante avec une vidéo », « film de présentation
junior entreprise », « vidéo teaser recrutement bureau association
étudiante », « vidéo forum des associations étudiantes », « budget vidéo
recrutement BDE combien ça coûte », « vidéaste pour association étudiante
Lyon », « vidéo de présentation club sportif étudiant recrutement »,
« comment faire une vidéo teaser pour candidater au bureau BDE », « teaser
vidéo recrutement BDE prix », « vidéaste association étudiante devis ».

**SERP observée, requête par requête :**

- « film de présentation junior entreprise » et « budget/teaser vidéo
  recrutement BDE prix » : **mur commercial**, mêmes agences vidéo
  corporate que sur « prix aftermovie » (topovideo, playplay, pixmove,
  mavideocorporate, biux.fr, jumpstartstudio, etc.), toutes répondent à
  une entreprise qui recrute des salariés, pas à une association
  étudiante. Dès qu'une requête contient « recrutement » + « vidéo » +
  « prix »/« budget », elle tombe dans ce mur générique marque employeur.
  Abandonné, comme prévu par la décision du 23/09.
- « vidéaste association étudiante devis » : un concurrent direct existe
  (rsfilmmaking.fr/associations, page dédiée « vidéaste et réalisation de
  vidéos associatifs »), mais générique associations, pas spécifique
  étudiant ni recrutement. Signal faible, pas un mur.
- « vidéo de présentation club sportif étudiant recrutement », « comment
  faire une vidéo teaser pour candidater au bureau BDE » : mauvaise
  intention de requête (CV vidéo de sportif pour être recruté par un
  club, candidature individuelle), écartées car hors sujet de l'offre
  FOCUS.
- **« vidéo de recrutement association étudiante » (phrase exacte) : SERP
  faible, retenue.** Résultats seulement institutionnels et génériques
  (Panopto pour l'admission universitaire, CNAM/ESGT, capcampus,
  LaToileScoute), aucune agence vidéo dédiée, aucun média. Personne n'a
  écrit le guide du teaser de recrutement pour une association
  étudiante, à la différence de la vidéo marque employeur d'entreprise
  qui, elle, est un territoire saturé.

Article publié : `/articles/video-recrutement-association-etudiante`.
Requête visée : « vidéo de recrutement association étudiante ». Angle :
distinguer ce format d'un aftermovie d'événement et d'une vidéo marque
employeur corporate, calendrier de tournage en amont de la campagne
(filmer la vie de l'asso plusieurs semaines avant, pas en urgence),
brief, droit à l'image des membres identifiés qui témoignent.

Maillage : liens réciproques ajoutés entre ce nouvel article et les deux
articles événementiels (gala du 23/09, WEI du 24/09), lien vers /contact
en place, `npm run build` vérifié avant push.

**À vérifier à la revue d'octobre**, comme pour les deux premiers
articles : impressions et position sur « vidéo de recrutement association
étudiante ». Même réserve : une hausse d'impressions sans hausse de
position signifie que Google teste la page, pas qu'elle progresse.

### 26/09/2026, quatrième article : territoire avant/après la prestation, pas encore un quatrième type d'événement

Territoire exploré : avant et après la prestation (comment briefer un
vidéaste, quoi demander dans un devis, exploitation de la vidéo, durée de
conservation des rushes), différent des trois premiers articles qui
portaient tous sur un type d'événement ou une association (gala, WEI,
recrutement). Choisi pour sortir du seul axe « événement étudiant » et
couvrir un moment du parcours client pas encore traité : celui où un
prospect a déjà compris qu'il veut une vidéo, et cherche comment cadrer sa
demande.

8 requêtes candidates testées en recherche web réelle : « comment briefer
un vidéaste pour un événement étudiant », « quoi demander dans un devis
vidéo événementiel », « combien de temps garder les rushes vidéo après un
tournage », « que faire des vidéos après un événement étudiant réseaux
sociaux », « délai de livraison aftermovie combien de temps », « questions
à poser avant de signer un devis vidéo événementiel », « cahier des
charges vidéo événement associatif », « comment choisir un vidéaste pour
son événement étudiant ». Deux requêtes de vérification supplémentaires :
« brief vidéaste BDE association étudiante modèle » et « cahier des
charges vidéo BDE association étudiante ».

**SERP observée, requête par requête :**

- « quoi demander dans un devis vidéo événementiel », « délai de livraison
  aftermovie combien de temps », « questions à poser avant de signer un
  devis vidéo événementiel », « comment choisir un vidéaste pour son
  événement étudiant » : **mur commercial**, mêmes agences vidéo corporate
  que sur les recherches précédentes (globalfilms, biux, cliple,
  topovideo, leafproduction, videodevis, dm-video, etc.), toutes
  génériques entreprise ou mariage, aucune spécifique étudiant. Abandonné.
- « combien de temps garder les rushes vidéo après un tournage » : SERP
  faible (forums de monteurs, écoles de post-production) mais mauvaise
  intention de requête, l'audience est celle des professionnels de la
  vidéo qui archivent leur travail, pas celle d'une association qui
  embauche un prestataire. Écarté, hors sujet de l'offre FOCUS.
- « que faire des vidéos après un événement réseaux sociaux » : SERP
  occupée par des agences événementielles généralistes (stratégie
  réseaux sociaux d'un événement), intention diffuse, pas centrée sur la
  vidéo elle-même. Signal faible mais peu exploitable en l'état.
- « cahier des charges vidéo événement associatif » : mélange de modèles
  de CDC vidéo génériques et de CDC événementiel générique, aucun des deux
  ne couvre la combinaison vidéo + associatif étudiant. Signal faible,
  retenu comme piste secondaire mais pas prioritaire.
- **« comment briefer un vidéaste pour un événement étudiant » : SERP
  faible, retenue.** La requête générique (« comment briefer un
  vidéaste ») est tenue par des agences corporate (topovideo, braave,
  agence-maverick) qui parlent de charte de marque et de codecs de
  diffusion TV, hors sujet pour un BDE. Vérification complémentaire :
  « brief vidéaste BDE association étudiante modèle » et « cahier des
  charges vidéo BDE association étudiante » ne renvoient QUE des guides
  génériques de création d'association (HelloAsso, AssoConnect,
  L'Étudiant), aucun ne mentionne le brief vidéo. Personne n'a écrit ce
  guide pour une association étudiante.

Article publié : `/articles/briefer-videaste-evenement-etudiant`. Requête
visée : « briefer un vidéaste événement étudiant ». Angle : les cinq
informations à réunir avant le premier contact, le déroulé minute par
minute, les visages à ne pas manquer, le format de sortie à décider avant
le tournage, les références plutôt que des consignes vagues, et le droit
à l'image comme ligne à ne pas oublier dans le brief.

Maillage : liens réciproques ajoutés depuis et vers les trois articles
existants (gala du 23/09, WEI du 24/09, recrutement du 25/09), lien vers
`/contact` en place, `npm ci` puis `npm run build` vérifiés avant push.

**À vérifier à la revue d'octobre**, comme pour les trois premiers
articles : impressions et position sur « briefer un vidéaste événement
étudiant ». Même réserve : une hausse d'impressions sans hausse de
position signifie que Google teste la page, pas qu'elle progresse.

### 27/09/2026, cinquième article : territoire technique et juridique, la musique plutôt que le droit à l'image

Territoire exploré : technique et juridique (droit à l'image, musique et
droits, format et durée, livrables, sous-titres), différent des quatre
premiers articles qui portaient tous sur un type d'événement, une
association, ou le brief en amont. Choisi pour sortir de l'axe « parcours
client » et couvrir un point technique concret que les quatre premiers
articles mentionnent en passant (la musique dans le brief, le format
vertical) sans jamais le traiter au fond.

9 requêtes candidates testées en recherche web réelle : « droit à l'image
événement étudiant vidéo autorisation », « autorisation droit à l'image
étudiant modèle association BDE », « droit à l'image soirée étudiante
alcool photo vidéo », « quelle musique utiliser aftermovie sans droit
d'auteur », « musique libre de droit vidéo événementiel Instagram TikTok »,
« format vertical aftermovie réseaux sociaux », « combien de temps doit
durer un aftermovie », « livrables vidéo événement définition rushes
montage brut », « sous-titres vidéo événementielle réseaux sociaux
obligatoire ». Trois requêtes de vérification supplémentaires sur le
territoire musique : « peut-on utiliser une musique connue dans son
aftermovie droit d'auteur », « SACEM diffusion vidéo événement étudiant
musique », « aftermovie musique connue démonétisé YouTube Instagram coupé
son ».

**SERP observée, requête par requête :**

- « combien de temps doit durer un aftermovie » : **mur commercial**, la
  première page est tenue par des agences vidéo dont une lyonnaise
  (eoprod, studiok7.fr à Lyon, cliple, alfevents, clakprod, oopercast,
  peuplades.tv), toutes avec une page dédiée à la définition et à la durée
  d'un aftermovie. Abandonné.
- « format vertical aftermovie réseaux sociaux » : SERP occupée par des
  guides génériques de formats réseaux sociaux (metricool, digital-passengers,
  youlovewords) et des agences corporate (libelluleproductions, arimedias,
  krangfilms, lesasfrenchies) qui traitent le sujet en général, pas
  spécifiquement pour un aftermovie étudiant. Signal faible mais peu
  différenciant, écarté au profit d'une requête plus nette.
- « sous-titres vidéo événementielle réseaux sociaux obligatoire » : SERP
  tenue par des outils de sous-titrage (checksub, keepitsimple) et des
  agences (videomenthe, axio-formation, clakprod, mygustav, webfrance),
  proche d'un mur commercial d'éditeurs de logiciels. Abandonné.
- « livrables vidéo événement définition rushes montage brut » : mélange de
  sites de définition généralistes et d'agences corporate (aceproductions,
  tulipfilms, studiowebcast), pas d'angle étudiant. Signal faible, écarté
  au profit d'une requête plus nette.
- « droit à l'image événement étudiant » et « autorisation droit à l'image
  étudiant modèle association BDE » : **mur d'autorité et de templates**,
  tenu par des sites institutionnels (associations.gouv.fr, CCI, académies)
  et des mines de modèles génériques (edusign, dpo-partage, associationmodeemploi,
  juristique.org). Trop saturé pour espérer un positionnement, abandonné.
- « droit à l'image soirée étudiante alcool photo vidéo » : SERP faible
  mais matière insuffisante pour un article distinct de ce que l'article
  WEI du 24/09 couvre déjà sur ce point (« droit à l'image plus sensible en
  contexte de soirée »). Écarté pour éviter la cannibalisation.
- **« quelle musique utiliser aftermovie sans droit d'auteur » et ses
  variantes (SACEM, Content ID, « libre de droits ») : SERP faible,
  retenue.** Aucune agence vidéo ni média n'a écrit ce guide pour un
  aftermovie étudiant. Les résultats sont soit des banques de musique
  (envato, pixabay, musicscreen) qui vendent un produit sans expliquer le
  droit, soit des cabinets d'avocats et sites institutionnels (CNC, enssib,
  associations.gouv.fr, alwy-lawyers, kohenavocats.com) qui traitent le
  droit d'auteur musical en général, sans jamais le relier à un aftermovie
  ni à la confusion fréquente entre la déclaration SACEM de la soirée et
  les droits de synchronisation nécessaires pour la vidéo publiée après
  coup. Cette confusion précise, vérifiée via trois recherches
  complémentaires, n'est traitée nulle part.

Article publié : `/articles/musique-aftermovie-droit-auteur`. Requête
visée : « musique aftermovie droit d'auteur ». Angle : les deux droits à
réunir (éditeur et producteur), ce que fait réellement Content ID,
pourquoi la SACEM de la soirée ne couvre pas la vidéo publiée après, ce
que signifie vraiment « libre de droits », et comment vérifier ce point
dans un devis vidéaste.

Maillage : liens réciproques ajoutés depuis et vers les trois articles
événementiels existants (gala du 23/09, WEI du 24/09) et l'article brief
du 26/09, lien vers `/contact` en place, `npm ci` puis `npm run build`
vérifiés avant push.

**À vérifier à la revue d'octobre**, comme pour les quatre premiers
articles : impressions et position sur « musique aftermovie droit
d'auteur ». Même réserve : une hausse d'impressions sans hausse de
position signifie que Google teste la page, pas qu'elle progresse.

### 28/09/2026, territoire entreprises à Lyon : mur commercial confirmé sur toute la ligne, amélioration d'article à la place

Territoire exploré : entreprises à Lyon (séminaire, conférence, salon, film
de recrutement, témoignage client), seul grand territoire de la liste
encore jamais testé. 8 requêtes candidates testées en recherche web
réelle : « captation vidéo séminaire entreprise Lyon prix », « film de
recrutement entreprise Lyon vidéo », « vidéo témoignage client entreprise
Lyon », « captation conférence entreprise vidéaste budget », « vidéaste
étudiant entreprise Lyon », « vidéo entreprise petit budget alternative
agence vidéo », « filmer salon professionnel stand entreprise vidéo
aftermovie », « faire filmer un événement entreprise par une association
étudiante avantages ». Deux requêtes de vérification : « vidéo entreprise
réalisée par des étudiants qualité professionnelle », « pourquoi faire
appel à une école de commerce pour une vidéo entreprise ».

**SERP observée : mur commercial sur toutes les requêtes**, sans
exception. Dès qu'une requête associe « entreprise » et « Lyon » à
« vidéo »/« captation », la première page est occupée par des agences
lyonnaises dédiées avec des pages entières sur le sujet (monolith-video,
lesfilmsdegustave, teazit, kabocharts, bluevista, pioucube,
francoisxavierdriant, lucassajot, awastudio, biux, le-scribe-audio,
ned-photographie), certaines affichant même des tarifs précis (dès 450 à
875 € pour une captation simple, 2 100 € pour une conférence multicaméra).
Même les angles de niche testés (vidéaste étudiant, association étudiante
qui filme pour des entreprises) ne trouvent aucune page vide : soit des
annuaires de freelances génériques, soit rien de spécifique à retenir.
**Aucune requête retenue.** Conclusion cohérente avec le mur déjà
documenté le 23/09 et le 25/09 sur « prix aftermovie » et « budget vidéo
recrutement BDE » : toute requête orientée entreprise + Lyon + budget est
un territoire saturé par des agences professionnelles, à la différence des
requêtes orientées association étudiante qui restent vides.

**Niveau 2 appliqué** sur l'article du 23/09
(`/articles/aftermovie-gala-etudiant-budget-delais`), le premier publié et
le plus exposé à ce mur générique :
1. Comblé un manque de couverture réel : l'article ne mentionnait jamais
   le format vertical (Instagram/TikTok/stories), alors que les deux
   articles voisins (WEI du 24/09, recrutement du 25/09) le traitent
   comme un point important. Ajout d'une section « Pensez au format avant
   même le tournage ».
2. Ajouté un lien interne depuis une page bien plus importante que
   `/articles` : la carte « Aftermovie » de la page `/prestations`
   (composant `Services.tsx`) ne pointait vers aucun article. Elle pointe
   désormais vers cet article. C'est la première fois qu'une page de
   service commerciale relie vers un article de blog, jusqu'ici les
   articles n'étaient atteignables que depuis le lien « Articles » du
   header et entre eux.

Trouvaille utile trouvée en cours de recherche, sans lien direct avec la
tâche du jour mais à connaître : l'association **Ligne 2 Mire (L2M)**,
créée en 1991, était *l'* association audiovisuelle officielle d'emlyon
avant FOCUS. Selon un article de Mediacités (01/10/2024), l'école l'a
dissoute en octobre 2024 après une affaire de vidéos jugées humiliantes et
à caractère sexuel diffusées en interne. Plusieurs pages tierces avec une
autorité réelle référencent encore L2M comme association audiovisuelle
d'emlyon sans mentionner FOCUS : la page officielle
`em-lyon.com/en/student-associations`, `emlyon-alumni.com/en/group/l2m`,
et un article de « Monsieur Écoles de Commerce ». Sur le plan SEO pur,
ça veut dire qu'une recherche du type « association audiovisuelle emlyon »
peut encore renvoyer vers l'ancienne structure dissoute plutôt que vers
FOCUS, et qu'un lien depuis la page officielle de l'école vers
focus-emlyon.com n'existe apparemment pas. Sujet sensible (l'affaire de la
dissolution), à traiter avec Mathieu directement plutôt qu'à documenter
davantage ici : voir le message final.

### 28/09/2026, point hebdomadaire : cadence au seuil de vigilance, mesure d'audience toujours pas branchée

Revue du lundi. Aucun nouvel export Search Console trouvé dans le dépôt
depuis celui du 23/09 : impossible de vérifier positions, impressions ou
indexation cette semaine sans que Mathieu en fournisse un nouveau.

**Accès réseau sortant bloqué pour cette session.** Testé sur
`focus-emlyon.com` et sur `example.com` (témoin neutre) : les deux ont été
refusés par le proxy réseau de l'environnement. Impossible donc de relever
les codes HTTP en production ni de lire `sitemap.xml` en direct, ce que la
routine §2 demande pourtant. Contournement partiel via une recherche web
(`site:focus-emlyon.com`) : seule la page d'accueil ressort, ce qui est
cohérent avec l'état du 23/09 (1 page indexée sur 5 connues) mais n'est pas
une preuve d'indexation fiable, l'opérateur `site:` étant connu pour sous-
compter. **Si ce blocage se reproduit la semaine prochaine**, il faudra que
Mathieu ouvre l'accès réseau de cet environnement (menu de l'environnement
cloud, Modifier, accès réseau) pour que la revue hebdomadaire puisse à
nouveau vérifier le site en direct.

Vérifié localement, sans dépendance réseau : `npm ci` et `npm run build`
passent sans erreur, `dist/sitemap.xml` contient les 7 pages fixes et les
5 articles, `public/.htaccess` est bien copié dans `dist/`. Les 5 articles
publiés ont tous `brouillon: false`, aucun brouillon en attente.

Cadence : 5 articles publiés cinq jours de suite (23 au 27/09), le 28/09
étant une amélioration de l'article existant plutôt qu'un sixième article
neuf. Aucun des cinq n'a la moindre donnée de performance, la période GSC
connue s'arrêtant au 20/09, avant le premier article. C'est exactement le
seuil décrit dans la décision du 21/09 : « si le nombre d'articles publiés
dépasse nettement ce qu'un humain peut relire, ramener la cadence ».
Recommandation transmise à Mathieu dans le point de cette semaine, décision
laissée à sa main, pas prise ici.

Le Website ID Umami est toujours la valeur par défaut
(`REMPLACER_PAR_VOTRE_WEBSITE_ID`) dans `src/lib/analytics.ts`, sept jours
après la décision du 21/09 de l'installer. Tant qu'il n'est pas renseigné,
aucune des cinq publications ne peut être reliée à une visite réelle ni,
in fine, à une demande de devis.

### 29/09/2026, sixième article : territoire événements étudiants, le tournoi sportif plutôt que le gala ou le WEI à nouveau

Territoire exploré : événements étudiants, sous-thème compétition sportive
inter-écoles (tournoi, crit, coupe interne organisée par un Bureau des
Sports), différent des sous-thèmes déjà traités dans ce même grand
territoire (gala le 23/09, WEI le 24/09). Choisi parce que la liste des
territoires cite explicitement « raid sportif, tournoi, soirée
d'intégration, compétition inter-écoles » comme sous-thèmes distincts du
gala et du WEI, et que la saisonnalité de fin septembre correspond au
calendrier réel de plusieurs grands tournois inter-écoles de commerce
(Challenge Ecricome en avril, mais les BDS commencent leur saison sportive
et leurs premiers tournois internes dès la rentrée).

9 requêtes candidates testées en recherche web réelle : « aftermovie
tournoi sportif inter écoles de commerce », « captation vidéo crit inter
école commerce », « vidéaste tournoi sportif étudiant budget »,
« aftermovie compétition inter écoles de commerce », « vidéo soirée
d'intégration étudiante prix », « vidéaste bureau des sports école de
commerce BDS », « comment filmer un tournoi sportif inter-écoles
étudiant », « aftermovie crit business school prix », « vidéaste pour un
tournoi inter-écoles de commerce prix devis ». Trois requêtes de
vérification supplémentaires : « comment trouver un vidéaste pour un
événement sportif étudiant », « captation vidéo tournoi inter écoles
droit à l'image sportifs », « aftermovie tournoi sportif étudiant »
(phrase exacte).

**SERP observée, requête par requête :**

- « aftermovie tournoi sportif inter écoles de commerce », « aftermovie
  compétition inter écoles de commerce », « captation vidéo challenge
  ecricome » : uniquement des pages d'écoles ou d'associations qui
  présentent leur propre tournoi (TGO, LR Beach Cup, Challenge Ecricome,
  TEAMS), et des aftermovies déjà publiés sur YouTube ou Facebook par les
  organisateurs eux-mêmes. Aucun prestataire vidéo n'a de page dédiée à ce
  sujet précis.
- « vidéaste tournoi sportif étudiant budget » et « comment trouver un
  vidéaste pour un événement sportif étudiant » : mêmes symptômes que sur
  le territoire WEI du 24/09, à savoir des annuaires de freelances
  génériques (Linkaband, FlashBiz, ClicSoumission, LesBonsFreelances) et
  des vidéastes sport indépendants qui s'adressent à des clubs amateurs ou
  des marques (corentinbonnin.com, jpradel.com, emilelusant.com), jamais à
  une association étudiante qui organise elle-même la compétition.
- « vidéaste pour un tournoi inter-écoles de commerce prix devis » et
  « aftermovie crit business school prix » : mur de comparateurs
  génériques de tarifs vidéaste (codeur.com, starofservice, flashbiz,
  monpro, videastepro, ecoledesvideastes) et l'agence lyonnaise déjà
  repérée le 27/09 (studiok7.fr) sur une page aftermovie générique, aucune
  n'aborde la spécificité d'un tournoi multi-terrains.
- « captation vidéo crit inter école commerce », « vidéo soirée
  d'intégration étudiante prix », « vidéaste bureau des sports école de
  commerce BDS » : résultats hors sujet (pages pédagogiques,
  présentations institutionnelles de BDS sans angle vidéo) ou déjà
  couverts par l'article WEI existant (soirée étudiante). Écartées.
- « comment filmer un tournoi sportif inter-écoles étudiant » : guides
  techniques génériques de captation sportive (repaire.net, wearefamara,
  vuedestribunes), écrits pour un caméraman, pas pour l'association qui
  cherche à en embaucher un. Signal faible mais peu différenciant seul.
- « captation vidéo tournoi inter écoles droit à l'image sportifs » : mur
  d'autorité juridique (village-justice.com, fff.fr, regimbeau.eu,
  avocats), comme sur le droit à l'image générique déjà écarté le
  27/09. Traité comme sous-partie de l'article plutôt qu'en requête
  principale.

**Mur commercial : aucune agence vidéo avec une page dédiée à ce sujet
précis.** Les seuls murs rencontrés sont génériques (comparateurs de
tarifs vidéaste, annuaires de freelances, guides juridiques), pas
spécifiques à l'intersection tournoi sportif + association étudiante,
exactement le schéma déjà validé sur le territoire WEI. SERP faible
retenue.

Article publié : `/articles/aftermovie-tournoi-sportif-etudiant`. Requête
visée : « aftermovie tournoi sportif étudiant ». Angle : ce qui distingue
un tournoi (plusieurs terrains, plusieurs équipes dont certaines d'écoles
adverses, timing qui échappe à l'organisation) d'un gala ou d'un WEI, le
droit à l'image de participants qui n'appartiennent pas à l'association
organisatrice, et la mise en avant des sponsors, propre à ce format.

Maillage : liens réciproques ajoutés entre ce nouvel article et les
articles gala du 23/09 et brief vidéaste du 26/09 (qui listent déjà les
autres formats d'événements traités), lien interne du nouvel article vers
le WEI du 24/09 et le brief du 26/09, lien vers `/contact` en place.
`npm ci`, `npm run build` et `tsc --noEmit` vérifiés avant push.

**À vérifier à la revue d'octobre**, comme pour les cinq premiers
articles : impressions et position sur « aftermovie tournoi sportif
étudiant ». Même réserve que les fois précédentes : une hausse
d'impressions sans hausse de position signifie que Google teste la page,
pas qu'elle progresse.

### 30/09/2026, septième article : territoire associations et clubs, la vidéo de sponsoring plutôt que le recrutement ou l'événement

Territoire exploré : associations et clubs, sous-thème financement par
les sponsors (junior-entreprises, clubs culturels et humanitaires inclus
dans les candidates testées), différent du recrutement de membres déjà
traité le 25/09 et des types d'événements déjà couverts (gala, WEI,
tournoi). Choisi parce que c'était le dernier grand sous-thème du
territoire « associations et clubs » encore jamais testé.

12 requêtes candidates testées en recherche web réelle : « vidéo junior
entreprise présentation client étudiant », « aftermovie association
humanitaire étudiante vidéo », « vidéo pour convaincre des sponsors
association étudiante », « captation spectacle étudiant théâtre danse
association vidéo », « vidéo bilan de mandat association étudiante
partenaires », « film promotionnel junior entreprise gagner des
missions », « vidéo teaser dossier de sponsoring association étudiante
partenaires », « aftermovie collecte de fonds action humanitaire
étudiante », « vidéo sponsoring association étudiante trouver des
partenaires », « pourquoi ajouter une vidéo à son dossier de sponsoring
BDE », « vidéo teaser édition précédente convaincre sponsor entreprise »,
« dossier de sponsoring vidéo étudiant exemple ».

**SERP observée, requête par requête :**

- « vidéo junior entreprise présentation client » et « film promotionnel
  junior entreprise gagner des missions » : **mur commercial**, mêmes
  agences corporate déjà rencontrées sur les territoires précédents
  (playplay, mvoproduction, kabocharts, cliple, pixmove, mavideocorporate),
  toutes génériques entreprise, aucune angle junior-entreprise étudiante.
  Abandonné.
- « aftermovie association humanitaire étudiante » : **mur commercial**,
  agences aftermovie génériques (and-friends, agencevideocom, i3a,
  cliple, pause-b-films), même profil que le mur déjà documenté le
  23/09 sur « prix aftermovie ». Abandonné.
- « captation spectacle étudiant théâtre danse association » : **mur
  commercial dédié**, plusieurs prestataires ont une page entière sur la
  captation de gala de danse ou de spectacle associatif (xaleo.fr,
  anaphora-productions, video-spectacle.com avec grille tarifaire
  publique, slisproductions, captavideo). Abandonné.
- « vidéo bilan de mandat association étudiante partenaires » et
  « aftermovie collecte de fonds action humanitaire étudiante » :
  mauvaise intention de requête ou sujet hors offre vidéo (reporting
  associatif générique, financement humanitaire sans angle vidéo).
  Écartées.
- « vidéo sponsoring association étudiante trouver des partenaires » et
  « dossier de sponsoring vidéo étudiant exemple » : résultats uniquement
  textuels sur la structure d'un dossier de sponsoring (hubspot,
  helloasso, kisskissbankbank, wweeddoo, cairn) ou des plateformes de
  mise en relation (boostmybde, trouvermonsponsor), aucun ne traite la
  vidéo comme pièce jointe au dossier. Signal faible, confirmé par les
  deux requêtes suivantes.
- **« pourquoi ajouter une vidéo à son dossier de sponsoring BDE » et
  « vidéo teaser dossier de sponsoring association étudiante » : SERP
  faible, retenue.** Un seul résultat proche existe (un billet de blog
  d'une société de production, airvideeteauprod.substack.com, sur la
  vidéo comme outil de financement de projet), mais ce n'est pas une page
  dédiée à ce sujet précis pour une association étudiante, et le reste de
  la page reste tenu par des guides de rédaction du dossier écrit ou par
  des agences de teaser vidéo événementiel générique (topovideo,
  storyfox, picmediaprod, videotelling) qui parlent d'entreprises, pas
  d'associations qui démarchent des sponsors. Personne n'a écrit ce
  guide.

**Mur commercial confirmé sur les angles junior-entreprise, humanitaire et
spectacle culturel testés isolément**, comme sur les territoires
précédents dès qu'une requête ressemble à un format déjà vendu par une
agence dédiée. Signal faible net uniquement sur l'angle vidéo de
sponsoring, transversal à tous les types d'association.

Article publié : `/articles/video-dossier-sponsoring-association-etudiante`.
Requête visée : « vidéo dossier de sponsoring association étudiante ».
Angle : ce que la vidéo apporte que le dossier écrit ne transmet pas,
pourquoi elle diffère d'un aftermovie classique (public, durée, contenu),
le bon moment pour la préparer (à la fin de l'édition précédente, pas au
moment de démarcher), et le droit à l'image des partenaires dont le logo
apparaît.

Maillage : liens réciproques ajoutés depuis et vers les articles gala du
23/09, WEI du 24/09 et brief vidéaste du 26/09, lien simple (non
réciproque, cité pour le droit à l'image) vers l'article musique du
27/09, lien vers `/contact` en place. `npm ci`, `npm run build` et
`tsc --noEmit` vérifiés avant push.

**À vérifier à la revue d'octobre**, comme pour les six premiers
articles : impressions et position sur « vidéo dossier de sponsoring
association étudiante ». Même réserve que les fois précédentes : une
hausse d'impressions sans hausse de position signifie que Google teste la
page, pas qu'elle progresse.

**Rappel cadence, déjà signalé le 28/09** : ceci porte à 7 le nombre
d'articles publiés en 8 jours (23 au 30/09, seul le 28/09 ayant été une
amélioration plutôt qu'une nouvelle publication). Toujours aucune donnée
de performance disponible pour évaluer un seul de ces articles. La
décision de ralentir reste à la main de Mathieu, signalée à nouveau dans
le message final.

### 01/10/2026, huitième article : territoire avant/après la prestation, le cahier des charges plutôt que le brief à nouveau

Territoire exploré : avant et après la prestation, sous-thème cahier des
charges et comparaison de devis, déjà repéré le 26/09 comme « signal faible,
retenu comme piste secondaire mais pas prioritaire » sans avoir été exploité
depuis. Avant de s'y remettre, deux autres sous-thèmes ont été testés en
recherche web réelle et écartés.

**Essai 1, événements étudiants, sous-thème raid sportif** (distinct du
tournoi du 29/09 et du WEI du 24/09, explicitement cité dans la liste des
territoires) : « aftermovie raid étudiant école de commerce », « captation
vidéo raid sportif étudiant budget », « aftermovie 4L Trophy prix vidéaste »,
« vidéaste pour 4L Trophy équipage aftermovie », « comment filmer un raid
humanitaire étudiant ». Aucun mur commercial strict, mais surtout aucune
intention commerciale réelle : un raid étudiant façon 4L Trophy se filme
quasi systématiquement en autoproduction (GoPro par les participants), pas
par un prestataire embauché. Le seul résultat technique trouvé
(technicam.fr, page dédiée captation marathon/trail/raid) s'adresse à des
organisateurs de courses sportives grand public, pas à des associations
étudiantes. Écarté pour mauvais fit avec l'offre FOCUS, pas pour mur
commercial.

**Essai 2, événements étudiants, sous-thème concert/festival étudiant** :
« aftermovie concert étudiant école de commerce », « captation vidéo
festival étudiant association budget », « vidéaste soirée concert étudiante
droit à l'image artiste », « aftermovie passation de bureau association
étudiante ». Mur commercial confirmé sur concert et festival (i3a, eoprod,
stardust-group, biux, jumpstartstudio, slisproductions, komuniweb avec une
page dédiée « tarifs clip vidéo club, concert et festival »), mur d'autorité
générique sur le droit à l'image d'un artiste sur scène, et absence totale
de volume ou d'intention commerciale sur la passation de bureau (sujet
interne à l'association, pas un événement qu'on fait filmer). Écarté.

**Retour au cahier des charges**, confirmé par trois requêtes
supplémentaires : « cahier des charges vidéo événement associatif modèle »,
« modèle cahier des charges aftermovie BDE association étudiante devis »,
« "cahier des charges" vidéo association étudiante BDE », « comment
comparer plusieurs devis vidéaste événementiel association ». La dernière
tombe dans le même mur de comparateurs de tarifs déjà documenté le 26/09
(codeur.com, flashbiz, skiss, aoyos, picmediaprod, videotelling). Les
templates de cahier des charges vidéo existent (mars-videos.fr,
videostorytelling.fr, cahiersdescharges.com) mais tous génériques
entreprise, et les résultats croisant « BDE » ou « association étudiante »
ne renvoient que des guides de création d'association ou de dossiers de
subvention, jamais un cahier des charges vidéo. L'intersection précise
(cahier des charges vidéo + association étudiante qui consulte plusieurs
prestataires) n'est écrite nulle part. SERP faible confirmée, retenue.

Article publié :
`/articles/cahier-des-charges-video-association-etudiante`. Requête visée :
« cahier des charges vidéo association étudiante ». Angle : différence avec
le brief de l'article du 26/09 (le cahier des charges sert à consulter
plusieurs prestataires et comparer des devis, le brief sert à préparer le
tournage avec un vidéaste déjà choisi), ce que le document doit contenir,
comment lire objectivement des devis reçus (durée sur place, niveau de
montage, livrables, droits d'usage), le piège d'un document trop détaillé
qui bride la proposition du prestataire, et les cas où ce document est
inutile (un seul prestataire consulté, relation déjà établie).

Maillage : lien ajouté depuis le nouvel article vers le brief du 26/09, le
dossier de sponsoring du 30/09, le WEI du 24/09 et le tournoi du 29/09, lien
vers `/contact` en place. Lien réciproque ajouté depuis l'article brief du
26/09 vers le nouvel article, pour qu'il ne reste pas accessible uniquement
depuis lui-même. `npm ci`, `npm run build` et `tsc --noEmit` vérifiés avant
push.

**À vérifier à la revue d'octobre**, comme pour les sept premiers articles :
impressions et position sur « cahier des charges vidéo association
étudiante ». Même réserve que les fois précédentes : une hausse
d'impressions sans hausse de position signifie que Google teste la page,
pas qu'elle progresse.

**Rappel cadence, déjà signalé le 28/09 et le 30/09** : ceci porte à 8 le
nombre d'articles publiés en 9 jours (23/09 au 01/10, seul le 28/09 ayant
été une amélioration plutôt qu'une nouvelle publication). Toujours aucune
donnée de performance disponible pour évaluer un seul de ces articles. La
décision de ralentir reste à la main de Mathieu.

### 02/10/2026, neuvième article : territoire événements étudiants, le business game et le hackathon plutôt que le gala, le WEI ou le tournoi à nouveau

Territoire exploré : événements étudiants, sous-thème compétition
académique ou professionnelle inter-écoles (business game, hackathon,
concours de pitch), distinct du tournoi sportif du 29/09 (même grand
territoire, sous-thème sportif) et des trois autres formats déjà couverts
(gala, WEI). Choisi parce que la liste des territoires cite
« compétition inter-écoles » sans la limiter au sport, et que ce sous-thème
n'avait jamais été testé.

10 requêtes candidates testées en recherche web réelle : « aftermovie
business game étudiant école de commerce vidéaste », « captation vidéo
hackathon étudiant prix budget », « vidéo concours de pitch étudiant inter
écoles de commerce », « vidéaste pour un business game étudiant devis
prix », « comment filmer un hackathon étudiant conseils vidéo »,
« "aftermovie" hackathon étudiant » (phrase exacte), « "aftermovie" business
game » (phrase exacte), « captation vidéo business game inter écoles
commerce », « vidéaste événement étudiant Lyon business game hackathon ».

**SERP observée, requête par requête :**

- « aftermovie business game étudiant » et « aftermovie hackathon étudiant »
  (phrases exactes) : uniquement des aftermovies publiés par les écoles ou
  associations organisatrices elles-mêmes sur YouTube et Facebook (UCL
  Business Game, HEC Business Game, Solvay Business Game, TUM Business Game,
  plusieurs hackathons européens), jamais de page expliquant comment ces
  vidéos ont été préparées. Aucun prestataire vidéo n'a de page dédiée à ce
  sujet.
- « captation vidéo hackathon étudiant prix budget » et « vidéaste pour un
  business game étudiant devis prix » : dès que la requête contient
  « prix »/« devis », même mur générique que sur tous les territoires
  précédents (jumpstartstudio, biux, lesfilmsdegustave, weplus, monpro,
  flashbiz, peerspace), pages de tarifs captation ou vidéaste corporate sans
  aucun angle business game ni hackathon. Confirme que ce mur n'est pas
  propre à ce territoire mais générique à toute requête de prix vidéo, comme
  déjà noté le 26/09 et le 01/10.
- « captation vidéo business game inter écoles commerce » : résultats
  uniquement des éditeurs de logiciels de simulation pédagogique
  (urbangaming.fr, agilateur.fr, naodev.net, Galityco), aucun ne traite la
  vidéo. Confirme l'absence de concurrent sur l'intersection précise.
- « vidéaste événement étudiant Lyon business game hackathon » : résultats
  uniquement des pages d'écoles ou d'associations qui annoncent leurs propres
  événements (emlyon elle-même organise le HSIL Hackathon et est partenaire
  du MindFhack, iaelyon organise son Business Game), aucune page vidéaste.
  Fait notable : emlyon organise déjà ce type d'événement en interne, la
  légitimité de FOCUS sur ce sujet est directe.
- « vidéo concours de pitch étudiant inter écoles de commerce » : résultats
  institutionnels (Oteci, Kedge, UCLouvain, Pépite) qui annoncent des
  concours de pitch, aucun lien avec un prestataire vidéo. Signal faible mais
  traité comme sous-partie du format plutôt qu'en requête principale, le
  pitch final étant déjà couvert dans l'article comme le moment le plus
  filmable de l'événement.
- « comment filmer un hackathon étudiant conseils vidéo » : mélange de
  guides d'organisation de hackathon (wheeldogs.fr, cursus.edu) et de tutos
  génériques de prise de vue, aucun destiné à un prestataire ou une
  association qui embauche un vidéaste pour ce format précis.

**Mur commercial : aucun sur l'intersection précise business
game/hackathon + vidéo.** Les seuls murs rencontrés sont les mêmes murs
génériques de prix vidéaste déjà documentés sur tous les territoires
précédents dès qu'une requête contient « prix »/« devis », pas un mur
spécifique à ce format. SERP faible retenue, schéma identique à celui déjà
validé sur WEI (24/09) et tournoi sportif (29/09).

Article publié :
`/articles/aftermovie-business-game-hackathon-etudiant`. Requête visée :
« aftermovie business game étudiant ». Angle : ce qui distingue ce format de
tous les autres (peu d'énergie visuelle continue, moments filmables très
précis à identifier à l'avance comme le lancement, le point d'étape nocturne
et le pitch final), le droit à l'image des intervenants extérieurs
(entreprises partenaires, jury) plutôt que des seuls membres de
l'association, et le double usage de la vidéo (teaser réseaux sociaux et
pièce de conviction pour de futurs sponsors).

Maillage : liens réciproques ajoutés avec l'article tournoi sportif du
29/09 et l'article sponsoring du 30/09, liens simples (non réciproques) vers
le brief vidéaste du 26/09 et le cahier des charges du 01/10, lien vers
`/contact` en place. `npm ci`, `npm run build` et `tsc --noEmit` vérifiés
avant push.

**À vérifier à la revue d'octobre**, comme pour les huit premiers articles :
impressions et position sur « aftermovie business game étudiant ». Même
réserve que les fois précédentes : une hausse d'impressions sans hausse de
position signifie que Google teste la page, pas qu'elle progresse.

**Rappel cadence, déjà signalé le 28/09, le 30/09 et le 01/10** : ceci porte
à 9 le nombre d'articles publiés en 10 jours (23/09 au 02/10, seul le 28/09
ayant été une amélioration plutôt qu'une nouvelle publication). Toujours
aucune donnée de performance disponible pour évaluer un seul de ces
articles. La décision de ralentir reste à la main de Mathieu.

### 03/10/2026, territoire technique et juridique épuisé sur trois angles neufs, amélioration d'article à la place

Territoire exploré : technique et juridique, trois sous-thèmes jamais testés
jusqu'ici dans ce territoire (musique seule traitée le 27/09) : livrables et
formats de livraison, cession de droits sur la vidéo, et réutilisation ou
timing de publication d'un aftermovie. 11 requêtes candidates testées en
recherche web réelle, réparties sur ces trois angles : « différence entre un
teaser et un aftermovie », « combien de livrables prévoir pour une vidéo
d'événement étudiant », « quels formats vidéo demander pour son événement
réseaux sociaux Instagram TikTok », « pack livrable vidéo événementiel teaser
aftermovie reels », « teaser aftermovie différence association étudiante
BDE », « qui détient les droits d'une vidéo après un tournage association
étudiante », « cession de droits vidéo événementiel association étudiante
vidéaste », « droits d'utilisation vidéo après prestation vidéaste combien
de temps », « peut-on reposter la vidéo d'un vidéaste sur les réseaux sociaux
de l'association », « comment réutiliser son aftermovie l'année suivante
association étudiante », « quand publier son aftermovie après l'événement
meilleur moment », « à quoi sert un aftermovie après l'événement association
étudiante communication », « combien de temps un aftermovie reste efficace
avant de devenir périmé ». Deux requêtes supplémentaires testées hors ce
sous-territoire, sur le choix vidéaste/photographe : « vidéaste ou
photographe pour son événement étudiant lequel choisir budget », « faut-il un
vidéaste et un photographe en même temps pour un événement association ».

**SERP observée, requête par requête :**

- Angle livrables et formats (teaser/aftermovie/reels, formats réseaux
  sociaux) : **mur commercial systématique**. Chaque requête remonte des
  agences avec une page dédiée exactement sur ce sujet (jumpstartstudio,
  asfilmsprod, lesfilmsdegustave, pantome, arimedias, aktua-prod, eoprod,
  biux, grainedeproduction, ttwprod, lmzprod, krangfilms). Aucune ne cible
  spécifiquement une association étudiante, mais le mur est générique sur
  « combien de formats/livrables », pas une faille à exploiter. Abandonné.
- Angle cession de droits sur la vidéo : **mur d'autorité**, tenu par des
  cabinets d'avocats et sites juridiques (village-justice.com, assokit.fr,
  kohenavocats.com déjà repéré le 27/09, archimag, irtshdf.fr). Même profil
  que le mur droit à l'image déjà documenté le 27/09. Abandonné comme
  requête principale, mais fait juridique retenu pour combler un article
  existant (voir plus bas).
- Angle réutilisation et timing de publication d'un aftermovie : **mur
  commercial confirmé**, mêmes agences génériques déjà croisées sur
  plusieurs jours (studiok7.fr à Lyon déjà vu le 27/09, peuplades.tv,
  teazit, i3a, cliple, stardust-group, grainedeproduction, pichenette.studio,
  libelluleproductions). C'est le même territoire générique « aftermovie,
  intérêt et durée de vie » que « combien de temps doit durer un
  aftermovie » du 27/09, entièrement occupé par des agences. Abandonné.
- Angle vidéaste vs photographe : mur commercial de comparateurs et de
  prestataires combinés photo/vidéo (linkaband, seminaire.com,
  lesfilmsdegustave, flashbiz, starofservice, kevincogan, corentinbonnin).
  Abandonné.

**Aucune requête retenue sur ce territoire aujourd'hui.** Fait exploitable
trouvé en cours de recherche, confirmé par trois sources juridiques
concordantes : en droit d'auteur français, les droits sur une vidéo restent
par défaut au vidéaste, même une fois la prestation payée ; sans cession
écrite précisant durée, support et usage, le client n'a aucune garantie de
pouvoir republier ou réutiliser la vidéo librement. L'article du 01/10
mentionnait déjà la question des droits d'usage en une ligne, sans jamais
expliquer cette règle par défaut ni ce qu'il faut faire écrire dans le
devis.

**Niveau 2 appliqué** sur l'article du 01/10
(`/articles/cahier-des-charges-video-association-etudiante`), deux leviers :
1. Comblé un manque de couverture réel : la section « Comment lire les devis
   que vous recevez » posait la question des droits d'usage sans jamais
   expliquer la règle par défaut ni ce qu'une cession doit préciser. Ajout
   d'une nouvelle section dédiée avec ce point de droit, qu'aucun article du
   site n'abordait jusqu'ici.
2. Corrigé un maillage à sens unique : l'article business game du 02/10
   pointait vers le cahier des charges sans lien retour. Ajout d'un lien
   réciproque dans la section sur la présence attendue sur place.

`npm ci`, `npm run build` et `tsc --noEmit` vérifiés avant push.

**À vérifier à la revue d'octobre** : ce territoire (technique et
juridique) a maintenant été testé sur quatre sous-thèmes au total (musique
le 27/09, droit à l'image le 27/09, livrables/cession/réutilisation
aujourd'hui) sans qu'aucun gain supplémentaire au-delà de l'article musique
n'ait été trouvé. Le considérer comme largement épuisé pour une prochaine
revue, au même titre que le territoire entreprises à Lyon marqué le 28/09.

**Rappel cadence** : 9 articles publiés et 2 améliorations en 11 jours
(23/09 au 03/10), toujours sans aucune donnée de performance disponible.
Rappel transmis une nouvelle fois dans le message final, décision laissée à
Mathieu.

### 04/10/2026, territoires soirée d'intégration puis associations/clubs testés, amélioration d'article à la place

Territoire exploré en premier : événements étudiants, sous-thème « soirée
d'intégration », seul sous-thème de ce grand territoire jamais testé
explicitement (distinct du WEI, du gala, du tournoi et du business
game/hackathon déjà couverts). 5 requêtes testées en recherche web réelle :
« aftermovie soirée d'intégration étudiante vidéaste », « vidéaste soirée
d'intégration école de commerce budget », « captation vidéo soirée de
rentrée étudiante BDE prix », « comment filmer une soirée d'intégration
étudiante conseils », « "soirée d'intégration" aftermovie différence WEI ».

**Résultat déterminant trouvé dans la dernière requête : une « soirée
d'intégration » est, dans l'immense majorité des écoles, la soirée du
samedi soir À L'INTÉRIEUR d'un WEI, pas un format d'événement distinct.**
Plusieurs sources concordantes (meltycampus.fr, zetrip.fr, funbreak.fr) le
confirment : le WEI est le week-end complet, la soirée d'intégration en
est la composante festive du samedi soir. Écrire un article dédié aurait
cannibalisé l'article WEI du 24/09, qui couvre déjà explicitement « le
moment de la soirée à thème » dans son brief. Abandonné pour ce motif, pas
pour mur commercial (aucun mur rencontré, mais pas non plus de SERP
exploitable : annuaires, guides d'organisation génériques, aucun
prestataire vidéo dédié).

Territoire exploré en second : associations et clubs, sous-thèmes encore
non creusés en profondeur (bilan de saison sportive, mission humanitaire
avec retour vidéo, congrès national de junior-entreprise, club culturel,
vidéo promotionnelle générique, weekend de formation inter-associations).
6 requêtes testées : « vidéo bilan de saison club sportif étudiant
aftermovie », « vidéo mission humanitaire étudiante association film retour
voyage », « vidéo congrès national junior entreprise film », « aftermovie
club œnologie ou club culturel étudiant vidéaste », « vidéo promotionnelle
association étudiante site internet pourquoi », « aftermovie weekend
sportif inter associations étudiantes budget vidéaste ».

**Aucune requête retenue.** Le bilan de saison et le weekend de formation
inter-associations retombent dans le mur générique de prix vidéaste déjà
documenté sur tous les territoires précédents. Le congrès national de
junior-entreprise (CNJE) a déjà sa propre production interne (aftermovies
YouTube existants pour chaque édition), signal d'absence de besoin externe,
pas d'opportunité. La mission humanitaire et le club culturel ne remontent
que du contenu fragmenté sans gap net ni mur, signal trop faible pour
justifier un article seul. La vidéo promotionnelle générique associative
recoupe trop l'angle déjà traité dans l'article recrutement du 25/09,
risque de cannibalisation.

**Niveau 2 appliqué** sur l'article du 25/09
(`/articles/video-recrutement-association-etudiante`), le plus ancien
jamais retouché depuis sa publication et le moins connecté au maillage
actuel (seulement 3 liens entrants, aucun vers les articles sponsoring ou
cahier des charges publiés depuis) :
1. Comblé un manque de couverture réel : l'article ne donnait aucune
   indication de budget, alors que c'est la question commerciale implicite
   de tout lecteur qui compare des devis. Ajout d'une section expliquant
   pourquoi les tarifs de vidéo marque employeur d'entreprise trouvés en
   ligne (le mur déjà documenté le 25/09 sur « budget/teaser recrutement
   BDE prix ») ne sont pas une référence pertinente pour ce format léger
   basé sur des images existantes, sans jamais avancer un chiffre FOCUS.
2. Ajouté des liens internes réciproques avec les deux articles qui ne le
   référençaient pas encore : la vidéo de sponsoring du 30/09 et le cahier
   des charges du 01/10. Les deux articles ont aussi reçu un lien retour
   vers l'article recrutement, qui ne les référençait pas.

`npm ci`, `npm run build` et `tsc --noEmit` vérifiés avant push.

**Rappel cadence** : 9 articles publiés et 3 améliorations en 12 jours
(23/09 au 04/10), toujours sans aucune donnée de performance disponible.
Rappel transmis une nouvelle fois dans le message final, décision laissée
à Mathieu.

### 04/10/2026, PIVOT : fin de la cible étudiante, cap sur le marché lyonnais des indépendants

Décision de Mathieu, prise le 04/10/2026 après relecture des neuf articles.
**Elle annule toute la stratégie éditoriale antérieure.** Les étudiants
passent par leur association pour faire filmer un événement, ils ne
cherchent pas un prestataire sur Google. La cible est le marché tenu à Lyon
par les vidéastes indépendants : mariages, soirées privées, anniversaires,
galas, soirées d'entreprise, bars et clubs, aftermovies d'événements.

Conséquences, à ne pas défaire sans nouvelle décision écrite :
- les 9 articles étudiants sont supprimés, leurs URLs répondent 410 ;
- ne plus jamais proposer de requête contenant étudiant, BDE, WEI, gala
  étudiant, association étudiante ;
- le plan d'action est `SEO-ROADMAP.md`, les routines l'exécutent dans
  l'ordre ;
- la publication quotidienne d'articles est arrêtée : sur des requêtes
  locales commerciales, une page de service bat un article.

Même jour, correctif technique sur la cause principale de l'indexation à une
seule page : le site était une application React dont chaque URL renvoyait
le même HTML vide, avec le titre et la description de l'accueil. Le build
pré-rend désormais chaque page (`scripts/prerender.mjs`, dossier `dist/_p/`),
vérifié dans Chromium : titres, canonicals et textes propres à chaque page,
aucune erreur d'hydratation, vrai 404 sur les URLs inconnues. **Rien n'est
effectif tant que Mathieu n'a pas redéployé.**

Point de vigilance remonté à Mathieu, non tranché ici : facturer des
mariages en concurrence directe avec des professionnels expose l'association
à la règle fiscale des 4P, et la section « Benefits » de l'accueil affirme
que des subventions permettent des prix plus bas qu'une agence.

### 05/10/2026, revue hebdomadaire : le pivot est prêt dans le code, rien ne prouve qu'il est en ligne

Deuxième semaine d'affilée où l'accès réseau sortant de cette session est
refusé par la politique de l'environnement cloud, vérifié à nouveau sur
`focus-emlyon.com` ET sur `example.com` (témoin neutre, même refus) : ce
n'est pas un blocage spécifique au site, c'est la politique réseau de cet
environnement. Impossible donc de relever un seul code HTTP en production
ni de lire `sitemap.xml` en direct. Tant que Mathieu n'ouvre pas l'accès
réseau (menu de l'environnement cloud, Modifier, accès réseau), cette
routine ne pourra jamais vérifier elle-même si le pivot du 04/10 est en
ligne.

Ce qui est vérifié en local, sans dépendance réseau : `npm ci` et
`npm run build` passent sans erreur, le pré-rendu produit 11 pages + 404,
`dist/sitemap.xml` liste bien les 10 URLs cibles (accueil, prestations, les
4 pages piliers, portfolio, contact, mentions légales, politique de
confidentialité) et plus aucune trace des 9 articles étudiants. `public/.htaccess`
contient la règle `[G,L]` qui renvoie 410 sur les 9 anciennes URLs
d'articles, copié dans `dist/.htaccess`. `src/content/articles/` n'existe
plus, confirmant la suppression. La cadence de publication quotidienne est
bien arrêtée : le déclencheur `trig_01TC3KHLCeBxyZMSJWruchNT` (article SEO
quotidien) est désactivé depuis le 04/10, pas seulement décidé dans ce
journal.

Donc le travail du 04/10 est solide dans le dépôt. Mais la décision du
04/10 disait elle-même : « Rien n'est effectif tant que Mathieu n'a pas
redéployé. » Aucun export Search Console ni confirmation de déploiement
n'est arrivé depuis. Sans accès réseau et sans confirmation de Mathieu, on
ne sait pas si le site que voit Google aujourd'hui est encore l'ancienne
version (une seule page indexable, articles étudiants en ligne) ou la
nouvelle (pages piliers, 410 sur les articles, pré-rendu).

**Ne pas conclure** que le pivot a un effet quelconque sur l'indexation ou
le trafic avant confirmation explicite du déploiement.

### 05/10/2026, aucun export Search Console reçu depuis le 23/09

Aucun fichier d'export dans le dépôt. Demande renvoyée à Mathieu dans le
message final, formulée précisément (rapport Performances 3 mois,
indexation). Décisions des 23/09 au 04/10 toujours non vérifiées sur
données réelles : impressions et position de chaque article (désormais sans
objet puisqu'ils sont supprimés), et surtout l'état d'indexation des
nouvelles pages piliers une fois déployées.

### 19/10/2026, blocage réseau confirmé troisième semaine de suite : ce n'est pas le site, c'est la politique de l'environnement

Accès réseau sortant refusé pour la troisième semaine d'affilée (28/09,
05/10, 19/10), testé à nouveau sur `focus-emlyon.com` ET sur `example.com`
(témoin neutre). Le journal du proxy de l'environnement donne la preuve
directe cette fois : `gateway answered 403 to CONNECT (policy denial or
upstream failure)` sur les deux domaines, identique. Ce n'est donc pas un
problème de `focus-emlyon.com`, c'est la politique réseau de cet
environnement cloud qui refuse toute connexion sortante, quel que soit le
domaine. Aucun code HTTP ni `sitemap.xml` ne peut être relevé en direct
depuis cette session tant que ce n'est pas changé.

Consequence directe : le déploiement du pivot du 04/10 (pages piliers,
410 sur les 9 anciens articles, pré-rendu) est annoncé prêt depuis 15
jours, mais aucune confirmation de Mathieu n'est arrivée et cette session
ne peut pas le vérifier elle-même. On ne sait donc toujours pas si Google
voit aujourd'hui l'ancien site (1 page indexable, 9 articles étudiants en
ligne) ou le nouveau (pages piliers Lyon, 410 sur les articles). Aucune
conclusion sur l'indexation ou le trafic n'est possible dans cet état, pour
la troisième semaine consécutive.

Vérifié en local, sans dépendance réseau, à l'identique du 05/10 : `npm ci`
et `npm run build` passent sans erreur, pré-rendu de 11 pages + 404,
`dist/sitemap.xml` liste les 10 mêmes URLs cibles (aucun article), `src/content/articles/`
reste absent, `dist/.htaccess` identique à `public/.htaccess` avec la règle
`[G,L]` sur les 9 anciennes URLs d'articles. Aucun commit git depuis celui
du 05/10 : le dépôt n'a pas bougé en deux semaines, ce qui est cohérent
avec l'arrêt de la cadence de publication, mais confirme aussi qu'aucun
travail de vérification post-déploiement n'a pu être journalisé depuis.

Le Website ID Umami est toujours la valeur par défaut
(`REMPLACER_PAR_VOTRE_WEBSITE_ID`) dans `src/lib/analytics.ts`, 28 jours
après la décision du 21/09 de l'installer.

### 02/11/2026, déploiement du pivot confirmé après cinq semaines de blocage réseau

Accès réseau sortant disponible pour la première fois depuis le 28/09
(`focus-emlyon.com` et `example.com` répondent tous les deux 200). Les 10
URLs du pivot du 04/10 ont été vérifiées une par une en production : `/`,
`/prestations`, `/videaste-evenementiel-lyon`, `/aftermovie-lyon`,
`/videaste-soiree-privee-lyon`, `/aftermovie-soiree-club-lyon`,
`/portfolio`, `/contact`, `/mentions-legales` répondent 200. `sitemap.xml`
en ligne liste exactement ces 10 URLs (plus `/politique-confidentialite`),
sans trace des 9 articles étudiants. Une ancienne URL d'article
(`/articles/aftermovie-gala-etudiant-budget-delais`) renvoie bien 410, une
URL inventée renvoie 404, `/contact/` redirige 301 vers `/contact`. Le code
source de `/aftermovie-lyon` affiche un `<title>` et un `<link
rel="canonical">` propres à la page (« Aftermovie à Lyon : le film de votre
événement | FOCUS emlyon »), pas le titre de l'accueil : le pré-rendu
annoncé le 04/10 fonctionne réellement en production, ce n'était jusqu'ici
vérifié qu'en local. `npm ci` puis `npm run build` produisent en local les
10 mêmes URLs et 11 pages + 404 pré-rendues, identiques à la production.

**Le pivot du 04/10 est donc en ligne.** Date exacte du déploiement
inconnue (le blocage réseau a empêché toute vérification hebdomadaire du
28/09 au 26/10), mais sans effet sur la suite : la mesure J+21 ("au moins 6
pages indexées", `SEO-ROADMAP.md`) part de la confirmation d'aujourd'hui,
pas d'une date supposée.

**Ne pas conclure** quoi que ce soit sur l'indexation ou le trafic sans
l'export Search Console, toujours pas reçu depuis le 23/09 (41 jours). Le
déploiement confirmé ne dit rien de l'effet sur Google : il dit seulement
que Google peut désormais, pour la première fois depuis le 04/10, lire les
pages piliers.

### 26/10/2026, quatrième semaine d'affilée dans le même état : rien ne bouge côté Mathieu

Réseau sortant refusé pour la quatrième semaine consécutive (28/09, 05/10,
19/10, 26/10), identique sur `focus-emlyon.com` et `example.com` (403,
policy denial confirmé par le journal du proxy). Aucun commit sur le dépôt
depuis le 19/10. Aucun export Search Console reçu depuis le 23/09, soit 33
jours. Le déploiement du pivot du 04/10 (pages piliers Lyon, 410 sur les
9 articles étudiants, pré-rendu) n'est toujours pas confirmé, soit 22 jours
sans nouvelle : cette session ne peut toujours pas savoir ce que Google
voit en ce moment sur focus-emlyon.com.

**Rien de neuf à journaliser sur le fond** : le code local est identique à
celui vérifié le 19/10 (build propre, 11 pages + 404, sitemap et
`.htaccess` conformes au pivot). Les trois blocages signalés chaque semaine
depuis le 28/09 (réseau, export GSC, confirmation de déploiement) n'ont
reçu aucune réponse. Ce n'est plus seulement une attente, c'est un mois
sans la moindre donnée réelle sur l'effet du pivot le plus important décidé
depuis la création du site. Point remonté à Mathieu avec insistance dans le
message final.

### 23/11/2026, revue hebdomadaire : pivot stable depuis trois semaines, trois demandes toujours sans réponse

Accès réseau sortant disponible, troisième semaine d'affilée sans coupure
(après le déblocage du 02/11). Les routes `/`, `/contact`, `/portfolio`,
`/prestations`, `/articles`, `/mentions-legales` et `/aftermovie-lyon`
répondent toutes 200. L'ancienne URL d'article étudiant
(`/articles/aftermovie-gala-etudiant-budget-delais`) renvoie bien 410.
`/sitemap.xml` liste exactement les 10 mêmes URLs que depuis le 02/11,
`/robots.txt` répond 200. `npm ci` puis `npm run build` passent sans
erreur en local, 11 pages + 404 pré-rendues. `src/content/articles/`
reste absent : 0 article publié, 0 brouillon.

Détail trouvé en comparant le sitemap local au sitemap de production :
les 10 `lastmod` servis en ligne sont tous identiques, 2026-11-09, alors
que `scripts/generate-sitemap.mjs` calcule normalement une date par page
à partir de `git log` sur les fichiers sources (en local, ça donne bien
des dates différentes par page : 2026-10-04 pour les pages du pivot,
2026-09-21 pour `/contact`). Une date uniforme sur les dix pages, pile
celle du dernier build connu, correspond exactement à ce que produit le
script quand `git log` échoue pour chaque fichier : il retombe sur la
date du jour du build, appliquée à tout. Cause probable : l'environnement
où Mathieu lance `npm run build` avant l'upload n'a pas l'historique git
complet (zip sans `.git`, ou clone superficiel). Effet SEO quasi nul,
`lastmod` est un signal que Google pondère peu et ignore s'il le juge
peu fiable, donc **pas traité cette semaine** (voir liste des choses non
faites). À corriger si l'un des trois blocages ci-dessous se dénoue et
qu'il reste du temps.

Recherche web menée à nouveau sur l'existence d'une fiche Google Business
Profile pour FOCUS (« FOCUS emlyon association audiovisuelle Google
Business Profile Lyon fiche ») : aucune fiche trouvée, seulement les
pages `em-lyon.com` qui décrivent l'association sans donner d'adresse,
téléphone ni horaires exploitables par Google. Même constat qu'au 09/11,
deux semaines plus tard, confirmé à nouveau mais toujours pas par une
vérification directe sur Google Maps/Business Profile, que seul Mathieu
peut faire.

Aucun export Search Console dans le dépôt. Aucun commit depuis le 09/11.

### 30/11/2026, revue hebdomadaire : correctif lastmod déployé en local, 68 jours sans export, 70 jours sans Umami

Accès réseau sortant disponible, cinquième semaine d'affilée sans coupure
(depuis le déblocage du 02/11). Les routes `/`, `/contact`, `/portfolio`,
`/prestations`, `/articles`, `/mentions-legales` et `/aftermovie-lyon`
répondent toutes 200. L'ancienne URL d'article étudiant renvoie bien 410.
`/sitemap.xml` et `/robots.txt` répondent 200. `npm ci`, `npm run build` et
`tsc --noEmit` passent sans erreur en local, 11 pages + 404 pré-rendues.
`src/content/articles/` reste absent : 0 article publié, 0 brouillon.

**Bug confirmé et corrigé : le `lastmod` du sitemap en production datait du
jour du build, pas du jour du dernier changement réel.** Repéré le 23/11
(date uniforme 2026-11-09 sur les 10 URLs), la preuve se répète aujourd'hui
avec une date uniforme différente, 2026-11-23 : la date de production a
suivi le jour du dernier build de Mathieu entre les deux revues, confirmant
que la cause est bien l'absence d'historique git dans son environnement de
déploiement, pas un fait isolé. Reproduit volontairement en local en
exécutant `scripts/generate-sitemap.mjs` avec un faux `git` qui échoue
systématiquement : le script retombait sur la date du jour pour les 10
URLs, exactement le symptôme observé en production.

Corrigé en ajoutant une date de repli fixe par route (le dernier `lastmod`
correct connu depuis l'historique git de ce dépôt, où `git log` fonctionne),
utilisée uniquement quand `git log` échoue. Testé deux fois : avec le faux
`git`, le script produit maintenant les mêmes dates par page qu'avec le vrai
`git` (`2026-10-04` pour les pages du pivot, `2026-09-21` pour `/contact`) ;
`npm run build` complet rejoué ensuite pour confirmer qu'il n'y a pas de
régression. **En attente de redéploiement**, comme tout changement de code
sur ce site.

Toujours aucun export Search Console reçu depuis le 23/09, 68 jours.
Toujours aucun Website ID Umami renseigné, 70 jours après la décision du
21/09. Aucune vérification nouvelle de la fiche Google Business Profile
cette semaine, le constat du 09/11 et du 23/11 (aucune fiche trouvée en
recherche web) n'ayant pas de raison de changer sans action de Mathieu.

### 09/11/2026, revue hebdomadaire : pivot stable en production, rien de neuf côté Mathieu

Accès réseau sortant disponible pour la deuxième semaine d'affilée (après
cinq semaines de blocage, débloqué le 02/11). Les 10 routes de production
vérifiées une par une (`/`, `/contact`, `/portfolio`, `/prestations`, les 4
pages piliers, `/mentions-legales`) répondent toutes 200, l'ancienne URL
d'article étudiant renvoie bien 410, `/sitemap.xml` est accessible et
liste exactement les 10 URLs attendues, `/robots.txt` répond 200 et pointe
vers ce sitemap. `npm ci` puis `npm run build` passent sans erreur en
local, 11 pages + 404 pré-rendues, sitemap local identique à celui servi en
production : aucun écart entre le dépôt et ce que Google peut lire
aujourd'hui. `src/content/articles/` reste absent, confirmant qu'aucun
article étudiant ne subsiste, publié ou en brouillon.

Toujours aucun export Search Console reçu depuis le 23/09, 47 jours.
Toujours aucun Website ID Umami renseigné (`src/lib/analytics.ts`), 49
jours après la décision du 21/09. Recherche web menée sur l'existence
d'une fiche Google Business Profile pour FOCUS : aucune trouvée, mais ce
n'est pas une vérification directe sur Google Maps, à confirmer par
Mathieu plutôt qu'à considérer comme acquis.

**Rien à journaliser sur le fond cette semaine** : aucun commit depuis le
02/11, le code est stable et conforme au pivot du 04/10. Les trois demandes
en attente (export GSC, Website ID Umami, inspection d'URL + fiche Google
Business Profile) sont reprises dans le message final avec date d'effet et
date de vérification.

### 07/12/2026, revue hebdomadaire : pivot stable sixième semaine, toujours les trois mêmes blocages côté Mathieu

Accès réseau sortant disponible. Les 10 routes (`/`, `/contact`, `/portfolio`,
`/prestations`, `/articles`, `/mentions-legales`, `/aftermovie-lyon`,
`/videaste-evenementiel-lyon`, `/videaste-soiree-privee-lyon`,
`/aftermovie-soiree-club-lyon`) répondent toutes 200. L'ancienne URL
d'article étudiant renvoie bien 410. `/sitemap.xml` et `/robots.txt`
répondent 200, le sitemap liste les 10 mêmes URLs que depuis le 02/11.
`npm ci`, `npm run build` et `tsc --noEmit` passent sans erreur en local, 11
pages + 404 pré-rendues. `src/content/articles/` reste absent : 0 article
publié, 0 brouillon. Aucun commit depuis celui du 30/11.

**Le correctif `lastmod` du 30/11 n'est pas encore en production.** Le
sitemap local produit désormais les dates par page attendues (`2026-10-04`
pour les pages du pivot, `2026-09-21` pour `/contact`), confirmant que le
correctif fonctionne. Mais le sitemap servi en ligne affiche toujours une
date uniforme sur les 10 URLs, `2026-11-30` aujourd'hui contre `2026-11-09`
la semaine du 23/11 : la date a changé, donc Mathieu a bien reconstruit et
redéployé le site entre le 23/11 et aujourd'hui, mais avec une version du
code antérieure au commit du correctif (`da29a94`, poussé le 30/11 à
07h42 UTC). Effet SEO quasi nul comme déjà noté le 23/11, donc **pas une
des actions de cette semaine**, mais utile à savoir : les déploiements de
Mathieu ne partent pas toujours du dernier commit poussé.

Recherche web refaite sur l'existence d'une fiche Google Business Profile
pour FOCUS : toujours aucune fiche trouvée, troisième constat identique
après le 09/11 et le 23/11. Les pages `em-lyon.com` décrivent FOCUS comme
l'association audiovisuelle de l'école mais aucune fiche Google Maps ne
ressort, et le chevauchement avec l'ancienne association L2M (dissoute,
documenté le 28/09) reste visible dans les résultats.

Aucun export Search Console dans le dépôt. Aucune donnée réelle depuis le
23/09, 75 jours. Le jalon J+21 après déploiement confirmé (02/11, « au
moins 6 pages indexées », `SEO-ROADMAP.md`) est passé depuis le 23/11 sans
avoir pu être vérifié. Website ID Umami toujours au placeholder dans
`src/lib/analytics.ts`, 77 jours après la décision du 21/09. Les trois
demandes à Mathieu (export GSC, Website ID Umami, fiche Google Business
Profile) sont reprises dans le message final avec preuve, effet attendu et
date de vérification.

### 14/12/2026, revue hebdomadaire : la page officielle emlyon ne cite plus L2M, le lien vers le site manque encore

Accès réseau sortant disponible, septième semaine d'affilée sans coupure.
Les 10 routes (`/`, `/contact`, `/portfolio`, `/prestations`, `/articles`,
`/mentions-legales`, `/videaste-evenementiel-lyon`, `/aftermovie-lyon`,
`/videaste-soiree-privee-lyon`, `/aftermovie-soiree-club-lyon`) répondent
toutes 200. L'ancienne URL d'article étudiant renvoie bien 410.
`/sitemap.xml` et `/robots.txt` répondent 200. `npm ci`, `npm run build` et
`tsc --noEmit` passent sans erreur en local, 11 pages + 404 pré-rendues.
`src/content/articles/` reste absent : 0 article publié, 0 brouillon.
Aucun commit depuis celui du 07/12.

**Le correctif `lastmod` du 30/11 n'est toujours pas en production.** Le
sitemap servi en ligne affiche une date uniforme sur les 10 URLs,
`2026-12-07` aujourd'hui contre `2026-11-30` la semaine dernière : la date a
de nouveau suivi un rebuild de Mathieu, mais pas depuis le commit du
correctif (`da29a94`). Effet SEO quasi nul, non traité cette semaine (voir
liste).

**Fait nouveau, trouvé en revérifiant le point L2M du 28/09 : la page
officielle `em-lyon.com/fr/vie-associative/focus` (listée depuis
`em-lyon.com/en/student-associations`) décrit aujourd'hui FOCUS, en toutes
lettres, comme « l'association audiovisuelle d'emlyon business school »,
sans aucune mention de L2M.** Au 28/09, c'était l'inverse : L2M était citée
comme l'association audiovisuelle de l'école, FOCUS absente. Ce
chevauchement a donc disparu côté emlyon, sans qu'on l'ait demandé. Ce qui
reste manquant, vérifié dans le HTML brut de la page : aucun lien vers
`focus-emlyon.com`. C'est le lien entrant le plus fort possible pour ce
site (Phase 4 de `SEO-ROADMAP.md`), et la moitié du travail est déjà faite.
Action proposée dans le message final.

Recherche web refaite sur l'existence d'une fiche Google Business Profile
pour FOCUS : toujours aucune fiche trouvée, quatrième constat identique
après le 09/11, le 23/11 et le 07/12.

Aucun export Search Console dans le dépôt, 82 jours sans donnée réelle
depuis le 23/09. Website ID Umami toujours au placeholder dans
`src/lib/analytics.ts`, 84 jours après la décision du 21/09. Les trois
demandes à Mathieu sont reprises dans le message final.

### 21/12/2026, revue hebdomadaire : fiche Google Business Profile et Website ID Umami promus au rang d'actions, pas seulement de rappels

Accès réseau sortant disponible, mais rate-limiting (429) rencontré en
début de vérification sur `/sitemap.xml`, `/robots.txt` puis `/` elle-même,
causé par mes propres requêtes rapprochées contre le CDN Hostinger
(`hcdn`), pas par une panne du site : après une pause, toutes les mêmes
URLs répondent à nouveau 200 normalement. À distinguer explicitement des
blocages réseau « policy denial » documentés fin septembre à fin octobre,
qui venaient de la politique de l'environnement cloud, pas du site.

Les 10 routes (`/`, `/contact`, `/portfolio`, `/prestations`, `/articles`,
`/mentions-legales`, les 4 pages piliers) répondent toutes 200. L'ancienne
URL d'article étudiant renvoie bien 410. `/sitemap.xml` et `/robots.txt`
répondent 200. `npm ci`, `npm run build` et `tsc --noEmit` passent sans
erreur en local, 11 pages + 404 pré-rendues. `src/content/articles/` reste
absent : 0 article publié, 0 brouillon. Aucun commit depuis celui du 14/12
(`db473bb`).

**Le correctif `lastmod` du 30/11 n'est toujours pas en production**,
quatrième semaine de suite où ce n'est pas réglé. Le sitemap servi en ligne
affiche une date uniforme sur les 10 URLs, `2026-12-14` aujourd'hui contre
`2026-12-07` la semaine dernière : Mathieu a donc reconstruit le site entre
les deux revues, mais toujours sans partir du commit du correctif
(`da29a94`). Effet SEO quasi nul comme déjà noté à trois reprises, donc pas
une action de cette semaine (voir liste des choses non faites).

Aucun export Search Console trouvé dans le dépôt, 89 jours sans donnée
réelle depuis le 23/09. Website ID Umami toujours au placeholder dans
`src/lib/analytics.ts`, 91 jours après la décision du 21/09. Recherche web
refaite sur l'existence d'une fiche Google Business Profile pour FOCUS :
toujours aucune fiche trouvée, cinquième constat identique après le 09/11,
le 23/11, le 07/12 et le 14/12.

**Ces deux blocages (fiche Google Business Profile, Website ID Umami)
passent du statut de rappel dans la liste « à traiter » à celui d'action
proposée cette semaine.** Raison du changement : les deux sont des tâches Phase 0 de
`SEO-ROADMAP.md`, aucune des deux ne dépend du déploiement de Mathieu ni
de l'export Search Console, et elles sont ouvertes depuis respectivement
78 jours (fiche, Phase 0 écrite le 04/10) et 91 jours (Website ID, décision
du 21/09) sans qu'une formulation précise et unique (nom exact,
catégories, où cliquer) leur ait été donnée dans un message final plutôt
que dans la liste de fond. Voir le message final pour l'énoncé précis de
chacune.

### 28/12/2026, revue hebdomadaire : rien ne bouge, les trois blocages passent respectivement 96, 85 et 98 jours

Accès réseau sortant disponible, aucune coupure. Les 10 routes (`/`,
`/contact`, `/portfolio`, `/prestations`, `/articles`, `/mentions-legales`,
les 4 pages piliers) répondent toutes 200. L'ancienne URL d'article
étudiant renvoie bien 410. `/sitemap.xml` et `/robots.txt` répondent 200.
`npm ci`, `npm run build` et `tsc --noEmit` passent sans erreur en local,
11 pages + 404 pré-rendues. `src/content/articles/` reste absent : 0
article publié, 0 brouillon. Aucun commit depuis celui du 21/12
(`798ada6`).

**Le correctif `lastmod` du 30/11 n'est toujours pas en production**,
cinquième semaine de suite où ce n'est pas réglé. Le sitemap servi en
ligne affiche une date uniforme sur les 10 URLs, `2026-12-21` aujourd'hui
contre `2026-12-14` la semaine dernière : Mathieu a reconstruit le site
entre les deux revues, mais toujours sans partir du commit du correctif
(`da29a94`). Effet SEO quasi nul comme déjà noté à quatre reprises, donc
pas une action de cette semaine.

Page `em-lyon.com/fr/vie-associative/focus` revérifiée directement (HTML
téléchargé et grepé, pas une lecture visuelle) : les seules occurrences de
« focus-emlyon » dans la page sont des noms de fichiers image
(`association-focus-emlyon.jpg`), aucun `href` ne pointe vers
`focus-emlyon.com`. La demande du 14/12 reste donc sans réponse, pas de
raison d'y revenir une troisième fois cette semaine tant que les trois
blocages Phase 0 ci-dessous, plus anciens et plus bloquants pour le reste
de `SEO-ROADMAP.md`, n'ont pas bougé.

Aucun export Search Console trouvé dans le dépôt, 96 jours sans donnée
réelle depuis le 23/09. Website ID Umami toujours au placeholder dans
`src/lib/analytics.ts`, 98 jours après la décision du 21/09. Recherche web
refaite sur l'existence d'une fiche Google Business Profile pour FOCUS :
toujours aucune fiche trouvée, sixième constat identique après le 09/11,
le 23/11, le 07/12, le 14/12 et le 21/12 (85 jours depuis la Phase 0 du
04/10 qui en fait le levier n°1 sur « vidéaste Lyon »).

**Les trois mêmes actions (export GSC, fiche Google Business Profile,
Website ID Umami) sont redemandées dans le message final, sans
changement de fond depuis le 21/12** : aucune des trois ne dépend d'une
autre, toutes les trois sont des actions Mathieu bloquant toute la suite
de `SEO-ROADMAP.md` Phase 0, et aucune n'a progressé en sept jours.

---

## Partie B, journal daté

| Date | Action | Résultat |
|---|---|---|
| 21/09/2026 | Relevé des codes HTTP de toutes les routes en production | 404 sur tout sauf `/`. Cause racine trouvée. |
| 21/09/2026 | Ajout de `public/.htaccess` (rewrite SPA, MIME du manifest, cache, compression) | Corrigé en local. **En attente de redéploiement.** |
| 21/09/2026 | Retrait du `canonical` statique de `index.html` | Chaque page avait deux canonical, Google les ignore tous dans ce cas. Une seule balise désormais, la bonne. Vérifié. |
| 21/09/2026 | JSON-LD sorti de react-helmet-async vers un hook | En 2.0.5, un enfant `<script>` dans `<Helmet>` fait échouer tout le bloc en silence : les pages perdaient title, canonical et og:*. |
| 21/09/2026 | Création de `/articles` et `/articles/:slug` | Infrastructure prête, aucun article publié. BlogPosting et BreadcrumbList vérifiés. |
| 21/09/2026 | Correctif `.htaccess` déployé, vérifié en production | Toutes les routes répondent 200. Manifest servi en `application/manifest+json`. |
| 21/09/2026 | Mesure d'audience Umami installée, inerte tant que le Website ID n'est pas renseigné | Vérifié : aucun script, aucune requête, aucun cookie avant configuration. |
| 21/09/2026 | Suivi de conversion sur le formulaire (`devis-demande`, `devis-echoue`) | Vérifié de bout en bout : type de projet et page d'origine remontés. Un envoi raté est tracé, pour qu'une panne ne passe plus inaperçue. |
| 21/09/2026 | Suppression de tous les chiffres de vues | Remplacés par un décompte calculé sur les données. Description SEO du portfolio corrigée. |
| 23/09/2026 | Chiffre de la page portfolio passe a « +100 productions livrées » | Demande de Mathieu. Ce n'est plus un calcul sur les données du site mais une donnée métier revendiquée, à tenir à jour à la main. |
| 23/09/2026 | SERP examinée sur « prix aftermovie » puis « aftermovie gala étudiant » | La première est un mur commercial, abandonnée. La seconde est vide pour cette audience, retenue. |
| 23/09/2026 | Premier article publié | `/articles/aftermovie-gala-etudiant-budget-delais`, BlogPosting et BreadcrumbList vérifiés, lien interne vers `/contact` en place. |
| 23/09/2026 | Deux routines cloud créées | `trig_01TC3KHLCeBxyZMSJWruchNT` article quotidien 7h23 Paris, `trig_01W51ZDy5Qjab2dhbDPHWVVs` point SEO le lundi 9h37 Paris. Les deux lisent ce journal avant d'agir. |
| 23/09/2026 | Relevé Search Console effectué en direct | 20 clics et 334 impressions sur 3 mois, toutes sur la page d'accueil. Sitemap non relu depuis le 20/01/2026. 1 page indexée sur 5 connues. |
| 23/09/2026 | Sitemap resoumis dans la GSC | « URL envoyées » passe du 28/12/2025 au 23/09/2026. « Dernière lecture » reste au 20/01/2026 tant que Google n'est pas repassé : c'est l'indicateur à surveiller. |
| 23/09/2026 | Inspection d'URL sur /portfolio | « Google ne reconnaît pas cette URL », dernière exploration « sans objet ». La page n'a jamais été explorée, preuve directe de l'effet des 404. |
| 23/09/2026 | Demandes d'indexation manuelles : **échec, quota quotidien dépassé** | Aucune demande n'a abouti. À refaire un autre jour pour /portfolio, /prestations, /contact, /articles et l'article. Quota Google d'environ une dizaine d'URLs par jour. |
| 24/09/2026 | SERP examinée sur le territoire WEI (8 requêtes testées) | Aucun mur commercial ni d'autorité : ni agence vidéo dédiée, ni média. SERP faible retenue sur « aftermovie WEI ». |
| 24/09/2026 | Deuxième article publié | `/articles/aftermovie-wei-budget-videaste`. Lien interne réciproque ajouté avec l'article gala du 23/09, `npm run build` vérifié avant push. |
| 25/09/2026 | SERP examinée sur le territoire recrutement associatif (11 requêtes testées) | « prix/teaser recrutement BDE » et « film de présentation junior entreprise » : mur commercial marque employeur, abandonnées. « vidéo de recrutement association étudiante » : SERP faible, retenue. |
| 25/09/2026 | Troisième article publié | `/articles/video-recrutement-association-etudiante`. Liens internes réciproques ajoutés avec les articles gala et WEI, `npm run build` vérifié avant push. |
| 26/09/2026 | SERP examinée sur le territoire avant/après la prestation (8 requêtes + 2 de vérification) | Quatre requêtes en mur commercial agences corporate, une hors sujet (audience monteurs pro), une signal faible secondaire (CDC vidéo associatif). « Comment briefer un vidéaste pour un événement étudiant » : SERP faible confirmée, retenue. |
| 26/09/2026 | Quatrième article publié | `/articles/briefer-videaste-evenement-etudiant`. Liens internes réciproques ajoutés avec les trois articles existants (gala, WEI, recrutement), `npm ci` puis `npm run build` vérifiés avant push. |
| 27/09/2026 | SERP examinée sur le territoire technique et juridique (9 requêtes + 3 de vérification) | Quatre requêtes en mur commercial ou mur de templates/autorité, une écartée pour cannibalisation avec l'article WEI. « Quelle musique pour un aftermovie / droit d'auteur / SACEM » : SERP faible confirmée, retenue. |
| 27/09/2026 | Cinquième article publié | `/articles/musique-aftermovie-droit-auteur`. Liens internes réciproques ajoutés avec les articles gala, WEI et brief vidéaste, `npm ci` puis `npm run build` vérifiés avant push. |
| 28/09/2026 | SERP examinée sur le territoire entreprises à Lyon (8 requêtes + 2 de vérification) | Mur commercial confirmé sur toutes les requêtes, aucune retenue. Niveau 2 appliqué à la place. |
| 28/09/2026 | Article gala amélioré : section format vertical ajoutée, lien ajouté depuis la carte « Aftermovie » de `/prestations` | `npm ci` puis `npm run build` et `tsc --noEmit` vérifiés avant push. |
| 28/09/2026 | Point hebdomadaire : `npm ci` + `npm run build` relancés, sitemap et `.htaccess` vérifiés en local | Build propre, 5 articles publiés sans brouillon en attente. Vérification live impossible, accès réseau sortant bloqué pour cette session (testé sur focus-emlyon.com et example.com). |
| 28/09/2026 | Point hebdomadaire : demande d'export Search Console envoyée à Mathieu | Aucun export trouvé dans le dépôt depuis celui du 23/09. En attente. |
| 28/09/2026 | Point hebdomadaire : cadence de publication et Website ID Umami signalés à Mathieu | 5 articles en 5 jours sans aucune donnée de performance ; Website ID Umami toujours au placeholder. Décisions laissées à Mathieu. |
| 29/09/2026 | SERP examinée sur le territoire tournoi sportif inter-écoles (9 requêtes + 3 de vérification) | Aucun mur commercial spécifique, seulement des murs génériques (comparateurs de tarifs, annuaires, droit à l'image générique). « Aftermovie tournoi sportif étudiant » : SERP faible confirmée, retenue. |
| 29/09/2026 | Sixième article publié | `/articles/aftermovie-tournoi-sportif-etudiant`. Liens internes réciproques ajoutés avec les articles gala et brief vidéaste, `npm ci`, `npm run build` et `tsc --noEmit` vérifiés avant push. |
| 30/09/2026 | SERP examinée sur le territoire associations et clubs, angle sponsoring (12 requêtes testées) | Mur commercial confirmé sur junior-entreprise, humanitaire et spectacle culturel testés isolément. « Vidéo dossier de sponsoring association étudiante » : SERP faible confirmée, retenue. |
| 30/09/2026 | Septième article publié | `/articles/video-dossier-sponsoring-association-etudiante`. Liens internes réciproques ajoutés avec les articles gala, WEI et brief vidéaste, `npm ci`, `npm run build` et `tsc --noEmit` vérifiés avant push. |
| 01/10/2026 | SERP examinée sur raid sportif puis concert/festival étudiant (9 requêtes), les deux écartés, puis retour au cahier des charges déjà repéré le 26/09 (4 requêtes de confirmation) | Raid : pas de mur mais mauvaise intention commerciale (autoproduction GoPro). Concert/festival : mur commercial confirmé. Cahier des charges vidéo association étudiante : SERP faible confirmée, retenue. |
| 01/10/2026 | Huitième article publié | `/articles/cahier-des-charges-video-association-etudiante`. Lien réciproque ajouté avec l'article brief vidéaste du 26/09, liens vers sponsoring, WEI et tournoi, `npm ci`, `npm run build` et `tsc --noEmit` vérifiés avant push. |
| 02/10/2026 | SERP examinée sur le territoire business game et hackathon étudiant (9 requêtes testées) | Aucun mur commercial sur l'intersection précise, seulement le mur générique de prix vidéaste déjà documenté sur tous les territoires dès qu'une requête contient « prix »/« devis ». « Aftermovie business game étudiant » : SERP faible confirmée, retenue. |
| 02/10/2026 | Neuvième article publié | `/articles/aftermovie-business-game-hackathon-etudiant`. Liens réciproques ajoutés avec les articles tournoi sportif et sponsoring, liens vers brief vidéaste et cahier des charges, `npm ci`, `npm run build` et `tsc --noEmit` vérifiés avant push. |
| 03/10/2026 | SERP examinée sur le territoire technique et juridique, angles livrables/formats, cession de droits et réutilisation d'aftermovie (11 requêtes + 2 de vérification vidéaste/photographe) | Mur commercial sur livrables/formats et sur réutilisation/timing, mur d'autorité (avocats) sur la cession de droits. Aucune requête retenue. |
| 03/10/2026 | Article cahier des charges amélioré : section cession de droits ajoutée, lien réciproque ajouté vers l'article business game | `npm ci`, `npm run build` et `tsc --noEmit` vérifiés avant push. |
| 04/10/2026 | SERP examinée sur soirée d'intégration (5 requêtes) puis associations/clubs (6 requêtes) | Soirée d'intégration : composante du WEI, pas un format distinct, cannibalisation évitée. Associations/clubs : mur générique ou signal trop faible partout, aucune requête retenue. |
| 04/10/2026 | Article recrutement amélioré : section budget ajoutée (sans chiffre FOCUS), liens réciproques ajoutés avec sponsoring et cahier des charges | `npm ci`, `npm run build` et `tsc --noEmit` vérifiés avant push. |
| 04/10/2026 | Pivot décidé par Mathieu : 9 articles étudiants supprimés (410), cible marché lyonnais des indépendants | Voir partie A et `SEO-ROADMAP.md`. |
| 04/10/2026 | Pré-rendu de chaque page au build, `.htaccess` adapté (pages `_p/`, 404 réel, 410, slash final) | Testé dans Chromium sur 7 routes : titres et canonicals propres, pas d'erreur d'hydratation. **En attente de redéploiement.** |
| 04/10/2026 | Pages piliers P1 `/videaste-evenementiel-lyon`, P2 `/aftermovie-lyon`, P3 `/videaste-soiree-privee-lyon` créées sur un gabarit commun (`PagePilier`) : films réels du portfolio, FAQ en HTML natif, données Service, FAQPage et BreadcrumbList pré-rendues. Reliées depuis les cartes de prestations, /prestations et le pied de page. Titre de l'accueil recentré sur « vidéaste Lyon », « tarifs étudiants » retiré, « Articles » retiré du menu (page vide en noindex) | SERP du 04/10 : « vidéaste soirée privée Lyon » et « anniversaire » faibles (Linkaband, page modèle eqwazproduction), « aftermovie Lyon » et « vidéaste événementiel Lyon » moyennes (YouTube, agences, indépendants). Aucun prix ni délai FOCUS écrit. Testé dans Chromium, desktop et mobile. |
| 04/10/2026 | Page `/aftermovie-soiree-club-lyon` créée (clubs, bars, péniches, organisateurs), reliée depuis /prestations, /aftermovie-lyon et le pied de page | SERP du 04/10 : une seule page dédiée chez un concurrent (lesasfrenchies.com), le reste en annuaires de bars et vidéos TikTok. Aucun établissement cité comme client, aucun au portfolio. Pages réalisation et gala marquées bloquées (D6, D7) pour ne rien inventer. |
| 04/10/2026 | H1 de l'accueil : « association audiovisuelle » devient « vidéastes à Lyon », l'ancien texte passe en surtitre. Bloc de liens vers les 4 pages de service ajouté en bas du portfolio | Le H1 ne contenait ni le métier ni la ville. Rendu vérifié en capture desktop et mobile. |
| 04/10/2026 | Étude concurrentielle Lyon (mariage, événementiel, SEO local), environ 95 recherches | Prix concurrents et failles de SERP consignés dans `SEO-ROADMAP.md`. |
| 05/10/2026 | Point hebdomadaire : `npm ci`, `npm run build` et pré-rendu relancés en local | Build propre, 11 pages + 404 pré-rendues, sitemap et `.htaccess` (règles 410) conformes au pivot du 04/10. Accès réseau sortant refusé pour la deuxième semaine d'affilée (testé sur focus-emlyon.com et example.com), aucune vérification live possible. |
| 05/10/2026 | Vérifié que le déclencheur cloud d'article quotidien est bien désactivé | `trig_01TC3KHLCeBxyZMSJWruchNT` désactivé depuis le 04/10, cohérent avec l'arrêt de cadence décidé ce jour-là. |
| 05/10/2026 | Demande d'export Search Console renvoyée à Mathieu | Aucun export reçu depuis le 23/09. En attente. |
| 05/10/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 14 jours après la décision du 21/09. Signalé à nouveau à Mathieu. |
| 19/10/2026 | Point hebdomadaire : `npm ci`, `npm run build` et pré-rendu relancés en local | Build propre, 11 pages + 404 pré-rendues, sitemap et `.htaccess` identiques à l'état du 05/10. Aucun commit depuis le 05/10. |
| 19/10/2026 | Accès réseau sortant testé sur `focus-emlyon.com` et `example.com`, journal du proxy consulté | 403 sur les deux domaines, cause confirmée par le proxy : policy denial au niveau de la gateway, troisième semaine consécutive. |
| 19/10/2026 | Demande d'export Search Console renvoyée à Mathieu | Aucun export reçu depuis le 23/09, 26 jours. En attente. |
| 19/10/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 28 jours après la décision du 21/09. Signalé à nouveau à Mathieu. |
| 19/10/2026 | État du déploiement du pivot du 04/10 vérifié indirectement (git log, build local) | Aucune confirmation de déploiement reçue depuis 15 jours, aucune vérification live possible. Statut toujours inconnu. |
| 26/10/2026 | Point hebdomadaire : `npm ci`, `npm run build` et pré-rendu relancés en local | Build propre, 11 pages + 404, sitemap et `.htaccess` identiques à l'état du 19/10. Aucun commit depuis le 19/10. |
| 26/10/2026 | Accès réseau sortant testé sur `focus-emlyon.com` et `example.com`, journal du proxy consulté | 403 sur les deux domaines, policy denial confirmée par le proxy, quatrième semaine consécutive (28/09, 05/10, 19/10, 26/10). |
| 26/10/2026 | Demande d'export Search Console renvoyée à Mathieu | Aucun export reçu depuis le 23/09, 33 jours. En attente. |
| 26/10/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 35 jours après la décision du 21/09. Signalé à nouveau à Mathieu. |
| 26/10/2026 | État du déploiement du pivot du 04/10 vérifié indirectement (git log, build local) | Aucune confirmation reçue depuis 22 jours, aucune vérification live possible. Statut toujours inconnu. |
| 02/11/2026 | Accès réseau sortant testé sur `focus-emlyon.com` et `example.com` | 200 sur les deux, premier succès depuis le 28/09 (cinq semaines de blocage). |
| 02/11/2026 | 10 URLs du pivot vérifiées en production (codes HTTP, `sitemap.xml`, titre/canonical de `/aftermovie-lyon`, 410 sur un ancien article, 404 sur une URL inventée, 301 sur `/contact/`) | Déploiement du pivot du 04/10 confirmé en ligne. Voir partie A. |
| 02/11/2026 | `npm ci` et `npm run build` relancés en local | Build propre, 11 pages + 404, URLs identiques à la production. |
| 02/11/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 42 jours après la décision du 21/09. |
| 02/11/2026 | Recherche d'un export Search Console dans le dépôt, puis demande renvoyée à Mathieu | Aucun fichier trouvé, aucun export reçu depuis le 23/09, 41 jours. |
| 09/11/2026 | Codes HTTP vérifiés en production sur 10 routes (accueil, contact, portfolio, prestations, 4 pages piliers, mentions légales) + ancien article + sitemap + robots.txt | Tout répond 200, sauf l'ancien article (410, attendu). Sitemap production identique aux 10 URLs attendues, robots.txt pointe dessus. |
| 09/11/2026 | `npm ci` et `npm run build` relancés en local, sitemap local comparé à la production | Build propre, 11 pages + 404 pré-rendues, sitemap local identique à la production : aucun écart entre dépôt et site en ligne. |
| 09/11/2026 | Inventaire de `src/content/articles/` | Dossier absent, confirme 0 article publié et 0 brouillon, cohérent avec le pivot du 04/10. |
| 09/11/2026 | Demande d'export Search Console renvoyée à Mathieu | Aucun export reçu depuis le 23/09, 47 jours. |
| 09/11/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 49 jours après la décision du 21/09. |
| 09/11/2026 | Recherche web sur l'existence d'une fiche Google Business Profile pour FOCUS | Aucune fiche trouvée, mais recherche non équivalente à une vérification directe sur Google Maps. À confirmer par Mathieu. |
| 23/11/2026 | Codes HTTP vérifiés en production sur 7 routes + ancien article + sitemap + robots.txt | Tout répond 200, sauf l'ancien article (410, attendu). Identique au 09/11. |
| 23/11/2026 | `npm ci` et `npm run build` relancés en local, sitemap local comparé à la production | Build propre, 11 pages + 404. Les 10 URLs sont identiques, mais tous les `lastmod` de production sont la même date (2026-11-09) alors que le calcul local donne une date par page. Cause probable identifiée : `git log` indisponible dans l'environnement de build de Mathieu. Non corrigé cette semaine, voir partie A. |
| 23/11/2026 | Inventaire de `src/content/articles/` | Dossier absent, confirme 0 article publié et 0 brouillon. |
| 23/11/2026 | Recherche d'un export Search Console dans le dépôt, puis demande renvoyée à Mathieu | Aucun fichier trouvé, aucun export reçu depuis le 23/09, 61 jours. |
| 23/11/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 63 jours après la décision du 21/09. |
| 23/11/2026 | Recherche web sur l'existence d'une fiche Google Business Profile pour FOCUS | Toujours aucune fiche trouvée, deux semaines après le même constat du 09/11. À confirmer par Mathieu sur Google Maps/Business Profile. |
| 30/11/2026 | Codes HTTP vérifiés en production sur 7 routes + ancien article + sitemap + robots.txt | Tout répond 200, sauf l'ancien article (410, attendu). Identique au 23/11. |
| 30/11/2026 | `npm ci`, `npm run build` et `tsc --noEmit` relancés en local | Build propre, 11 pages + 404 pré-rendues. |
| 30/11/2026 | Inventaire de `src/content/articles/` | Dossier absent, confirme 0 article publié et 0 brouillon. |
| 30/11/2026 | Bug de `lastmod` uniforme reproduit en local (faux `git` en échec) puis corrigé dans `scripts/generate-sitemap.mjs` par une date de repli fixe par route | Avant correctif : les 10 URLs retombent sur la date du jour. Après correctif : dates par page identiques à celles obtenues avec un vrai `git` (`2026-10-04` / `2026-09-21`). `npm run build` rejoué sans régression. **En attente de redéploiement.** |
| 30/11/2026 | Demande d'export Search Console renvoyée à Mathieu | Aucun export reçu depuis le 23/09, 68 jours. |
| 30/11/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 70 jours après la décision du 21/09. |
| 07/12/2026 | Codes HTTP vérifiés en production sur 10 routes + ancien article + sitemap + robots.txt | Tout répond 200, sauf l'ancien article (410, attendu). Identique au 30/11. |
| 07/12/2026 | `npm ci`, `npm run build` et `tsc --noEmit` relancés en local | Build propre, 11 pages + 404 pré-rendues. |
| 07/12/2026 | Inventaire de `src/content/articles/` | Dossier absent, confirme 0 article publié et 0 brouillon. |
| 07/12/2026 | Sitemap local comparé au sitemap de production | Les 10 URLs sont identiques, mais le `lastmod` de production reste uniforme (`2026-11-30`, contre `2026-11-09` le 23/11) alors que le local donne des dates par page depuis le correctif du 30/11. Le code déployé le plus récent ne part donc pas du commit du correctif. Effet SEO quasi nul, non traité cette semaine. |
| 07/12/2026 | Demande d'export Search Console renvoyée à Mathieu | Aucun export reçu depuis le 23/09, 75 jours. |
| 07/12/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 77 jours après la décision du 21/09. |
| 07/12/2026 | Recherche web sur l'existence d'une fiche Google Business Profile pour FOCUS | Toujours aucune fiche trouvée, troisième constat identique après le 09/11 et le 23/11. À confirmer par Mathieu sur Google Maps/Business Profile. |
| 14/12/2026 | Codes HTTP vérifiés en production sur 10 routes + ancien article + sitemap + robots.txt | Tout répond 200, sauf l'ancien article (410, attendu). Identique au 07/12. |
| 14/12/2026 | `npm ci`, `npm run build` et `tsc --noEmit` relancés en local | Build propre, 11 pages + 404 pré-rendues. |
| 14/12/2026 | Inventaire de `src/content/articles/` | Dossier absent, confirme 0 article publié et 0 brouillon. |
| 14/12/2026 | Sitemap local comparé au sitemap de production | `lastmod` de production toujours uniforme (`2026-12-07`, contre `2026-11-30` le 07/12), le correctif du 30/11 n'est toujours pas en ligne. Non traité, effet SEO quasi nul. |
| 14/12/2026 | Pages `em-lyon.com/fr/vie-associative/focus` et `em-lyon.com/en/student-associations` relues en entier | FOCUS y remplace désormais L2M sans mention résiduelle de L2M, mais aucun lien vers `focus-emlyon.com` dans le HTML. Demande transmise à Mathieu. |
| 14/12/2026 | Demande d'export Search Console renvoyée à Mathieu | Aucun export reçu depuis le 23/09, 82 jours. |
| 14/12/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 84 jours après la décision du 21/09. |
| 14/12/2026 | Recherche web sur l'existence d'une fiche Google Business Profile pour FOCUS | Toujours aucune fiche trouvée, quatrième constat identique après le 09/11, le 23/11 et le 07/12. |
| 21/12/2026 | Codes HTTP vérifiés en production sur 10 routes + ancien article + sitemap + robots.txt | Tout répond 200, sauf l'ancien article (410, attendu). 429 transitoire au tout début, causé par mes propres requêtes rapprochées contre le CDN Hostinger, résolu après une pause : pas un problème du site. |
| 21/12/2026 | `npm ci`, `npm run build` et `tsc --noEmit` relancés en local | Build propre, 11 pages + 404 pré-rendues. |
| 21/12/2026 | Inventaire de `src/content/articles/` | Dossier absent, confirme 0 article publié et 0 brouillon. |
| 21/12/2026 | Sitemap local comparé au sitemap de production | `lastmod` de production toujours uniforme (`2026-12-14`, contre `2026-12-07` le 14/12), le correctif du 30/11 n'est toujours pas en ligne quatrième semaine de suite. Non traité, effet SEO quasi nul. |
| 21/12/2026 | Demande d'export Search Console renvoyée à Mathieu | Aucun export reçu depuis le 23/09, 89 jours. |
| 21/12/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 91 jours après la décision du 21/09. Promu au rang d'action cette semaine (voir partie A). |
| 21/12/2026 | Recherche web sur l'existence d'une fiche Google Business Profile pour FOCUS | Toujours aucune fiche trouvée, cinquième constat identique après le 09/11, le 23/11, le 07/12 et le 14/12. Promue au rang d'action cette semaine (voir partie A). |
| 28/12/2026 | Codes HTTP vérifiés en production sur 10 routes + ancien article + sitemap + robots.txt | Tout répond 200, sauf l'ancien article (410, attendu). Identique au 21/12. |
| 28/12/2026 | `npm ci`, `npm run build` et `tsc --noEmit` relancés en local | Build propre, 11 pages + 404 pré-rendues. |
| 28/12/2026 | Inventaire de `src/content/articles/` | Dossier absent, confirme 0 article publié et 0 brouillon. |
| 28/12/2026 | Sitemap local comparé au sitemap de production | `lastmod` de production toujours uniforme (`2026-12-21`, contre `2026-12-14` le 21/12), le correctif du 30/11 n'est toujours pas en ligne cinquième semaine de suite. Non traité, effet SEO quasi nul. |
| 28/12/2026 | Page `em-lyon.com/fr/vie-associative/focus` revérifiée par téléchargement et grep direct du HTML | Les seules occurrences de « focus-emlyon » sont des noms de fichiers image, aucun lien `href` vers `focus-emlyon.com`. Demande du 14/12 toujours sans réponse, non reproposée cette semaine. |
| 28/12/2026 | Demande d'export Search Console renvoyée à Mathieu | Aucun export reçu depuis le 23/09, 96 jours. |
| 28/12/2026 | Vérifié le Website ID Umami dans `src/lib/analytics.ts` | Toujours la valeur par défaut, 98 jours après la décision du 21/09. |
| 28/12/2026 | Recherche web sur l'existence d'une fiche Google Business Profile pour FOCUS | Toujours aucune fiche trouvée, sixième constat identique après le 09/11, le 23/11, le 07/12, le 14/12 et le 21/12. |

---

## À traiter au prochain passage

- [x] ~~Confirmer que le `.htaccess` est déployé~~ : fait le 21/09, toutes les routes en 200.
- [x] ~~Soumettre le sitemap~~ : resoumis le 23/09/2026.
- [x] ~~Décider si on ralentit la cadence de publication automatique~~ : tranché par le pivot du 04/10, cadence arrêtée, déclencheur désactivé.
- [x] ~~Déployer le pivot du 04/10 sur Hostinger~~ : confirmé en ligne le 02/11, les 10 URLs répondent, 410 et 404 corrects, pré-rendu vérifié en production sur `/aftermovie-lyon`.
- [ ] **Mathieu : Search Console, inspection d'URL + demande d'indexation** sur /, /prestations, /portfolio, /videaste-evenementiel-lyon, /aftermovie-lyon (quota d'environ 10/jour). Débloqué depuis le 02/11, toujours jamais fait cinq semaines plus tard : cette session n'a pas accès à la Search Console.
- [ ] Renseigner le Website ID Umami dans `src/lib/analytics.ts`, puis attendre 30 jours de données avant de conclure quoi que ce soit. 98 jours d'écart au 28/12.
- [ ] **Fournir l'export Search Console demandé le 28/09, redemandé le 05/10, le 19/10, le 26/10, le 02/11, le 09/11, le 23/11, le 30/11, le 07/12, le 14/12 et le 21/12** (Performances 3 mois + Indexation). 96 jours sans export reçu.
- [ ] Créer la fiche Google Business Profile (roadmap Phase 0, indépendant du déploiement, levier n°1 sur « vidéaste Lyon »). Aucune fiche trouvée en recherche web au 09/11, au 23/11, au 07/12, au 14/12, au 21/12 ni au 28/12, à confirmer directement sur Google Maps/Business Profile.
- [x] ~~Corriger le fallback de `lastmod` dans `scripts/generate-sitemap.mjs` quand `git log` échoue~~ : corrigé le 30/11 par une date de repli fixe par route. **En attente de redéploiement** pour que la production arrête de servir une date uniforme à chaque build (toujours pas en ligne au 14/12).
- [ ] **Demander à Mathieu de contacter la vie associative emlyon pour faire ajouter un lien vers `focus-emlyon.com` sur la page officielle `em-lyon.com/fr/vie-associative/focus`.** Trouvé le 14/12 : cette page ne cite plus L2M et décrit déjà correctement FOCUS comme l'association audiovisuelle de l'école, seul le lien manque. Le lien entrant le plus fort possible pour ce site, la moitié du travail est déjà faite côté emlyon.
