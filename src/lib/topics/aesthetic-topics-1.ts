import type { LocalizedText } from "@/lib/specialty-pillars";
import type { SpecialtyTopic } from "@/lib/specialty-topics";

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });

export const aestheticTopicsPart1: SpecialtyTopic[] = [
  {
    slug: "peelings-chimiques",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Peelings chimiques médicaux à Kénitra | Dr. Zanouni",
      "التقشير الكيميائي الطبي في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Peelings dermatologiques superficiels et moyens (taches brunes, acné, éclat du teint) encadrés pour peaux mates au Centre Dr. Zanouni à Kénitra.",
      "التقشير الكيميائي الطبي السطحي والمتوسط لعلاج التصبغات وآثار حب الشباب ونضارة البشرة في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Peelings chimiques médicaux",
      "التقشير الكيميائي الطبي",
    ),
    breadcrumbLabel: t("Peelings chimiques", "التقشير الكيميائي"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Taches pigmentaires, teint terne, pores dilatés ou marques post-acné : un peeling médical adapté à votre phototype permet de renouveler l’épiderme en sécurité à Kénitra.",
      "التصبغات، بهتان البشرة، المسام الواسعة أو آثار حب الشباب: يتيح التقشير الطبي المضبوط حسب لون بشرتكم تجديداً آمناً لسطح الجلد في القنيطرة.",
    ),
    heroImage: "/images/illustration-peau-hero.webp",
    heroImageAlt: t(
      "Illustration du renouvellement cellulaire cutané obtenu par un peeling médical encadré",
      "رسم توضيحي لتجدد الخلايا السطحية للبشرة بعد التقشير الكيميائي الطبي",
    ),
    secondaryImage: "/images/conseil-soleil.webp",
    secondaryImageAlt: t(
      "Illustration sur la photoprotection SPF 50+ indispensable après un peeling chimique",
      "صورة توضيحية لأهمية الواقي الشمسي SPF 50+ قبل وبعد جلسات التقشير",
    ),
    reassurancePoints: [
      t("Acides dosés selon le phototype", "تركيزات مضبوطة حسب نوع ولون البشرة"),
      t("Superficiel ou moyen sur indication", "تقشير سطحي أو متوسط حسب التقييم"),
      t("Prévention du rebond pigmentaire", "الوقاية من التصبغات التفاعلية"),
    ],
    understand: {
      eyebrow: t("Principe de l’acte", "مبدأ الإجراء"),
      title: t("Comment fonctionne un peeling dermatologique ?", "كيف يعمل التقشير الكيميائي الطبي؟"),
      definition: t(
        "Le peeling médical consiste à appliquer de manière contrôlée une solution exfoliante (acides alpha-hydroxylés comme l’acide glycolique ou mandélique, acide salicylique, acide azélaïque ou TCA à concentration adaptée) pour provoquer une desquamation régulière et stimuler le renouvellement cellulaire. En dermatologie, l’agent et la profondeur sont strictement choisis selon le phototype (III à V fréquents au Maroc) afin de limiter le risque d’hyperpigmentation post-inflammatoire.",
        "التقشير الكيميائي الطبي إجراء يعتمد على تطبيق مدروس لأحماض طبية مقشرة بتراكيز محددة لتحفيز تقشر الخلايا السطحية وتنشيط تجدد البشرة. ويُختار نوع الحمض وعمقه بدقة لدى طبيب الجلد بما يلائم البشرة القمحية والسمراء في المغرب لتفادي أي تصبغ تفاعلي.",
      ),
      keyPoints: [
        {
          title: t("Peelings superficiels doux", "التقشير السطحي اللطيف"),
          description: t(
            "Ciblent l’épiderme (acides de fruits, acide salicylique) pour désincruster les microkystes, lisser le grain de peau et raviver l’éclat sans éviction sociale marquée.",
            "يستهدف الطبقة السطحية لتنقية المسام في حب الشباب وتنعيم الملمس وإعادة الإشراقة دون توقف عن الأنشطة اليومية.",
          ),
        },
        {
          title: t("Peelings dépigmentants et moyens", "التقشير المخصص للتصبغات والتقشير المتوسط"),
          description: t(
            "Envisagés selon l’examen pour certaines taches solaires, le mélasma encadré ou des irrégularités plus marquées, avec des suites plus visibles pendant quelques jours.",
            "يُدرس لبعض البقع الداكنة أو الكلف المستقر أو التفاوت الواضح في الملمس، مع تقشر مرئي لبضعة أيام.",
          ),
        },
        {
          title: t("Différence avec un gommage esthétique", "الفرق عن المقشرات التجميلية"),
          description: t(
            "Le peeling médical utilise des concentrations et un pH encadrés par un médecin après examen des contre-indications cutanées.",
            "يعتمد التقشير الطبي على تراكيز ودرجة حموضة مضبوطة طبياً بعد التأكد من خلو البشرة من الموانع.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Dans quels cas envisager un peeling à Kénitra ?", "متى يُناقش خيار التقشير الكيميائي في القنيطرة؟"),
      intro: t(
        "Une évaluation préalable vérifie que votre peau est prête et que l’indication est pertinente :",
        "تتيح المعاينة المسبقة التأكد من ملاءمة البشرة وعدم وجود التهاب نشط غير مسيطر عليه:",
      ),
      signs: [
        t(
          "Acné rétentionnelle (points noirs, microkystes) et pores obstrués en complément du traitement médical.",
          "حب الشباب الاحتباسي (الرؤوس السوداء والأكياس الدقيقة) كإجراء مكمل للعلاج الطبي.",
        ),
        t(
          "Taches brunes post-acnéiques ou taches solaires superficielles persistantes.",
          "البقع الداكنة المتبقية بعد حب الشباب أو تصبغات الشمس السطحية.",
        ),
        t(
          "Teint irrégulier, grain de peau épais ou signes débutants de photovieillissement.",
          "بهتان البشرة، خشونة الملمس، أو العلامات المبكرة للتأثر بالشمس.",
        ),
        t(
          "Certaines hyperpigmentations (comme le mélasma) nécessitant un protocole prudent et très progressif.",
          "بعض حالات التصبغ مثل الكلف التي تتطلب بروتوكولاً حذراً وتدريجياً للغاية.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Déroulement & suites", "مراحل الجلسة"),
      title: t("Comment se déroule une séance de peeling au cabinet ?", "كيف تجري جلسة التقشير الكيميائي في العيادة؟"),
      intro: t(
        "Le protocole comprend souvent une préparation de la peau à domicile avant la séance, puis un suivi attentif de la cicatrisation.",
        "يشمل البروتوكول عادة تحضير البشرة منزلياً قبل الجلسة ثم متابعة دقيقة لمرحلة التجدد بعدها.",
      ),
      axes: [
        {
          title: t("1. Consultation et préparation cutanée", "1. التقييم المسبق وتحضير البشرة"),
          description: t(
            "Analyse du phototype et prescription éventuelle de crèmes préparatrices pendant 2 à 3 semaines pour homogénéiser la pénétration et prévenir le rebond pigmentaire.",
            "فحص نمط البشرة مع وصف كريمات تحضيرية أحياناً لمدة أسبوعين إلى ثلاثة لتقليل خطر التصبغ التفاعلي.",
          ),
        },
        {
          title: t("2. Application contrôlée au cabinet", "2. التطبيق الطبي المضبوط"),
          description: t(
            "Nettoyage, dégraissage doux, application du peeling sur une durée minutée puis neutralisation ou rinçage selon l’acide utilisé. Un picotement ou échauffement passager est normal.",
            "تنظيف البشرة وتطبيق المحلول لوقت محسوب ثم إيقاف مفعوله أو غسله؛ ويُعد الإحساس بوخز أو دفء مؤقت أمراً طبيعياً.",
          ),
        },
        {
          title: t("3. Suites normales et récupération", "3. الأعراض الطبيعية بعد الجلسة"),
          description: t(
            "Selon la profondeur : simple éclat et rougeur légère de quelques heures (peeling doux) ou fine desquamation pendant 3 à 7 jours (peeling plus soutenu).",
            "تتراوح بين احمرار خفيف لساعات في التقشير اللطيف، أو تقشر خفيف إلى متوسط يستمر من 3 إلى 7 أيام في التقشير الأعمق.",
          ),
        },
        {
          title: t("4. Synergie avec le traitement de fond", "4. التكامل مع العلاجات الطبية أو الوخز الدقيق"),
          description: t(
            "Dans les suites de l’acné, le peeling est parfois associé à distance au traitement médical ou au microneedling pour les cicatrices.",
            "بعد استقرار حب الشباب، قد يتكامل التقشير مع العلاج الموضعي أو جلسات الوخز الدقيق للندبات.",
          ),
          relatedPath: "specialites/dermatologie-medicale/acne",
          relatedLabel: t("Voir la prise en charge de l’acné", "الاطلاع على علاج حب الشباب"),
        },
      ],
      medicalNote: t(
        "Un peeling trop fort ou mal protégé du soleil sur peau mate ou bronzée expose à un risque réel d’hyperpigmentation post-inflammatoire : la progressivité et l’encadrement médical priment.",
        "قد يؤدي التقشير القوي أو غير المحمي من الشمس على البشرة السمراء إلى تصبغات تفاعلية؛ لذا يبقى التدرج والإشراف الطبي أساسيين.",
      ),
    },
    precautions: {
      eyebrow: t("Avant & après", "احتياطات أساسية"),
      title: t("Précautions indispensables et contre-indications", "الاحتياطات وموانع الاستعمال"),
      intro: t(
        "Le respect strict des consignes avant et après la séance garantit la sécurité et la tolérance du soin :",
        "يضمن الالتزام بهذه التوجيهات سلامة البشرة وتجنب التهيج أو البقع:",
      ),
      items: [
        {
          title: t("Contre-indications médicales", "الموانع الطبية للجلسة"),
          description: t(
            "Grossesse ou allaitement (selon les acides), herpès labial ou infection cutanée active, prise récente d’isotrétinoïne orale, bronzage récent ou rosacée inflammatoire.",
            "الحمل أو الرضاعة (حسب نوع الحمض)، الهربس النشط أو التهاب جلدي حاد، تناول الإيزوتريتينوين مؤخراً، أو اسمرار الشمس الحديث.",
          ),
        },
        {
          title: t("Arrêt des irritants avant la séance", "إيقاف المقشرات المنزلية قبل الموعد"),
          description: t(
            "Suspendez rétinoïdes, gommages et épilation à la cire du visage 5 à 7 jours avant le peeling selon les consignes remises par le médecin.",
            "أوقفوا كريمات التقشير أو الريتينويدات وإزالة الشعر بالشمع للوجه قبل الجلسة بنحو أسبوع وفق إرشادات الطبيب.",
          ),
        },
        {
          title: t("SPF 50+ strict et ne pas arracher les peaux", "واقي شمس SPF 50+ وعدم نزع القشور"),
          description: t(
            "Ne tirez jamais les squames qui pèlent, hydratez généreusement avec une crème réparatrice et appliquez un écran solaire SPF 50+ plusieurs fois par jour.",
            "لا تنزعوا القشور باليد أبداً، واستعملوا كريماً مرمماً مع واقي شمس SPF 50+ كل ساعتين نهاراً.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur les peelings chimiques", "أسئلتكم حول التقشير الكيميائي"),
      items: [
        {
          question: t(
            "Peut-on faire un peeling chimique en été au Maroc ?",
            "هل يمكن إجراء التقشير الكيميائي خلال فصل الصيف في المغرب؟",
          ),
          answer: t(
            "Les peelings moyens et dépigmentants soutenus sont généralement évités durant les mois de fort ensoleillement estival pour prévenir le rebond pigmentaire. Certains peelings très doux peuvent être discutés au cas par cas si l’éviction solaire est stricte.",
            "تُتجنب غالباً جلسات التقشير المتوسط أو القوي خلال ذروة الصيف لتفادي التصبغات التفاعلية، بينما يحدد الطبيب مدى ملاءمة الجلسات الخفيفة جداً حسب التزام المريض بالوقاية من الشمس.",
          ),
        },
        {
          question: t(
            "Le peeling est-il douloureux ?",
            "هل جلسة التقشير الكيميائي مؤلمة؟",
          ),
          answer: t(
            "On ressent surtout des picotements ou une sensation de chaleur temporaire pendant quelques minutes, rapidement apaisés après la neutralisation et la pose d’une crème calmante.",
            "يقتصر الإحساس عادة على وخز خفيف أو سخونة عابرة لبضع دقائق تزول بسرعة بعد إزالة المحلول ووضع كريم مهدئ.",
          ),
        },
        {
          question: t(
            "Ma peau va-t-elle forcément peler visiblement ?",
            "هل يتقشر الجلد بشكل واضح وملحوظ دائماً؟",
          ),
          answer: t(
            "Non. Un peeling superficiel doux entraîne souvent une exfoliation microscopique quasi invisible ou de très fines squames discrètes, tandis qu’un peeling moyen provoque une desquamation plus marquée sur quelques jours.",
            "لا، فالتقشير السطحي اللطيف يسبب غالباً تجدداً دقيقاً غير مرئي تقريباً، بينما يؤدي التقشير المتوسط إلى تقشر أوضح لبضعة أيام.",
          ),
        },
        {
          question: t(
            "Combien de séances faut-il prévoir ?",
            "كم عدد الجلسات المطلوبة؟",
          ),
          answer: t(
            "Selon l’indication (éclat, acné, taches), un protocole comporte souvent une série de plusieurs séances espacées de 2 à 4 semaines. Le nombre exact est fixé après examen clinique.",
            "غالباً ما يتطلب البروتوكول عدة جلسات متباعدة كل أسبوعين إلى أربعة أسابيع حسب الهدف، ويحدد الطبيب العدد بعد الفحص.",
          ),
        },
        {
          question: t(
            "Un peeling suffit-il à effacer des cicatrices profondes d’acné ?",
            "هل يكفي التقشير وحده لإزالة ندبات حب الشباب العميقة؟",
          ),
          answer: t(
            "Les peelings superficiels améliorent surtout les taches brunes et le grain de peau. Les cicatrices en creux marquées nécessitent généralement d’autres approches comme le microneedling ou des techniques de remodelage dermique.",
            "يحسن التقشير السطحي البقع الداكنة والملمس السطحي أساساً، أما الندبات الغائرة فتحتاج غالباً إلى تقنيات تحفيز الكولاجين مثل الوخز بالإبر الدقيقة.",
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
          "Société Française de Dermatologie (SFD) — Peelings dermatologiques et peaux pigmentées",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — التقشير الطبي والعناية بالبشرة المصطبغة",
        ),
        t(
          "American Academy of Dermatology (AAD) — Chemical peels: clinical guidance and safety",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — إرشادات السلامة في التقشير الكيميائي",
        ),
      ],
    },
    related: {
      eyebrow: t("Soins associés", "علاجات مرتبطة"),
      title: t("Complémentarités médicales et esthétiques", "روابط طبية وتجميلية ذات صلة"),
      items: [
        {
          title: t("Traitement de l’acné", "علاج حب الشباب"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Stabiliser l’acné active avant tout soin des taches ou des marques.",
            "علاج حب الشباب النشط والسيطرة عليه قبل أي إجراء للآثار.",
          ),
          path: "specialites/dermatologie-medicale/acne",
        },
        {
          title: t("Microneedling", "الوخز بالإبر الدقيقة"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Remodelage mécanique des cicatrices d’acné et du grain de peau.",
            "تحفيز الكولاجين لتحسين ندبات حب الشباب وملمس البشرة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/microneedling",
        },
        {
          title: t("Rosacée et peau sensible", "الوردية والبشرة الحساسة"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Comprendre pourquoi les peaux réactives nécessitent un avis préalable avant peeling.",
            "فهم احتياطات البشرة الحساسة قبل اللجوء لأي تقشير.",
          ),
          path: "specialites/dermatologie-medicale/rosacee",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Évaluation esthétique médicale", "استشارة جلدية وتجميلية"),
      title: t(
        "Discuter d’un peeling adapté à votre peau au Centre Dr. Zanouni à Kénitra",
        "استشارة التقشير الكيميائي الطبي في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Vérifiez l’indication selon votre phototype et bénéficiez d’un protocole sûr et progressif.",
        "تأكدوا من نوع التقشير الأنسب لبشرتكم تحت إشراف طبي متخصص.",
      ),
    },
  },
  {
    slug: "microneedling",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Microneedling médical à Kénitra | Dr. Zanouni",
      "الوخز بالإبر الدقيقة في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Microneedling médical pour cicatrices d’acné, pores et qualité de peau au Centre Dr. Zanouni à Kénitra. Acte encadré et adapté aux peaux mates.",
      "جلسات الوخز بالإبر الدقيقة لعلاج ندبات حب الشباب والمسام وتجديد البشرة في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Microneedling médical",
      "الوخز بالإبر الدقيقة (Microneedling)",
    ),
    breadcrumbLabel: t("Microneedling", "الوخز بالإبر الدقيقة"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Cicatrices d’acné atrophiques, pores dilatés ou texture irrégulière : le microneedling médical stimule le collagène par micro-perforations contrôlées à Kénitra.",
      "ندبات حب الشباب الغائرة، المسام الواسعة أو عدم تجانس الملمس: يحفز الوخز بالإبر الدقيقة إنتاج الكولاجين الطبيعي بشكل مدروس في القنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration du remodelage dermique et de la stimulation collagénique en dermatologie",
      "رسم توضيحي لتحفيز الكولاجين وتجديد طبقات البشرة بالوخز الدقيق",
    ),
    secondaryImage: "/images/journal-acne-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant les soins apaisants et réparateurs post-microneedling",
      "صورة توضيحية لمستحضرات الترميم والحماية بعد جلسات تجديد البشرة",
    ),
    reassurancePoints: [
      t("Aiguilles stériles à usage unique", "إبر معقمة ذات استخدام واحد"),
      t("Adapté aux phototypes III à V", "آمن للبشرة القمحية والسمراء"),
      t("Sans énergie thermique ni éviction longue", "دون حرارة مفرطة مع تعافٍ سريع"),
    ],
    understand: {
      eyebrow: t("Principe mécanique", "آلية العمل"),
      title: t("Comment agit le microneedling classique ?", "كيف يعمل الوخز بالإبر الدقيقة؟"),
      definition: t(
        "Le microneedling médical réalise des milliers de micro-canaux verticaux à une profondeur millimétrée (adaptée à chaque zone du visage) à l’aide d’un dispositif stérile à cartouche jetable. Cette stimulation mécanique déclenche une cascade naturelle de cicatrisation et de néocollagenèse dermique, sans délivrer d’énergie thermique dans la peau — contrairement au microneedling par radiofréquence ou aux lasers ablatifs — ce qui le rend particulièrement intéressant sur les peaux mates.",
        "يعتمد الوخز بالإبر الدقيقة الطبي على إحداث قنوات مجهرية عمودية بعمق مضبوط بالمليمتر عبر أداة طبية ذات رؤوس معقمة تُستخدم لمرة واحدة. تحفز هذه العملية التئاماً طبيعياً وإنتاجاً جديداً للكولاجين دون استخدام طاقة حرارية (على عكس الوخز بالترددات الراديوية أو الليزر المقشر)، مما يجعله خياراً مناسباً للبشرة السمراء عند احترام الضوابط.",
      ),
      keyPoints: [
        {
          title: t("Cicatrices d’acné en creux", "ندبات حب الشباب الغائرة"),
          description: t(
            "Indiqué pour améliorer progressivement la texture des cicatrices atrophiques modérées une fois l’acné active totalement stabilisée.",
            "يساعد تدريجياً على تحسين مظهر ندبات حب الشباب الضامرة بعد توقف البثور النشطة.",
          ),
        },
        {
          title: t("Qualité de peau et pores", "جودة البشرة والمسام"),
          description: t(
            "Contribue à lisser le grain de peau, atténuer certaines ridules superficielles et raffermir modérément le derme.",
            "يساهم في تنعيم ملمس البشرة وتخفيف الخطوط الدقيقة السطحية وتحسين نضارتها.",
          ),
        },
        {
          title: t("Distinction avec le Microneedling RF", "التمييز عن الوخز بالترددات الراديوية"),
          description: t(
            "Le microneedling classique reste purement mécanique, alors que le microneedling RF associe des micro-aiguilles isolées à une chaleur dermique profonde.",
            "يعتمد الوخز الكلاسيكي على التحفيز الميكانيكي فقط، بينما يضيف الوخز بالترددات الراديوية طاقة حرارية للأنسجة العميقة.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications cliniques", "الاستطبابات"),
      title: t("Dans quels cas envisager le microneedling à Kénitra ?", "متى يُقترح الوخز بالإبر الدقيقة في القنيطرة؟"),
      intro: t(
        "L’examen dermatologique vérifie avant tout que la peau ne présente ni poussée inflammatoire active ni infection :",
        "يتحقق طبيب الجلد قبل الجلسة من استقرار البشرة وخلوها من الالتهابات النشطة:",
      ),
      signs: [
        t(
          "Cicatrices d’acné modérées (en rouleau ou en cupule) sur une acné désormais guérie.",
          "ندبات حب الشباب المتوسطة بعد علاج البثور النشطة تماماً.",
        ),
        t(
          "Pores dilatés, texture irrégulière ou aspect froissé des joues.",
          "مسام واضحة أو تفاوت في ملمس الخدين.",
        ),
        t(
          "Cicatrices post-traumatiques ou vergetures récentes sur avis médical.",
          "بعض الندبات السطحية أو علامات التمدد الحديثة بعد تقييم الطبيب.",
        ),
        t(
          "Recherche d’un soin stimulateur de collagène avec un risque pigmentaire limité sur peau mate.",
          "الرغبة في تحفيز الكولاجين مع تقليل خطر التصبغ على البشرة القمحية والسمراء.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل الجلسة"),
      title: t("Déroulement d’une séance et suites normales", "كيف تجري جلسة الوخز بالإبر الدقيقة وما بعدها؟"),
      intro: t(
        "Réalisé en cabinet médical dans des conditions d’asepsie rigoureuses, le soin suit un protocole progressif.",
        "يُجرى العلاج داخل العيادة وفق شروط تعقيم صارمة وبعمق يتناسب مع كل منطقة.",
      ),
      axes: [
        {
          title: t("1. Préparation et anesthésie topique", "1. التحضير والتخدير الموضعي"),
          description: t(
            "Désinfection soigneuse de la peau et application préalable éventuelle d’une crème anesthésiante pour rendre les passages plus confortables.",
            "تعقيم دقيق للبشرة مع إمكانية وضع كريم مخدر موضعي لتقليل الإحساس بالوخز.",
          ),
        },
        {
          title: t("2. Passages calibrés et sérums stériles", "2. التطبيق المضبوط والمستحضرات المعقمة"),
          description: t(
            "Réglage de la profondeur selon les zones (plus superficiel sur le front, plus soutenu sur les joues cicatricielles) avec application de topiques stériles adaptés.",
            "ضبط عمق الإبر بحسب سماكة كل منطقة من الوجه مع استعمال أمصال طبية معقمة ملائمة.",
          ),
        },
        {
          title: t("3. Suites immédiates (24 à 72 h)", "3. الأعراض المتوقعة بعد الجلسة"),
          description: t(
            "Une rougeur comparable à un coup de soleil léger et un discret gonflement persistent généralement 24 à 48 heures, parfois suivis d’une très fine sécheresse.",
            "يظهر احمرار خفيف إلى متوسط مع دفء بسيط لمدة 24 إلى 48 ساعة ثم يزول تدريجياً.",
          ),
        },
        {
          title: t("4. Évaluation dans le parcours post-acné", "4. التخطيط ضمن علاج آثار حب الشباب"),
          description: t(
            "Plusieurs séances espacées d’environ 4 à 6 semaines sont habituellement nécessaires pour apprécier le remodelage progressif du collagène.",
            "تُبرمج عادة عدة جلسات بفاصل 4 إلى 6 أسابيع لإتاحة الوقت لتجدد الكولاجين.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
          relatedLabel: t("Comparer avec les peelings chimiques", "مقارنة مع التقشير الكيميائي"),
        },
      ],
      medicalNote: t(
        "Les rouleaux à aiguilles utilisés à domicile (dermarollers) sont difficiles à stériliser, traumatisent souvent la peau en biais et exposent aux infections et cicatrices : privilégiez un acte médical stérile.",
        "قد تسبب أجهزة الوخز المنزلية جروحاً غير متساوية أو عدوى بكتيرية لصعوبة تعقيمها؛ لذا يُنصح بالاقتصار على الإجراء الطبي المعقم.",
      ),
    },
    precautions: {
      eyebrow: t("Sécurité & suites", "الاحتياطات"),
      title: t("Contre-indications et soins après la séance", "موانع الاستعمال والعناية بعد الجلسة"),
      intro: t(
        "Respecter les contre-indications médicales et les soins réparateurs évite toute complication infectieuse ou pigmentaire :",
        "يحمي الالتزام بهذه الضوابط من الالتهاب أو التصبغ بعد الجلسة:",
      ),
      items: [
        {
          title: t("Contre-indications absolues ou temporaires", "الحالات التي يُمنع فيها الإجراء"),
          description: t(
            "Acné inflammatoire ou nodulaire active (risque de dissémination bactérienne), herpès ou infection cutanée en cours, antécédents de cicatrices chéloïdes, grossesse ou troubles de la coagulation.",
            "حب الشباب الملتهب النشط، الهربس أو أي عدوى جلدية، القابلية للندبات الضخامية (الجدرة)، الحمل أو اضطرابات التخثر.",
          ),
        },
        {
          title: t("Hygiène stricte les 24 premières heures", "نظافة لطيفة خلال أول 24 ساعة"),
          description: t(
            "Pas de maquillage, ni de piscine, sauna, hammam ou sport intensif pendant 24 à 48 heures ; appliquez uniquement la crème réparatrice prescrite.",
            "تجنبوا المكياج والسباحة والحمام الساخن والرياضة المجهدة لمدة 24 إلى 48 ساعة، واكتفوا بالكريم المرمم الموصوف.",
          ),
        },
        {
          title: t("Photoprotection SPF 50+ rigoureuse", "الحماية الصارمة من الشمس SPF 50+"),
          description: t(
            "Protégez votre peau du soleil dès le lendemain avec un SPF 50+ pendant au moins deux semaines pour prévenir toute hyperpigmentation post-inflammatoire.",
            "التزموا بواقي شمس SPF 50+ يومياً لمدة أسبوعين على الأقل بعد الجلسة لتفادي أي تصبغات داكنة.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le microneedling", "أسئلتكم حول الوخز بالإبر الدقيقة"),
      items: [
        {
          question: t(
            "Peut-on faire du microneedling quand on a encore des boutons d’acné ?",
            "هل يمكن إجراء الوخز بالإبر الدقيقة مع وجود بثور حب الشباب النشطة؟",
          ),
          answer: t(
            "Non. Passer des micro-aiguilles sur des pustules ou lésions inflammatoires actives risque d’étendre l’inflammation et l’infection. Il faut d’abord traiter et stabiliser l’acné.",
            "لا، فمرور الإبر فوق البثور الملتهبة قد ينشر العدوى ويزيد الالتهاب؛ يجب أولاً علاج حب الشباب النشط واستقراره.",
          ),
        },
        {
          question: t(
            "Le microneedling efface-t-il totalement les cicatrices d’acné ?",
            "هل يزيل الوخز بالإبر الدقيقة ندبات حب الشباب بنسبة 100%؟",
          ),
          answer: t(
            "Aucun traitement ne peut garantir la disparition à 100 % d’une cicatrice dermique. Le microneedling vise une atténuation progressive du relief et une amélioration visible de la texture selon le type de cicatrice.",
            "لا يضمن أي إجراء اختفاء الندبات تماماً، لكن الوخز الدقيق يهدف إلى تنعيم ملمس البشرة وتخفيف عمق الندبات تدريجياً بحسب نوعها.",
          ),
        },
        {
          question: t(
            "Quelle est la différence entre microneedling médical et dermaroller maison ?",
            "ما الفرق بين الوخز الطبي في العيادة وأجهزة الديرما رولر المنزلية؟",
          ),
          answer: t(
            "En cabinet, l’embout est stérile à usage unique, la pénétration est verticale et la profondeur est ajustée médicalement par zone, ce qui évite les micro-déchirures et infections fréquentes avec les rouleaux domestiques.",
            "في العيادة تُستخدم رؤوس معقمة لمرة واحدة وبطريقة عمودية وبعمق طبي محسوب، مما يجنب التمزقات السطحية والالتهابات الشائعة في الأجهزة المنزلية.",
          ),
        },
        {
          question: t(
            "Combien de temps dure la rougeur après la séance ?",
            "كم يستمر الاحمرار بعد الجلسة؟",
          ),
          answer: t(
            "Dans la majorité des cas, l’érythème s’estompe nettement en 24 à 48 heures. L’éviction sociale reste donc très courte.",
            "في معظم الحالات يخف الاحمرار بشكل واضح خلال 24 إلى 48 ساعة، مما يسمح بالعودة السريعة للحياة اليومية.",
          ),
        },
        {
          question: t(
            "Est-il adapté aux peaux mates au Maroc ?",
            "هل يناسب الوخز بالإبر الدقيقة البشرة السمراء والقمحية؟",
          ),
          answer: t(
            "Oui, c’est l’un des intérêts du microneedling mécanique : en respectant la profondeur adaptée et une protection SPF 50+ après la séance, il présente un risque pigmentaire plus faible que certains lasers agressifs.",
            "نعم، من مزايا الوخز الميكانيكي أنه ملائم للبشرة القمحية والسمراء عند ضبط العمق والالتزام بالواقي الشمسي SPF 50+ بعد الجلسة.",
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
          "American Academy of Dermatology (AAD) — Microneedling for acne scars and skin rejuvenation",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الوخز بالإبر الدقيقة لندبات حب الشباب",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Prise en charge des cicatrices d’acné",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — تدبير ندبات حب الشباب",
        ),
      ],
    },
    related: {
      eyebrow: t("Soins associés", "علاجات مرتبطة"),
      title: t("Complémentarités médicales et esthétiques", "مواضيع وعلاجات ذات صلة"),
      items: [
        {
          title: t("Traitement de l’acné", "علاج حب الشباب"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Première étape indispensable : calmer l’acné active avant de traiter les cicatrices.",
            "الخطوة الأساسية الأولى: تهدئة حب الشباب النشط قبل علاج الندبات.",
          ),
          path: "specialites/dermatologie-medicale/acne",
        },
        {
          title: t("Peelings chimiques médicaux", "التقشير الكيميائي الطبي"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Cibler les taches brunes superficielles et uniformiser l’éclat du teint.",
            "علاج التصبغات السطحية وتوحيد لون البشرة وإشراقتها.",
          ),
          path: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
        },
        {
          title: t("Lésions et bosses cutanées", "الآفات والكتل الجلدية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Évaluation préalable de toute lésion ou cicatrice en relief avant un soin.",
            "تقييم مسبق لأي آفة أو ندبة بارزة قبل اختيار الإجراء المناسب.",
          ),
          path: "specialites/dermatologie-medicale/lesions-bosses-cutanees",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan cicatrices & peau", "تقييم الندبات والبشرة"),
      title: t(
        "Évaluer le microneedling au Centre de Dermatologie Dr. Zanouni à Kénitra",
        "استشارة الوخز بالإبر الدقيقة في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Faites examiner vos cicatrices ou votre texture de peau pour vérifier si le microneedling vous convient.",
        "افحصوا نوع الندبات وملمس البشرة مع الطبيب لتحديد البروتوكول الأنسب لكم.",
      ),
    },
  },
];
