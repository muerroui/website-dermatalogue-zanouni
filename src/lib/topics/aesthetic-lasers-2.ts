import type { LocalizedText } from "@/lib/specialty-pillars";
import type { SpecialtyTopic } from "@/lib/specialty-topics";

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });

export const aestheticLasersPart2: SpecialtyTopic[] = [
  {
    slug: "laser-frax",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Laser Frax® non ablatif à Kénitra | Dr. Zanouni",
      "ليزر فراكس Frax® في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations médicales sur le laser fractionné non ablatif Frax® (texture, cicatrices d’acné, vergetures). Disponibilité à confirmer au Centre Dr. Zanouni à Kénitra.",
      "معلومات حول ليزر فراكس الجزئي غير الاستئصالي لتحسين ملمس البشرة وندبات حب الشباب وعلامات التمدد. تأكيد التوفر في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Laser Frax® (fractionné non ablatif)",
      "ليزر فراكس (Laser Frax®)",
    ),
    breadcrumbLabel: t("Laser Frax®", "ليزر Frax®"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Laser fractionné non ablatif stimulant le remodelage dermique sans créer de plaie ouverte en surface. Indication et disponibilité au cabinet à Kénitra confirmées en consultation.",
      "ليزر جزئي غير استئصالي يحفز تجدد الكولاجين في العمق مع الحفاظ على سلامة سطح البشرة دون تقشير حاد؛ يُؤكد توفره وملاءمته في القنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration médicale du faisceau fractionné non ablatif respectant la couche cornée",
      "رسم توضيحي لليزر الجزئي غير الاستئصالي الذي يحفز الأدمة دون جرح السطح",
    ),
    secondaryImage: "/images/journal-acne-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant les soins hydratants post-laser fractionné non ablatif",
      "صورة توضيحية لمستحضرات الترطيب والوقاية بعد الليزر غير الاستئصالي",
    ),
    reassurancePoints: [
      t("Surface cutanée intacte (non ablatif)", "دون تقشير مفتوح لسطح البشرة"),
      t("Suites courtes (24 à 72 h)", "فترة تعافٍ قصيرة (24 إلى 72 ساعة)"),
      t("Disponibilité à confirmer au cabinet", "تأكيد التوفر والملاءمة مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe technologique", "آلية العمل"),
      title: t("Comment agit le laser fractionné non ablatif Frax® ?", "كيف يعمل ليزر فراكس غير الاستئصالي؟"),
      definition: t(
        "À la différence des lasers CO₂ ablatifs qui vaporisent l’épiderme, un laser fractionné non ablatif (comme le Frax® 1550 nm / 1940 nm) délivre des colonnes thermiques microscopiques dans le derme ou la jonction dermo-épidermique tout en laissant la couche cornée intacte. Cela déclenche une synthèse progressive de collagène avec un risque moindre de croûtes et une récupération sociale plus rapide.",
        "بخلاف ليزر CO₂ الاستئصالي الذي يبخر السطح، يُنشئ ليزر Frax® الجزئي غير الاستئصالي أعمدة حرارية مجهرية في الأدمة مع ترك الطبقة الخارجية سليمة. يتيح ذلك تحفيز الكولاجين تدريجياً دون تكوّن جروح سطحية أو قشور كثيفة، وبفترة نقاهة أقصر.",
      ),
      keyPoints: [
        {
          title: t("Cicatrices d’acné et vergetures", "ندبات حب الشباب وعلامات التمدد"),
          description: t(
            "Utilisé en cure de plusieurs séances pour améliorer progressivement l’aspect de certaines cicatrices atrophiques ou vergetures.",
            "يُستخدم في عدة جلسات متباعدة لتحسين ملمس ندبات حب الشباب الضامرة وبعض علامات التمدد.",
          ),
        },
        {
          title: t("Texture et photovieillissement", "الملمس والخطوط الدقيقة"),
          description: t(
            "Contribue à affiner le grain de peau et à soutenir la tonicité dermique sans éviction d’une semaine.",
            "يساعد على تنعيم ملمس البشرة وتحسين تماسكها دون الحاجة لتوقف طويل عن العمل.",
          ),
        },
        {
          title: t("Phototypes III à V", "البشرة القمحية والسمراء"),
          description: t(
            "Bien que le risque pigmentaire soit inférieur à celui d’un laser ablatif, le paramétrage reste prudent sur peau mate et couplé au SPF 50+.",
            "رغم انخفاض خطر التصبغ مقارنة بالليزر الاستئصالي، تُضبط الطاقة بحذر مع التزام صارم بواقي الشمس SPF 50+.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Dans quels cas envisager Laser Frax® à Kénitra ?", "متى يُناقش خيار ليزر Frax® في القنيطرة؟"),
      intro: t(
        "Le dermatologue vérifie si cette option convient à vos cicatrices ou à votre qualité de peau :",
        "يقيّم الطبيب مدى ملاءمة هذا الليزر لنوع الندبات أو ملمس بشرتكم:",
      ),
      signs: [
        t(
          "Cicatrices d’acné modérées sur une peau active désormais stabilisée.",
          "ندبات حب الشباب المتوسطة بعد علاج البثور النشطة.",
        ),
        t(
          "Vergetures rosées ou anciennes nécessitant un avis réaliste sur l’atténuation possible.",
          "علامات التمدد الجلدية التي تستدعي تقييماً واقعياً لإمكانية تخفيفها.",
        ),
        t(
          "Grain de peau irrégulier chez un patient ne pouvant pas s’arrêter 7 à 10 jours pour un CO₂ ablatif.",
          "رغبة المريض في تحسين الملمس دون التمكن من التوقف أسبوعاً كما في ليزر CO₂.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل العلاج"),
      title: t("Déroulement des séances et suites attendues", "كيف تجري الجلسة وماذا يُتوقع بعدها؟"),
      intro: t(
        "L’effet de remodelage étant progressif, le protocole s’étale sur plusieurs mois.",
        "بما أن تحفيز الكولاجين عملية تدريجية، يُوزع العلاج على عدة جلسات.",
      ),
      axes: [
        {
          title: t("1. Anesthésie topique et refroidissement", "1. التخدير الموضعي والتبريد"),
          description: t(
            "Application préalable d’une crème anesthésiante et refroidissement cutané continu pendant le balayage laser.",
            "وضع كريم مخدر قبل الجلسة مع تبريد هوائي مستمر لضمان الراحة.",
          ),
        },
        {
          title: t("2. Suites habituelles (24 à 72 h)", "2. الأعراض المتوقعة (24 إلى 72 ساعة)"),
          description: t(
            "Rougeur et léger œdème ressemblant à un coup de soleil pendant 1 à 3 jours, parfois suivis d’un aspect légèrement bronzé ou granuleux fin sans suintement.",
            "احمرار وتورم خفيف ليوم إلى ثلاثة أيام مع خشونة دقيقة عابرة دون تقرح أو إفرازات.",
          ),
        },
        {
          title: t("3. Rythme des séances", "3. وتيرة الجلسات"),
          description: t(
            "Généralement 3 à 5 séances espacées de 4 à 6 semaines selon la sévérité de l’indication.",
            "غالباً ما تُبرمج 3 إلى 5 جلسات بفاصل 4 إلى 6 أسابيع حسب شدة الحالة.",
          ),
        },
        {
          title: t("4. Alternatives disponibles", "4. الخيارات البديلة أو المكملة"),
          description: t(
            "Selon votre peau, le médecin compare l’intérêt du Frax® avec le microneedling médical ou le microneedling RF.",
            "يقارن الطبيب بين Frax® والوخز بالإبر الدقيقة أو الترددات الراديوية لاختيار الأنسب.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/microneedling-radiofrequence",
          relatedLabel: t("Comparer avec le Microneedling RF", "مقارنة مع الوخز بالترددات الراديوية"),
        },
      ],
      medicalNote: t(
        "La disponibilité exacte du laser Frax® est à confirmer auprès du cabinet ; aucune technique ne garantit l’effacement total des vergetures ou des cicatrices profondes.",
        "يُرجى تأكيد توفر جهاز Frax® لدى العيادة؛ ولا تضمن أي تقنية إزالة علامات التمدد أو الندبات بنسبة 100%.",
      ),
    },
    precautions: {
      eyebrow: t("Avant & après", "الاحتياطات"),
      title: t("Contre-indications et précautions", "موانع الاستعمال وإرشادات ما بعد الجلسة"),
      intro: t(
        "Respectez les délais d’éviction solaire et signalez tout traitement récent :",
        "تساعد هذه الضوابط على تجنب التصبغ التفاعلي بعد الجلسة:",
      ),
      items: [
        {
          title: t("Contre-indications médicales", "الموانع الطبية"),
          description: t(
            "Grossesse, allaitement, bronzage récent, infection cutanée ou herpès actif, prise récente d’isotrétinoïne orale.",
            "الحمل والرضاعة، الاسمرار الحديث، العدوى النشطة أو الهربس، وتناول الإيزوتريتينوين مؤخراً.",
          ),
        },
        {
          title: t("Soins apaisants sans irritants", "كريم مرمم دون مقشرات"),
          description: t(
            "Hydratation réparatrice pendant une semaine et arrêt temporaire des rétinoïdes et acides.",
            "استعمال مرطب مرمم لأسبوع وإيقاف الريتينويدات والأحماض مؤقتاً.",
          ),
        },
        {
          title: t("Photoprotection SPF 50+ rigoureuse", "واقي شمس SPF 50+ بانتظام"),
          description: t(
            "Protection solaire stricte avant et pendant au moins 4 semaines après chaque séance.",
            "التزام تام بالواقي الشمسي قبل الجلسات ولمدة شهر على الأقل بعدها.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur Laser Frax®", "أسئلتكم حول ليزر Frax®"),
      items: [
        {
          question: t(
            "Frax® fait-il des croûtes comme un laser CO₂ ?",
            "هل يسبب ليزر Frax® قشوراً واضحة مثل ليزر CO₂؟",
          ),
          answer: t(
            "Non, étant non ablatif, il ne crée pas de plaie ouverte ni de croûtes épaisses, ce qui limite les suites à une rougeur et un léger œdème de 1 à 3 jours.",
            "لا، لكونه غير استئصالي لا يسبب جروحاً مفتوحة أو قشوراً سميكة، بل يقتصر على احمرار وتورم بسيط لبضعة أيام.",
          ),
        },
        {
          question: t(
            "Peut-on faire disparaître complètement des vergetures blanches ?",
            "هل يزيل ليزر Frax® علامات التمدد البيضاء نهائياً؟",
          ),
          answer: t(
            "Non, les vergetures anciennes ne disparaissent pas totalement ; l’objectif est d’atténuer leur aspect, leur largeur et la différence de texture avec la peau voisine.",
            "لا، لا تختفي علامات التمدد القديمة تماماً؛ بل يهدف العلاج إلى تحسين ملمسها وتخفيف وضوحها تدريجياً.",
          ),
        },
        {
          question: t(
            "Est-il compatible avec les peaux mates ?",
            "هل يناسب البشرة القمحية أو السمراء؟",
          ),
          answer: t(
            "Oui, avec des paramètres médicaux adaptés au phototype et en dehors de toute peau bronzée, couplés à un SPF 50+ strict.",
            "نعم، بضبط المعايير وفق لون البشرة وفي غياب الاسمرار الحديث مع التزام تام بواقي الشمس.",
          ),
        },
        {
          question: t(
            "Quand voit-on l’amélioration sur les cicatrices d’acné ?",
            "متى يظهر التحسن على ندبات حب الشباب؟",
          ),
          answer: t(
            "Le remodelage du collagène étant progressif, les résultats s’apprécient graduellement au fil des séances et jusqu’à 2–3 mois après la dernière séance.",
            "يتطور إنتاج الكولاجين تدريجياً، ويظهر التحسن على مدى الجلسات وحتى شهرين إلى ثلاثة أشهر بعد آخر جلسة.",
          ),
        },
        {
          question: t(
            "Comment savoir si le cabinet propose le laser Frax® ?",
            "كيف أتحقق من توفر الجهاز في العيادة؟",
          ),
          answer: t(
            "Contactez directement le cabinet à Kénitra pour confirmer la disponibilité de l’appareil et convenir d’un avis dermatologique.",
            "تواصلوا مباشرة مع عيادة القنيطرة لتأكيد توفر الجهاز وتحديد موعد الفحص.",
          ),
        },
      ],
    },
    eeat: {
      authorName: "Dr. Zanouni",
      roleLabel: t("Dermatologue à Kénitra", "أخصائي الأمراض الجلدية بالقنيطرة"),
      validatedPrefix: t("Contenu médical rédigé et validé par", "محتوى طبي محرر ومعتمد من طرف"),
      updatedAtIso: "2026-11-29",
      updatedLabel: t("Mise à jour : novembre 2026", "آخر تحديث: نوفمبر 2026"),
      sourcesLabel: t("Références cliniques :", "المراجع السريرية:"),
      sources: [
        t(
          "Société Française de Dermatologie (SFD) — Lasers fractionnés non ablatifs",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الليزر الجزئي غير الاستئصالي",
        ),
        t(
          "American Academy of Dermatology (AAD) — Non-ablative laser resurfacing for scars and stretch marks",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الليزر غير الاستئصالي للندبات وعلامات التمدد",
        ),
      ],
    },
    related: {
      eyebrow: t("Alternatives & compléments", "روابط ذات صلة"),
      title: t("Autres soins des cicatrices et texture", "تقنيات أخرى للندبات والملمس"),
      items: [
        {
          title: t("Microneedling par radiofréquence", "الوخز بالإبر الدقيقة بالترددات الراديوية"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Remodelage thermique profond des cicatrices d’acné.",
            "تحفيز حراري عميق لعلاج ندبات حب الشباب.",
          ),
          path: "specialites/dermatologie-esthetique-laser/microneedling-radiofrequence",
        },
        {
          title: t("Resurfaçage au laser CO₂", "تجديد البشرة بليزر CO₂"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Option ablative plus intense si les cicatrices le justifient.",
            "خيار استئصالي أعمق للحالات التي تتطلب ذلك.",
          ),
          path: "specialites/dermatologie-esthetique-laser/resurfacage-laser-co2",
        },
        {
          title: t("Traitement de l’acné", "علاج حب الشباب"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Traiter l’inflammation active avant toute prise en charge cicatricielle.",
            "علاج الالتهاب النشط قبل البدء بجلسات الندبات.",
          ),
          path: "specialites/dermatologie-medicale/acne",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan cicatrices", "تقييم الندبات"),
      title: t(
        "Évaluer le laser Frax® au Centre Dr. Zanouni à Kénitra",
        "استشارة ليزر Frax® في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Prenez rendez-vous pour confirmer l’indication et découvrir les options adaptées à votre phototype.",
        "احجزوا استشارة لتأكيد الملاءمة والتعرف على الخيارات المناسبة لبشرتكم.",
      ),
    },
  },
  {
    slug: "photofacial-ipl",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Photofacial IPL à Kénitra | Dr. Zanouni",
      "التجديد الضوئي IPL في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations médicales sur le photofacial par lumière intense pulsée (IPL) : taches solaires, rougeurs diffuses. Précautions et disponibilité à Kénitra.",
      "معلومات طبية حول جلسات التجديد الضوئي IPL لعلاج البقع الشمسية والاحمرار. الاحتياطات وتأكيد التوفر في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Photofacial IPL (lumière intense pulsée)",
      "التجديد الضوئي بالضوء النبضي المكثف (IPL)",
    ),
    breadcrumbLabel: t("Photofacial IPL", "التجديد الضوئي IPL"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "La lumière intense pulsée (distincte d’un laser monochromatique) cible simultanément certaines taches pigmentaires superficielles et rougeurs diffuses sur peaux claires non bronzées. Indication et disponibilité à confirmer à Kénitra.",
      "تقنية تعتمد على الضوء النبضي المكثف متعدد الأطوال الموجية (يختلف عن الليزر الأحادي) لاستهداف التصبغات الشمسية السطحية والاحمرار لدى البشرة الفاتحة غير المسمرة؛ ويُؤكد توفرها وملاءمتها في القنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration d’un traitement cutané par lumière intense pulsée à spectre filtré",
      "رسم توضيحي لجلسة التجديد الضوئي بالضوء النبضي المكثف",
    ),
    secondaryImage: "/images/conseil-soleil.webp",
    secondaryImageAlt: t(
      "Illustration sur la prévention solaire avant et après une séance de lumière pulsée",
      "صورة توضيحية لأهمية تجنب الشمس قبل وبعد جلسة IPL",
    ),
    reassurancePoints: [
      t("Lumière polychromatique filtrée (non laser)", "ضوء نبضي متعدد الطيف (ليس ليزراً)"),
      t("Réservé aux peaux claires non bronzées", "مخصص أساساً للبشرة الفاتحة غير المسمرة"),
      t("Disponibilité à confirmer au cabinet", "تأكيد التوفر والملاءمة مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe optique", "آلية العمل"),
      title: t("Comment fonctionne le Photofacial IPL ?", "كيف يعمل التجديد الضوئي IPL؟"),
      definition: t(
        "Contrairement à un laser qui émet une seule longueur d’onde très précise, l’IPL (Intense Pulsed Light) délivre un spectre large de lumière visible et proche infrarouge filtré par des filtres optiques. Cette lumière est absorbée à la fois par la mélanine (taches brunes superficielles) et par l’hémoglobine (petits vaisseaux rouges). En raison de cette absorption large, l’IPL nécessite une sélection très prudente des phototypes.",
        "بخلاف الليزر الذي يصدر طولاً موجياً واحداً محدداً، يطلق جهاز IPL طيفاً ضوئياً واسعاً مفلْتراً تمتصه الصبغة السطحية (الميلانين) والهيموغلوبين معاً. ونظراً لامتصاصه القوي للميلانين، يتطلب استخدامه حذراً شديداً واختياراً دقيقاً للون البشرة.",
      ),
      keyPoints: [
        {
          title: t("Taches solaires et héliodermie", "التصبغات الشمسية وتوحيد اللون"),
          description: t(
            "Indiqué surtout sur les lentigos solaires bénins (visage, cou, décolleté, dos des mains) après vérification dermatoscopique.",
            "يُستخدم لبعض البقع الشمسية الحميدة في الوجه والعنق واليدين بعد فحصها بالمنظار.",
          ),
        },
        {
          title: t("Rougeurs diffuses légères", "الاحمرار السطحي الخفيف"),
          description: t(
            "Peut atténuer certaines rougeurs diffuses et très fins capillaires, bien que des lasers vasculaires dédiés (532/1064 nm) soient plus sélectifs.",
            "قد يخفف الاحمرار السطحي، وإن كانت أجهزة الليزر الوعائية المتخصصة أكثر دقة لبعض الحالات.",
          ),
        },
        {
          title: t("Limite majeure : peaux mates et mélasma", "محدودية مهمة على البشرة السمراء والكلف"),
          description: t(
            "Déconseillé sur peaux bronzées, phototypes foncés (risque de brûlure ou dépigmentation) et souvent évité sur le mélasma qui peut rebondir sous la chaleur.",
            "لا يُنصح به للبشرة السمراء الداكنة أو المسمرة لتفادي الحروق، كما يُتجنب غالباً في الكلف لاحتمال تفاقمه بالحرارة.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications cliniques", "الاستطبابات"),
      title: t("Dans quels cas envisager un photofacial IPL à Kénitra ?", "متى يُناقش خيار IPL في القنيطرة؟"),
      intro: t(
        "L’examen dermatologique préalable détermine si l’IPL ou un laser sélectif (comme Cutera Excel V® ou LaserMD Ultra®) est plus sûr pour votre phototype :",
        "يحدد طبيب الجلد خلال الفحص ما إذا كان IPL آمناً لبشرتكم أم يُفضل استخدام ليزر متخصص:",
      ),
      signs: [
        t(
          "Taches brunes liées au soleil sur peau claire non bronzée.",
          "بقع شمسية سطحية لدى أصحاب البشرة الفاتحة غير المسمرة.",
        ),
        t(
          "Teint hétérogène associant discrètes rougeurs et taches superficielles (poïkilodermie du cou/décolleté).",
          "تفاوت في لون الوجه أو الرقبة يجمع بين احمرار خفيف وبقع شمسية.",
        ),
        t(
          "Besoin de vérifier au dermatoscope qu’aucune tache n’est suspecte ou qu’il ne s’agit pas d’un mélasma.",
          "الحاجة لفحص البقع بالمنظار لاستبعاد الكلف أو الآفات غير الحميدة قبل أي علاج ضوئي.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole & suites", "مراحل الجلسة"),
      title: t("Déroulement d’une séance et suites normales", "كيف تجري جلسة IPL وما بعدها؟"),
      intro: t(
        "Chaque séance requiert une peau parfaitement démaquillée, un gel optique conducteur et une protection oculaire stricte.",
        "تُجرى الجلسة على بشرة نظيفة تماماً مع وضع جل بارد وارتداء واقي عينين محكم.",
      ),
      axes: [
        {
          title: t("1. Vérification du phototype et du dermatoscope", "1. فحص نمط البشرة والبقع بالمنظار"),
          description: t(
            "Confirmation de l’absence de bronzage récent et réglage des filtres et fluences adaptés.",
            "التأكد من خلو الجلد من الاسمرار الحديث وضبط الفلتر والجرعة الضوئية المناسبة.",
          ),
        },
        {
          title: t("2. Flashs lumineux avec gel frais", "2. تطبيق الومضات الضوئية مع الجل البارد"),
          description: t(
            "Sensation de flash lumineux vif et de léger claquement chaud sur les zones pigmentées ou rouges.",
            "إحساس عابر بومضة ضوئية ووخز دافئ خفيف فوق البقع أو الشعيرات.",
          ),
        },
        {
          title: t("3. Suites normales (3 à 7 jours)", "3. الأعراض المتوقعة (3 إلى 7 أيام)"),
          description: t(
            "Rougeur de quelques heures ; les taches pigmentaires foncent temporairement (« aspect marc de café ») puis s’éliminent en fine desquamation sans gratter.",
            "احمرار مؤقت، ثم تغمق البقع الشمسية مؤقتاً لبضعة أيام قبل أن تتقشر وتبهت تدريجياً.",
          ),
        },
        {
          title: t("4. Alternatives pour peaux mates", "4. البدائل الأكثر أماناً للبشرة السمراء"),
          description: t(
            "Pour les phototypes III à V ou les rougeurs vasculaires ciblées, des lasers dédiés (comme Cutera Excel V® en 1064 nm ou Laser Genesis®) ou des peelings adaptés sont préférés.",
            "للبشرة القمحية والسمراء أو الكلف، يُفضّل الطبيب بدائل أكثر دقة مثل Cutera Excel V® أو Laser Genesis® أو التقشير المناسب.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/cutera-excel-v",
          relatedLabel: t("Comparer avec Cutera Excel V®", "مقارنة مع Cutera Excel V®"),
        },
      ],
      medicalNote: t(
        "La disponibilité d’une plateforme IPL ou de lasers vasculaires/pigmentaires plus sélectifs est à confirmer directement auprès du cabinet.",
        "يُرجى تأكيد توفر تقنية IPL أو أجهزة الليزر البديلة الأكثر تخصصاً مباشرة مع العيادة.",
      ),
    },
    precautions: {
      eyebrow: t("Sécurité optique", "الاحتياطات"),
      title: t("Contre-indications et précautions solaires", "موانع الاستعمال وإرشادات الشمس"),
      intro: t(
        "Au Maroc, le contrôle strict de l’exposition solaire avant et après IPL est fondamental pour éviter toute brûlure :",
        "نظراً لقوة الشمس في المغرب، تُعد الوقاية الصارمة قبل وبعد IPL ضرورية لتفادي الحروق:",
      ),
      items: [
        {
          title: t("Aucune peau bronzée ni autobronzant", "تجنب البشرة المسمرة تماماً"),
          description: t(
            "Zéro exposition solaire intense ni autobronzant dans les 4 semaines précédant et suivant la séance.",
            "الامتناع التام عن التسمير الشمسي أو مستحضرات التسمير لمدة 4 أسابيع قبل الجلسة وبعدها.",
          ),
        },
        {
          title: t("Contre-indications médicales", "الموانع الطبية"),
          description: t(
            "Phototypes foncés, mélasma actif, grossesse, médicaments photosensibilisants, épilepsie photosensible, infection active ou lésion cutanée suspecte.",
            "البشرة الداكنة، الكلف النشط، الحمل، الأدوية المحسّسة للضوء، الصرع التحسسي للضوء، أو وجود آفة مشتبهة.",
          ),
        },
        {
          title: t("Ne pas gratter les taches assombries + SPF 50+", "عدم نزع القشور ووضع SPF 50+"),
          description: t(
            "Laissez les micro-croûtelles pigmentaires tomber spontanément et appliquez un SPF 50+ toutes les 2 heures en extérieur.",
            "اتركوا البقع الداكنة المؤقتة تتقشر طبيعياً مع التزام يومي بواقي الشمس SPF 50+.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le Photofacial IPL", "أسئلتكم حول التجديد الضوئي IPL"),
      items: [
        {
          question: t(
            "L’IPL est-il un laser ?",
            "هل تقنية IPL هي نفسها الليزر؟",
          ),
          answer: t(
            "Non. Le laser émet une lumière cohérente d’une seule longueur d’onde précise, tandis que l’IPL émet un flash de lumière intense polychromatique filtrée.",
            "لا، فالييزر يطلق طولاً موجياً واحداً دقيقاً، بينما يطلق IPL ومضاً ضوئياً متعدد الأطوال الموجية.",
          ),
        },
        {
          question: t(
            "Le Photofacial IPL est-il efficace sur le mélasma (masque de grossesse) ?",
            "هل يناسب IPL علاج الكلف؟",
          ),
          answer: t(
            "En règle générale, non : le mélasma réagit souvent mal à la chaleur et aux flashs lumineux larges avec un fort risque de rebond pigmentaire. Il relève plutôt de soins dépigmentants topiques, d’une photoprotection stricte et parfois d’approches très prudentes.",
            "في الغالب لا، لأن الكلف قد ينشط ويزداد سواداً مع الحرارة والضوء الواسع؛ بل يُعالج أساساً بالكريمات الموضعية والوقاية الصارمة من الشمس.",
          ),
        },
        {
          question: t(
            "Combien de séances faut-il ?",
            "كم عدد الجلسات المطلوبة؟",
          ),
          answer: t(
            "Selon l’étendue des taches ou rougeurs, 2 à 4 séances espacées d’environ 4 semaines sont habituellement nécessaires.",
            "بحسب الحالة، يلزم عادة ما بين جلستين إلى 4 جلسات بفاصل نحو شهر.",
          ),
        },
        {
          question: t(
            "Peut-on faire une séance sur peau mate ?",
            "هل يمكن إجراء جلسة IPL للبشرة السمراء؟",
          ),
          answer: t(
            "Sur phototype mat à foncé, l’IPL présente un risque accru de brûlure ou de tache ; le dermatologue préfère le plus souvent un laser spécifique plus sûr comme le Nd:YAG 1064 nm ou un peeling adapté.",
            "على البشرة السمراء يحمل IPL خطراً أكبر للحروق أو التصبغ؛ لذا يفضل طبيب الجلد غالباً تقنيات أكثر أماناً مثل ليزر 1064 نانومتر أو التقشير الطبي المناسب.",
          ),
        },
        {
          question: t(
            "Le soin est-il disponible au cabinet ?",
            "هل يتوفر هذا الإجراء في العيادة؟",
          ),
          answer: t(
            "Confirmez la disponibilité exacte du dispositif auprès du Centre Dr. Zanouni à Kénitra lors de la prise de rendez-vous.",
            "يُرجى تأكيد توفر الجهاز وملاءمته لحالتكم لدى مركز الدكتور الزنوني بالقنيطرة.",
          ),
        },
      ],
    },
    eeat: {
      authorName: "Dr. Zanouni",
      roleLabel: t("Dermatologue à Kénitra", "أخصائي الأمراض الجلدية بالقنيطرة"),
      validatedPrefix: t("Contenu médical rédigé et validé par", "محتوى طبي محرر ومعتمد من طرف"),
      updatedAtIso: "2026-11-29",
      updatedLabel: t("Mise à jour : novembre 2026", "آخر تحديث: نوفمبر 2026"),
      sourcesLabel: t("Références cliniques :", "المراجع السريرية:"),
      sources: [
        t(
          "Société Française de Dermatologie (SFD) — Lampes flash (IPL) : indications et risques",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الضوء النبضي المكثف: الدواعي والمخاطر",
        ),
        t(
          "American Academy of Dermatology (AAD) — Intense pulsed light clinical safety",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — معايير الأمان للضوء النبضي المكثف",
        ),
      ],
    },
    related: {
      eyebrow: t("Comparaison clinique", "روابط ذات صلة"),
      title: t("Autres technologies lumineuses et pigmentaires", "تقنيات ضوئية وعلاجية مرتبطة"),
      items: [
        {
          title: t("Cutera Excel V®", "كوتيرا إكسل في (Cutera Excel V®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Laser vasculaire et pigmentaire sélectif 532/1064 nm.",
            "ليزر متخصص للأوعية والتصبغات بطولي موجة 532/1064 نانومتر.",
          ),
          path: "specialites/dermatologie-esthetique-laser/cutera-excel-v",
        },
        {
          title: t("LaserMD Ultra®", "ليزر إم دي ألترا (LaserMD Ultra®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Laser thulium 1927 nm pour teint, pores et taches superficielles.",
            "ليزر ثوليوم 1927 نانومتر لإشراقة البشرة والتصبغات السطحية.",
          ),
          path: "specialites/dermatologie-esthetique-laser/lasemd-ultra",
        },
        {
          title: t("Dépistage des lésions pigmentées", "فحص الشامات والبقع الصبغية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Examen dermatoscopique indispensable avant de traiter toute tache brune.",
            "فحص ضروري بمنظار الجلد قبل تعريض أي بقعة للعلاج الضوئي.",
          ),
          path: "specialites/dermatologie-medicale/depistage-cancer-peau",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan taches & rougeurs", "تقييم البقع والاحمرار"),
      title: t(
        "Vérifier l’indication d’un soin lumineux au Centre Dr. Zanouni à Kénitra",
        "استشارة العلاجات الضوئية في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Faites analyser vos taches et votre phototype par le dermatologue avant tout soin.",
        "افحصوا بشرتكم وبقعكم عند طبيب الجلد لاختيار التقنية الأكثر أماناً وفاعلية.",
      ),
    },
  },
  {
    slug: "lasemd-ultra",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "LaserMD Ultra® à Kénitra | Dr. Zanouni",
      "ليزر LaserMD Ultra® في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations médicales sur le laser thulium 1927 nm LaserMD Ultra® (éclat, pores, taches superficielles). Disponibilité à confirmer au Centre Dr. Zanouni à Kénitra.",
      "معلومات طبية حول ليزر الثوليوم LaserMD Ultra® لتوحيد اللون وتنقية المسام وعلاج التصبغات السطحية. تأكيد التوفر في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "LaserMD Ultra® (laser thulium 1927 nm)",
      "ليزر إم دي ألترا (LaserMD Ultra®)",
    ),
    breadcrumbLabel: t("LaserMD Ultra®", "LaserMD Ultra®"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Laser fractionné non ablatif au thulium (1927 nm) ciblant la jonction dermo-épidermique pour l’éclat, les pores et certaines taches superficielles. Disponibilité à confirmer au cabinet à Kénitra.",
      "ليزر ثوليوم جزئي غير استئصالي (1927 نانومتر) يعمل في الطبقات السطحية لتعزيز النضارة وتنعيم المسام وتخفيف التصبغات السطحية؛ ويُؤكد توفره في القنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration médicale du faisceau thulium 1927 nm ciblant l’épiderme superficiel",
      "رسم توضيحي لليزر الثوليوم الجزئي الذي يستهدف الطبقة السطحية للبشرة",
    ),
    secondaryImage: "/images/journal-pigmentation-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant les sérums doux et la protection solaire post-laser",
      "صورة توضيحية للعناية المهدئة والواقي الشمسي بعد الليزر",
    ),
    reassurancePoints: [
      t("Longueur d’onde thulium 1927 nm", "طول موجي 1927 نانومتر غير استئصالي"),
      t("Suites légères et rapides", "تعافٍ سريع مع احمرار خفيف مؤقت"),
      t("Disponibilité à confirmer au cabinet", "تأكيد التوفر والملاءمة مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe technologique", "آلية العمل"),
      title: t("Comment agit le laser thulium LaserMD Ultra® ?", "كيف يعمل ليزر LaserMD Ultra®؟"),
      definition: t(
        "LaserMD Ultra® est un laser fractionné non ablatif de longueur d’onde 1927 nm. Son absorption modérée par l’eau situe son action précisément à la jonction entre l’épiderme et le derme superficiel — là où se concentrent le pigment superficiel, l’héliodermie et les irrégularités du grain de peau — tout en créant des micro-canaux facilitant la pénétration de sérums dermatologiques adaptés, sans abrasion ouverte.",
        "يعتمد LaserMD Ultra® على ليزر ثوليوم جزئي غير استئصالي بطول موجي 1927 نانومتر يتركز تأثيره بدقة عند الحد الفاصل بين البشرة والأدمة السطحية؛ مما يساعد على تحسين إشراقة البشرة وتخفيف التصبغات السطحية وتسهيل امتصاص الأمصال المهدئة دون إحداث جرح سطحي.",
      ),
      keyPoints: [
        {
          title: t("Éclat et teint irrégulier", "النضارة وتجانس اللون"),
          description: t(
            "Utilisé pour raviver un teint terne, lisser la texture fine et réduire l’apparence des pores.",
            "يُستخدم لإعادة الإشراقة للبشرة الباهتة وتنعيم الملمس وتخفيف مظهر المسام.",
          ),
        },
        {
          title: t("Taches superficielles et phototypes mats", "التصبغات السطحية والبشرة السمراء"),
          description: t(
            "À faible énergie et avec protection solaire stricte, il peut être paramétré sur différents phototypes ; une prudence particulière reste de mise dans le mélasma.",
            "بضبط الطاقة المنخفضة والوقاية الصارمة، يمكن تكييفه لأنماط البشرة المختلفة مع حذر خاص في حالات الكلف.",
          ),
        },
        {
          title: t("Distinction avec le CO₂ et l’IPL", "الفرق عن CO₂ وعن IPL"),
          description: t(
            "Plus doux et sans éviction lourde comparé au laser CO₂ ablatif, et plus ciblé en profondeur superficielle homogène que la lumière pulsée.",
            "أخف بكثير في فترة التعافي مقارنة بليزر CO₂، وأكثر دقة وانتظاماً من الضوء النبضي العريض.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Dans quels cas envisager LaserMD Ultra® à Kénitra ?", "متى يُناقش خيار LaserMD Ultra® في القنيطرة؟"),
      intro: t(
        "Le dermatologue vérifie si cette technologie correspond à votre type de taches ou d’irrégularités :",
        "يحدد الطبيب ما إذا كانت هذه التقنية مناسبة لطبيعة التصبغات أو الملمس لديكم:",
      ),
      signs: [
        t(
          "Teint terne, grain de peau irrégulier ou pores dilatés.",
          "بهتان اللون أو عدم تجانس الملمس أو اتساع المسام.",
        ),
        t(
          "Taches pigmentaires superficielles vérifiées bénignes au dermatoscope.",
          "تصبغات شمسية سطحية تم التأكد من سلامتها بالمنظار الجلدي.",
        ),
        t(
          "Souhait d’un soin rajeunissant progressif avec suites discrètes.",
          "الرغبة في تجديد لطيف للبشرة مع فترة تعافٍ قصيرة.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل الجلسة"),
      title: t("Déroulement de la séance et suites habituelles", "كيف تجري الجلسة وما بعدها؟"),
      intro: t(
        "Séance rapide en cabinet suivie de consignes d’hydratation et de photoprotection strictes.",
        "جلسة سريعة في العيادة تتبعها توصيات دقيقة للترطيب والوقاية من الشمس.",
      ),
      axes: [
        {
          title: t("1. Préparation et anesthésie légère optionnelle", "1. التحضير الطبي"),
          description: t(
            "Peau nettoyée, application éventuelle de crème anesthésiante topique selon l’intensité choisie, et port de protection oculaire.",
            "تنظيف البشرة وإمكانية وضع مخدر موضعي خفيف حسب شدة الإعدادات مع حماية العينين.",
          ),
        },
        {
          title: t("2. Balayage laser et application d’actifs ciblés", "2. تمرير الليزر وتطبيق المصل الملائم"),
          description: t(
            "Passages réguliers suivis, selon le protocole, d’un sérum apaisant ou éclaircissant adapté à la tolérance de la peau.",
            "تمرير متجانس للنبضات يليه وضع مستحضر مهدئ أو مفتح لطيف يتوافق مع البشرة.",
          ),
        },
        {
          title: t("3. Suites normales (24 à 96 h)", "3. التعافي المتوقع (يوم إلى 4 أيام)"),
          description: t(
            "Rougeur modérée le jour même, puis sensation de peau légèrement sèche ou granuleuse (« effet sable fin ») pendant quelques jours avant l’éclaircissement du teint.",
            "احمرار خفيف في يوم الجلسة ثم ملمس جاف دقيق لبضعة أيام قبل صفاء اللون.",
          ),
        },
        {
          title: t("4. Alternatives complémentaires", "4. الخيارات البديلة أو المكملة"),
          description: t(
            "Si le dispositif n’est pas retenu, un peeling dermatologique ou un Laser Genesis® peut répondre à un objectif proche.",
            "في حال عدم اختيار هذا الجهاز، يمكن مناقشة التقشير الطبي أو Laser Genesis®.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
          relatedLabel: t("Voir les peelings chimiques", "الاطلاع على التقشير الكيميائي"),
        },
      ],
      medicalNote: t(
        "La disponibilité du laser LaserMD Ultra® est à confirmer auprès du cabinet ; aucune séance ne doit être effectuée sur peau fraîchement bronzée.",
        "يُرجى تأكيد توفر جهاز LaserMD Ultra® لدى العيادة؛ ويُمنع إجراء الجلسة على بشرة مسمرة حديثاً.",
      ),
    },
    precautions: {
      eyebrow: t("Précautions", "الاحتياطات"),
      title: t("Contre-indications et soins après la séance", "موانع الاستعمال وإرشادات ما بعد الجلسة"),
      intro: t(
        "Pour éviter tout rebond pigmentaire sous le climat ensoleillé du Maroc :",
        "لتفادي أي تصبغات تفاعلية بعد الجلسة:",
      ),
      items: [
        {
          title: t("Contre-indications à signaler", "الموانع الطبية"),
          description: t(
            "Grossesse, allaitement, bronzage récent, herpès actif, infection cutanée ou traitement récent par isotrétinoïne.",
            "الحمل والرضاعة، الاسمرار الحديث، الهربس أو الالتهاب النشط، وتناول الإيزوتريتينوين مؤخراً.",
          ),
        },
        {
          title: t("Arrêt temporaire des irritants", "إيقاف المقشرات مؤقتاً"),
          description: t(
            "Évitez rétinoïdes, acides et gommages pendant 7 jours avant et après la séance.",
            "تجنبوا الريتينويدات والأحماض والمقشرات لمدة أسبوع قبل الجلسة وبعدها.",
          ),
        },
        {
          title: t("Protection solaire SPF 50+ stricte", "واقي شمس SPF 50+ يومياً"),
          description: t(
            "Application indispensable toutes les 2 heures en extérieur pendant au moins 4 semaines.",
            "التزام يومي بواقي الشمس كل ساعتين في الخارج لمدة شهر على الأقل.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur LaserMD Ultra®", "أسئلتكم حول LaserMD Ultra®"),
      items: [
        {
          question: t(
            "Y a-t-il une éviction sociale après LaserMD Ultra® ?",
            "هل يتطلب LaserMD Ultra® فترة توقف عن العمل؟",
          ),
          answer: t(
            "Les suites sont légères : une rougeur le premier jour suivie d’une fine sensation de peau sèche durant 2 à 4 jours, généralement compatible avec une reprise rapide des activités.",
            "التعافي سريع نسبياً؛ احمرار ليوم واحد ثم جفاف خفيف لبضعة أيام، وغالباً ما يمكن العودة سريعاً للعمل.",
          ),
        },
        {
          question: t(
            "Est-il efficace contre le mélasma ?",
            "هل يعالج هذا الليزر الكلف؟",
          ),
          answer: t(
            "Le mélasma est une pigmentation très réactive à la chaleur et aux UV ; lorsqu’un laser thulium est envisagé à très faible énergie, il reste un adjuvant prudent en complément des crèmes dépigmentantes et du SPF 50+.",
            "الكلف تصبغ حساس جداً للحرارة والشمس؛ لذلك تبقى الكريمات الطبية والوقاية الصارمة الأساس، ويُناقش الليزر بحذر شديد فقط في حالات مختارة.",
          ),
        },
        {
          question: t(
            "Combien de séances faut-il prévoir ?",
            "كم عدد الجلسات الموصى بها؟",
          ),
          answer: t(
            "Souvent 2 à 4 séances espacées d’environ 4 semaines selon l’objectif et l’évaluation du dermatologue.",
            "غالباً ما تُقترح 2 إلى 4 جلسات بفاصل نحو شهر بحسب استجابة البشرة.",
          ),
        },
        {
          question: t(
            "Quelle différence avec Laser Genesis® ?",
            "ما الفرق بينه وبين Laser Genesis®؟",
          ),
          answer: t(
            "LaserMD Ultra® (1927 nm) cible davantage l’épiderme superficiel (éclat, taches, grain fin) avec une légère sécheresse transitoire, tandis que Laser Genesis® (1064 nm) chauffe doucement le derme pour les rougeurs diffuses et pores sans aucune desquamation.",
            "يستهدف LaserMD Ultra® البشرة السطحية للتصبغات والنضارة مع جفاف خفيف مؤقت، بينما يسخن Laser Genesis® الأدمة بلطف للاحمرار والمسام دون أي تقشر.",
          ),
        },
        {
          question: t(
            "Comment confirmer la disponibilité au cabinet ?",
            "كيف أتأكد من توفر هذا الليزر في العيادة؟",
          ),
          answer: t(
            "Contactez directement le secrétariat à Kénitra pour vérifier les équipements disponibles avant votre rendez-vous.",
            "تواصلوا مباشرة مع عيادة القنيطرة لتأكيد الأجهزة المتوفرة.",
          ),
        },
      ],
    },
    eeat: {
      authorName: "Dr. Zanouni",
      roleLabel: t("Dermatologue à Kénitra", "أخصائي الأمراض الجلدية بالقنيطرة"),
      validatedPrefix: t("Contenu médical rédigé et validé par", "محتوى طبي محرر ومعتمد من طرف"),
      updatedAtIso: "2026-11-29",
      updatedLabel: t("Mise à jour : novembre 2026", "آخر تحديث: نوفمبر 2026"),
      sourcesLabel: t("Références cliniques :", "المراجع السريرية:"),
      sources: [
        t(
          "American Academy of Dermatology (AAD) — Non-ablative 1927 nm thulium laser applications",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — تطبيقات ليزر الثوليوم 1927 نانومتر",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Lasers pigmentaires et précautions phototypes",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — ليزر التصبغات واحتياطات ألوان البشرة",
        ),
      ],
    },
    related: {
      eyebrow: t("Actes associés", "روابط ذات صلة"),
      title: t("Autres soins d’éclat et de texture", "علاجات أخرى للنضارة والتصبغات"),
      items: [
        {
          title: t("Laser Genesis®", "ليزر جينيسيس (Laser Genesis®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Soin laser doux 1064 nm pour rougeurs diffuses et pores sans suites visibles.",
            "ليزر لطيف للاحمرار والمسام دون أي فترة تعافٍ.",
          ),
          path: "specialites/dermatologie-esthetique-laser/laser-genesis",
        },
        {
          title: t("Peelings chimiques médicaux", "التقشير الكيميائي الطبي"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Exfoliation contrôlée pour taches brunes et uniformité du teint.",
            "تقشير طبي مدروس لتوحيد اللون وتخفيف البقع.",
          ),
          path: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
        },
        {
          title: t("HydraFacial®", "هايدرافيشل (HydraFacial®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Soin d’entretien par hydro-dermabrasion douce et hydratation.",
            "عناية تنظيف وترطيب دورية للبشرة دون ليزر.",
          ),
          path: "specialites/dermatologie-esthetique-laser/hydrafacial",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan éclat & taches", "استشارة النضارة والتصبغات"),
      title: t(
        "Vérifier l’indication de LaserMD Ultra® au Centre Dr. Zanouni à Kénitra",
        "استشارة LaserMD Ultra® في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Prenez rendez-vous pour évaluer vos taches, votre grain de peau et confirmer les protocoles disponibles.",
        "احجزوا استشارة لتقييم بشرتكم وتأكيد البروتوكولات والليزر المتاح.",
      ),
    },
  },
  {
    slug: "laser-genesis",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Laser Genesis® à Kénitra | Dr. Zanouni",
      "ليزر جينيسيس Laser Genesis® في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations sur Laser Genesis® (Nd:YAG 1064 nm non ablatif) pour rougeurs diffuses, pores et grain de peau. Disponibilité à confirmer à Kénitra.",
      "معلومات طبية حول ليزر جينيسيس Nd:YAG 1064 nm اللطيف لعلاج الاحمرار المنتشر والمسام ونضارة البشرة. تأكيد التوفر في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Laser Genesis® (Nd:YAG 1064 nm doux)",
      "ليزر جينيسيس (Laser Genesis®)",
    ),
    breadcrumbLabel: t("Laser Genesis®", "Laser Genesis®"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Laser Nd:YAG 1064 nm non ablatif à micro-impulsions délivrant un chauffage dermique doux pour atténuer les rougeurs diffuses, affiner les pores et raviver le teint sans éviction sociale. Disponibilité à confirmer à Kénitra.",
      "ليزر غير استئصالي (Nd:YAG 1064 nm) يعمل بنبضات دقيقة لطيفة لتسخين الأدمة بلطف، مما يساعد على تهدئة الاحمرار المنتشر وتقليل مظهر المسام وتحسين إشراقة البشرة دون فترة نقاهة في القنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration médicale du chauffage dermique doux non ablatif par Laser Genesis 1064 nm",
      "رسم توضيحي للتسخين اللطيف للأدمة بليزر Nd:YAG 1064 nm دون تقشير السطح",
    ),
    secondaryImage: "/images/affection-inflammation-3d.webp",
    secondaryImageAlt: t(
      "Illustration de la microcirculation dermique et de l’amélioration de la texture cutanée",
      "رسم طبي يوضح الأوعية الدقيقة والأدمة المستهدفة في ليزر جينيسيس",
    ),
    reassurancePoints: [
      t("Laser Nd:YAG 1064 nm non ablatif", "ليزر Nd:YAG 1064 nm غير استئصالي"),
      t("Aucune éviction sociale", "دون تقشير أو توقف عن العمل"),
      t("Adapté à tous les phototypes", "ملائم لمختلف ألوان البشرة غير المسمرة"),
    ],
    understand: {
      eyebrow: t("Principe physique", "آلية العمل"),
      title: t("Comment fonctionne le Laser Genesis® ?", "كيف يعمل ليزر جينيسيس (Laser Genesis®)?"),
      definition: t(
        "Laser Genesis® utilise un laser Nd:YAG 1064 nm en mode micro-impulsions sans contact direct agressif ni abrasion de l’épiderme. Contrairement à un laser CO₂ ablatif qui vaporise la surface, il produit un réchauffement progressif et confortable du derme papillaire, agissant sur la microcirculation superficielle (rougeurs diffuses) et stimulant modérément la néocollagenèse (pores dilatés, grain de peau).",
        "يعتمد Laser Genesis® على ليزر Nd:YAG بطول موجي 1064 نانومتر بنظام النبضات الدقيقة اللطيفة دون ملامسة حارقة أو تقشير للسطح. وبخلاف ليزر CO₂ الاستئصالي، يرفع هذا الجهاز حرارة الأدمة السطحية بشكل لطيف ومريح لتهدئة الأوعية الدقيقة وتقليل الاحمرار المنتشر وتحسين نضارة الجلد ومظهر المسام.",
      ),
      keyPoints: [
        {
          title: t("Rougeurs diffuses et rosacée", "الاحمرار المنتشر والوردية"),
          description: t(
            "Aide à atténuer le fond érythémateux diffus des joues lorsque la peau est stabilisée, en complément des soins médicaux.",
            "يساعد على تخفيف الاحمرار العام في الخدين كعناية مكملة بعد استقرار البشرة طبياً.",
          ),
        },
        {
          title: t("Pores dilatés et grain de peau", "المسام الواسعة وملمس البشرة"),
          description: t(
            "Amélioration progressive de l’homogénéité du teint, des ridules très fines et de l’éclat global.",
            "تحسن تدريجي في نعومة البشرة ومظهر المسام وإشراقة الوجه.",
          ),
        },
        {
          title: t("Sécurité sur peaux mates", "أمان عالٍ على البشرة السمراء"),
          description: t(
            "La longueur d’onde 1064 nm étant faiblement absorbée par la mélanine de surface, le traitement reste bien toléré sur les phototypes III à V.",
            "نظراً لانخفاض امتصاص الميلانين السطحي لطول 1064 نانومتر، يُعد خياراً آمناً نسبياً للبشرة القمحية والسمراء.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Dans quels cas envisager Laser Genesis® à Kénitra ?", "متى يُناقش خيار Laser Genesis® في القنيطرة؟"),
      intro: t(
        "L’examen dermatologique précise si ce soin doux répond à vos attentes ou s’il faut l’associer à d’autres traitements :",
        "يوضح الفحص السريري مدى ملاءمة هذه الجلسات اللطيفة لحالتكم:",
      ),
      signs: [
        t(
          "Rougeurs diffuses persistantes des joues ou teint manquant d’uniformité.",
          "احمرار منتشر مستمر في الخدين أو عدم تجانس لون البشرة.",
        ),
        t(
          "Pores apparents, petites marques rouges post-acné (érythème post-acnéique) après stabilisation des boutons.",
          "مسام واضحة أو بقع حمراء متبقية بعد شفاء حب الشباب.",
        ),
        t(
          "Recherche d’un soin progressif confortable sans croûtes ni interruption de la vie sociale.",
          "الرغبة في عناية مريحة تدريجية دون أي قشور أو تغيب عن العمل.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل الجلسة"),
      title: t("Déroulement d’une séance et suites attendues", "كيف تجري جلسة ليزر جينيسيس وما المتوقع؟"),
      intro: t(
        "Soin confortable réalisé sans anesthésie, en série de plusieurs séances progressives.",
        "جلسة مريحة لا تحتاج لتخدير وتُكرر ضمن سلسلة منتظمة للحصول على أفضل استجابة.",
      ),
      axes: [
        {
          title: t("1. Peau propre et protection oculaire", "1. تنظيف البشرة وحماية العينين"),
          description: t(
            "Démaquillage minutieux, rasage éventuel du duvet masculin sur la barbe si besoin et pose de lunettes de protection.",
            "إزالة المكياج تماماً وارتداء النظارات الواقية قبل البدء.",
          ),
        },
        {
          title: t("2. Balayage doux par micro-impulsions", "2. تمرير لطيف بنبضات سريعة"),
          description: t(
            "La pièce à main passe à quelques centimètres au-dessus de la peau ; on ressent une chaleur douce et progressive tout à fait supportable.",
            "تمرير اليد الضوئية على مسافة قريبة من الجلد مع شعور بدفء لطيف ومريح.",
          ),
        },
        {
          title: t("3. Suites immédiates quasi absentes", "3. عودة فورية للحياة اليومية"),
          description: t(
            "Seule une légère rougeur rosée disparaissant en 1 à 2 heures peut apparaître ; aucune croûte ni desquamation.",
            "قد يظهر تورّد خفيف يزول خلال ساعة أو ساعتين دون أي تقشر أو آثار ظاهرة.",
          ),
        },
        {
          title: t("4. Association possible avec Excel V® ou soins médicaux", "4. التكامل مع العلاجات الأخرى"),
          description: t(
            "Pour de gros vaisseaux bien dessinés, Cutera Excel V® cible les capillaires isolés, tandis que Laser Genesis® traite le fond diffus.",
            "للشعيرات الكبيرة الواضحة يُستخدم Cutera Excel V® بشكل موجه، بينما يكمله Laser Genesis® للاحمرار المنتشر.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/cutera-excel-v",
          relatedLabel: t("Comparer avec Cutera Excel V®", "مقارنة مع Cutera Excel V®"),
        },
      ],
      medicalNote: t(
        "La disponibilité du système Laser Genesis® au cabinet est à confirmer lors de votre prise de rendez-vous ; les effets sont cumulatifs et demandent plusieurs séances.",
        "يُرجى تأكيد توفر تقنية Laser Genesis® في العيادة؛ وتتطلب النتائج المتراكمة عادة عدة جلسات متتالية.",
      ),
    },
    precautions: {
      eyebrow: t("Avant & après", "الاحتياطات"),
      title: t("Contre-indications et précautions", "موانع الاستعمال وإرشادات السلامة"),
      intro: t(
        "Bien que très doux, le protocole respecte les règles de sécurité des lasers médicaux :",
        "رغم لطف الإجراء، تظل احتياطات الليزر الطبي واجبة:",
      ),
      items: [
        {
          title: t("Contre-indications à signaler", "الموانع الطبية"),
          description: t(
            "Grossesse (par précaution), prise de médicaments photosensibilisants, herpès ou infection cutanée active, bronzage récent intense.",
            "الحمل احتياطياً، الأدوية المحسّسة للضوء، العدوى أو الهربس النشط، أو الاسمرار الشمسي الشديد الحديث.",
          ),
        },
        {
          title: t("Pas de chaleur excessive le jour même", "تجنب الحرارة الإضافية يوم الجلسة"),
          description: t(
            "Évitez sauna, hammam et sport intense juste après la séance pour ne pas accentuer la vasodilatation.",
            "تجنبوا الساونا والحمام الساخن والرياضة العنيفة في نفس اليوم.",
          ),
        },
        {
          title: t("Photoprotection SPF 50+ quotidienne", "واقي شمس SPF 50+ يومياً"),
          description: t(
            "Essentielle pour protéger les résultats sur les rougeurs et prévenir les taches sous le soleil marocain.",
            "أساسي للحفاظ على تحسن الاحمرار وحماية البشرة من التصبغات.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur Laser Genesis®", "أسئلتكم حول Laser Genesis®"),
      items: [
        {
          question: t(
            "Le Laser Genesis® est-il douloureux ?",
            "هل جلسة Laser Genesis® مؤلمة؟",
          ),
          answer: t(
            "Non, c’est l’un des lasers les plus confortables : la sensation décrite est celle d’une chaleur douce et progressive, sans besoin d’anesthésie.",
            "لا، يُعد من أكثر أنواع الليزر راحة؛ إذ يشعر المريض بدفء لطيف فقط دون الحاجة لأي تخدير.",
          ),
        },
        {
          question: t(
            "Combien de séances faut-il pour voir un résultat ?",
            "كم عدد الجلسات اللازم لملاحظة تحسن؟",
          ),
          answer: t(
            "Une série de 4 à 6 séances espacées de 2 à 4 semaines est généralement recommandée, l’amélioration s’installant progressivement.",
            "يُوصى عادة بسلسلة من 4 إلى 6 جلسات متباعدة كل أسبوعين إلى أربعة أسابيع.",
          ),
        },
        {
          question: t(
            "Peut-il traiter des cicatrices d’acné très profondes ?",
            "هل يعالج ندبات حب الشباب العميقة جداً؟",
          ),
          answer: t(
            "Il aide surtout sur les marques rouges post-acné et les irrégularités légères ; les cicatrices en creux profondes relèvent plutôt du microneedling RF, du Frax® ou du CO₂.",
            "يساعد أساساً على الاحمرار المتبقي بعد الحبوب والملمس الخفيف، أما الندبات الغائرة العميقة فتستجيب أفضل للوخز بالترددات الراديوية أو Frax® أو CO₂.",
          ),
        },
        {
          question: t(
            "Peut-on retourner travailler juste après la séance ?",
            "هل يمكن العودة للعمل مباشرة بعد الجلسة؟",
          ),
          answer: t(
            "Oui, immédiatement. Il n’y a ni croûtes ni éviction sociale, et une crème hydratante avec SPF 50+ peut être appliquée aussitôt.",
            "نعم فوراً، دون أي قشور أو فترة نقاهة، مع وضع مرطب وواقي شمس مباشرة.",
          ),
        },
        {
          question: t(
            "Ce traitement est-il disponible au cabinet à Kénitra ?",
            "هل يتوفر هذا العلاج في العيادة بالقنيطرة؟",
          ),
          answer: t(
            "Veuillez confirmer la disponibilité exacte du dispositif Laser Genesis® auprès du secrétariat du cabinet.",
            "يُرجى تأكيد توفر جهاز Laser Genesis® لدى عيادة الدكتور الزنوني بالقنيطرة.",
          ),
        },
      ],
    },
    eeat: {
      authorName: "Dr. Zanouni",
      roleLabel: t("Dermatologue à Kénitra", "أخصائي الأمراض الجلدية بالقنيطرة"),
      validatedPrefix: t("Contenu médical rédigé et validé par", "محتوى طبي محرر ومعتمد من طرف"),
      updatedAtIso: "2026-11-29",
      updatedLabel: t("Mise à jour : novembre 2026", "آخر تحديث: نوفمبر 2026"),
      sourcesLabel: t("Références cliniques :", "المراجع السريرية:"),
      sources: [
        t(
          "American Academy of Dermatology (AAD) — Non-ablative 1064 nm Nd:YAG microsecond laser",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — ليزر Nd:YAG 1064 nm اللطيف",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Lasers vasculaires et remodelage non ablatif",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الليزر الوعائي وإعادة التشكيل غير الاستئصالي",
        ),
      ],
    },
    related: {
      eyebrow: t("Actes associés", "روابط ذات صلة"),
      title: t("Autres soins vasculaires et d’éclat", "علاجات مرتبطة للاحمرار والنضارة"),
      items: [
        {
          title: t("Cutera Excel V®", "كوتيرا إكسل في (Cutera Excel V®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Traitement ciblé des télangiectasies et vaisseaux dilatés visibles.",
            "استهداف دقيق للشعيرات الدموية الظاهرة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/cutera-excel-v",
        },
        {
          title: t("Rosacée et rougeurs", "الوردية واحمرار الوجه"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Prise en charge médicale de fond des peaux sujettes aux rougeurs.",
            "العلاج الطبي الأساسي للوردية والاحمرار.",
          ),
          path: "specialites/dermatologie-medicale/rosacee",
        },
        {
          title: t("HydraFacial®", "هايدرافيشل (HydraFacial®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Soin d’entretien doux pour nettoyage des pores et hydratation.",
            "عناية لطيفة لتنظيف المسام وترطيب البشرة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/hydrafacial",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Soin laser doux", "استشارة الليزر اللطيف"),
      title: t(
        "Découvrir les options contre rougeurs et pores au Centre Dr. Zanouni à Kénitra",
        "استشارة ليزر جينيسيس في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Consultez le dermatologue pour évaluer votre peau et confirmer la disponibilité de Laser Genesis®.",
        "استشيروا الطبيب لتقييم بشرتكم وتأكيد توفر تقنية Laser Genesis®.",
      ),
    },
  },
];
