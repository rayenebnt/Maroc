/* Azul — contenus de démonstration en français, arabe et anglais.
 * Organisés comme le seront les collections du CMS (articles, vidéos, podcasts, agenda…).
 * Titres, chiffres, dates et horaires sont des EXEMPLES vraisemblables ; aucune déclaration n'est attribuée
 * à une personne réelle. L(fr, ar, en) : texte localisé ; un article absent dans une langue n'a pas de clé. */
(function () {
  'use strict';
  const L = (fr, ar, en) => { const o = { fr }; if (ar != null) o.ar = ar; if (en != null) o.en = en; return o; };

  const provinces = [
    { id: 'agadir', type: L('Préfecture', 'عمالة', 'Prefecture'), nom: L('Agadir-Ida-Ou-Tanane', 'أكادير إداوتنان', 'Agadir-Ida-Ou-Tanane'), chef: L('Agadir', 'أكادير', 'Agadir'),
      voir: [L("La kasbah d'Agadir Oufella", 'قصبة أكادير أوفلا', 'Agadir Oufella kasbah'), L("Les vagues de Taghazout et d'Imsouane", 'أمواج تغازوت وإمسوان', 'The waves of Taghazout and Imsouane'), L('La vallée du Paradis', 'وادي الجنة', 'Paradise Valley')] },
    { id: 'inezgane', type: L('Préfecture', 'عمالة', 'Prefecture'), nom: L('Inezgane-Aït Melloul', 'إنزكان آيت ملول', 'Inezgane-Aït Melloul'), chef: L('Inezgane', 'إنزكان', 'Inezgane'),
      voir: [L("Le souk d'Inezgane", 'سوق إنزكان', 'Inezgane souk'), L("L'embouchure de l'oued Souss et ses oiseaux", 'مصب وادي سوس وطيوره', 'The Souss river mouth and its birds'), L('Le marché de gros', 'سوق الجملة', 'The wholesale market')] },
    { id: 'chtouka', type: L('Province', 'إقليم', 'Province'), nom: L('Chtouka-Aït Baha', 'اشتوكة آيت باها', 'Chtouka-Aït Baha'), chef: L('Biougra', 'بيوكرى', 'Biougra'),
      voir: [L('Le parc national de Souss-Massa', 'منتزه سوس ماسة الوطني', 'Souss-Massa National Park'), L("Les montagnes d'Aït Baha", 'جبال آيت باها', 'The Aït Baha mountains'), L('Les plages de Tifnit et Sidi Rbat', 'شاطئا تيفنيت وسيدي الرباط', "Tifnit and Sidi R'bat beaches")] },
    { id: 'taroudant', type: L('Province', 'إقليم', 'Province'), nom: L('Taroudant', 'تارودانت', 'Taroudant'), chef: L('Taroudant', 'تارودانت', 'Taroudant'),
      voir: [L('Les remparts de Taroudant', 'أسوار تارودانت', "Taroudant's ramparts"), L('Le safran de Taliouine', 'زعفران تالوين', 'Taliouine saffron'), L("Les villages de pierre d'Igherm", 'قرى إيغرم الحجرية', 'The stone villages of Igherm')] },
    { id: 'tiznit', type: L('Province', 'إقليم', 'Province'), nom: L('Tiznit', 'تيزنيت', 'Tiznit'), chef: L('Tiznit', 'تيزنيت', 'Tiznit'),
      voir: [L("La médina et l'argent de Tiznit", 'المدينة العتيقة لتيزنيت وفضتها', 'Tiznit medina and its silver'), L('Tafraout et la vallée des Ammeln', 'تافراوت ووادي أملن', 'Tafraout and the Ammeln valley'), L("La plage d'Aglou", 'شاطئ أكلو', 'Aglou beach')] },
    { id: 'tata', type: L('Province', 'إقليم', 'Province'), nom: L('Tata', 'طاطا', 'Tata'), chef: L('Tata', 'طاطا', 'Tata'),
      voir: [L('Les oasis et ksour de Tata', 'واحات طاطا وقصورها', "Tata's oases and ksour"), L("Les gravures rupestres d'Akka", 'النقوش الصخرية بأقا', "Akka's rock engravings"), L('Les palmeraies de Foum Zguid', 'واحات نخيل فم زكيد', 'The palm groves of Foum Zguid')] },
  ];

  const rubriques = [
    { id: 'actu', nom: L('Actualités', 'أخبار', 'News'), sous: [L('Toute l\'actualité', 'كل الأخبار', 'All news'), L('Le fil en continu', 'الأخبار أولًا بأول', 'Live feed'), L('Par préfecture et province', 'حسب العمالة والإقليم', 'By prefecture and province'), L('Agadir', 'أكادير', 'Agadir'), L('Taroudant', 'تارودانت', 'Taroudant'), L('Tiznit', 'تيزنيت', 'Tiznit')], une: ['a14', 'a17'] },
    { id: 'societe', nom: L('Société', 'مجتمع', 'Society'), sous: [L('Éducation', 'التعليم', 'Education'), L('Santé', 'الصحة', 'Health'), L('Jeunesse et emploi', 'الشباب والتشغيل', 'Youth and jobs'), L('Eau et environnement', 'الماء والبيئة', 'Water and environment'), L('Solidarité', 'التضامن', 'Solidarity'), L('Diaspora', 'الجالية', 'Diaspora')], une: ['a7', 'a8'] },
    { id: 'economie', nom: L('Économie', 'اقتصاد', 'Economy'), sous: [L('Agriculture', 'الفلاحة', 'Farming'), L('Pêche', 'الصيد البحري', 'Fishing'), L('Argan', 'الأركان', 'Argan'), L('Tourisme', 'السياحة', 'Tourism'), L('Entreprises et startups', 'المقاولات والشركات الناشئة', 'Business and startups'), L('Grands projets', 'المشاريع الكبرى', 'Major projects')], une: ['a5', 'a10'] },
    { id: 'culture', nom: L('Culture', 'ثقافة', 'Culture'), sous: [L('Patrimoine', 'التراث', 'Heritage'), L('Musique', 'الموسيقى', 'Music'), L('Artisanat', 'الصناعة التقليدية', 'Crafts'), L('Gastronomie', 'فن الطبخ', 'Food'), L('Langue et littérature amazighes', 'اللغة والأدب الأمازيغيان', 'Amazigh language and literature'), L('Arts et expositions', 'الفنون والمعارض', 'Arts and exhibitions')], une: ['a4', 'a11'] },
    { id: 'sport', nom: L('Sport', 'رياضة', 'Sport'), sous: [L('Football', 'كرة القدم', 'Football'), L('Surf', 'ركوب الأمواج', 'Surf'), L('Athlétisme', 'ألعاب القوى', 'Athletics'), L('Sports de plage', 'رياضات الشاطئ', 'Beach sports'), L('Mondial 2030', 'مونديال 2030', 'World Cup 2030')], une: ['a17', 'a18'] },
    { id: 'decouvrir', nom: L('Découvrir', 'اكتشف', 'Discover'), sous: [L('Destinations', 'الوجهات', 'Destinations'), L('Itinéraires', 'المسارات', 'Itineraries'), L('Plages', 'الشواطئ', 'Beaches'), L('Randonnées', 'المشي الجبلي', 'Hiking'), L('Carte de la région', 'خريطة الجهة', 'Map of the region')], une: ['a6', 'a15'] },
    { id: 'videos', nom: L('Vidéos', 'فيديو', 'Videos'), sous: [L('Reportages', 'روبورتاجات', 'Reports'), L('Le Souss vu du ciel', 'سوس من السماء', 'The Souss from the sky'), L("Métiers d'ici", 'مهن من هنا', 'Local trades'), L('Visages du Souss', 'وجوه من سوس', 'Faces of the Souss'), L('Formats courts', 'مقاطع قصيرة', 'Shorts')], une: ['a1', 'a18'] },
    { id: 'podcasts', nom: L('Podcasts', 'بودكاست', 'Podcasts'), sous: [L('Les Voix du Souss', 'أصوات سوس', 'Voices of the Souss'), L('Argan & Co', 'أركان وشركاؤه', 'Argan & Co'), L('Ahwach', 'أحواش', 'Ahwach'), L("Ailleurs, d'ici", 'هنا وهناك', 'From here, elsewhere'), L('Marée haute', 'المد العالي', 'High tide')], une: ['a2', 'a11'] },
  ];

  // Articles. rub : rubrique ; prov : préfecture ou province ; img : photo (assets/img/<img>.webp) ; video : reportage vidéo.
  const articles = [
    { id: 'a1', rub: 'decouvrir', prov: 'agadir', img: 'imsouane-surf', video: true, auteur: 'redaction',
      titre: L('Imsouane, la vague et le village', 'إمسوان، الموجة والقرية', 'Imsouane, the wave and the village'),
      chapo: L("Au nord d'Agadir, le petit port de pêche est devenu une étape mondiale du surf sans perdre son âme. Reportage au fil d'une journée.", 'شمال أكادير، أصبح ميناء الصيد الصغير محطة عالمية لركوب الأمواج دون أن يفقد روحه. روبورتاج على امتداد يوم كامل.', 'North of Agadir, the small fishing port has become a world surf stop without losing its soul. A report over the course of a day.'),
      alt: L("Deux surfeurs sortent de l'eau à Imsouane", 'راكبا أمواج يخرجان من الماء في إمسوان', 'Two surfers walk out of the water in Imsouane'),
      genre: L('Reportage vidéo', 'روبورتاج مصور', 'Video report'), duree: L('12 min', '12 دقيقة', '12 min'), quand: L('Il y a 1 h', 'قبل ساعة', '1 h ago') },
    { id: 'a2', rub: 'economie', prov: 'chtouka', img: 'argan-plantation', auteur: 'redaction',
      titre: L('Argan : les coopératives de femmes misent sur la traçabilité', 'الأركان: التعاونيات النسائية تراهن على تتبّع المنتوج', "Argan: women's cooperatives bet on traceability"),
      chapo: L("Dans le Souss, l'« or liquide » change d'échelle. Enquête sur une filière qui veut mieux rémunérer celles qui la font vivre.", 'في سوس، يتوسع «الذهب السائل». تحقيق في قطاع يسعى إلى إنصاف النساء اللواتي يصنعن قيمته.', 'In the Souss, “liquid gold” is scaling up. An investigation into a sector that wants to pay fairly the women who keep it alive.'),
      alt: L('Arganiers sur une terre dorée', 'أشجار الأركان على أرض ذهبية', 'Argan trees on golden ground'),
      genre: L('Enquête', 'تحقيق', 'Investigation'), duree: L('8 min de lecture', '8 دقائق قراءة', '8 min read'), quand: L('Il y a 3 h', 'قبل 3 ساعات', '3 h ago') },
    { id: 'a3', rub: 'culture', prov: 'tiznit', img: 'tafraout-granit', auteur: 'redaction',
      titre: L('Tafraout, le granit rose et la saison des amandiers', 'تافراوت، الصخر الوردي وموسم اللوز'),
      chapo: L("Au cœur de l'Anti-Atlas, la floraison attire chaque hiver musiciens d'ahwach et visiteurs. Notre guide pour en profiter.", 'في قلب الأطلس الصغير، يجذب موسم الإزهار كل شتاء فرق أحواش والزوار. دليلنا للاستمتاع به.'),
      alt: L('Tafraout au pied de ses montagnes de granit, au coucher du soleil', 'تافراوت عند سفح جبالها الغرانيتية وقت الغروب', 'Tafraout at the foot of its granite mountains at sunset'),
      genre: L('Guide', 'دليل', 'Guide'), duree: L('6 min de lecture', '6 دقائق قراءة', '6 min read'), quand: L('Il y a 5 h', 'قبل 5 ساعات', '5 h ago') },
    { id: 'a4', rub: 'culture', prov: 'taroudant', img: 'taroudant-remparts',
      titre: L('Taroudant, la « petite Marrakech », restaure ses remparts', 'تارودانت، «مراكش الصغرى»، ترمم أسوارها', 'Taroudant, “little Marrakech”, restores its ramparts'),
      chapo: L('Le chantier de restauration des remparts en pisé, longs de plus de sept kilomètres, entre dans sa dernière phase. Rencontre avec les maâlems.', 'تدخل أشغال ترميم الأسوار الطينية، الممتدة على أزيد من سبعة كيلومترات، مرحلتها الأخيرة. لقاء مع المعلمين.', 'Restoration of the rammed-earth ramparts, more than seven kilometres long, enters its final phase. We met the master builders.'),
      alt: L('Les remparts crénelés de Taroudant', 'أسوار تارودانت المشرفة', "Taroudant's crenellated ramparts"),
      duree: L('6 min de lecture', '6 دقائق قراءة', '6 min read'), quand: L('Il y a 2 h', 'قبل ساعتين', '2 h ago') },
    { id: 'a5', rub: 'economie', prov: 'agadir', img: 'agadir-port',
      titre: L("Port d'Agadir : la sardine, premier maillon d'une économie de la mer", 'ميناء أكادير: السردين، الحلقة الأولى في اقتصاد البحر', 'Port of Agadir: sardines, the first link in a sea economy'),
      chapo: L("Chaque nuit, les sardiniers rentrent au port avant l'aube. Derrière la criée, toute une filière : conserveries, logistique, export.", 'كل ليلة، تعود مراكب السردين إلى الميناء قبل الفجر. وخلف سوق السمك، سلسلة كاملة: مصانع التصبير والنقل والتصدير.', 'Every night, the sardine boats return to port before dawn. Behind the fish auction lies a whole industry: canneries, logistics, exports.'),
      alt: L("Le port de pêche d'Agadir, ses barques et ses camions", 'ميناء الصيد بأكادير ومراكبه وشاحناته', "Agadir's fishing port, its boats and lorries"),
      duree: L('8 min de lecture', '8 دقائق قراءة', '8 min read'), quand: L('Il y a 5 h', 'قبل 5 ساعات', '5 h ago') },
    { id: 'a6', rub: 'decouvrir', prov: 'agadir', img: 'vallee-paradis',
      titre: L('Vallée du Paradis : nos conseils pour une visite responsable', 'وادي الجنة: نصائحنا لزيارة مسؤولة', 'Paradise Valley: our tips for a responsible visit'),
      alt: L("Les vasques d'eau verte de la vallée du Paradis", 'برك المياه الخضراء في وادي الجنة', "Paradise Valley's green pools"),
      duree: L('4 min de lecture', '4 دقائق قراءة', '4 min read'), quand: L('Hier', 'أمس', 'Yesterday') },
    { id: 'a7', rub: 'societe', prov: 'chtouka', img: 'massa-sentier',
      titre: L("Parc national de Souss-Massa : l'ibis chauve, une réussite à protéger", 'منتزه سوس ماسة الوطني: أبو منجل الأصلع، نجاح يجب حمايته', 'Souss-Massa National Park: the bald ibis, a success worth protecting'),
      chapo: L("Le parc abrite l'une des dernières colonies sauvages d'ibis chauves au monde. Les gardes racontent un patient travail de protection.", 'يأوي المنتزه إحدى آخر المستعمرات البرية لطائر أبو منجل الأصلع في العالم. الحراس يروون عملًا صبورًا للحماية.', "The park is home to one of the world's last wild colonies of northern bald ibis. Rangers describe years of patient protection work."),
      alt: L('Un sentier le long de l\'oued Massa, dans le parc national', 'مسلك على طول وادي ماسة داخل المنتزه الوطني', 'A trail along the Massa river in the national park'),
      duree: L('7 min de lecture', '7 دقائق قراءة', '7 min read'), quand: L('Il y a 4 h', 'قبل 4 ساعات', '4 h ago') },
    { id: 'a8', rub: 'societe', prov: 'taroudant',
      titre: L('Séisme de 2023 : dans la province de Taroudant, les villages se reconstruisent', 'زلزال 2023: قرى إقليم تارودانت تعيد البناء', '2023 earthquake: villages in Taroudant province rebuild'),
      duree: L('9 min de lecture', '9 دقائق قراءة', '9 min read'), quand: L('Il y a 6 h', 'قبل 6 ساعات', '6 h ago') },
    { id: 'a9', rub: 'societe', prov: 'agadir',
      titre: L('Université Ibn Zohr : une rentrée record et des amphithéâtres saturés'),
      duree: L('5 min de lecture', '5 دقائق قراءة', '5 min read'), quand: L('Il y a 7 h', 'قبل 7 ساعات', '7 h ago') },
    { id: 'a10', rub: 'economie', prov: 'chtouka',
      titre: L('Dessalement : comment la station de Chtouka change la donne pour l\'irrigation', 'تحلية مياه البحر: كيف تغيّر محطة اشتوكة معادلة السقي', 'Desalination: how the Chtouka plant is changing irrigation'),
      duree: L('6 min de lecture', '6 دقائق قراءة', '6 min read'), quand: L('Il y a 6 h', 'قبل 6 ساعات', '6 h ago') },
    { id: 'a11', rub: 'culture', prov: 'tiznit', img: 'tiznit-porte',
      titre: L("Tiznit, capitale de l'argent : les jeunes bijoutiers réinventent la fibule", 'تيزنيت، عاصمة الفضة: صناع حلي شباب يعيدون ابتكار الخلالة', 'Tiznit, silver capital: young jewellers reinvent the fibula'),
      alt: L('Une porte des remparts de Tiznit', 'أحد أبواب أسوار تيزنيت', "One of Tiznit's ramparts gates"),
      duree: L('5 min de lecture', '5 دقائق قراءة', '5 min read'), quand: L('Il y a 8 h', 'قبل 8 ساعات', '8 h ago') },
    { id: 'a12', rub: 'culture', prov: 'agadir', img: 'agadir-medina-polizzi',
      titre: L("La médina d'Agadir, un village d'artisans bâti pierre à pierre", 'مدينة أكادير العتيقة الجديدة: قرية للصناع التقليديين بُنيت حجرًا حجرًا', "Agadir's medina, an artisans' village built stone by stone"),
      alt: L("Une ruelle et ses arcs dans la médina d'Agadir", 'زقاق وأقواس في مدينة أكادير', "An alley and its arches in Agadir's medina"),
      duree: L('5 min de lecture', '5 دقائق قراءة', '5 min read'), quand: L('Hier', 'أمس', 'Yesterday') },
    { id: 'a13', rub: 'culture', prov: 'agadir', img: 'tajine',
      titre: L('Tajine, amlou, pain tafarnout : la cuisine du Souss en dix adresses', 'الطاجين والأملو وخبز تافرنوت: مطبخ سوس في عشرة عناوين', 'Tajine, amlou, tafarnout bread: Souss cuisine in ten addresses'),
      alt: L('Un tajine servi sur une table en mosaïque', 'طاجين على مائدة من الزليج', 'A tajine served on a mosaic table'),
      duree: L('8 min de lecture', '8 دقائق قراءة', '8 min read'), quand: L('Il y a 2 j', 'قبل يومين', '2 days ago') },
    { id: 'a14', rub: 'economie', prov: 'inezgane',
      titre: L('Inezgane : le marché de gros se modernise sans perdre ses habitués', 'إنزكان: سوق الجملة يتحدث دون أن يفقد زبناءه الأوفياء', 'Inezgane: the wholesale market modernises without losing its regulars'),
      duree: L('4 min de lecture', '4 دقائق قراءة', '4 min read'), quand: L('Il y a 1 h', 'قبل ساعة', '1 h ago') },
    { id: 'a15', rub: 'decouvrir', prov: 'tiznit', img: 'anti-atlas-route',
      titre: L("Anti-Atlas : la route des greniers collectifs", 'الأطلس الصغير: طريق المخازن الجماعية', 'Anti-Atlas: the collective granaries route'),
      alt: L("Une route sinueuse dans l'Anti-Atlas, province de Tiznit", 'طريق متعرج في الأطلس الصغير، إقليم تيزنيت', 'A winding road in the Anti-Atlas, Tiznit province'),
      duree: L('10 min de lecture', '10 دقائق قراءة', '10 min read'), quand: L('Il y a 3 j', 'قبل 3 أيام', '3 days ago') },
    { id: 'a16', rub: 'societe', prov: 'tata',
      titre: L("Tata : les oasis face au manque d'eau", 'طاطا: الواحات في مواجهة شح المياه', 'Tata: oases face water shortages'),
      duree: L('7 min de lecture', '7 دقائق قراءة', '7 min read'), quand: L('Il y a 9 h', 'قبل 9 ساعات', '9 h ago') },
    { id: 'a17', rub: 'sport', prov: 'agadir',
      titre: L("Football : la Hassania d'Agadir reçoit samedi au Grand Stade", 'كرة القدم: حسنية أكادير تستقبل يوم السبت بالملعب الكبير', 'Football: Hassania Agadir play at home on Saturday at the Grand Stade'),
      duree: L('3 min de lecture', '3 دقائق قراءة', '3 min read'), quand: L('Il y a 2 h', 'قبل ساعتين', '2 h ago') },
    { id: 'a18', rub: 'sport', prov: 'agadir', img: 'imsouane-planches',
      titre: L('Surf : Imsouane accueille une étape du circuit national', 'ركوب الأمواج: إمسوان تحتضن محطة من البطولة الوطنية', 'Surf: Imsouane hosts a leg of the national tour'),
      alt: L("Planches de surf alignées devant l'océan à Imsouane", 'ألواح ركوب الأمواج أمام المحيط في إمسوان', 'Surfboards lined up by the ocean in Imsouane'),
      duree: L('3 min de lecture', '3 دقائق قراءة', '3 min read'), quand: L('Il y a 4 h', 'قبل 4 ساعات', '4 h ago') },
    { id: 'a19', rub: 'economie', prov: 'chtouka',
      titre: L("Primeurs : la campagne d'export démarre dans le Chtouka", 'الخضر المبكرة: انطلاق موسم التصدير في اشتوكة', 'Early vegetables: the export season starts in Chtouka'),
      duree: L('5 min de lecture', '5 دقائق قراءة', '5 min read'), quand: L('Hier', 'أمس', 'Yesterday') },
    { id: 'a20', rub: 'societe', prov: 'tiznit',
      titre: L('Diaspora : ces Soussis de Paris qui investissent au pays', 'الجالية: سوسيون من باريس يستثمرون في بلدهم', 'Diaspora: the Soussis of Paris investing back home'),
      duree: L('8 min de lecture', '8 دقائق قراءة', '8 min read'), quand: L('Hier', 'أمس', 'Yesterday') },
    { id: 'a21', rub: 'culture', prov: 'agadir',
      titre: L('Agadir Oufella : sur la colline, la mémoire de la ville', 'أكادير أوفلا: ذاكرة المدينة فوق التل', "Agadir Oufella: the city's memory on the hill"),
      chapo: L("Détruite par le séisme de 1960, la kasbah est devenue un lieu de mémoire. Ce que racontent ses murs, et ceux qui y montent chaque soir.", 'بعدما دمرها زلزال 1960، أصبحت القصبة فضاءً للذاكرة. ما ترويه جدرانها، ومن يصعدون إليها كل مساء.', 'Destroyed by the 1960 earthquake, the kasbah has become a place of memory. What its walls tell, and the people who climb up every evening.'),
      duree: L('6 min de lecture', '6 دقائق قراءة', '6 min read'), quand: L('Il y a 3 j', 'قبل 3 أيام', '3 days ago') },
    { id: 'a22', rub: 'economie', prov: 'taroudant',
      titre: L('Taliouine : la récolte du safran, or rouge de la montagne', 'تالوين: جني الزعفران، الذهب الأحمر للجبل', "Taliouine: the saffron harvest, the mountain's red gold"),
      duree: L('6 min de lecture', '6 دقائق قراءة', '6 min read'), quand: L('Hier', 'أمس', 'Yesterday') },
  ];

  const unes = ['a1', 'a2', 'a3'];
  const aNePasManquer = ['a12', 'a6', 'a15', 'a18'];
  const fil = [
    { a: 'a14', h: '10:42' }, { a: 'a17', h: '09:58' }, { a: 'a8', h: '09:15' }, { a: 'a10', h: '08:30' },
    { a: 'a9', h: '07:55' }, { a: 'a16', h: '07:20' }, { a: 'a11', h: '06:45' }, { a: 'a22', h: '21:10', hier: true },
  ];
  const ticker = [
    { h: '10:42', t: L('Agadir : la corniche réservée aux piétons dimanche pour le semi-marathon', 'أكادير: الكورنيش مخصص للراجلين يوم الأحد بمناسبة نصف الماراثون', 'Agadir: seafront closed to traffic on Sunday for the half marathon') },
    { h: '09:15', t: L('Météo marine : houle de 3 m attendue samedi entre Imsouane et Aglou', 'النشرة البحرية: أمواج بعلو 3 أمتار متوقعة يوم السبت بين إمسوان وأكلو', 'Marine forecast: 3 m swell expected on Saturday from Imsouane to Aglou') },
    { h: '08:30', t: L('Taroudant : les inscriptions au festival des arts populaires sont ouvertes', 'تارودانت: فتح باب التسجيل في مهرجان الفنون الشعبية', 'Taroudant: registration opens for the folk arts festival') },
    { h: '07:55', t: L('Tiznit : les bijoutiers de la médina présentent leurs créations à Rabat', 'تيزنيت: صناع الحلي بالمدينة العتيقة يعرضون إبداعاتهم في الرباط', 'Tiznit: medina silversmiths show their work in Rabat') },
    { h: '07:30', t: L("Aéroport Agadir-Al Massira : deux nouvelles lignes vers l'Europe cet hiver", 'مطار أكادير المسيرة: خطان جديدان نحو أوروبا هذا الشتاء', 'Agadir Al Massira airport: two new routes to Europe this winter') },
    { h: '07:10', t: L("Biougra : ouverture d'un centre de formation aux métiers de l'agriculture", 'بيوكرى: افتتاح مركز للتكوين في المهن الفلاحية', 'Biougra: an agricultural vocational training centre opens') },
  ];
  const blocs = {
    societe: { grand: 'a7', liste: ['a8', 'a9', 'a20', 'a16'] },
    economie: { grand: 'a5', liste: ['a10', 'a19', 'a22'] },
    culture: { arc: 'a4', autres: ['a11', 'a13'], texte: 'a21' },
  };
  const chiffres = [
    { v: 420, suffixe: '', t: L("coopératives d'argan", 'تعاونية للأركان', 'argan cooperatives') },
    { v: 275000, suffixe: ' m³', t: L("d'eau dessalée par jour à Chtouka", 'من المياه المحلاة يوميًا في اشتوكة', 'of desalinated water a day in Chtouka') },
    { v: 1.3, suffixe: ' M', decimales: 1, t: L('nuitées hôtelières depuis janvier', 'ليلة سياحية منذ يناير', 'hotel nights since January') },
    { v: 38, suffixe: ' %', t: L('des exportations de primeurs du pays', 'من صادرات البلاد من الخضر المبكرة', "of the country's early-vegetable exports") },
  ];

  const videos = {
    semaine: { id: 'v0', img: 'ammeln-vallee', duree: '14:20', serie: L('Le Souss vu du ciel', 'سوس من السماء', 'The Souss from the sky'),
      titre: L('La vallée des Ammeln, entre granit et palmeraies', 'وادي أملن، بين الصخر والنخيل', 'The Ammeln valley, between granite and palm groves'),
      chapo: L('Entre granit rose et palmeraies, la vallée des Ammeln vue du ciel, au rythme des saisons.', 'بين الصخر الوردي وواحات النخيل، وادي أملن من السماء على إيقاع الفصول.', 'Between pink granite and palm groves, the Ammeln valley seen from the sky through the seasons.') },
    rail: [
      { id: 'v1', img: 'imsouane-surf-l', duree: '12:04', serie: L('Reportages', 'روبورتاجات', 'Reports'), titre: L('Imsouane, la vague et le village', 'إمسوان، الموجة والقرية', 'Imsouane, the wave and the village') },
      { id: 'v2', img: 'argan-plantation-l', duree: '9:32', serie: L("Métiers d'ici", 'مهن من هنا', 'Local trades'), titre: L("Les femmes de l'argan", 'نساء الأركان', 'The women of argan') },
      { id: 'v3', img: 'tafraout-granit-l', duree: '7:45', serie: L('Le Souss vu du ciel', 'سوس من السماء', 'The Souss from the sky'), titre: L('Tafraout en hiver', 'تافراوت في الشتاء', 'Tafraout in winter') },
      { id: 'v4', img: 'agadir-port', duree: '6:10', serie: L('Reportages', 'روبورتاجات', 'Reports'), titre: L("Le port d'Agadir à l'aube", 'ميناء أكادير عند الفجر', 'Agadir harbour at dawn') },
      { id: 'v5', img: 'taroudant-arcades', duree: '8:58', serie: L('Visages du Souss', 'وجوه من سوس', 'Faces of the Souss'), titre: L("Taroudant, ville d'arcades", 'تارودانت، مدينة الأقواس', 'Taroudant, city of arcades') },
      { id: 'v6', img: 'ibis-chauve', duree: '10:12', serie: L('Reportages', 'روبورتاجات', 'Reports'), titre: L('Massa, le refuge des oiseaux', 'ماسة، ملاذ الطيور', 'Massa, a haven for birds') },
    ],
    shorts: [
      { id: 's1', img: 'imsouane-planches', duree: '0:42', titre: L('Anchor Point, 2 m ce matin', 'أنكور بوينت: مترين هذا الصباح', 'Anchor Point, 2 m this morning') },
      { id: 's2', img: 'agadir-couchant-p', duree: '0:30', titre: L('Le soleil se couche sur Agadir', 'الشمس تغرب على أكادير', 'Sunset over Agadir') },
      { id: 's3', img: 'tafraout-rochers-peints', duree: '0:38', titre: L('Les rochers bleus de Tafraout', 'صخور تافراوت الزرقاء', "Tafraout's blue rocks") },
      { id: 's4', img: 'vallee-paradis', duree: '0:51', titre: L('Plongeon à la vallée du Paradis', 'قفزة في وادي الجنة', 'A dive in Paradise Valley') },
      { id: 's5', img: 'agadir-marina-nuit', duree: '0:27', titre: L('La marina la nuit', 'المارينا ليلًا', 'The marina by night') },
      { id: 's6', img: 'anti-atlas-route', duree: '0:45', titre: L("Sur la route de l'Anti-Atlas", 'على طريق الأطلس الصغير', 'On the Anti-Atlas road') },
    ],
    direct: { quand: L('14 janvier · 20:00', '14 يناير · 20:00', '14 January · 8 pm'), titre: L('Yennayer 2977 : la soirée de célébration à Agadir', 'ينّاير 2977: سهرة الاحتفال بأكادير', 'Yennayer 2977: the celebration night in Agadir') },
  };

  const emissions = [
    { id: 'p1', nom: L('Les Voix du Souss', 'أصوات سوس', 'Voices of the Souss'), genre: L('Entretiens', 'حوارات', 'Interviews'), n: 12, langue: L('Français, arabe', 'الفرنسية والعربية', 'French, Arabic'), couleurs: '#0E2F4F,#E2A13B,#F4C76B' },
    { id: 'p2', nom: L('Argan & Co', 'أركان وشركاؤه', 'Argan & Co'), genre: L('Économie et entrepreneurs', 'اقتصاد ومقاولون', 'Business and entrepreneurs'), n: 8, langue: L('Français', 'الفرنسية', 'French'), couleurs: '#2F6B52,#F6F0E6,#E2A13B' },
    { id: 'p3', nom: L('Ahwach', 'أحواش', 'Ahwach'), genre: L('Musique et mémoire', 'موسيقى وذاكرة', 'Music and memory'), n: 10, langue: L('Tachelhit, arabe', 'تشلحيت والعربية', 'Tachelhit, Arabic'), couleurs: '#B4532F,#F6F0E6,#0E2F4F' },
    { id: 'p4', nom: L("Ailleurs, d'ici", 'هنا وهناك', 'From here, elsewhere'), genre: L('Diaspora', 'الجالية', 'Diaspora'), n: 6, langue: L('Français, anglais', 'الفرنسية والإنجليزية', 'French, English'), couleurs: '#1F5A8C,#6FA8DC,#F6F0E6' },
    { id: 'p5', nom: L('Marée haute', 'المد العالي', 'High tide'), genre: L('Océan, pêche, surf', 'المحيط والصيد وركوب الأمواج', 'Ocean, fishing, surf'), n: 9, langue: L('Français, darija', 'الفرنسية والدارجة', 'French, Darija'), couleurs: '#0B1220,#E27D56,#F4C76B' },
  ];
  const episode = { emission: 'p1', duree: 2174, numero: 12,
    titre: L('Les gardiens des igoudar', 'حراس إيكودار', 'The keepers of the igoudar'),
    resume: L("Dans l'Anti-Atlas, les greniers collectifs ont protégé les récoltes pendant des siècles. Rencontre avec ceux qui les font revivre.", 'في الأطلس الصغير، حمت المخازن الجماعية المحاصيل لقرون. لقاء مع من يعيدون إليها الحياة.', 'In the Anti-Atlas, collective granaries protected harvests for centuries. We meet the people bringing them back to life.') };

  const destinations = [
    { id: 'd1', prov: 'agadir', img: 'agadir-couchant-p', nom: L('Agadir', 'أكادير', 'Agadir'), titre: L('La baie, la corniche et la kasbah', 'الخليج والكورنيش والقصبة', 'The bay, the seafront and the kasbah') },
    { id: 'd2', prov: 'agadir', img: 'imsouane-surf-p', nom: L('Imsouane et Taghazout', 'إمسوان وتغازوت', 'Imsouane and Taghazout'), titre: L('La côte des surfeurs', 'ساحل راكبي الأمواج', "The surfers' coast") },
    { id: 'd3', prov: 'tiznit', img: 'tafraout-granit-p', nom: L('Tafraout', 'تافراوت', 'Tafraout'), titre: L('Le granit rose et la vallée des Ammeln', 'الصخر الوردي ووادي أملن', 'Pink granite and the Ammeln valley') },
    { id: 'd4', prov: 'taroudant', img: 'taroudant-remparts', nom: L('Taroudant', 'تارودانت', 'Taroudant'), titre: L('Derrière les remparts', 'خلف الأسوار', 'Behind the ramparts') },
    { id: 'd5', prov: 'tiznit', img: 'tiznit-porte', nom: L('Tiznit', 'تيزنيت', 'Tiznit'), titre: L("La ville d'argent", 'مدينة الفضة', 'The silver city') },
    { id: 'd6', prov: 'chtouka', img: 'massa-sentier', nom: L('Souss-Massa', 'سوس ماسة', 'Souss-Massa'), titre: L("Le parc national et l'oued Massa", 'المنتزه الوطني ووادي ماسة', 'The national park and the Massa river') },
  ];

  const mois = { dec: L('déc.', 'دجنبر', 'Dec'), jan: L('janv.', 'يناير', 'Jan'), feb: L('févr.', 'فبراير', 'Feb') };
  const agenda = [
    { id: 'e1', type: 'sport', j: '6', m: 'dec', jour: L('Dim.', 'الأحد', 'Sun'), lieu: L('Agadir, corniche', 'أكادير، الكورنيش', 'Agadir, seafront'), prov: 'agadir',
      titre: L("Semi-marathon d'Agadir", 'نصف ماراثون أكادير', 'Agadir half marathon') },
    { id: 'e2', type: 'culture', j: '3', m: 'dec', fin: L("jusqu'au 15 janv.", 'إلى غاية 15 يناير', 'until 15 Jan'), jour: L('Jeu.', 'الخميس', 'Thu'), lieu: L("Musée du patrimoine amazigh, Agadir", 'متحف التراث الأمازيغي، أكادير', 'Amazigh heritage museum, Agadir'), prov: 'agadir',
      titre: L("Exposition : bijoux d'argent du Souss", 'معرض: حلي فضية من سوس', 'Exhibition: silver jewellery from the Souss') },
    { id: 'e3', type: 'sport', j: '12', m: 'dec', fin: L('et 13 déc.', 'و13 دجنبر', 'and 13 Dec'), jour: L('Sam.', 'السبت', 'Sat'), lieu: L('Imsouane', 'إمسوان', 'Imsouane'), prov: 'agadir',
      titre: L('Championnat national de surf', 'البطولة الوطنية لركوب الأمواج', 'National surf championship') },
    { id: 'e4', type: 'marches', j: '10', m: 'dec', fin: L('chaque jeudi', 'كل خميس', 'every Thursday'), jour: L('Jeu.', 'الخميس', 'Thu'), lieu: L('Tiznit', 'تيزنيت', 'Tiznit'), prov: 'tiznit',
      titre: L("Le marché des coopératives d'argan", 'سوق تعاونيات الأركان', "The argan cooperatives' market") },
    { id: 'e8', type: 'culture', j: '19', m: 'dec', jour: L('Sam.', 'السبت', 'Sat'), lieu: L('Théâtre de verdure, Agadir', 'مسرح الهواء الطلق، أكادير', 'Open-air theatre, Agadir'), prov: 'agadir',
      titre: L('Concert : la nouvelle scène des rways', 'حفل: الجيل الجديد من الروايس', 'Concert: the new generation of rways') },
    { id: 'e5', type: 'fetes', j: '14', m: 'jan', jour: L('Jeu.', 'الخميس', 'Thu'), lieu: L('Toute la région', 'كل الجهة', 'Across the region'), prov: 'region',
      titre: L('Yennayer 2977, le Nouvel An amazigh', 'ينّاير 2977، رأس السنة الأمازيغية', 'Yennayer 2977, the Amazigh New Year') },
    { id: 'e6', type: 'festivals', j: '5', m: 'feb', fin: L('au 7 févr.', 'إلى 7 فبراير', 'to 7 Feb'), jour: L('Ven.', 'الجمعة', 'Fri'), lieu: L('Tafraout', 'تافراوت', 'Tafraout'), prov: 'tiznit',
      titre: L('Festival des amandiers en fleurs', 'مهرجان اللوز', 'Almond blossom festival') },
    { id: 'e7', type: 'fetes', j: '8', m: 'feb', hegire: L('1 ramadan 1448', '1 رمضان 1448', '1 Ramadan 1448'), jour: L('Lun.', 'الإثنين', 'Mon'), lieu: L("Sous réserve de l'observation du croissant", 'رهينًا برؤية الهلال', 'Subject to the crescent sighting'), prov: 'region',
      titre: L('Début prévu du ramadan', 'بداية رمضان المتوقعة', 'Expected start of Ramadan') },
  ];
  const typesAgenda = [
    { id: 'tout', nom: L('Tout', 'الكل', 'All') }, { id: 'festivals', nom: L('Festivals', 'مهرجانات', 'Festivals') },
    { id: 'fetes', nom: L('Fêtes', 'أعياد ومناسبات', 'Holidays') }, { id: 'culture', nom: L('Culture', 'ثقافة', 'Culture') },
    { id: 'sport', nom: L('Sport', 'رياضة', 'Sport') }, { id: 'marches', nom: L('Marchés', 'أسواق', 'Markets') },
  ];

  const portrait = { img: 'chtouka-pierre', prov: 'chtouka',
    titre: L("Lahcen, la mémoire d'un grenier collectif", 'لحسن، ذاكرة مخزن جماعي', 'Lahcen, keeper of a collective granary'),
    chapo: L("À 74 ans, il veille sur l'agadir de son village, dans les montagnes de Chtouka-Aït Baha. Il a vu partir les récoltes, puis les jeunes, et voit aujourd'hui revenir les visiteurs.", 'في الرابعة والسبعين من عمره، يسهر على «أكادير» قريته في جبال اشتوكة آيت باها. رأى المحاصيل تغادر، ثم الشباب، وها هو اليوم يرى الزوار يعودون.', "At 74, he watches over his village's agadir in the mountains of Chtouka-Aït Baha. He saw the harvests leave, then the young people; today he sees visitors returning."),
    citation: L('« Le grenier, c\'était la banque du village. Chaque famille y avait sa case, et sa clé. »', '«كان المخزن بنك القرية. لكل عائلة فيه خانتها ومفتاحها.»', '“The granary was the village bank. Every family had its own room in it, and its own key.”'),
    alt: L("Bâtisse de pierre sèche dans les montagnes de Chtouka-Aït Baha", 'بناء من الحجر الجاف في جبال اشتوكة آيت باها', 'A dry-stone building in the Chtouka-Aït Baha mountains'),
    duree: L('Portrait · 9 min de lecture', 'بورتريه · 9 دقائق قراءة', 'Profile · 9 min read') };

  const sport = {
    match: { comp: L('Botola Pro · 12e journée', 'البطولة الاحترافية · الدورة 12', 'Botola Pro · Matchday 12'), dom: L("Hassania d'Agadir", 'حسنية أكادير', 'Hassania Agadir'), ext: L('Raja de Casablanca', 'الرجاء البيضاوي', 'Raja Casablanca'),
      quand: L('Samedi 28 nov. · 18:00', 'السبت 28 نونبر · 18:00', 'Saturday 28 Nov · 6 pm'), lieu: L("Grand Stade d'Agadir", 'الملعب الكبير لأكادير', 'Grand Stade d’Agadir') },
    resultats: [
      { comp: L('Botola Pro', 'البطولة الاحترافية', 'Botola Pro'), a: L('IR Tanger', 'اتحاد طنجة', 'IR Tanger'), b: L('HUSA', 'حسنية أكادير', 'HUSA'), s: '1 – 2' },
      { comp: L('Basket · D1', 'كرة السلة · القسم الأول', 'Basketball · D1'), a: L('Agadir', 'أكادير', 'Agadir'), b: L('Rabat', 'الرباط', 'Rabat'), s: '78 – 71' },
      { comp: L('Cross national', 'العدو الريفي الوطني', 'National cross-country'), a: L('Tiznit', 'تيزنيت', 'Tiznit'), b: L('2e par équipes', 'الثانية في ترتيب الفرق', '2nd in team ranking'), s: '' },
    ],
    spot: { nom: L('Anchor Point · Taghazout', 'أنكور بوينت · تغازوت', 'Anchor Point · Taghazout'), niveau: L('Confirmés', 'للمتمرسين', 'Experienced'), houle: '1,8 m', periode: '12 s', vent: L('N 18 km/h, de terre', 'شمالية 18 كم/س، برية', 'N 18 km/h, offshore'), eau: '19°' },
  };

  const images = {
    jour: { img: 'agadir-plage-ombres', titre: L("Ombres de palmiers sur la plage d'Agadir", 'ظلال النخيل على شاطئ أكادير', "Palm shadows on Agadir beach"), credit: 'Hiba raissi · CC BY-SA 4.0' },
    galerie: [
      { img: 'anti-atlas-fenetre', t: L("Une fenêtre de roche sur l'Anti-Atlas", 'نافذة صخرية على الأطلس الصغير', 'A rock window onto the Anti-Atlas') },
      { img: 'ammeln-vallee', t: L('La vallée des Ammeln au crépuscule', 'وادي أملن عند الغسق', 'The Ammeln valley at dusk') },
      { img: 'tafraout-rochers-peints', t: L('Les rochers peints de Tafraout', 'صخور تافراوت الملونة', "Tafraout's painted rocks") },
      { img: 'agadir-marina-nuit', t: L("La marina d'Agadir la nuit", 'مارينا أكادير ليلًا', 'Agadir marina by night') },
      { img: 'taroudant-arcades', t: L('Arcades à Taroudant', 'أقواس في تارودانت', 'Arcades in Taroudant') },
      { img: 'ibis-chauve', t: L('Un ibis chauve à Massa', 'أبو منجل الأصلع في ماسة', 'A bald ibis in Massa') },
    ],
  };

  const meteo = {
    jours: [
      { id: 'j0', nom: L("Aujourd'hui", 'اليوم', 'Today'), court: L('Auj.', 'اليوم', 'Today'), ic: 'soleil', min: 15, max: 26, etat: L('Ensoleillé', 'مشمس', 'Sunny'), heures: [16, 19, 23, 25, 26, 24, 21, 18] },
      { id: 'j1', nom: L('Samedi', 'السبت', 'Saturday'), court: L('Sam.', 'السبت', 'Sat'), ic: 'eclaircies', min: 15, max: 24, etat: L('Éclaircies', 'صحو جزئي', 'Sunny spells'), heures: [16, 18, 21, 23, 24, 22, 20, 17] },
      { id: 'j2', nom: L('Dimanche', 'الأحد', 'Sunday'), court: L('Dim.', 'الأحد', 'Sun'), ic: 'nuages', min: 14, max: 22, etat: L('Nuageux', 'غائم', 'Cloudy'), heures: [15, 17, 19, 21, 22, 21, 18, 16] },
      { id: 'j3', nom: L('Lundi', 'الإثنين', 'Monday'), court: L('Lun.', 'الإثنين', 'Mon'), ic: 'soleil', min: 14, max: 25, etat: L('Ensoleillé', 'مشمس', 'Sunny'), heures: [15, 18, 22, 24, 25, 23, 20, 17] },
      { id: 'j4', nom: L('Mardi', 'الثلاثاء', 'Tuesday'), court: L('Mar.', 'الثلاثاء', 'Tue'), ic: 'soleil', min: 15, max: 27, etat: L('Ensoleillé, chergui', 'مشمس مع الشركي', 'Sunny, chergui wind'), heures: [17, 20, 24, 26, 27, 25, 22, 19] },
    ],
    heures: ['06h', '09h', '12h', '14h', '16h', '18h', '20h', '22h'],
    villes: [
      { nom: L('Agadir', 'أكادير', 'Agadir'), ic: 'soleil', t: 24 }, { nom: L('Taghazout', 'تغازوت', 'Taghazout'), ic: 'soleil', t: 22 },
      { nom: L('Inezgane', 'إنزكان', 'Inezgane'), ic: 'soleil', t: 25 }, { nom: L('Biougra', 'بيوكرى', 'Biougra'), ic: 'soleil', t: 26 },
      { nom: L('Taroudant', 'تارودانت', 'Taroudant'), ic: 'eclaircies', t: 27 }, { nom: L('Tiznit', 'تيزنيت', 'Tiznit'), ic: 'eclaircies', t: 23 },
      { nom: L('Tafraout', 'تافراوت', 'Tafraout'), ic: 'nuages', t: 21 }, { nom: L('Tata', 'طاطا', 'Tata'), ic: 'soleil', t: 28 },
    ],
    mer: { houle: '1,8 m', periode: '12 s', vent: 'N 18', eau: '19°', pm: '10:42', bm: '16:55' },
    soleil: { lever: '08:17', coucher: '18:36' },
  };
  const prieres = [['p_fajr', '06:52'], ['p_chourouk', '08:17'], ['p_dohr', '13:32'], ['p_asr', '16:18'], ['p_maghrib', '18:39'], ['p_icha', '19:56']];

  window.DONNEES = { provinces, rubriques, articles, unes, aNePasManquer, fil, ticker, blocs, chiffres, videos, emissions, episode, destinations, mois, agenda, typesAgenda, portrait, sport, images, meteo, prieres };

  /* ---------- Textes d'interface ---------- */
  const ui = {
    aller_contenu: L('Aller au contenu', 'انتقل إلى المحتوى', 'Skip to content'),
    signature: L('Le média du Souss-Massa', 'المنصة الإعلامية لسوس ماسة', 'The Souss-Massa media'),
    rechercher: L('Rechercher', 'بحث', 'Search'), recherche_ph: L('Un lieu, un sujet, une personne…', 'مكان، موضوع، شخص…', 'A place, a topic, a person…'),
    menu: L('Menu', 'القائمة', 'Menu'), fermer: L('Fermer', 'إغلاق', 'Close'), newsletter: L('Newsletter', 'النشرة', 'Newsletter'),
    agenda: L('Agenda', 'أجندة', "What's on"), pratique: L('Infos pratiques', 'معلومات عملية', 'Practical info'), meteo_ville: L('Agadir', 'أكادير', 'Agadir'),
    theme_sombre: L('Thème sombre', 'الوضع الداكن', 'Dark theme'), langue: L('Langue', 'اللغة', 'Language'),
    en_continu: L('En continu', 'آخر الأخبار', 'Latest'), a_la_une: L('À la une', 'في الواجهة', 'Top story'), choisir_une: L('Choisir une une', 'اختر موضوعًا', 'Choose a story'),
    redaction: L('La rédaction', 'هيئة التحرير', 'The newsroom'), lire: L("Lire l'article", 'اقرأ المقال', 'Read the story'), ecouter: L('Écouter', 'استمع', 'Listen'),
    regarder: L('Regarder', 'شاهد', 'Watch'), abonner: L("S'abonner", 'اشترك', 'Subscribe'), tout_voir: L('Tout voir', 'عرض الكل', 'See all'),
    precedent: L('Précédent', 'السابق', 'Previous'), suivant: L('Suivant', 'التالي', 'Next'),
    a_ne_pas_manquer: L('À ne pas manquer', 'لا تفوّت', "Don't miss"),
    fil_titre: L("L'info en continu", 'الأخبار أولًا بأول', 'Live news feed'),
    fil_sous: L("Toute l'actualité de la région, préfecture par préfecture, province par province.", 'كل أخبار الجهة، عمالةً عمالة وإقليمًا إقليمًا.', "All the region's news, prefecture by prefecture, province by province."),
    toute_region: L('Toute la région', 'كل الجهة', 'Whole region'), fil_vide: L("Pas d'autre actualité pour cette province aujourd'hui.", 'لا أخبار أخرى لهذا الإقليم اليوم.', 'No other news for this province today.'),
    hier: L('Hier', 'أمس', 'Yesterday'), fil_plus: L("Tout le fil de l'info", 'كل الأخبار', 'The full news feed'),
    en_francais: L('En français', 'بالفرنسية', 'In French'),
    meteo_titre: L('Météo', 'الطقس', 'Weather'), meteo_complete: L('Météo complète', 'النشرة الكاملة', 'Full forecast'), dans_region: L('Dans la région', 'في الجهة', 'Across the region'),
    mer_surf: L('Mer et surf', 'البحر وركوب الأمواج', 'Sea and surf'), houle: L('Houle', 'الأمواج', 'Swell'), periode: L('Période', 'الدورة', 'Period'), vent: L('Vent', 'الرياح', 'Wind'), eau: L('Eau', 'الماء', 'Water'),
    maree_haute: L('Pleine mer', 'المد', 'High tide'), maree_basse: L('Basse mer', 'الجزر', 'Low tide'), lever: L('Lever', 'الشروق', 'Sunrise'), coucher: L('Coucher', 'الغروب', 'Sunset'),
    courbe: L('Températures de la journée', 'درجات الحرارة خلال اليوم', 'Temperatures through the day'),
    prieres_titre: L('Horaires de prière', 'مواقيت الصلاة', 'Prayer times'), priere_prochaine: L('Prochaine prière', 'الصلاة القادمة', 'Next prayer'), dans: L('dans', 'بعد', 'in'), u_h: L('h', 'س', 'h'), u_min: L('min', 'د', 'min'),
    p_fajr: L('Fajr', 'الفجر', 'Fajr'), p_chourouk: L('Chourouk', 'الشروق', 'Sunrise'), p_dohr: L('Dohr', 'الظهر', 'Dhuhr'), p_asr: L('Asr', 'العصر', 'Asr'), p_maghrib: L('Maghrib', 'المغرب', 'Maghrib'), p_icha: L('Icha', 'العشاء', 'Isha'),
    exemple_horaires: L("Horaires d'exemple pour Agadir.", 'مواقيت للتوضيح بالنسبة لأكادير.', 'Sample times for Agadir.'),
    societe_sous: L('Vivre dans le Souss', 'العيش في سوس', 'Living in the Souss'), economie_sous: L('Ce qui fait tourner la région', 'ما يحرّك اقتصاد الجهة', 'What drives the region'),
    culture_sous: L('Patrimoine, musique, saveurs', 'تراث وموسيقى ونكهات', 'Heritage, music, flavours'),
    chiffres_titre: L('Chiffres clés', 'أرقام رئيسية', 'Key figures'), chiffres_note: L("Valeurs d'exemple", 'قيم للتوضيح', 'Sample values'),
    videos_sous: L('Reportages, portraits et vues du ciel, tournés dans la région', 'روبورتاجات وبورتريهات ومشاهد من السماء، صُوّرت في الجهة', 'Reports, profiles and aerial views, filmed in the region'),
    reportage_semaine: L('Le reportage de la semaine', 'روبورتاج الأسبوع', 'Report of the week'), formats_courts: L('Formats courts', 'مقاطع قصيرة', 'Shorts'),
    prochain_direct: L('Prochain direct', 'البث المباشر القادم', 'Next live'), rappel: L('Me le rappeler', 'ذكّرني', 'Remind me'), en_direct: L('En direct', 'مباشر', 'Live'),
    podcasts_sous: L('Des voix du Souss à écouter partout', 'أصوات من سوس للاستماع في كل مكان', 'Voices of the Souss, wherever you are'),
    dernier_episode: L('Dernier épisode', 'آخر حلقة', 'Latest episode'), episodes: L('épisodes', 'حلقة', 'episodes'), ep: L('Ép.', 'الحلقة', 'Ep.'),
    ecouter_episode: L("Écouter l'épisode", 'استمع إلى الحلقة', 'Play episode'), toutes_emissions: L('Toutes les émissions', 'كل البرامج', 'All shows'),
    decouvrir_titre: L('Découvrir le Souss-Massa', 'اكتشف سوس ماسة', 'Discover Souss-Massa'),
    decouvrir_sous: L("De l'océan aux oasis : six préfectures et provinces, autant de façons de voyager.", 'من المحيط إلى الواحات: ست عمالات وأقاليم، وطرق كثيرة للسفر.', 'From the ocean to the oases: six prefectures and provinces, as many ways to travel.'),
    carte_aide: L('Touchez une province pour la découvrir', 'المس إقليمًا لاكتشافه', 'Tap a province to explore it'), carte_titre: L('Carte des préfectures et provinces', 'خريطة العمالات والأقاليم', 'Map of the prefectures and provinces'),
    carte_note: L('Carte schématique', 'خريطة تقريبية', 'Schematic map'), incontournables: L('Les incontournables', 'لا تفوّت زيارة', 'Must-sees'), chef_lieu: L('Chef-lieu', 'المركز', 'Capital'),
    ocean: L('Océan Atlantique', 'المحيط الأطلسي', 'Atlantic Ocean'), toutes_destinations: L('Toutes les destinations', 'كل الوجهات', 'All destinations'),
    agenda_titre: L('Agenda', 'أجندة', "What's on"), agenda_sous: L('Festivals, fêtes, concerts, matchs : les rendez-vous de la région', 'مهرجانات وأعياد وحفلات ومباريات: مواعيد الجهة', "Festivals, holidays, concerts, matches: the region's events"),
    agenda_vide: L('Aucun rendez-vous de ce type pour le moment.', 'لا مواعيد من هذا النوع حاليًا.', 'No events of this kind for now.'), tout_agenda: L("Tout l'agenda", 'كل الأجندة', 'Full calendar'),
    visages_titre: L('Visages du Souss', 'وجوه من سوس', 'Faces of the Souss'), lire_portrait: L('Lire le portrait', 'اقرأ البورتريه', 'Read the profile'),
    sport_titre: L('Sport', 'رياضة', 'Sport'), prochain_match: L('Prochain match', 'المباراة القادمة', 'Next match'), resultats: L('Résultats', 'النتائج', 'Results'),
    spot_jour: L('Le spot du jour', 'موقع اليوم', 'Spot of the day'), niveau: L('Niveau', 'المستوى', 'Level'),
    images_titre: L('Le Souss en images', 'سوس بالصور', 'The Souss in pictures'), photo_jour: L('Photo du jour', 'صورة اليوم', 'Photo of the day'),
    envoyer_photos: L('Envoyez-nous vos photos', 'أرسلوا لنا صوركم', 'Send us your photos'),
    lettre_kicker: L('Chaque vendredi', 'كل يوم جمعة', 'Every Friday'), lettre_titre: L('La lettre du Souss, dans votre boîte', 'رسالة سوس في بريدك', 'The Souss letter, in your inbox'),
    lettre_texte: L("L'essentiel de la semaine en cinq minutes, en français, en arabe ou en anglais.", 'أهم أخبار الأسبوع في خمس دقائق، بالعربية أو الفرنسية أو الإنجليزية.', "The week's essentials in five minutes, in English, French or Arabic."),
    email_ph: L('Votre adresse e-mail', 'بريدك الإلكتروني', 'Your email address'), whatsapp: L('Rejoindre la chaîne WhatsApp', 'انضم إلى قناة واتساب', 'Join the WhatsApp channel'),
    lettre_merci: L('Merci ! Vérifiez votre boîte pour confirmer (démonstration : aucune adresse n\'est envoyée).', 'شكرًا! تحقق من بريدك للتأكيد (عرض توضيحي: لا يُرسل أي عنوان).', 'Thank you! Check your inbox to confirm (demo: no address is sent).'),
    info_titre: L('Vous avez une info ?', 'لديك خبر؟', 'Got a story?'),
    info_texte: L('Photo, vidéo ou témoignage : envoyez-le à la rédaction, en toute confidentialité.', 'صورة أو فيديو أو شهادة: أرسلها إلى هيئة التحرير بكل سرية.', 'Photo, video or testimony: send it to the newsroom, in confidence.'),
    info_btn: L('Envoyer une info', 'أرسل خبرًا', 'Send a tip'),
    pub: L('Publicité', 'إعلان', 'Advertisement'), pub_ici: L('Votre marque dans le Souss-Massa', 'علامتكم التجارية في سوس ماسة', 'Your brand in Souss-Massa'), pub_cta: L('Annoncer sur Azul', 'أعلن على أزول', 'Advertise on Azul'),
    rubriques: L('Rubriques', 'الأقسام', 'Sections'), services: L('Services', 'خدمات', 'Services'), azul: L('Azul', 'أزول', 'Azul'),
    a_propos: L('À propos', 'من نحن', 'About us'), equipe: L("L'équipe", 'الفريق', 'The team'), contact: L('Contact', 'اتصل بنا', 'Contact'), annonceurs: L('Annonceurs', 'المعلنون', 'Advertisers'),
    mentions: L('Mentions légales', 'الإشعارات القانونية', 'Legal notice'), donnees_perso: L('Données personnelles', 'المعطيات الشخصية', 'Personal data'), gerer_cookies: L('Gérer les cookies', 'إدارة ملفات تعريف الارتباط', 'Manage cookies'),
    suivre: L('Suivez-nous', 'تابعونا', 'Follow us'), carte_region: L('Carte de la région', 'خريطة الجهة', 'Map of the region'),
    legal_1: L("Directeur de publication : [à compléter] · Journal électronique déclaré conformément à la loi n° 88-13 relative à la presse et à l'édition (récépissé n° [à compléter]).", 'مدير النشر: [يُستكمل] · صحيفة إلكترونية مصرح بها طبقًا للقانون رقم 88.13 المتعلق بالصحافة والنشر (وصل رقم [يُستكمل]).', 'Publication director: [to be completed] · Online newspaper declared under Law No. 88-13 on the press and publishing (receipt No. [to be completed]).'),
    legal_2: L('Traitement des données personnelles déclaré à la CNDP (loi n° 09-08) · © 2026 Azul. Maquette : textes, chiffres et photos d\'exemple.', 'معالجة المعطيات الشخصية مصرح بها لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (القانون رقم 09.08) · © 2026 أزول. نموذج أولي: نصوص وأرقام وصور للتوضيح.', 'Processing of personal data declared to the CNDP (Law No. 09-08) · © 2026 Azul. Mockup: sample texts, figures and photos.'),
    cookies_titre: L('Votre vie privée', 'خصوصيتك', 'Your privacy'),
    cookies_texte: L("Nous utilisons des cookies pour mesurer l'audience et, avec votre accord, afficher des publicités. Vous pouvez changer d'avis à tout moment.", 'نستخدم ملفات تعريف الارتباط لقياس الجمهور، وبموافقتك، لعرض الإعلانات. يمكنك تغيير رأيك في أي وقت.', 'We use cookies to measure our audience and, with your consent, to show ads. You can change your mind at any time.'),
    accepter: L('Tout accepter', 'قبول الكل', 'Accept all'), refuser: L('Tout refuser', 'رفض الكل', 'Reject all'), personnaliser: L('Personnaliser', 'تخصيص', 'Customise'),
    cookies_mesure: L("Mesure d'audience", 'قياس الجمهور', 'Audience measurement'), cookies_pub: L('Publicité personnalisée', 'إعلانات مخصصة', 'Personalised ads'), enregistrer: L('Enregistrer mes choix', 'حفظ اختياراتي', 'Save my choices'),
    recherche_titre: L('Rechercher sur Azul', 'ابحث في أزول', 'Search Azul'), recherche_vide: L('Aucun résultat pour cette recherche.', 'لا نتائج لهذا البحث.', 'No results for this search.'),
    recherche_frequentes: L('Recherches fréquentes', 'عمليات بحث شائعة', 'Popular searches'), resultats_n: L('résultat(s)', 'نتيجة', 'result(s)'),
    t_article: L('Article', 'مقال', 'Story'), t_video: L('Vidéo', 'فيديو', 'Video'), t_podcast: L('Podcast', 'بودكاست', 'Podcast'), t_agenda: L('Agenda', 'أجندة', 'Event'), t_destination: L('Destination', 'وجهة', 'Destination'),
    sug1: L('Imsouane', 'إمسوان', 'Imsouane'), sug2: L('Argan', 'الأركان', 'Argan'), sug3: L('Taroudant', 'تارودانت', 'Taroudant'), sug4: L('Yennayer', 'ينّاير', 'Yennayer'),
    o_accueil: L('Accueil', 'الرئيسية', 'Home'), o_actu: L('Actu', 'أخبار', 'News'), o_videos: L('Vidéos', 'فيديو', 'Videos'), o_podcasts: L('Podcasts', 'بودكاست', 'Podcasts'), o_meteo: L('Météo', 'الطقس', 'Weather'),
    lecture: L('Lecture', 'تشغيل', 'Play'), pause: L('Pause', 'إيقاف مؤقت', 'Pause'), fermer_lecteur: L('Fermer le lecteur', 'إغلاق المشغل', 'Close player'),
    recul: L('Reculer de 15 secondes', 'رجوع 15 ثانية', 'Back 15 seconds'), avance: L('Avancer de 15 secondes', 'تقدم 15 ثانية', 'Forward 15 seconds'), vitesse: L('Vitesse de lecture', 'سرعة التشغيل', 'Playback speed'),
    progression: L('Progression', 'التقدم', 'Progress'),
    suggere_ar: L('اقرأ أزول بالعربية', 'اقرأ أزول بالعربية', 'اقرأ أزول بالعربية'), suggere_en: L('Read Azul in English', 'Read Azul in English', 'Read Azul in English'),
    ignorer: L('Non merci', 'لا شكرًا', 'No thanks'),
    bientot: L("Cette page sera maquettée à l'étape 3.", 'ستُنجز هذه الصفحة في المرحلة الثالثة من النموذج.', 'This page will be mocked up in step 3.'),
    article_audio: L("Version audio de l'article", 'النسخة الصوتية للمقال', 'Audio version of the story'),
  };
  // nav_<rubrique> (en-tête), rub_<rubrique> (pastilles), prov_<id>
  rubriques.forEach((r) => { ui['nav_' + r.id] = r.nom; });

  window.TEXTES_UI = ui;
})();
