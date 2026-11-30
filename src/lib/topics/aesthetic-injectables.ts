import type { LocalizedText } from "@/lib/specialty-pillars";
import type { SpecialtyTopic } from "@/lib/specialty-topics";

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });

export const aestheticInjectablesTopics: SpecialtyTopic[] = [
  {
    slug: "botox-rides",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "BOTOX® et rides d’expression à Kénitra | Dr. Zanouni",
      "البوتوكس وتجاعيد التعبير في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Injections médicales de toxine botulique (front, ride du lion, patte d’oie) au Centre Dr. Zanouni à Kénitra. Évaluation personnalisée.",
      "حقن البوتوكس الطبية لتخفيف تجاعيد الجبهة وبين الحاجبين وحول العينين في مركز الدكتور الزنوني بالقنيطرة. استشارة متخصصة.",
    ),
    title: t(
      "BOTOX® et relaxants des rides",
      "البوتوكس ومرخيات تجاعيد التعبير",
    ),
    breadcrumbLabel: t("BOTOX® rides", "البوتوكس للتجاعيد"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Atténuer les rides d’expression du haut du visage tout en préservant un regard naturel et mobile : découvrez le protocole médical encadré au cabinet à Kénitra.",
      "تخفيف خطوط التعبير في أعلى الوجه مع الحفاظ على تعابير طبيعية ومرنة: تعرّفوا على البروتوكول الطبي الآمن في عيادتنا بالقنيطرة.",
    ),
    heroImage: "/images/illustration-peau-hero.webp",
    heroImageAlt: t(
      "Illustration de la relaxation musculaire ciblée et du lissage cutané du tiers supérieur du visage",
      "رسم توضيحي لإرخاء عضلات التعبير وتنعيم خطوط أعلى الوجه",
    ),
    secondaryImage: "/images/expertise-dermatologie-3d.webp",
    secondaryImageAlt: t(
      "Illustration de la précision anatomique requise lors d’un acte injectable dermatologique",
      "رسم توضيحي للدقة التشريحية المطلوبة في الحقن التجميلي الطبي",
    ),
    reassurancePoints: [
      t("Dosage adapté à l’expressivité", "جرعات مضبوطة تحفظ التعبير الطبيعي"),
      t("Acte médical sans chirurgie", "إجراء طبي غير جراحي"),
      t("Disponibilité à confirmer au cabinet", "تأكيد الملاءمة والتوفر مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe médical", "آلية العمل"),
      title: t("Comment agit la toxine botulique sur les rides ?", "كيف يعمل البوتوكس على تجاعيد التعبير؟"),
      definition: t(
        "La toxine botulique de type A agit en bloquant de manière temporaire et réversible la transmission nerveuse vers certains muscles peauciers hyperactifs responsables des rides d’expression dynamiques. En relâchant ces contractions répétées, la peau en regard se lisse progressivement, ce qui distingue ce traitement des agents de comblement (fillers) destinés aux pertes de volume ou sillons creusés.",
        "يعمل البوتوكس على إرخاء مؤقت وقابل للانعكاس لبعض العضلات التعبيرية المسؤولة عن التجاعيد الحركية؛ فعند تخفيف انقباضها المتكرر يهدأ الجلد فوقها تدريجياً، بخلاف مواد التعبئة (الفيلر) التي تُستخدم لاستعادة الحجم أو ملء الثنيات.",
      ),
      keyPoints: [
        {
          title: t("Zones classiques du haut du visage", "المناطق الرئيسية في أعلى الوجه"),
          description: t(
            "Ride du lion (glabelle entre les sourcils), rides horizontales du front et patte d’oie au coin externe des yeux.",
            "خطوط العبوس بين الحاجبين، وخطوط الجبهة الأفقية، وتجاعيد زوايا العينين.",
          ),
        },
        {
          title: t("Effet progressif et réversible", "تأثير تدريجي ومؤقت"),
          description: t(
            "L’action s’installe en quelques jours (environ 4 à 14 jours selon les patients) et s’estompe progressivement en quelques mois.",
            "يظهر التأثير تدريجياً خلال أيام إلى أسبوعين، ثم يزول مفعوله ببطء خلال بضعة أشهر.",
          ),
        },
        {
          title: t("Préservation de l’expression", "تجنب المظهر المتجمد"),
          description: t(
            "L’examen dynamique de votre visage permet d’adapter les points d’injection et les unités afin d’éviter un aspect figé.",
            "تُدرس حركة عضلات الوجه أثناء الاستشارة لتحديد نقاط الحقن بدقة دون إفقاد الوجه تعابيره.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Dans quels cas envisager le BOTOX® à Kénitra ?", "متى يُناقش خيار البوتوكس للتجاعيد في القنيطرة؟"),
      intro: t(
        "L’évaluation médicale permet de vérifier si vos rides relèvent d’une relaxation musculaire ou plutôt d’un autre soin :",
        "يحدد الفحص السريري ما إذا كانت الخطوط ناتجة عن نشاط عضلي أم تستدعي عناية مختلفة:",
      ),
      signs: [
        t(
          "Rides inter-sourcilières marquées donnant involontairement un air sévère ou soucieux au repos.",
          "تجاعيد واضحة بين الحاجبين تمنح مظهراً عابساً أو متعباً حتى في حالة الراحة.",
        ),
        t(
          "Rides du front et de la patte d’oie qui commencent à rester gravées sur la peau.",
          "خطوط في الجبهة أو حول العينين تبدأ في الثبات على سطح البشرة.",
        ),
        t(
          "Asymétrie légère de la position des sourcils liée à une tonicité musculaire inégale.",
          "تفاوت طفيف في مستوى الحاجبين ناتج عن اختلاف شد العضلات.",
        ),
        t(
          "Souhait d’un avis médical sur l’intérêt préventif ou correctif d’injections encadrées.",
          "الرغبة في استشارة طبية لتقييم ملاءمة الحقن الوقائي أو التصحيحي.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Déroulement de la séance", "مراحل الجلسة"),
      title: t("Comment se déroule une séance d’injection et quelles suites ?", "كيف تجري جلسة البوتوكس وما بعدها؟"),
      intro: t(
        "Acte rapide réalisé exclusivement par un médecin formé à l’anatomie faciale, sans éviction sociale lourde.",
        "إجراء طبي دقيق ينفذه الطبيب المختص بتشريح الوجه دون الحاجة لفترة نقاهة طويلة.",
      ),
      axes: [
        {
          title: t("1. Analyse musculaire et repérage", "1. فحص حركة العضلات وتحديد النقاط"),
          description: t(
            "Observation du visage au repos et lors des mimiques (froncement, sourire, élévation des sourcils) pour cartographier les injections.",
            "معاينة الوجه في حالة السكون وأثناء الابتسام والعبوس لرسم خريطة النقاط المناسبة.",
          ),
        },
        {
          title: t("2. Micro-injections ciblées", "2. حقن دقيق بإبر رفيعة"),
          description: t(
            "Après désinfection, le produit est déposé en micro-gouttes par aiguille très fine ; la gêne reste brève et modérée.",
            "بعد التعقيم، يُحقن الدواء بجرعات دقيقة وبإبرة رفيعة جداً مع انزعاج خفيف وعابر.",
          ),
        },
        {
          title: t("3. Suites immédiates", "3. الأعراض المتوقعة بعد الجلسة"),
          description: t(
            "De petites papules ou rougeurs aux points d’injection disparaissent en quelques heures ; de rares ecchymoses mineures sont possibles.",
            "قد تظهر نقاط حمراء أو انتفاخات طفيفة تزول خلال ساعات، وأحياناً كدمة صغيرة عابرة.",
          ),
        },
        {
          title: t("4. Complémentarité avec les fillers", "4. التكامل مع مواد التعبئة عند اللزوم"),
          description: t(
            "Pour les sillons profonds ou pertes de volume du bas et moyen visage, les agents de comblement répondent à un besoin différent.",
            "لتعويض الحجم أو ملء الطيات العميقة في منتصف وأسفل الوجه، تُستخدم مواد التعبئة بدور مختلف تماماً.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/agents-comblement-fillers",
          relatedLabel: t("Découvrir les agents de comblement", "التعرف على مواد التعبئة (الفيلر)"),
        },
      ],
      medicalNote: t(
        "Les produits utilisés et les indications exactes sont confirmés avec le dermatologue lors de la consultation ; aucun résultat figé ni durée uniforme ne sont garantis à l’avance.",
        "يتم تأكيد نوع المستحضر وملاءمته خلال الاستشارة مع الطبيب، ولا يمكن ضمان مدة مفعول موحدة لجميع المرضى.",
      ),
    },
    precautions: {
      eyebrow: t("Sécurité médicale", "الاحتياطات"),
      title: t("Contre-indications et consignes post-injection", "موانع الاستعمال وإرشادات ما بعد الحقن"),
      intro: t(
        "Certaines situations contre-indiquent l’acte et quelques gestes simples évitent la diffusion du produit :",
        "تستلزم السلامة استبعاد الموانع الطبية واتباع توصيات بسيطة في الساعات الأولى:",
      ),
      items: [
        {
          title: t("Contre-indications absolues", "الموانع الطبية"),
          description: t(
            "Grossesse, allaitement, maladies neuromusculaires (myasthénie), allergie connue à un composant ou infection cutanée active sur la zone.",
            "الحمل والرضاعة، والأمراض العصبية العضلية كالوهن العضلي، أو وجود التهاب جلدي نشط في موضع الحقن.",
          ),
        },
        {
          title: t("Ne pas masser ni s’allonger aussitôt", "عدم تدليك المنطقة في الساعات الأولى"),
          description: t(
            "Évitez de frotter ou masser les zones injectées, de porter un casque serré et de vous allonger à plat durant les 4 premières heures.",
            "تجنبوا فرك أو تدليك مواضع الحقن أو الاستلقاء التام أو ارتداء خوذة ضاغطة خلال الساعات الأربع الأولى.",
          ),
        },
        {
          title: t("Éviter chaleur intense et sport 24 h", "تجنب الحرارة والرياضة العنيفة ليوم واحد"),
          description: t(
            "Reportez hammam, sauna et sport intensif pendant 24 à 48 heures et privilégiez une protection solaire SPF 50+ en extérieur.",
            "أجّلوا الحمام الساخن والساونا والرياضة القوية لمدة 24 إلى 48 ساعة.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le BOTOX® et les rides", "أسئلتكم حول البوتوكس للتجاعيد"),
      items: [
        {
          question: t(
            "À partir de quel âge peut-on envisager ce traitement ?",
            "ما العمر المناسب للتفكير في حقن البوتوكس؟",
          ),
          answer: t(
            "Il n’y a pas d’âge fixe : l’indication repose sur la tonicité musculaire et l’apparition de rides d’expression marquées, évaluées au cas par cas par le médecin.",
            "لا يوجد سن محدد؛ بل يعتمد القرار على قوة العضلات وبدء ترسخ خطوط التعبير وفق تقييم الطبيب لكل حالة.",
          ),
        },
        {
          question: t(
            "Va-t-on avoir l’air « figé » ou perdre ses expressions ?",
            "هل يؤدي البوتوكس إلى تجميد ملامح الوجه؟",
          ),
          answer: t(
            "Un dosage mesuré et respectueux de votre anatomie cherche précisément à détendre les contractions excessives tout en conservant une expressivité naturelle.",
            "عند ضبط الجرعات بدقة وفق تشريح الوجه، يهدف العلاج إلى إرخاء التشنج العضلي الزائد مع إبقاء الملامح طبيعية ومتحركة.",
          ),
        },
        {
          question: t(
            "Que se passe-t-il quand l’effet disparaît : les rides deviennent-elles pires ?",
            "ماذا يحدث عند انتهاء مفعول البوتوكس؛ هل تزداد التجاعيد سوءاً؟",
          ),
          answer: t(
            "Non. Les muscles reprennent progressivement leur activité habituelle et la peau retrouve simplement son état antérieur, sans effet rebond aggravant.",
            "لا، تستعيد العضلات حركتها المعتادة تدريجياً وتعود البشرة إلى وضعها السابق دون أي تفاقم إضافي.",
          ),
        },
        {
          question: t(
            "Peut-on associer BOTOX® et acide hyaluronique ?",
            "هل يمكن الجمع بين البوتوكس والفيلر؟",
          ),
          answer: t(
            "Oui, leurs mécanismes étant complémentaires (relaxation musculaire vs comblement de volume), le médecin peut discuter d’un plan combiné si nécessaire.",
            "نعم، نظراً لاختلاف آليتهما وتكاملهما، يمكن للطبيب مناقشة خطة تجمع بينهما عند وجود حاجة سريرية لذلك.",
          ),
        },
        {
          question: t(
            "Y a-t-il un risque d’effet secondaire ?",
            "هل توجد أعراض جانبية محتملة؟",
          ),
          answer: t(
            "Les effets courants sont bénins (rougeur, petit bleu, céphalée transitoire). Plus rarement, une chute temporaire d’un sourcil ou d’une paupière peut survenir ; la précision anatomique du médecin vise à minimiser ce risque.",
            "الأعراض الشائعة بسيطة وعابرة كالاحمرار أو كدمة خفيفة، ونادراً ما يحدث ارتخاء مؤقت في الجفن أو الحاجب، وتعمل خبرة الطبيب التشريحية على تفادي ذلك.",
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
          "Société Française de Dermatologie (SFD) — Toxine botulique en dermatologie esthétique",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — البوتوكس في الجلدية التجميلية",
        ),
        t(
          "American Academy of Dermatology (AAD) — Botulinum toxin therapy: clinical overview",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — النظرة السريرية لحقن البوتوكس",
        ),
      ],
    },
    related: {
      eyebrow: t("Actes complémentaires", "روابط ذات صلة"),
      title: t("Autres soins esthétiques et médicaux", "إجراءات وعلاجات مرتبطة"),
      items: [
        {
          title: t("BOTOX® pour le muscle masséter", "البوتوكس لعضلة المضغ"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Indication ciblée sur l’hypertrophie des masséters et tensions de la mâchoire.",
            "استعمال موجه لتضخم عضلة الفك والضغط الفكي.",
          ),
          path: "specialites/dermatologie-esthetique-laser/botox-muscle-masseter",
        },
        {
          title: t("Agents de comblement (fillers)", "مواد التعبئة (الفيلر)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Restauration des volumes et atténuation des plis statiques du visage.",
            "استعادة الحجم وتخفيف الطيات الثابتة في الوجه.",
          ),
          path: "specialites/dermatologie-esthetique-laser/agents-comblement-fillers",
        },
        {
          title: t("Peelings chimiques médicaux", "التقشير الكيميائي الطبي"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Amélioration de la texture et de l’éclat de la surface cutanée.",
            "تحسين ملمس البشرة وإشراقتها السطحية.",
          ),
          path: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Consultation esthétique", "استشارة تجميلية طبية"),
      title: t(
        "Évaluer un traitement des rides au Centre Dr. Zanouni à Kénitra",
        "استشارة علاج التجاعيد في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Prenez rendez-vous pour une analyse de vos expressions et un conseil médical sur mesure.",
        "احجزوا موعداً لتقييم ملامح الوجه واختيار الإجراء الطبي الأنسب.",
      ),
    },
  },
  {
    slug: "botox-muscle-masseter",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "BOTOX® muscle masséter à Kénitra | Dr. Zanouni",
      "بوتوكس عضلة الفك في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations médicales sur les injections de toxine botulique dans le muscle masséter (serrement de mâchoire, hypertrophie) au Centre Dr. Zanouni à Kénitra.",
      "معلومات طبية حول حقن البوتوكس في عضلة المضغ لتخفيف شد الفك وتضخم العضلة في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "BOTOX® pour le muscle masséter",
      "البوتوكس لعضلة المضغ (الفك)",
    ),
    breadcrumbLabel: t("BOTOX® masséter", "بوتوكس عضلة الفك"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Tension excessive des mâchoires (bruxisme) ou élargissement musculaire du bas du visage : découvrez comment la relaxation ciblée du masséter est évaluée au cabinet à Kénitra.",
      "الشد المفرط على الفكين أو تضخم عضلة المضغ أسفل الوجه: تعرّفوا على كيفية تقييم هذا العلاج الطبي في عيادتنا بالقنيطرة.",
    ),
    heroImage: "/images/expertise-dermatologie-3d.webp",
    heroImageAlt: t(
      "Illustration médicale de la zone du muscle masséter et de l’angle mandibulaire",
      "رسم توضيحي لمنطقة عضلة المضغ وزاوية الفك السفلي",
    ),
    secondaryImage: "/images/illustration-peau-hero.webp",
    secondaryImageAlt: t(
      "Illustration de la prise en charge dermatologique précise des tissus faciaux",
      "رسم توضيحي للدقة الطبية في العناية بأنسجة الوجه",
    ),
    reassurancePoints: [
      t("Évaluation musculaire et dentaire", "تقييم تشريحي لوظيفة الفك"),
      t("Relâchement progressif sans chirurgie", "إرخاء تدريجي دون تدخل جراحي"),
      t("Disponibilité à confirmer au cabinet", "تأكيد الملاءمة والتوفر مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe anatomique", "آلية العمل"),
      title: t("Quel est le rôle du BOTOX® sur le muscle masséter ?", "كيف يؤثر البوتوكس على عضلة المضغ؟"),
      definition: t(
        "Le muscle masséter est l’un des principaux muscles élévateurs de la mâchoire. Lorsqu’il est hyperactif (serrement inconscient des dents ou bruxisme nocturne), il peut entraîner des douleurs ou tensions mandibulaires ainsi qu’un épaississement progressif de l’angle de la mâchoire (hypertrophie massétérine). L’injection ciblée de toxine botulique diminue modérément cette hyper-contraction tout en préservant la mastication normale.",
        "تُعد عضلة المضغ من أهم عضلات الفك المسؤولة عن إطباق الأسنان. وعند فرط نشاطها (الجز على الأسنان ليلاً أو نهاراً)، قد تسبب آلاماً وتوتراً في الفك مع بروز وتضخم في زاويته. يعمل البوتوكس على تهدئة هذا الشد الزائد مع الحفاظ على القدرة الطبيعية على المضغ.",
      ),
      keyPoints: [
        {
          title: t("Hypertrophie musculaire vs ossature", "تضخم العضلة مقارنة ببنية العظم"),
          description: t(
            "Le traitement agit exclusivement sur le volume et la force du muscle, et non sur la forme osseuse de la mandibule ni sur un relâchement cutané.",
            "يؤثر العلاج على حجم العضلة وقوتها فقط، ولا يغير شكل عظم الفك أو يعالج ترهل الجلد.",
          ),
        },
        {
          title: t("Approche complémentaire du bruxisme", "دور مكمل في حالات صرير الأسنان"),
          description: t(
            "Dans le bruxisme, une évaluation auprès du chirurgien-dentiste (gouttière occlusale) reste souvent complémentaire.",
            "في حالات صرير الأسنان، غالباً ما يتكامل العلاج مع متابعة طبيب الأسنان وواقي الأسنان الليلي.",
          ),
        },
        {
          title: t("Effet progressif", "تأثير تدريجي"),
          description: t(
            "La détente musculaire se ressent en une à deux semaines, tandis que l’affinage musculaire éventuel s’observe plus progressivement sur plusieurs semaines.",
            "يبدأ ارتخاء العضلة خلال أسبوع إلى أسبوعين، بينما يظهر التغير التدريجي في بروز العضلة على مدى عدة أسابيع.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications cliniques", "الاستطبابات"),
      title: t("Quand consulter pour le muscle masséter à Kénitra ?", "متى يُستشار الطبيب بشأن عضلة المضغ في القنيطرة؟"),
      intro: t(
        "Une palpation clinique de la mâchoire au repos et lors du serrement des dents permet de poser la bonne indication :",
        "يكشف فحص الفك أثناء الإطباق والاسترخاء مدى ملاءمة هذا العلاج:",
      ),
      signs: [
        t(
          "Hypertrophie nette des muscles masséters élargissant l’ovale inférieur du visage.",
          "تضخم واضح في عضلتي المضغ يمنح الفك السفلي عرضاً زائداً.",
        ),
        t(
          "Tensions musculaires, fatigue masticatoire ou serrement involontaire des mâchoires.",
          "شد عضلي متكرر أو إجهاد في الفك نتيجة الضغط اللاإرادي على الأسنان.",
        ),
        t(
          "Besoin de distinguer une cause musculaire d’un simple excès graisseux ou d’une hypertrophie parotidienne.",
          "الحاجة إلى التمييز الطبي بين تضخم العضلة وأسباب أخرى كالنسيج الدهني أو الغدة النكفية.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Déroulement du geste", "مراحل الجلسة"),
      title: t("Protocole d’injection et suites habituelles", "كيف تجري الجلسة وما هي التوقعات؟"),
      intro: t(
        "Une connaissance rigoureuse des repères anatomiques autour de la mâchoire et du sourire est indispensable.",
        "يتطلب هذا الإجراء معرفة دقيقة بحدود العضلة لتفادي التأثير على عضلات الابتسامة المجاورة.",
      ),
      axes: [
        {
          title: t("1. Palpation dynamique et marquage sécurisé", "1. الفحص بالجس وتحديد المنطقة الآمنة"),
          description: t(
            "Le médecin vous fait serrer les dents pour délimiter précisément le ventre du masséter et rester à distance des muscles risorius et de la glande parotide.",
            "يُطلب من المريض إطباق الأسنان لتحديد حدود العضلة بدقة والابتعاد عن عضلات الابتسامة.",
          ),
        },
        {
          title: t("2. Injections profondes ciblées", "2. حقن عميق مضبوط"),
          description: t(
            "Réalisation de quelques points d’injection bilatéraux en profondeur musculaire ; acte bref sans anesthésie nécessaire.",
            "حقن عدة نقاط متناظرة داخل العضلة في إجراء سريع لا يتطلب تخديراً غالباً.",
          ),
        },
        {
          title: t("3. Suites normales", "3. الأعراض المحتملة بعد الجلسة"),
          description: t(
            "Légère sensibilité locale ou petite fatigue passagère à la mastication d’aliments très durs pendant quelques jours.",
            "قد يشعر المريض بثقل أو تعب خفيف مؤقت عند مضغ الأطعمة الصلبة جداً لبضعة أيام.",
          ),
        },
        {
          title: t("4. Autres options sur le contour du visage", "4. التمييز عن علاجات تحديد الوجه الأخرى"),
          description: t(
            "Si la demande concerne plutôt un défaut de projection du menton ou un relâchement, d’autres approches comme les agents de comblement sont discutées.",
            "إذا كان الهدف إبراز الذقن أو تعويض الحجم، تُناقش خيارات أخرى مثل مواد التعبئة.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/agents-comblement-fillers",
          relatedLabel: t("Voir les agents de comblement", "الاطلاع على مواد التعبئة"),
        },
      ],
      medicalNote: t(
        "Un traitement répété trop fréquemment ou à doses excessives peut accentuer un relâchement cutané du bas du visage chez les patients ayant déjà une peau peu tonique : l’évaluation médicale prévaut.",
        "قد يؤدي تكرار الجلسات بإفراط أو بجرعات عالية لدى من يعانون أصلاً من ترهل الجلد إلى زيادة ارتخاء أسفل الوجه؛ لذا يحدد الطبيب الحاجة بدقة.",
      ),
    },
    precautions: {
      eyebrow: t("Précautions", "الاحتياطات"),
      title: t("Contre-indications et consignes après la séance", "الموانع والإرشادات بعد الحقن"),
      intro: t(
        "Les précautions sont proches de celles de toute injection de toxine botulique :",
        "تتشابه الاحتياطات الأساسية مع باقي استخدامات البوتوكس الطبية:",
      ),
      items: [
        {
          title: t("Contre-indications à signaler", "موانع الاستعمال"),
          description: t(
            "Grossesse, allaitement, troubles de la jonction neuromusculaire, infection dentaire ou cutanée locale en cours.",
            "الحمل والرضاعة، أمراض الوهن العضلي، أو وجود التهاب سني أو جلدي نشط في المنطقة.",
          ),
        },
        {
          title: t("Éviter de masser la mâchoire le premier jour", "تجنب تدليك الفك في اليوم الأول"),
          description: t(
            "Ne massez pas les joues ou l’angle mandibulaire dans les heures qui suivent afin d’éviter toute diffusion vers les muscles du sourire.",
            "تجنبوا فرك زاوية الفك خلال الساعات الأولى لتفادي انتقال المادة إلى عضلات الابتسامة.",
          ),
        },
        {
          title: t("Suivi médical et dentaire", "التنسيق الطبي عند وجود ألم فكي"),
          description: t(
            "En cas de douleur de l’articulation temporo-mandibulaire (ATM) ou de bruxisme sévère, un avis dentaire conjoint reste recommandé.",
            "في حال وجود ألم في مفصل الفك أو صرير أسنان شديد، يُنصح بالتنسيق مع طبيب الأسنان.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le BOTOX® du masséter", "أسئلتكم حول بوتوكس عضلة الفك"),
      items: [
        {
          question: t(
            "Vais-je avoir du mal à mâcher après l’injection ?",
            "هل سأواجه صعوبة في المضغ بعد الحقن؟",
          ),
          answer: t(
            "La mastication quotidienne reste normale car les autres muscles masticateurs compensent et la dose est adaptée. Une légère fatigabilité transitoire devant des aliments très fermes peut parfois survenir.",
            "تظل القدرة على المضغ طبيعية بفضل باقي عضلات الفك وضبط الجرعة، مع احتمال تعب خفيف مؤقت عند مضغ أطعمة صلبة جداً.",
          ),
        },
        {
          question: t(
            "Combien de temps dure l’effet ?",
            "كم يدوم مفعول الحقن في عضلة المضغ؟",
          ),
          answer: t(
            "L’effet est temporaire et dure généralement quelques mois (souvent 4 à 6 mois selon la puissance musculaire initiale), avant un retour progressif du tonus.",
            "التأثير مؤقت ويدوم عادة بضعة أشهر (نحو 4 إلى 6 أشهر في الغالب) بحسب قوة العضلة الأصلية.",
          ),
        },
        {
          question: t(
            "Peut-il corriger un double menton graisseux ?",
            "هل يعالج بوتوكس المضغ الذقن المزدوج الدهني؟",
          ),
          answer: t(
            "Non. Il agit uniquement sur le muscle masséter latéral et n’a aucun effet sur la graisse sous-mentonnière ni sur le relâchement du cou.",
            "لا، فهو يؤثر فقط على عضلة المضغ الجانبية ولا يزيل الدهون تحت الذقن أو ترهل الرقبة.",
          ),
        },
        {
          question: t(
            "Le sourire peut-il être modifié ?",
            "هل يمكن أن يتأثر شكل الابتسامة؟",
          ),
          answer: t(
            "C’est un effet indésirable rare lié à une diffusion vers un muscle voisin ; le repérage anatomique strict et le respect des consignes post-séance visent à prévenir ce risque.",
            "هذا احتمال نادر يحدث إذا انتشرت المادة إلى عضلة مجاورة؛ لذلك يلتزم الطبيب بالحدود التشريحية الدقيقة وتعليمات ما بعد الجلسة.",
          ),
        },
        {
          question: t(
            "Cet acte est-il proposé d’emblée ou sur bilan ?",
            "هل يُجرى الحقن مباشرة أم بعد فحص؟",
          ),
          answer: t(
            "Un examen préalable est indispensable pour confirmer qu’il s’agit bien d’une hypertrophie musculaire du masséter et vérifier la disponibilité du traitement.",
            "الفحص السريري المسبق ضروري للتأكد من تضخم العضلة وملاءمة الإجراء وتأكيد توفره في العيادة.",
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
          "American Academy of Dermatology (AAD) — Lower face botulinum toxin clinical considerations",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الاعتبارات السريرية لحقن أسفل الوجه",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Injections à visée esthétique et fonctionnelle",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الحقن التجميلي والوظيفي",
        ),
      ],
    },
    related: {
      eyebrow: t("Actes associés", "روابط ذات صلة"),
      title: t("Autres soins du visage", "إجراءات أخرى للوجه"),
      items: [
        {
          title: t("BOTOX® et relaxants des rides", "البوتوكس ومرخيات التجاعيد"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Prise en charge des rides d’expression du front et du contour des yeux.",
            "تخفيف تجاعيد الجبهة ومحيط العينين.",
          ),
          path: "specialites/dermatologie-esthetique-laser/botox-rides",
        },
        {
          title: t("Agents de comblement (fillers)", "مواد التعبئة (الفيلر)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Soutien des volumes du visage et harmonisation du profil.",
            "دعم حجم الوجه وتناسق الملامح.",
          ),
          path: "specialites/dermatologie-esthetique-laser/agents-comblement-fillers",
        },
        {
          title: t("Microneedling par radiofréquence", "الوخز بالإبر الدقيقة بالترددات الراديوية"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Remodelage dermique profond et fermeté cutanée.",
            "شد البشرة وتحفيز الكولاجين العميق.",
          ),
          path: "specialites/dermatologie-esthetique-laser/microneedling-radiofrequence",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Évaluation mâchoire & visage", "تقييم عضلة الفك"),
      title: t(
        "Consulter pour le muscle masséter au Centre Dr. Zanouni à Kénitra",
        "استشارة بوتوكس عضلة المضغ في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Faites examiner la tonicité de votre mâchoire pour vérifier si cette approche est indiquée dans votre cas.",
        "احجزوا موعداً لتقييم عضلة الفك ومعرفة الخيار الطبي الأنسب لكم.",
      ),
    },
  },
  {
    slug: "agents-comblement-fillers",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Agents de comblement (Fillers) à Kénitra | Dr. Zanouni",
      "حقن الفيلر ومواد التعبئة في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Injections d’acide hyaluronique et agents de comblement médical pour restaurer les volumes et harmoniser le visage au Centre Dr. Zanouni à Kénitra.",
      "حقن الفيلر وحمض الهيالورونيك لتعويض الحجم وتخفيف الطيات العميقة تحت إشراف طبي في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Agents de comblement (fillers)",
      "مواد التعبئة الطبية (الفيلر)",
    ),
    breadcrumbLabel: t("Fillers & comblement", "مواد التعبئة (الفيلر)"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Perte de volume des pommettes, sillons marqués ou cernes creux : les agents de comblement résorbables permettent un soutien anatomique naturel sous contrôle médical à Kénitra.",
      "فقدان الحجم في الوجنتين أو عمق الطيات أو تجويف تحت العين: تتيح مواد التعبئة الطبية القابلة للامتصاص دعماً طبيعياً ومتوازناً للملامح في القنيطرة.",
    ),
    heroImage: "/images/illustration-peau-hero.webp",
    heroImageAlt: t(
      "Illustration de la restauration des volumes dermiques et du soutien facial par comblement",
      "رسم توضيحي لاستعادة الحجم ودعم طبقات البشرة بمواد التعبئة الطبية",
    ),
    secondaryImage: "/images/expertise-dermatologie-3d.webp",
    secondaryImageAlt: t(
      "Illustration de la sécurité anatomique et vasculaire lors des injections de comblement",
      "رسم توضيحي للأمان التشريحي والأوعية الدموية أثناء حقن الفيلر",
    ),
    reassurancePoints: [
      t("Produits résorbables traçables", "مواد قابلة للامتصاص وموثوقة المصدر"),
      t("Respect de l’harmonie du visage", "الحفاظ على تناسق الملامح الطبيعي"),
      t("Sécurité vasculaire prioritaire", "أولوية قصوى للأمان التشريحي"),
    ],
    understand: {
      eyebrow: t("Principe du comblement", "مبدأ العلاج"),
      title: t("Comment fonctionnent les agents de comblement (fillers) ?", "كيف تعمل مواد التعبئة الطبية (الفيلر)؟"),
      definition: t(
        "Avec le temps, le visage perd progressivement du tissu graisseux profond, du collagène et du soutien osseux. Les agents de comblement — le plus souvent à base d’acide hyaluronique réticulé de viscosité variable — sont injectés à des profondeurs précises pour restaurer les volumes perdus, soutenir les tissus et atténuer les ombres ou sillons statiques, contrairement à la toxine botulique qui agit sur la contraction musculaire.",
        "مع التقدم في العمر يتناقص الدعم الدهني والجلدي في الوجه تدريجياً. وتُحقن مواد التعبئة — وأشهرها حمض الهيالورونيك المتشابك بدرجات كثافة مختلفة — في أعماق تشريحية محددة لاستعادة الحجم المفقود وتخفيف الظلال والطيات الثابتة.",
      ),
      keyPoints: [
        {
          title: t("Acide hyaluronique réticulé", "حمض الهيالورونيك"),
          description: t(
            "Molécule naturellement présente dans la peau, résorbable et réversible par enzyme spécifique (hyaluronidase) en cas de besoin médical.",
            "مادة متوافقة حيوياً وقابلة للامتصاص تدريجياً، وتتميز بإمكانية إذابتها عند الضرورة الطبية.",
          ),
        },
        {
          title: t("Inducteurs collagéniques distincts", "محفزات الكولاجين المختلفة"),
          description: t(
            "D’autres produits comme l’hydroxyapatite de calcium (Radiesse®) ou l’acide poly-L-lactique (Sculptra®) stimulent davantage la néocollagenèse avec des propriétés différentes.",
            "توجد مواد أخرى مثل Radiesse® أو Sculptra® تركز على تحفيز الكولاجين بخصائص ومؤشرات مختلفة.",
          ),
        },
        {
          title: t("Résultat immédiat mais évolutif", "نتيجة فورية تستقر خلال أسابيع"),
          description: t(
            "Le volume est visible immédiatement, mais l’aspect définitif s’apprécie après disparition du léger œdème initial (environ 10 à 15 jours).",
            "يظهر الامتلاء مباشرة لكن الشكل النهائي يستقر بعد زوال التورم الخفيف خلال نحو أسبوعين.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Dans quels cas envisager un comblement à Kénitra ?", "متى يُناقش الفيلر في القنيطرة؟"),
      intro: t(
        "Le médecin évalue l’ensemble du visage afin de traiter la cause structurale (souvent la perte de soutien) plutôt que de surcharger une ride isolée :",
        "يقيّم الطبيب توازن الوجه كاملاً لتعويض الدعم المفقود بدلاً من المبالغة في ملء خط واحد:",
      ),
      signs: [
        t(
          "Creusement des pommettes, de la vallée des larmes ou des tempes donnant un air fatigué.",
          "تراجع حجم الوجنتين أو منطقة تحت العين أو الصدغين مما يعطي مظهراً مرهقاً.",
        ),
        t(
          "Sillons nasogéniens ou plis d’amertume marqués au repos.",
          "عمق طيات الابتسامة أو خطوط زاوية الفم في حالة السكون.",
        ),
        t(
          "Hydratation et ourlet discret des lèvres ou rééquilibrage du menton et de l’ovale.",
          "ترطيب وتحديد لطيف للشفاه أو موازنة بروز الذقن وخط الفك.",
        ),
        t(
          "Certaines cicatrices atrophiques déprimées ciblées, si l’indication est validée.",
          "رفع بعض الندبات الغائرة المحدودة عند ملاءمتها طبياً.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole d’injection", "مراحل الجلسة"),
      title: t("Déroulement de la séance et sécurité médicale", "كيف تجري جلسة الفيلر وما هي ضوابط الأمان؟"),
      intro: t(
        "L’acte nécessite une parfaite maîtrise des plans anatomiques et vasculaires ainsi que des produits certifiés.",
        "يستلزم الحقن إلماماً تاماً بمسارات الأوعية الدموية واستخدام منتجات طبية مرخصة وموثوقة.",
      ),
      axes: [
        {
          title: t("1. Plan de traitement personnalisé", "1. التخطيط التشريحي المسبق"),
          description: t(
            "Choix de la densité du gel, du volume mesuré et du matériel (aiguille fine ou micro-canule à bout mousse selon la zone).",
            "اختيار كثافة الجل المناسبة لكل منطقة واستعمال إبرة دقيقة أو قنية طبية غير حادة بحسب الموضع.",
          ),
        },
        {
          title: t("2. Asepsie stricte et injection progressive", "2. التعقيم الصارم والحقن التدريجي"),
          description: t(
            "Désinfection cutanée soigneuse (sans maquillage) et injection lente ; la présence fréquente de lidocaïne dans le gel améliore le confort.",
            "تعقيم دقيق للبشرة بعد إزالة أي مكياج وحقن بطيء ومضبوط لتأمين راحة المريض.",
          ),
        },
        {
          title: t("3. Suites normales", "3. الأعراض الطبيعية بعد الجلسة"),
          description: t(
            "Rougeur modérée, discret œdème (surtout sur les lèvres pendant 48–72 h) ou petite ecchymose facilement maquillable dès le lendemain.",
            "احمرار خفيف أو تورم بسيط (خاصة في الشفاه ليومين أو ثلاثة) أو كدمة صغيرة تزول تدريجياً.",
          ),
        },
        {
          title: t("4. Alternatives biostimulatrices", "4. بدائل تحفيز الكولاجين"),
          description: t(
            "Lorsque l’objectif principal est le raffermissement global sans ajout de volume immédiat, d’autres injectables biostimulateurs existent.",
            "عند الرغبة في شد الأنسجة وتحفيز الكولاجين دون زيادة فورية في الحجم، توجد خيارات أخرى مثل Sculptra®.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/sculptra",
          relatedLabel: t("Découvrir Sculptra®", "التعرف على Sculptra®"),
        },
      ],
      medicalNote: t(
        "N’acceptez jamais d’injections de produits permanents (silicone liquide) ni d’actes pratiqués hors cadre médical autorisé : seules des substances résorbables traçables assurent la sécurité à long terme.",
        "يُحذر تماماً من حقن المواد الدائمة غير القابلة للامتصاص أو إجراء الحقن خارج العيادات الطبية المعتمدة.",
      ),
    },
    precautions: {
      eyebrow: t("Sécurité & suites", "الاحتياطات"),
      title: t("Contre-indications et précautions avant/après", "موانع الاستعمال وإرشادات ما قبل وبعد الحقن"),
      intro: t(
        "Un interrogatoire médical complet permet d’écarter les situations à risque avant toute injection :",
        "يساعد الفحص والمراجعة الطبية قبل الحقن على تفادي أي مضاعفات:",
      ),
      items: [
        {
          title: t("Contre-indications médicales", "الموانع الطبية"),
          description: t(
            "Grossesse, allaitement, infection active (herpès labial, acné pustuleuse sur la zone), maladie auto-immune active non stabilisée ou présence antérieure d’un produit permanent sur la même zone.",
            "الحمل والرضاعة، الهربس أو التهاب جلدي نشط في موضع الحقن، أمراض المناعة غير المستقرة، أو وجود فيلر دائم سابق في نفس المنطقة.",
          ),
        },
        {
          title: t("Préparation avant le rendez-vous", "التحضير قبل الموعد"),
          description: t(
            "Signalez vos allergies, antécédents d’herpès (prévention possible) et prises d’aspirine, AINS ou anticoagulants ; évitez soins dentaires majeurs juste avant ou après.",
            "أخبروا الطبيب بأي حساسية أو سوابق هربس متكرر أو أدوية مسيلة للدم، وتجنبوا علاج الأسنان الكبير قبل الجلسة أو بعدها مباشرة.",
          ),
        },
        {
          title: t("Consignes des 48 premières heures", "إرشادات أول 48 ساعة"),
          description: t(
            "Pas de maquillage pendant 12 à 24 h, évitez sport intense, hammam, sauna, exposition solaire directe et pressions fortes sur la zone injectée.",
            "تجنبوا المكياج لأول 12–24 ساعة، والرياضة الشاقة والحمام الساخن والضغط القوي على موضع الحقن.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur les agents de comblement", "أسئلتكم حول الفيلر ومواد التعبئة"),
      items: [
        {
          question: t(
            "Combien de temps dure l’acide hyaluronique ?",
            "كم تدوم نتائج حقن حمض الهيالورونيك؟",
          ),
          answer: t(
            "Selon la réticulation du produit, la zone (zone mobile comme les lèvres vs zone fixe comme les pommettes) et le métabolisme individuel, la résorption s’effectue habituellement entre 6 et 18 mois.",
            "تختلف المدة حسب كثافة المادة وحركة المنطقة المحقونة، وتستمر غالباً بين 6 و18 شهراً قبل الامتصاص التدريجي.",
          ),
        },
        {
          question: t(
            "Peut-on dissoudre un filler à l’acide hyaluronique si besoin ?",
            "هل يمكن إذابة الفيلر إذا دعت الحاجة؟",
          ),
          answer: t(
            "Oui, l’acide hyaluronique possède un antidote spécifique (la hyaluronidase) utilisable par le médecin en cas d’irrégularité, de sur-correction ou de complication vasculaire.",
            "نعم، يتميز حمض الهيالورونيك بإمكانية إذابته طبياً عند الحاجة باستخدام إنزيم خاص (هيالورونيداز).",
          ),
        },
        {
          question: t(
            "L’acide hyaluronique fait-il forcément un visage gonflé ?",
            "هل يؤدي الفيلر بالضرورة إلى انتفاخ غير طبيعي في الوجه؟",
          ),
          answer: t(
            "Non. Cet aspect résulte d’excès de volumes répétés ou mal placés. Une approche dermatologique conservatrice privilégie de petites quantités ciblées pour respecter les proportions naturelles.",
            "لا، فالمظهر المنتفخ ينتج عن المبالغة في الكميات أو سوء التوزيع؛ بينما يعتمد النهج الطبي المتوازن على كميات مدروسة تحفظ الملامح.",
          ),
        },
        {
          question: t(
            "Quels sont les signes qui doivent faire contacter le cabinet après une injection ?",
            "ما الأعراض التي تستوجب التواصل السريع مع الطبيب بعد الحقن؟",
          ),
          answer: t(
            "Bien que rares, une douleur vive et inhabituelle, un blanchiment ou aspect violacé marbré de la peau dans les heures suivant le geste imposent de contacter immédiatement le médecin.",
            "رغم ندرتها، فإن حدوث ألم شديد غير معتاد أو شحوب أو ازرقاق مفاجئ في الجلد يستوجب الاتصال الفوري بالطبيب.",
          ),
        },
        {
          question: t(
            "La peau reste-t-elle plus relâchée quand le produit se résorbe ?",
            "هل يترهل الجلد أكثر بعد ذوبان الفيلر؟",
          ),
          answer: t(
            "Non, pour des volumes raisonnables, la peau ne se détend pas davantage et retrouve progressivement son état initial au fil de la résorption.",
            "لا، عند حقن كميات معقولة لا يسبب الفيلر ترهلاً إضافياً، بل يعود الجلد تدريجياً إلى حالته السابقة.",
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
          "Société Française de Dermatologie (SFD) — Produits de comblement résorbables et sécurité",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — مواد التعبئة القابلة للامتصاص وضوابط الأمان",
        ),
        t(
          "American Academy of Dermatology (AAD) — Soft tissue fillers: clinical guidance",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الإرشادات السريرية لمواد التعبئة",
        ),
      ],
    },
    related: {
      eyebrow: t("Actes associés", "روابط ذات صلة"),
      title: t("Autres approches injectables et esthétiques", "علاجات حقنية وتجميلية مرتبطة"),
      items: [
        {
          title: t("BOTOX® et relaxants des rides", "البوتوكس ومرخيات التجاعيد"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Relaxation des rides dynamiques du front et du regard.",
            "تخفيف تجاعيد الحركة في الجبهة وحول العينين.",
          ),
          path: "specialites/dermatologie-esthetique-laser/botox-rides",
        },
        {
          title: t("Radiesse®", "راديس (Radiesse®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Comblement et biostimulation par hydroxyapatite de calcium.",
            "تعبئة وتحفيز للكولاجين بهيدروكسي أباتيت الكالسيوم.",
          ),
          path: "specialites/dermatologie-esthetique-laser/radiesse",
        },
        {
          title: t("Sculptra®", "سكولبترا (Sculptra®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Biostimulateur collagénique progressif à l’acide poly-L-lactique.",
            "محفز تدريجي للكولاجين بحمض بولي-إل-لاكتيك.",
          ),
          path: "specialites/dermatologie-esthetique-laser/sculptra",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Consultation esthétique", "استشارة تجميلية"),
      title: t(
        "Évaluer un traitement de comblement au Centre Dr. Zanouni à Kénitra",
        "استشارة الفيلر ومواد التعبئة في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Discutez de vos attentes avec le dermatologue pour un plan mesuré, sûr et fidèle à vos traits.",
        "ناقشوا توقعاتكم مع الطبيب للحصول على خطة متزنة تحترم ملامحكم الطبيعية.",
      ),
    },
  },
  {
    slug: "radiesse",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Radiesse® à Kénitra | Dr. Zanouni — Dermatologue",
      "حقن راديس Radiesse® في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations médicales sur Radiesse® (hydroxyapatite de calcium) : soutien structurel et stimulation du collagène. Disponibilité à confirmer à Kénitra.",
      "معلومات طبية حول حقن راديس (هيدروكسي أباتيت الكالسيوم) للدعم البنيوي وتحفيز الكولاجين. تأكيد التوفر في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Radiesse® (hydroxyapatite de calcium)",
      "راديس Radiesse® (هيدروكسي أباتيت الكالسيوم)",
    ),
    breadcrumbLabel: t("Radiesse®", "راديس Radiesse®"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Injectable biostimulateur associant soutien immédiat et stimulation progressive du collagène. Son indication et sa disponibilité au cabinet à Kénitra sont confirmées en consultation.",
      "مادة حقن طبية تجمع بين الدعم الفوري وتحفيز الكولاجين تدريجياً؛ يتم تأكيد ملاءمتها وتوفرها في عيادتنا بالقنيطرة أثناء الفحص السريري.",
    ),
    heroImage: "/images/expertise-dermatologie-3d.webp",
    heroImageAlt: t(
      "Illustration médicale d’un injectable biostimulateur dermique à base de microsphères de calcium",
      "رسم توضيحي لمحفز كولاجين جلدي يعتمد على هيدروكسي أباتيت الكالسيوم",
    ),
    secondaryImage: "/images/illustration-peau-hero.webp",
    secondaryImageAlt: t(
      "Illustration du maillage collagénique dermique et du soutien de l’ovale du visage",
      "رسم توضيحي لشبكة الكولاجين الجلدية ودعم مرونة البشرة",
    ),
    reassurancePoints: [
      t("Double action : soutien + collagène", "دعم فوري وتحفيز تدريجي للكولاجين"),
      t("Zones ciblées (hors lèvres et cernes)", "مناطق محددة خارج الشفاه ومحيط العين"),
      t("Disponibilité à confirmer au cabinet", "تأكيد التوفر والملاءمة مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Biostimulation & structure", "آلية العمل"),
      title: t("Comment agit Radiesse® et en quoi diffère-t-il de l’acide hyaluronique ?", "كيف يعمل Radiesse® وما فرقه عن حمض الهيالورونيك؟"),
      definition: t(
        "Radiesse® est composé de microsphères synthétiques d’hydroxyapatite de calcium (CaHA) en suspension dans un gel porteur aqueux résorbable. Le gel procure un soutien immédiat qui se résorbe en quelques semaines, tandis que les microsphères agissent comme une matrice stimulant les fibroblastes à produire du nouveau collagène avant d’être progressivement métabolisées par l’organisme.",
        "يتكون مستحضر Radiesse® من كريات مجهرية من هيدروكسي أباتيت الكالسيوم معلقة في جل حامل قابل للامتصاص. يمنح الجل دعماً أولياً، بينما تحفز الكريات المجهرية الخلايا الليفية على إنتاج كولاجين جديد قبل أن يمتصها الجسم تدريجياً.",
      ),
      keyPoints: [
        {
          title: t("Zones adaptées", "المناطق الملائمة"),
          description: t(
            "Utilisé principalement sur l’ovale du visage (ligne mandibulaire), les pommettes, le menton ou parfois en version hyper-diluée pour la tonicité cutanée (cou, joues, dos des mains).",
            "يُستخدم غالباً لتحديد خط الفك والوجنتين أو بتركيز مخفف لتحسين تماسك الجلد في الخدين أو العنق أو ظهر اليدين.",
          ),
        },
        {
          title: t("Zones formellement exclues", "مناطق يُمنع حقنه فيها"),
          description: t(
            "À la différence de certains acides hyaluroniques souples, Radiesse® ne doit jamais être injecté dans les lèvres, les cernes ni la glabelle.",
            "بخلاف حمض الهيالورونيك الخفيف، يُمنع حقن Radiesse® في الشفاه أو تحت العينين أو بين الحاجبين.",
          ),
        },
        {
          title: t("Non réversible par hyaluronidase", "لا يذوب بإنزيم الهيالورونيداز"),
          description: t(
            "N’étant pas un acide hyaluronique, il ne peut pas être dissous par hyaluronidase ; d’où l’importance d’une indication stricte et d’une technique experte.",
            "لأنه ليس حمض هيالورونيك، لا يمكن إزالته بالإنزيم المذيب؛ مما يتطلب تقييماً دقيقاً وخبرة طبية عالية.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Quand discuter de Radiesse® au cabinet à Kénitra ?", "متى يُناقش خيار Radiesse® في القنيطرة؟"),
      intro: t(
        "Le dermatologue choisit entre acide hyaluronique, Radiesse® ou Sculptra® selon l’épaisseur de votre peau et votre besoin de structure :",
        "يختار طبيب الجلد الأنسب بين مواد التعبئة ومحفزات الكولاجين وفق سماكة الجلد واحتياجه:",
      ),
      signs: [
        t(
          "Perte de définition de la ligne mandibulaire (ovale) nécessitant un soutien structurel ferme.",
          "تراجع تحديد خط الفك السفلي والحاجة إلى دعم بنيوي متماسك.",
        ),
        t(
          "Relâchement cutané modéré des joues ou du bas du visage relevant d’une biostimulation dermique.",
          "ارتخاء متوسط في الخدين أو أسفل الوجه يستفيد من تحفيز الكولاجين.",
        ),
        t(
          "Vieillissement du dos des mains avec visibilité accrue des veines et tendons.",
          "ترقق جلد ظهر اليدين وبروز الأوردة والأوتار.",
        ),
        t(
          "Souhait de vérifier si ce produit est disponible et adapté par rapport à un acide hyaluronique classique.",
          "الرغبة في معرفة مدى توفره وملاءمته مقارنة بحمض الهيالورونيك التقليدي.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل الجلسة"),
      title: t("Déroulement de l’acte et suites attendues", "كيف تجري الجلسة وماذا يُتوقع بعدها؟"),
      intro: t(
        "Le geste est réalisé en cabinet médical dans des conditions d’asepsie chirurgicale.",
        "يُجرى الحقن داخل العيادة وفق شروط تعقيم صارمة وبالعمق التشريحي الصحيح.",
      ),
      axes: [
        {
          title: t("1. Bilan anatomique et choix du plan", "1. التقييم التشريحي وتحديد العمق"),
          description: t(
            "Vérification des antécédents médicaux et détermination de la technique (souvent à la micro-canule dans le plan sous-dermique ou sus-périosté).",
            "مراجعة الحالة الصحية واختيار العمق المناسب باستخدام القنية الطبية أو الإبرة الدقيقة.",
          ),
        },
        {
          title: t("2. Injection progressive et modelage", "2. الحقن المتدرج"),
          description: t(
            "Dépôt régulier du produit sans sur-correction, suivi si nécessaire d’un modelage doux par le médecin.",
            "توزيع متوازن للمادة دون إفراط مع تسوية لطيفة من طرف الطبيب.",
          ),
        },
        {
          title: t("3. Suites normales et délai collagénique", "3. التعافي واستجابة الكولاجين"),
          description: t(
            "Un œdème modéré ou une sensibilité passagère dure 2 à 5 jours ; l’amélioration de la fermeté par néocollagenèse s’installe sur 2 à 3 mois.",
            "قد يستمر تورم خفيف أو تحسس موضعي من يومين إلى خمسة أيام، بينما يتطور تحفيز الكولاجين خلال شهرين إلى ثلاثة أشهر.",
          ),
        },
        {
          title: t("4. Comparaison avec l’acide hyaluronique", "4. المقارنة مع الفيلر القابل للإذابة"),
          description: t(
            "Pour les zones fines ou pour les patients souhaitant un produit réversible par enzyme, les fillers à l’acide hyaluronique restent privilégiés.",
            "في المناطق الرقيقة أو عند تفضيل مادة قابلة للإذابة، يظل حمض الهيالورونيك الخيار الأول.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/agents-comblement-fillers",
          relatedLabel: t("Comparer avec les agents de comblement", "مقارنة مع حمض الهيالورونيك"),
        },
      ],
      medicalNote: t(
        "L’hydroxyapatite de calcium étant radio-opaque, signalez toujours avoir reçu ce type d’injection si vous devez passer une radiographie ou un scanner du visage ou des mains.",
        "قد تظهر مادة Radiesse® في صور الأشعة أو السكانير؛ لذا يُنصح دائماً بإخبار طبيب الأشعة في حال إجراء فحوصات لاحقة.",
      ),
    },
    precautions: {
      eyebrow: t("Sécurité clinique", "الاحتياطات"),
      title: t("Contre-indications et précautions", "موانع الاستعمال وإرشادات ما بعد الجلسة"),
      intro: t(
        "Comme tout injectable biodégradable, Radiesse® obéit à des critères stricts de sélection :",
        "يتطلب الحقن الالتزام بالمعايير الطبية التالية:",
      ),
      items: [
        {
          title: t("Contre-indications principales", "الموانع الطبية"),
          description: t(
            "Grossesse, allaitement, allergies sévères, infection cutanée active, troubles de la coagulation, maladies auto-immunes évolutives ou présence de produits permanents.",
            "الحمل والرضاعة، الحساسية الشديدة، العدوى الجلدية النشطة، اضطرابات التخثر، أو وجود مواد دائمة سابقة.",
          ),
        },
        {
          title: t("Consignes après la séance", "إرشادات أول 48 ساعة"),
          description: t(
            "Évitez sport intense, sauna, hammam, exposition solaire forte et manipulation appuyée de la zone pendant 48 heures.",
            "تجنبوا الرياضة العنيفة والحمام الساخن والشمس المباشرة والضغط على موضع الحقن لمدة 48 ساعة.",
          ),
        },
        {
          title: t("Surveillance de tout nodule persistant", "متابعة أي تكتل غير معتاد"),
          description: t(
            "En cas de petite irrégularité palpable ou de rougeur inhabituelle tardive, consultez le cabinet pour évaluation médicale.",
            "عند ملاحظة أي تكتل مستمر أو احمرار متأخر غير معتاد، راجعوا الطبيب للفحص.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur Radiesse®", "أسئلتكم حول حقن Radiesse®"),
      items: [
        {
          question: t(
            "Radiesse® est-il un produit permanent ?",
            "هل يُعد مستحضر Radiesse® مادة دائمة؟",
          ),
          answer: t(
            "Non, il est entièrement biodégradable et se résorbe progressivement sur environ 12 à 18 mois selon les individus et la dilution utilisée.",
            "لا، هو مستحضر قابل للتحلل والامتصاص الحيوي تدريجياً خلال نحو 12 إلى 18 شهراً في المتوسط.",
          ),
        },
        {
          question: t(
            "Peut-on faire les lèvres ou les cernes avec Radiesse® ?",
            "هل يمكن حقن Radiesse® في الشفاه أو تحت العينين؟",
          ),
          answer: t(
            "Non, ces zones sont formellement déconseillées en raison du risque élevé de nodules visibles dans une peau très fine.",
            "لا، يُمنع استخدامه في الشفاه ومحيط العينين نظراً لرقة الجلد في هذه المناطق.",
          ),
        },
        {
          question: t(
            "En quoi est-il différent de Sculptra® ?",
            "ما الفرق بين Radiesse® و Sculptra®؟",
          ),
          answer: t(
            "Radiesse® (hydroxyapatite de calcium) apporte un effet de soutien immédiat en plus de la biostimulation, tandis que Sculptra® (acide poly-L-lactique) agit de façon exclusivement progressive sur plusieurs semaines sans effet volumateur immédiat durable.",
            "يمنح Radiesse® دعماً فورياً إلى جانب تحفيز الكولاجين، بينما يعمل Sculptra® بشكل تدريجي بحت على مدى أسابيع دون أثر فوري دائم للحجم.",
          ),
        },
        {
          question: t(
            "Combien de séances faut-il prévoir ?",
            "كم عدد الجلسات المطلوبة عادة؟",
          ),
          answer: t(
            "Souvent une séance initiale suffit, parfois complétée par une retouche ou une deuxième séance selon l’indication (notamment en protocole hyper-dilué).",
            "غالباً ما تكفي جلسة أولى مع إمكانية جلسة تكميلية بحسب الحالة أو البروتوكول المخفف.",
          ),
        },
        {
          question: t(
            "Le traitement est-il disponible au cabinet ?",
            "هل يتوفر هذا الحقن حالياً في العيادة؟",
          ),
          answer: t(
            "La disponibilité exacte de chaque injectable est à confirmer auprès du cabinet lors de votre prise de rendez-vous ou de votre consultation à Kénitra.",
            "يُرجى تأكيد توفر المستحضر وملاءمته لحالتكم عند حجز الموعد أو أثناء الاستشارة.",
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
          "American Academy of Dermatology (AAD) — Calcium hydroxylapatite fillers: indications and safety",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — دواعي وأمان حقن هيدروكسي أباتيت الكالسيوم",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Produits injectables biostimulateurs",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — المحفزات الحيوية القابلة للحقن",
        ),
      ],
    },
    related: {
      eyebrow: t("Comparaison clinique", "روابط ذات صلة"),
      title: t("Autres options injectables et fermeté", "بدائل وإجراءات مرتبطة"),
      items: [
        {
          title: t("Agents de comblement (fillers)", "مواد التعبئة (الفيلر)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Acide hyaluronique polyvalent et réversible pour le visage et les lèvres.",
            "حمض الهيالورونيك متعدد الاستخدامات والقابل للإذابة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/agents-comblement-fillers",
        },
        {
          title: t("Sculptra®", "سكولبترا (Sculptra®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Stimulation collagénique progressive à l’acide poly-L-lactique.",
            "تحفيز تدريجي للكولاجين بحمض بولي-إل-لاكتيك.",
          ),
          path: "specialites/dermatologie-esthetique-laser/sculptra",
        },
        {
          title: t("Microneedling par radiofréquence", "الوخز بالإبر الدقيقة بالترددات الراديوية"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Option non injectable par énergie thermique pour la fermeté dermique.",
            "خيار غير حقني لتحسين تماسك البشرة عبر الترددات الراديوية.",
          ),
          path: "specialites/dermatologie-esthetique-laser/microneedling-radiofrequence",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Avis médical spécialisé", "استشارة طبية متخصصة"),
      title: t(
        "Vérifier l’indication de Radiesse® au Centre Dr. Zanouni à Kénitra",
        "استشارة Radiesse® في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Faites évaluer la qualité de votre peau et confirmez avec le médecin le choix injectable le plus adapté.",
        "احصلوا على تقييم سريري لتحديد المستحضر الأنسب والأكثر أماناً لبشرتكم.",
      ),
    },
  },
  {
    slug: "sculptra",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Sculptra® à Kénitra | Dr. Zanouni — Dermatologue",
      "حقن سكولبترا Sculptra® في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations médicales sur Sculptra® (acide poly-L-lactique) pour stimuler progressivement le collagène. Disponibilité à confirmer au Centre Dr. Zanouni à Kénitra.",
      "معلومات طبية حول حقن سكولبترا (حمض بولي-إل-لاكتيك) لتحفيز الكولاجين الطبيعي تدريجياً. تأكيد التوفر في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Sculptra® (acide poly-L-lactique)",
      "سكولبترا Sculptra® (محفز الكولاجين)",
    ),
    breadcrumbLabel: t("Sculptra®", "سكولبترا Sculptra®"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Biostimulateur collagénique progressif visant à redensifier la peau en profondeur sans effet volumateur figé. L’indication et la disponibilité au cabinet à Kénitra sont vérifiées en consultation.",
      "محفز تدريجي لإنتاج الكولاجين الطبيعي لتقوية تماسك البشرة بعمق دون تغيير مفاجئ في الملامح؛ ويُؤكد توفره وملاءمته في عيادتنا بالقنيطرة.",
    ),
    heroImage: "/images/illustration-peau-hero.webp",
    heroImageAlt: t(
      "Illustration médicale de la néocollagenèse progressive dans le derme après biostimulation",
      "رسم توضيحي لتحفيز إنتاج الكولاجين الطبيعي تدريجياً في الأدمة",
    ),
    secondaryImage: "/images/expertise-dermatologie-3d.webp",
    secondaryImageAlt: t(
      "Illustration de la préparation médicale et du protocole progressif par séances",
      "رسم توضيحي للتخطيط الطبي والتقييم الدقيق لجلسات تحفيز الكولاجين",
    ),
    reassurancePoints: [
      t("Résultat progressif sur 2 à 3 mois", "نتائج تدريجية تتطور خلال شهرين إلى ثلاثة"),
      t("Sans volume artificiel immédiat", "دون امتلاء مفاجئ أو مصطنع"),
      t("Disponibilité à confirmer au cabinet", "تأكيد التوفر والملاءمة مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Biostimulation dermique", "آلية العمل"),
      title: t("Comment fonctionne Sculptra® sur le collagène ?", "كيف يعمل Sculptra® على تحفيز الكولاجين؟"),
      definition: t(
        "Sculptra® est une suspension injectable d’acide poly-L-lactique (PLLA), un polymère biocompatible et entièrement résorbable utilisé depuis longtemps en médecine. Contrairement à un filler qui comble mécaniquement une ride le jour même, les microparticules de PLLA déclenchent une réponse biologique progressive des fibroblastes qui synthétisent de nouvelles fibres de collagène (de type I et III) au fil des semaines.",
        "يحتوي مستحضر Sculptra® على حمض بولي-إل-لاكتيك المتوافق حيوياً والقابل للامتصاص الكامل. وبخلاف الفيلر الذي يملأ الفراغ في نفس اليوم، تحفز جزيئات هذه المادة الخلايا الليفية تدريجياً لتصنيع ألياف كولاجين جديدة تعزز سماكة الجلد ومرونته على مدى أسابيع.",
      ),
      keyPoints: [
        {
          title: t("Effet différé et naturel", "تأثير متدرج وطبيعي"),
          description: t(
            "Le léger gonflement dû à l’eau de reconstitution disparaît en 24 à 48 heures ; l’amélioration réelle de la densité dermique s’installe graduellement.",
            "يزول الامتلاء المائي الأولي خلال يومين، بينما يظهر تحسن تماسك البشرة تدريجياً مع تشكل الكولاجين الجديد.",
          ),
        },
        {
          title: t("Zones d’indication", "المناطق المناسبة"),
          description: t(
            "Tempes, joues creusées, relâchement global du tiers moyen et inférieur du visage (hors lèvres, front et contour immédiat des yeux).",
            "الصدغان، الخدان المجوفان، والارتخاء العام في منتصف وأسفل الوجه، مع استبعاد الشفاه والجبهة ومحيط العين.",
          ),
        },
        {
          title: t("Protocole en plusieurs séances", "بروتوكول من عدة جلسات"),
          description: t(
            "Habituellement administré en 2 à 3 séances espacées d’environ 4 à 6 semaines pour bâtir la réponse collagénique de manière homogène.",
            "يُعطى عادة على مدى جلستين إلى ثلاث جلسات متباعدة كل 4 إلى 6 أسابيع لبناء الكولاجين بشكل متجانس.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Dans quels cas envisager Sculptra® à Kénitra ?", "متى يُناقش خيار Sculptra® في القنيطرة؟"),
      intro: t(
        "Ce traitement convient davantage aux patients recherchant une amélioration progressive de la qualité et de la fermeté dermique qu’une correction ponctuelle immédiate :",
        "يناسب هذا الخيار من يبحثون عن تحسن تدريجي في جودة الجلد وتماسكه أكثر من الحاجة إلى تعبئة فورية محدودة:",
      ),
      signs: [
        t(
          "Relâchement diffus et perte de densité cutanée des joues ou de l’ovale.",
          "فقدان عام لتماسك البشرة وكثافتها في الخدين أو محيط الوجه.",
        ),
        t(
          "Visage aminci après perte de poids ou vieillissement global sans désir de « volume » immédiat.",
          "نحافة الوجه أو تجوف الخدين مع الرغبة في تحسن طبيعي وتدريجي.",
        ),
        t(
          "Recherche d’une durée d’action prolongée nécessitant peu de retouches une fois le cycle initial achevé.",
          "البحث عن دعم طويل الأمد للكولاجين بعد استكمال الجلسات الأولى.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole & suites", "مراحل الجلسة"),
      title: t("Déroulement d’une séance et suivi post-traitement", "كيف تجري الجلسة وما هي التعليمات بعدها؟"),
      intro: t(
        "La préparation rigoureuse du produit et les massages post-séance font partie intégrante de la sécurité du protocole.",
        "يعتمد نجاح وأمان هذا الإجراء على التحضير الصحيح للمادة والالتزام بالتدليك الموصوف بعد الجلسة.",
      ),
      axes: [
        {
          title: t("1. Préparation préalable et repérage", "1. تحضير المستحضر والفحص"),
          description: t(
            "Le produit est reconstitué stérilement selon le protocole médical avant l’injection, et le dermatologue définit les zones d’appui dermique.",
            "يُحضر المستحضر طبياً بشكل معقم قبل الموعد وتُحدد مناطق الحقن بدقة.",
          ),
        },
        {
          title: t("2. Injection sous-dermique homogène", "2. حقن متجانس تحت الأدمة"),
          description: t(
            "Répartie de manière uniforme par micro-canule ou aiguille pour éviter toute accumulation localisée.",
            "توزيع متساوٍ في الطبقة المستهدفة لتفادي أي تجمع موضعي للمادة.",
          ),
        },
        {
          title: t("3. Règle des massages post-séance (5-5-5)", "3. تدليك ما بعد الجلسة (قاعدة 5-5-5)"),
          description: t(
            "Le médecin explique un massage doux des zones traitées (classiquement 5 minutes, 5 fois par jour pendant 5 jours) afin de disperser uniformément les microparticules et prévenir les petits nodules.",
            "يشرح الطبيب طريقة تدليك لطيفة للمنطقة (عادة 5 دقائق، 5 مرات يومياً لمدة 5 أيام) لتوزيع الجزيئات ومنع التكتلات الصغيرة.",
          ),
        },
        {
          title: t("4. Alternative immédiate : fillers classiques", "4. الخيار الفوري: مواد التعبئة التقليدية"),
          description: t(
            "Si vous souhaitez un résultat immédiat ou traiter les lèvres ou les cernes, les fillers à l’acide hyaluronique sont indiqués.",
            "إذا كنتم تبحثون عن نتيجة فورية أو علاج الشفاه ومحيط العينين، فحمض الهيالورونيك هو الخيار الملائم.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/agents-comblement-fillers",
          relatedLabel: t("Voir les agents de comblement", "الاطلاع على مواد التعبئة"),
        },
      ],
      medicalNote: t(
        "Sculptra® est un biostimulateur qui n’est pas réversible par hyaluronidase ; une indication adaptée et la stricte observance des massages prescrits sont essentielles.",
        "لا يذوب مستحضر Sculptra® بإنزيم الهيالورونيداز؛ لذا يُعد التقييم الطبي الدقيق والالتزام بالتدليك بعد الجلسة شرطين أساسيين.",
      ),
    },
    precautions: {
      eyebrow: t("Sécurité médicale", "الاحتياطات"),
      title: t("Contre-indications et précautions", "موانع الاستعمال وإرشادات السلامة"),
      intro: t(
        "Un bilan des antécédents immunitaires et cicatriciels est réalisé avant de valider l’acte :",
        "يتحقق الطبيب من خلو المريض من الموانع المناعية أو الالتهابية قبل الحقن:",
      ),
      items: [
        {
          title: t("Contre-indications médicales", "الموانع الطبية"),
          description: t(
            "Grossesse, allaitement, maladies auto-immunes actives, infection cutanée en cours, ou tendance aux cicatrices chéloïdes et hypertrophiques.",
            "الحمل والرضاعة، أمراض المناعة الذاتية النشطة، الالتهابات الجلدية، أو القابلية لتكون الندبات الضخامية (الجدرة).",
          ),
        },
        {
          title: t("Respecter les massages recommandés", "الالتزام بالتدليك الموصوف"),
          description: t(
            "L’absence de massage dans les premiers jours augmente le risque d’apparition tardive de petites papules sous-cutanées.",
            "إهمال التدليك اللطيف في الأيام الخمسة الأولى قد يزيد احتمال ظهور حبيبات صغيرة تحت الجلد.",
          ),
        },
        {
          title: t("Protection solaire et suivi", "الحماية من الشمس والمتابعة"),
          description: t(
            "Évitez sauna, hammam et exposition solaire intense durant 48 heures et protégez la peau avec un SPF 50+.",
            "تجنبوا الساونا والحمام الساخن والشمس القوية لمدة 48 ساعة مع استعمال واقي شمس SPF 50+.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur Sculptra®", "أسئلتكم حول حقن Sculptra®"),
      items: [
        {
          question: t(
            "Pourquoi ne voit-on pas le résultat définitif tout de suite ?",
            "لماذا لا تظهر النتيجة النهائية فور الخروج من الجلسة؟",
          ),
          answer: t(
            "Parce que Sculptra® ne fonctionne pas comme un gel de comblement passif : il demande à vos propres cellules de fabriquer du nouveau collagène, un processus biologique qui prend plusieurs semaines.",
            "لأنه لا يملأ الجلد بشكل ميكانيكي مؤقت، بل يحفز خلاياكم على إنتاج كولاجين طبيعي جديد، وهي عملية تستغرق عدة أسابيع.",
          ),
        },
        {
          question: t(
            "Peut-on injecter Sculptra® dans les lèvres ou sous les yeux ?",
            "هل يمكن حقن Sculptra® في الشفاه أو الهالات تحت العين؟",
          ),
          answer: t(
            "Non. Les zones très mobiles ou à peau très fine comme les lèvres, les paupières et le front sont contre-indiquées pour ce produit.",
            "لا، يُمنع حقنه في الشفاه والجفون والجبهة نظراً لطبيعة الجلد والحركة العضلية فيها.",
          ),
        },
        {
          question: t(
            "Combien de temps dure la stimulation collagénique ?",
            "كم تستمر نتائج تحفيز الكولاجين؟",
          ),
          answer: t(
            "Après un protocole complet de 2 à 3 séances, les effets sur la fermeté dermique persistent souvent jusqu’à 18 à 24 mois, selon l’âge, l’hygiène de vie et le vieillissement naturel.",
            "بعد إتمام البروتوكول الكامل، يستمر تحسن تماسك البشرة غالباً لمدة تتراوح بين 18 و24 شهراً بحسب العمر ونمط الحياة.",
          ),
        },
        {
          question: t(
            "Les massages post-séance sont-ils vraiment obligatoires ?",
            "هل التدليك بعد الجلسة ضروري فعلاً؟",
          ),
          answer: t(
            "Oui, ils font partie intégrante des recommandations cliniques pour assurer une répartition homogène et limiter le risque de petits nodules palpables.",
            "نعم، يُعد التدليك الموصوف جزءاً أساسياً من البروتوكول لضمان توزع متجانس وتقليل احتمال التكتلات.",
          ),
        },
        {
          question: t(
            "Ce soin est-il disponible au cabinet à Kénitra ?",
            "هل يتوفر هذا الإجراء في العيادة بالقنيطرة؟",
          ),
          answer: t(
            "La disponibilité de Sculptra® et son indication par rapport à d’autres options (comme Radiesse® ou le microneedling RF) sont à confirmer lors de votre consultation.",
            "يُرجى تأكيد توفر مستحضر Sculptra® وملاءمته لحالتكم مقارنة بالبدائل الأخرى أثناء الاستشارة الطبية.",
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
          "American Academy of Dermatology (AAD) — Poly-L-lactic acid biostimulatory fillers",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — محفزات الكولاجين بحمض بولي-إل-لاكتيك",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Prise en charge du vieillissement cutané",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — تدبير علامات شيخوخة الجلد",
        ),
      ],
    },
    related: {
      eyebrow: t("Actes associés", "روابط ذات صلة"),
      title: t("Autres soins de fermeté et volumes", "علاجات أخرى للتماسك والحجم"),
      items: [
        {
          title: t("Radiesse®", "راديس (Radiesse®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Biostimulation avec effet de soutien structurel immédiat.",
            "تحفيز الكولاجين مع دعم فوري لخطوط الوجه.",
          ),
          path: "specialites/dermatologie-esthetique-laser/radiesse",
        },
        {
          title: t("Agents de comblement (fillers)", "مواد التعبئة (الفيلر)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Acide hyaluronique pour les lèvres, cernes ou corrections immédiates.",
            "حمض الهيالورونيك للشفاه ومحيط العين أو التعبئة الفورية.",
          ),
          path: "specialites/dermatologie-esthetique-laser/agents-comblement-fillers",
        },
        {
          title: t("Microneedling par radiofréquence", "الوخز بالإبر الدقيقة بالترددات الراديوية"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Remodelage thermique du collagène dermique sans produit injecté.",
            "تحفيز الكولاجين بالترددات الراديوية دون حقن مواد.",
          ),
          path: "specialites/dermatologie-esthetique-laser/microneedling-radiofrequence",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan de fermeté", "تقييم تماسك البشرة"),
      title: t(
        "Discuter de Sculptra® au Centre de Dermatologie Dr. Zanouni à Kénitra",
        "استشارة Sculptra® في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Consultez le dermatologue pour évaluer la densité de votre peau et confirmer les options disponibles.",
        "استشيروا الطبيب لتقييم مرونة البشرة وتأكيد الخيارات العلاجية المتاحة.",
      ),
    },
  },
];
