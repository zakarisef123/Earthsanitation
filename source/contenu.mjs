// Contenu commun aux trois propositions.
// Source : www.earthsanitation.fr et earth-sanitation.fr (textes resserrés, faits inchangés).

export const E = {
  nom: 'Earth Sanitation',
  tel: '06 23 12 20 57',
  telHref: 'tel:+33623122057',
  wa: 'https://wa.me/33623122057',
  mail: 'earthsanitationbtp@gmail.com',
  facebook: 'https://www.facebook.com/profile.php?id=61571515964328',
  instagram: 'https://www.instagram.com/earthssanitations/',
  agences: [
    { ville: 'Montpellier', rue: '148 rue Marius Carrieu', cp: '34080 Montpellier' },
    { ville: 'Nîmes', rue: '620 chemin des Hauts de Nîmes', cp: '30900 Nîmes' },
  ],
  partenaires: ['Ortec Environnement', 'Habitat du Gard', 'Alliance Environnement', '13 Habitat'],
};

// Les adresses de pages reprennent celles du site actuel, pour garder le référencement Google.
export const SERVICES = [
  {
    slug: 'debouchage', nom: 'Débouchage', photo: 'debouchage', pos: '50% 45%', groupe: 'urgence',
    alt: 'Technicien passant un furet électrique dans des toilettes bouchées',
    titre: 'Débouchage de canalisations, jour et nuit',
    court: 'WC, évier, douche ou regard bouché : un technicien arrive en 45 minutes en moyenne.',
    intro: 'Calcaire, lingettes, cheveux, graisse : ces dépôts s’agglomèrent et forment un bouchon. Nous le retirons au furet électrique ou à l’eau haute pression, puis nous vérifions que tout s’écoule.',
    liste: ['Toilettes', 'Éviers et lavabos', 'Siphons et douches', 'Regards d’égout', 'Canalisations d’évacuation', 'Vides sanitaires'],
    etapes: [['Diagnostic', 'Caméra ou test de fumée pour localiser le bouchon.'], ['Devis', 'Le prix vous est annoncé avant de commencer.'], ['Débouchage', 'Furet électrique ou hydrocurage jusqu’à 350 bars.'], ['Contrôle', 'Vérification de l’écoulement et nettoyage des lieux.']],
    faq: [['Intervenez-vous la nuit et le week-end ?', 'Oui, 24h/24 et 7j/7, jours fériés compris. Un tarif d’astreinte peut s’appliquer ; il vous est annoncé avant l’intervention.'], ['Combien coûte un débouchage ?', 'Le prix dépend de l’accès, du bouchon et de l’heure. Le devis est gratuit et sans engagement.'], ['Que faire en attendant ?', 'Coupez l’arrivée d’eau si possible et ne versez aucun produit chimique. Envoyez-nous des photos par WhatsApp.']],
  },
  {
    slug: 'curage', nom: 'Curage', photo: 'hydrocureur', pos: '50% 40%', groupe: 'urgence',
    alt: 'Camion hydrocureur Earth Sanitation, tuyau déroulé au sol',
    titre: 'Curage de canalisations à haute pression',
    court: 'Un nettoyage complet à l’eau sous pression, pour que le bouchon ne revienne pas.',
    intro: 'L’eau sous haute pression décolle la graisse, le tartre et les débris sur toute la longueur du tuyau. Aucun produit chimique n’est utilisé.',
    liste: ['Maisons individuelles', 'Immeubles et copropriétés', 'Restaurants et commerces', 'Bâtiments industriels', 'Réseaux des collectivités', 'Eaux usées et eaux pluviales'],
    etapes: [['Inspection', 'La caméra mesure l’encrassement du réseau.'], ['Curage', 'Eau jusqu’à 350 bars, avec une buse adaptée au tuyau.'], ['Aspiration', 'Boues, graisses et débris sont pompés.'], ['Contrôle', 'Second passage caméra et rapport d’intervention.']],
    faq: [['Quelle différence avec un débouchage ?', 'Le débouchage traite un bouchon précis. Le curage nettoie toute la canalisation, en prévention.'], ['À quelle fréquence curer ?', 'Tous les 2 à 3 ans pour un logement, chaque année pour un restaurant.'], ['Est-ce sans risque pour mes tuyaux ?', 'La pression et la buse sont choisies selon le matériau et l’état du réseau.']],
  },
  {
    slug: 'diagnostic-canalisations', nom: 'Inspection caméra', photo: 'inspection', pos: '60% 40%', groupe: 'urgence',
    alt: 'Câble de caméra endoscopique introduit dans une canalisation ouverte',
    titre: 'Inspection de canalisations par caméra',
    court: 'La caméra montre l’origine du problème, sans rien casser.',
    intro: 'Une caméra montée sur câble souple parcourt vos canalisations en direct. Racine, fissure, contre-pente ou raccord déboîté : vous voyez ce que nous voyons.',
    liste: ['Bouchons et corps étrangers', 'Racines et fissures', 'Contre-pentes', 'Raccordements défectueux', 'Tuyaux cassés ou déboîtés', 'Contrôle avant un achat immobilier'],
    etapes: [['Accès', 'Repérage et sécurisation du point d’entrée.'], ['Passage caméra', 'Exploration du réseau en temps réel.'], ['Analyse', 'Localisation précise des défauts.'], ['Rapport', 'Images et travaux conseillés, par écrit.']],
    faq: [['La caméra peut-elle abîmer un tuyau ?', 'Non. Elle est souple et adaptée au diamètre de la canalisation.'], ['Quels diamètres inspectez-vous ?', 'De 32 à 600 mm, quel que soit le matériau.'], ['Est-ce utile avant d’acheter une maison ?', 'Oui : l’inspection révèle des défauts invisibles à la visite et coûteux à réparer.']],
  },
  {
    slug: 'vidange', nom: 'Vidange', photo: 'cuve', pos: '50% 60%', groupe: 'installation',
    alt: 'Cuve d’assainissement installée dans un local technique',
    titre: 'Vidange de fosses et de bacs à graisse',
    court: 'Fosse septique, bac à graisse, microstation : pompage, nettoyage et bordereau.',
    intro: 'Une vidange régulière évite les débordements et les mauvaises odeurs. Nous pompons, nous nettoyons le filtre, nous remettons la fosse en eau et nous laissons les lieux propres.',
    liste: ['Fosses septiques et toutes eaux', 'Bacs à graisse', 'Microstations', 'Pompes de relevage', 'Puisards', 'Piscines'],
    etapes: [['Ouverture', 'Repérage de la fosse et niveau des boues.'], ['Pompage', 'Aspiration des boues et des graisses.'], ['Nettoyage', 'Rinçage, contrôle du filtre, remise en eau.'], ['Bordereau', 'Remise du bordereau de suivi des déchets.']],
    faq: [['Quand faut-il vidanger une fosse ?', 'Tous les 4 ans en moyenne, ou dès que les boues atteignent la moitié du volume.'], ['Et pour un bac à graisse de restaurant ?', 'Tous les 3 à 6 mois selon l’activité.'], ['Où partent les boues ?', 'Vers un centre de traitement agréé. Le bordereau de suivi vous est remis.']],
  },
  {
    slug: 'assainissement', nom: 'Assainissement', photo: 'epandage', pos: '50% 65%', groupe: 'installation',
    alt: 'Tuyaux d’épandage posés sur un lit de gravier dans un jardin',
    titre: 'Assainissement individuel et collectif',
    court: 'Pose de fosses et de microstations, raccordement au tout-à-l’égout.',
    intro: 'Maison isolée ou raccordable au réseau public : nous étudions le terrain, nous posons l’installation adaptée et nous en assurons l’entretien.',
    liste: ['Fosses septiques', 'Fosses toutes eaux', 'Microstations d’épuration', 'Filtres compacts', 'Raccordement au tout-à-l’égout', 'Entretien et contrôle'],
    etapes: [['Étude', 'Analyse du terrain et de vos besoins.'], ['Conception', 'Choix de la filière et dossier administratif.'], ['Pose', 'Terrassement, installation et raccordement.'], ['Mise en service', 'Essais et explications d’utilisation.']],
    faq: [['Individuel ou collectif, comment savoir ?', 'Le collectif rejoint l’égout public. L’individuel traite les eaux sur votre terrain. Nous vérifions votre situation avec vous.'], ['Microstation ou fosse septique ?', 'La microstation est plus compacte mais demande de l’électricité. Le choix dépend du terrain.'], ['Gérez-vous les démarches ?', 'Oui : étude, demande auprès du SPANC et suivi des travaux.']],
  },
  {
    slug: 'travaux-vrd', nom: 'Travaux VRD', photo: 'terrassement', pos: '50% 60%', groupe: 'installation',
    alt: 'Chantier de terrassement avec un engin et un regard de visite',
    titre: 'Tranchées, branchements et travaux VRD',
    court: 'Terrassement, tranchées et pose de réseaux, jusqu’à la remise en état du sol.',
    intro: 'Pour une construction neuve ou un réseau à reprendre, nous creusons, nous posons et nous raccordons, dans le respect des normes de distance et de matériaux.',
    liste: ['Création de tranchées', 'Terrassement', 'Branchements neufs', 'Reprise de réseaux anciens', 'Eau, électricité, gaz, télécoms', 'Remise en état des surfaces'],
    etapes: [['Étude', 'Relevé du terrain et tracé du réseau.'], ['Terrassement', 'Fouilles et préparation du sol.'], ['Pose', 'Canalisations, regards et raccordements.'], ['Remise en état', 'Remblai, compactage et finition.']],
    faq: [['Combien de temps dure un chantier ?', 'De quelques jours pour un branchement à plusieurs semaines pour un réseau complet. Un planning vous est remis.'], ['Faut-il une autorisation ?', 'Parfois une déclaration préalable ou un permis. Nous vous accompagnons dans les démarches.'], ['Peut-on éviter la tranchée ?', 'Souvent, oui : voyez nos techniques sans tranchée.']],
  },
  {
    slug: 'canalisation-sans-tranchee', nom: 'Sans tranchée', photo: 'conduite', pos: '50% 50%', groupe: 'installation',
    alt: 'Vue plongeante dans une canalisation enterrée',
    titre: 'Rénover une canalisation sans tranchée',
    court: 'Le tuyau est refait de l’intérieur : jardin, terrasse et route restent intacts.',
    intro: 'Quand creuser est trop coûteux ou impossible, nous réparons la conduite depuis ses extrémités. Le chantier est plus court et gêne moins les riverains.',
    liste: ['Chemisage : une gaine en résine forme un nouveau tuyau', 'Éclatement : l’ancien tuyau est remplacé au passage', 'Injection de résine : les fissures sont comblées', 'Tubage : un tube neuf est glissé dans l’ancien'],
    etapes: [['Faisabilité', 'Tracé, sol et état du réseau.'], ['Préparation', 'Accès aux deux extrémités.'], ['Réhabilitation', 'Mise en œuvre de la technique choisie.'], ['Contrôle', 'Étanchéité et inspection caméra.']],
    faq: [['Est-ce aussi solide qu’un tuyau neuf ?', 'Oui, la durée de vie est comparable à celle d’une pose classique.'], ['Est-ce toujours possible ?', 'Non. Un tuyau effondré ou un sol très rocheux peut imposer une tranchée. L’étude le dira.'], ['Est-ce moins cher ?', 'Souvent, car il n’y a ni terrassement ni remise en état du sol.']],
  },
];

export const S = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));

export const ENGAGEMENTS = [
  ['Garantie écoulement 7 jours', 'Si le problème revient dans la semaine, nous revenons gratuitement (sous conditions).'],
  ['Devis avant travaux', 'Le prix est gratuit, détaillé et annoncé avant de commencer.'],
  ['Chantier propre', 'Nous nettoyons les lieux après chaque intervention.'],
];

export const DEROULE = [
  ['Vous appelez', 'Ou vous envoyez des photos par WhatsApp, à toute heure.'],
  ['Nous diagnostiquons', 'Sur place, à la caméra si besoin. Le devis est gratuit.'],
  ['Nous intervenons', 'Après votre accord, avec le matériel déjà dans le camion.'],
  ['Nous vérifions', 'L’eau s’écoule, les lieux sont propres, vous êtes conseillé.'],
];

export const SYMPTOMES = [
  { id: 'remonte', nom: 'L’eau remonte', niveau: 'Urgent', texte: 'Le bouchon est profond, souvent dans la canalisation principale.', gestes: ['Arrêtez machine à laver, douche et chasse d’eau.', 'Ne versez aucun produit chimique.', 'Protégez le sol avec des serpillières.'], slug: 'debouchage' },
  { id: 'deborde', nom: 'Ça déborde', niveau: 'Urgent', texte: 'WC, évier ou regard extérieur : le risque de dégât des eaux est immédiat.', gestes: ['Coupez l’arrivée d’eau.', 'Éloignez les appareils électriques et les meubles.', 'Prenez des photos, pour nous et pour votre assurance.'], slug: 'debouchage' },
  { id: 'lent', nom: 'Ça coule lentement', niveau: 'À traiter vite', texte: 'Le tuyau se ferme peu à peu. C’est le moment où l’intervention est la plus simple.', gestes: ['Nettoyez le siphon et la bonde.', 'Évitez les déboucheurs chimiques, qui abîment les tuyaux.', 'Notez quels points d’eau sont touchés.'], slug: 'curage' },
  { id: 'odeur', nom: 'Ça sent mauvais', niveau: 'À traiter vite', texte: 'Une odeur d’égout qui dure signale un dépôt, un blocage ou une fosse pleine.', gestes: ['Faites couler de l’eau dans les siphons peu utilisés.', 'Aérez la pièce.', 'Vérifiez la date de votre dernière vidange.'], slug: 'vidange' },
  { id: 'bruit', nom: 'Ça gargouille', niveau: 'À surveiller', texte: 'L’air circule mal : bouchon partiel ou défaut d’aération.', gestes: ['Repérez l’appareil qui déclenche le bruit.', 'Regardez si l’eau baisse dans les siphons.', 'Faites contrôler le réseau à la caméra.'], slug: 'diagnostic-canalisations' },
  { id: 'fuite', nom: 'Un mur est humide', niveau: 'Urgent', texte: 'Une canalisation fuit peut-être derrière la cloison ou sous la dalle.', gestes: ['Coupez l’eau et relevez le compteur.', 'Photographiez la tache.', 'Ne cassez rien avant l’inspection.'], slug: 'diagnostic-canalisations' },
];

export const VILLES = [
  ['Hérault', '34', ['Montpellier', 'Béziers', 'Sète', 'Lunel', 'Agde', 'Frontignan', 'Mauguio', 'Lattes', 'Palavas-les-Flots', 'Castelnau-le-Lez', 'Pérols', 'Pézenas', 'Lodève', 'Clermont-l’Hérault', 'Marseillan', 'Mèze', 'Grabels', 'Saint-Jean-de-Védas', 'Juvignac', 'Villeneuve-lès-Maguelone', 'La Grande-Motte', 'Saint-Gély-du-Fesc', 'Pignan', 'Gigean', 'Baillargues', 'Vendargues', 'Le Crès', 'Jacou', 'Clapiers']],
  ['Gard', '30', ['Nîmes', 'Alès', 'Le Grau-du-Roi', 'Beaucaire', 'Vauvert', 'Sommières', 'Aigues-Mortes', 'Uzès', 'Saint-Gilles', 'Vergèze', 'Milhaud', 'Marguerittes', 'Calvisson', 'Bouillargues', 'Manduel', 'Bellegarde', 'Quissac', 'Bagnols-sur-Cèze', 'Pont-Saint-Esprit', 'Villeneuve-lès-Avignon']],
  ['Aude', '11', ['Narbonne', 'Carcassonne', 'Lézignan-Corbières', 'Coursan']],
];

export const APROPOS = {
  titre: 'Jamal Azzat, dans les réseaux depuis 2006',
  paras: [
    'Jamal Azzat commence en 2006 comme conducteur d’engin dans les travaux publics. Il passe ensuite aux réseaux secs et humides : eaux usées, eau potable, gaines électriques et télécoms.',
    'Référencé par Veolia, puis canalisateur, il se spécialise dans le débouchage, les bacs à graisse et les fosses septiques. Il obtient l’habilitation CATEC, qui autorise le travail en espace confiné.',
    'Il fonde Earth Sanitation pour proposer ce savoir-faire en direct, aux particuliers, aux entreprises et aux collectivités de l’Hérault, du Gard et de l’Aude.',
  ],
  materiel: [['Hydrocureuse', 'Jusqu’à 350 bars pour décoller les dépôts.'], ['Caméra endoscopique', 'Pour voir l’intérieur du tuyau sans travaux.'], ['Furet électrique', 'Pour percer les bouchons durs.'], ['Test de fumée', 'Pour repérer une fuite ou un mauvais raccord.']],
};

export const LEGAL = [
  ['Éditeur du site', 'Earth Sanitation, SASU au capital de 1 000 €. RCS Montpellier 939 191 797. SIRET 939 191 797 00017. TVA FR10939191797. Siège : 148 rue Marius Carrieu, 34080 Montpellier.'],
  ['Directeur de la publication', 'Jamal Azzat, joignable au 06 23 12 20 57 ou à earthsanitationbtp@gmail.com.'],
  ['Moyens de paiement', 'Carte bancaire, chèque, virement et espèces.'],
  ['Médiation', 'Conformément au Code de la consommation, un dispositif de médiation est proposé. Écrivez-nous pour connaître le nom du médiateur.'],
  ['Données personnelles', 'Les informations que vous nous envoyez servent uniquement à répondre à votre demande et à suivre l’intervention. Elles ne sont ni vendues ni cédées, et sont conservées 3 ans au plus après le dernier contact. Vous pouvez demander leur accès, leur correction ou leur suppression par e-mail.'],
  ['Cookies', 'Ce site ne dépose aucun cookie et n’utilise aucun outil de suivi.'],
  ['Contenus', 'Les textes, images et logos de ce site appartiennent à Earth Sanitation ou à ses partenaires. Toute reproduction demande une autorisation écrite.'],
];

export const DOMAINE = 'https://www.earthsanitation.fr';

// Pages de villes (déjà présentes sur le site actuel)
export const PAGES_VILLES = [
  {
    slug: 'montpellier', nom: 'Montpellier', agence: 0, photo: 'debouchage', film: 'debouchage', services: ['debouchage', 'curage', 'diagnostic-canalisations'],
    intro: 'Notre agence est rue Marius Carrieu. Un technicien arrive en 45 minutes en moyenne, de jour comme de nuit.',
    titre: 'Un bouchon à Montpellier, par où commencer ?',
    paras: ['Appelez ou envoyez vos photos par WhatsApp. Nous passons la caméra si la cause n’est pas visible, puis nous annonçons le prix avant de toucher à la canalisation.', 'Appartement, maison, commerce ou copropriété : le même camion transporte le furet électrique, la caméra et la haute pression.'],
    autour: ['Castelnau-le-Lez', 'Lattes', 'Pérols', 'Grabels', 'Juvignac', 'Saint-Jean-de-Védas', 'Le Crès', 'Jacou', 'Clapiers', 'Vendargues'],
  },
  {
    slug: 'nimes', nom: 'Nîmes', agence: 1, photo: 'camion', pos: '50% 84%', film: 'vidange', services: ['debouchage', 'vidange', 'curage'],
    intro: 'Notre agence est chemin des Hauts de Nîmes. Débouchage, curage, et vidange de fosses septiques et de bacs à graisse, 24h/24.',
    titre: 'Débouchage en ville, fosses septiques autour',
    paras: ['Dans Nîmes, nous débouchons les toilettes, les éviers et les colonnes, puis nous contrôlons l’écoulement.', 'Pour une maison non raccordée à l’égout, une vidange régulière de la fosse évite les débordements et les mauvaises odeurs. Le bordereau de suivi des déchets vous est remis.'],
    autour: ['Milhaud', 'Marguerittes', 'Bouillargues', 'Manduel', 'Calvisson', 'Vergèze', 'Saint-Gilles', 'Bellegarde'],
  },
  {
    slug: 'sete', nom: 'Sète', photo: 'hydrocureur', film: 'debouchage', services: ['debouchage', 'diagnostic-canalisations', 'vidange'],
    intro: 'WC, évier, douche, regard d’égout ou vide sanitaire : nous débouchons vos canalisations à Sète, 24h/24 et 7j/7.',
    titre: 'Trouver la cause avant de déboucher',
    paras: ['Une caméra ou un test de fumée nous montre où se trouve le problème. Nous choisissons ensuite le furet ou l’eau haute pression.', 'Nous assurons aussi l’entretien : curage des eaux usées, vidange de fosses, de bacs à graisse, de microstations et de pompes de relevage.'],
    autour: ['Frontignan', 'Mèze', 'Marseillan', 'Gigean', 'Agde'],
  },
  {
    slug: 'la-grande-motte', nom: 'La Grande-Motte', photo: 'inspection', film: 'debouchage', services: ['debouchage', 'curage', 'vidange'],
    intro: 'Logements, commerces et collectivités : nous intervenons en urgence à La Grande-Motte, 24h/24 et 7j/7.',
    titre: 'Déboucher, puis éviter que ça recommence',
    paras: ['L’eau haute pression retire les dépôts les plus tenaces. Un curage nettoie ensuite toute la canalisation, pour limiter le risque de récidive.', 'La Grande-Motte se trouve entre nos deux agences, celle de Montpellier et celle de Nîmes.'],
    autour: ['Mauguio', 'Pérols', 'Palavas-les-Flots', 'Le Grau-du-Roi', 'Aigues-Mortes', 'Lunel'],
  },
];

// Anciennes adresses du site actuel
export const REDIRECTIONS = [
  ['monptellier', 'montpellier'], ['debouchage-canalisations', 'debouchage'], ['voirie-reseaux-divers', 'travaux-vrd'],
  ['vie-privee', 'mentions-legales'], ['privacy', 'mentions-legales'], ['page-avis', 'accueil'], ['actualite', 'accueil'],
];
