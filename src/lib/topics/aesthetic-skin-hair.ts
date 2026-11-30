import type { LocalizedText } from "@/lib/specialty-pillars";
import type { SpecialtyTopic } from "@/lib/specialty-topics";

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });

export const aestheticSkinHairTopics: SpecialtyTopic[] = [
  {
    slug: "microneedling-radiofrequence",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Microneedling RF à Kénitra | Dr. Zanouni",
      "الوخز بالترددات الراديوية في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Microneedling par radiofréquence (RF) pour cicatrices d’acné profondes et relâchement cutané. Indications et disponibilité au Centre Dr. Zanouni à Kénitra.",
      "الوخز بالإبر الدقيقة مع الترددات الراديوية لعلاج ندبات حب الشباب العميقة وشد البشرة. تأكيد التوفر في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Microneedling par radiofréquence (RF)",
      "الوخز بالإبر الدقيقة بالترددات الراديوية (RF)",
    ),
    breadcrumbLabel: t("Microneedling RF", "الوخز بالترددات الراديوية"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Association de micro-aiguilles stériles et d’énergie thermique par radiofréquence délivrée directement dans le derme pour stimuler le collagène et traiter certaines cicatrices. Disponibilité à confirmer à Kénitra.",
      "تقنية تجمع بين الإبر الدقيقة المعقمة وطاقة الترددات الراديوية الحرارية الموجهة مباشرة إلى الأدمة لتحفيز الكولاجين العميق وعلاج الندبات؛ يُؤكد توفرها في القنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration médicale de la diffusion thermique dermique par micro-aiguilles de radiofréquence",
      "رسم توضيحي لإيصال طاقة الترددات الراديوية إلى الأدمة عبر الإبر الدقيقة",
    ),
    secondaryImage: "/images/expertise-dermatologie-3d.webp",
    secondaryImageAlt: t(
      "Illustration du remodelage des fibres de collagène et d’élastine dans le derme profond",
      "رسم طبي لتجدد ألياف الكولاجين والإيلاستين في طبقات الجلد العميقة",
    ),
    reassurancePoints: [
      t("Chaleur dermique sans léser l’épiderme", "طاقة حرارية عميقة تحمي سطح البشرة"),
      t("Cicatrices profondes & relâchement", "ملائم للندبات العميقة وشد الترهل الخفيف"),
      t("Adapté aux phototypes III à V", "آمن نسبياً للبشرة القمحية والسمراء"),
    ],
    understand: {
      eyebrow: t("Principe biomédical", "آلية العمل"),
      title: t("En quoi le Microneedling RF diffère-t-il du microneedling classique ?", "ما الفرق بين الوخز بالترددات الراديوية والوخز الكلاسيكي؟"),
      definition: t(
        "Contrairement au microneedling mécanique classique qui agit uniquement par micro-perforations physiques, le microneedling par radiofréquence (RF) délivre une impulsion thermique contrôlée à la pointe de micro-aiguilles isolées, directement au cœur du derme. L’épiderme en surface étant épargné par la chaleur, le remodelage collagénique et élastinique est plus profond tout en maintenant un risque pigmentaire limité sur les peaux mates.",
        "بخلاف الوخز بالإبر الدقيقة الميكانيكي الكلاسيكي، يطلق الوخز بالترددات الراديوية نبضة حرارية مضبوطة من أطراف إبر معزولة مباشرة داخل الأدمة. ونظراً لعدم تسخين سطح البشرة، يتحقق شد أعمق وتحفيز أقوى للكولاجين مع تقليل خطر التصبغات على البشرة القمحية والسمراء.",
      ),
      keyPoints: [
        {
          title: t("Cicatrices d’acné marquées", "ندبات حب الشباب الواضحة"),
          description: t(
            "Particulièrement indiqué sur certaines cicatrices atrophiques en creux lorsque l’acné inflammatoire est totalement guérie.",
            "مفيد بشكل خاص لبعض ندبات حب الشباب الغائرة بعد استقرار الحالة الالتهابية تماماً.",
          ),
        },
        {
          title: t("Relâchement cutané débutant à modéré", "الارتخاء الجلدي المبكر إلى المتوسط"),
          description: t(
            "Amélioration progressive de la tonicité du bas du visage, du cou ou de la zone périorbitaire.",
            "تحسين تدريجي لتماسك أسفل الوجه أو العنق أو محيط العين.",
          ),
        },
        {
          title: t("Pores dilatés et vergetures", "المسام الواسعة وعلامات التمدد"),
          description: t(
            "Contribue au resserrement dermique et à l’atténuation du relief de certaines vergetures.",
            "يساهم في تحسين ملمس المسام وتخفيف تفاوت سطح بعض علامات التمدد.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications cliniques", "الاستطبابات"),
      title: t("Dans quels cas envisager le Microneedling RF à Kénitra ?", "متى يُناقش الوخز بالترددات الراديوية في القنيطرة؟"),
      intro: t(
        "L’examen dermatologique vérifie si votre peau relève d’une stimulation thermique profonde plutôt que d’un acte mécanique ou d’un laser :",
        "يقيّم الطبيب مدى حاجة الجلد للتحفيز الحراري العميق مقارنة بالتقنيات الأخرى:",
      ),
      signs: [
        t(
          "Cicatrices d’acné anciennes ayant peu répondu au microneedling simple ou aux peelings.",
          "ندبات حب الشباب القديمة التي لم تتحسن بشكل كافٍ مع التقشير أو الوخز الكلاسيكي.",
        ),
        t(
          "Perte de fermeté modérée des joues, de l’ovale ou du cou chez un patient ne souhaitant pas d’acte chirurgical.",
          "ارتخاء متوسط في الخدين أو العنق دون الرغبة في تدخل جراحي.",
        ),
        t(
          "Peau mate (phototype III à V) cherchant une alternative au laser CO₂ ablatif avec moins d’éviction.",
          "بشرة قمحية أو سمراء تبحث عن بديل أقل خطراً للتصبغ من ليزر CO₂ الاستئصالي.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل الجلسة"),
      title: t("Déroulement d’une séance et suites attendues", "كيف تجري الجلسة وماذا يُتوقع بعدها؟"),
      intro: t(
        "Réalisé sous anesthésie topique avec des embouts stériles à usage unique et des réglages adaptés à chaque zone anatomique.",
        "تُجرى الجلسة بعد تخدير موضعي وباستخدام رؤوس إبر معقمة لمرة واحدة.",
      ),
      axes: [
        {
          title: t("1. Crème anesthésiante et désinfection", "1. التخدير الموضعي والتعقيم"),
          description: t(
            "Application d’un anesthésiant topique 45 minutes avant l’acte puis asepsie rigoureuse.",
            "وضع كريم مخدر موضعي قبل الجلسة بنحو 45 دقيقة ثم تعقيم دقيق.",
          ),
        },
        {
          title: t("2. Impulsions RF calibrées par profondeur", "2. ضبط العمق والطاقة حسب المنطقة"),
          description: t(
            "Réglage millimétré de la profondeur des aiguilles et de l’énergie thermique (plus doux sur le front, plus soutenu sur les joues).",
            "تعديل عمق الإبر والطاقة الحرارية بدقة لتناسب سماكة كل منطقة من الوجه أو العنق.",
          ),
        },
        {
          title: t("3. Suites normales (24 à 72 h)", "3. فترة التعافي (24 إلى 72 ساعة)"),
          description: t(
            "Érythème et léger œdème chaud pendant 1 à 3 jours, parfois de minuscules marques ponctuelles disparaissant rapidement.",
            "احمرار وتورم خفيف لمدة يوم إلى ثلاثة أيام مع علامات دقيقة جداً تتلاشى سريعاً.",
          ),
        },
        {
          title: t("4. Comparaison avec le microneedling classique", "4. المقارنة مع الوخز الكلاسيكي"),
          description: t(
            "Pour des ridules très superficielles ou un entretien plus doux, le microneedling mécanique sans radiofréquence reste indiqué.",
            "للعناية السطحية الأخف، يظل الوخز الميكانيكي الكلاسيكي خياراً مطروحاً.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/microneedling",
          relatedLabel: t("Comparer avec le microneedling classique", "مقارنة مع الوخز الكلاسيكي"),
        },
      ],
      medicalNote: t(
        "La disponibilité du dispositif de Microneedling RF au cabinet est à confirmer lors de votre prise de rendez-vous ; les résultats sur le collagène apparaissent graduellement sur 2 à 3 mois.",
        "يُرجى تأكيد توفر جهاز الترددات الراديوية لدى العيادة؛ وتظهر نتائج تحفيز الكولاجين تدريجياً خلال شهرين إلى ثلاثة أشهر.",
      ),
    },
    precautions: {
      eyebrow: t("Sécurité & suites", "الاحتياطات"),
      title: t("Contre-indications et soins après la séance", "موانع الاستعمال والعناية بعد الجلسة"),
      intro: t(
        "Comme le procédé associe perforation dermique et radiofréquence électrique, certaines contre-indications sont spécifiques :",
        "نظراً لاستخدام الترددات الكهربائية والحرارة، توجد موانع خاصة يجب التحقق منها:",
      ),
      items: [
        {
          title: t("Contre-indications médicales spécifiques", "الموانع الطبية الخاصة"),
          description: t(
            "Pacemaker ou implant électronique/métallique sur la zone, grossesse, acné inflammatoire ou herpès actif, troubles de cicatrisation (chéloïdes) ou prise récente d’isotrétinoïne.",
            "وجود جهاز تنظيم ضربات القلب أو معادن مزروعة في المنطقة، الحمل، حب الشباب النشط، الهربس، القابلية للجدرة، أو تناول الإيزوتريتينوين حديثاً.",
          ),
        },
        {
          title: t("Hygiène post-séance et crème réparatrice", "النظافة والترطيب المرمم"),
          description: t(
            "Pas de maquillage, sport intensif ni hammam pendant 24 à 48 h ; utilisez uniquement les soins apaisants stériles conseillés.",
            "تجنب المكياج والرياضة الشاقة والحمام الساخن لمدة 48 ساعة مع استعمال الكريم المرمم الموصوف.",
          ),
        },
        {
          title: t("Photoprotection SPF 50+", "الحماية الصارمة من الشمس SPF 50+"),
          description: t(
            "Application quotidienne dès le lendemain pendant au moins 3 semaines pour prévenir toute tache pigmentaire.",
            "التزام يومي بواقي شمس SPF 50+ بدءاً من اليوم التالي ولمدة ثلاثة أسابيع على الأقل.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le Microneedling RF", "أسئلتكم حول الوخز بالترددات الراديوية"),
      items: [
        {
          question: t(
            "Est-ce plus douloureux que le microneedling classique ?",
            "هل هذا الإجراء أكثر ألماً من الوخز العادي؟",
          ),
          answer: t(
            "L’association de la radiofréquence crée une sensation de chaleur brève en plus du picotement, mais l’application d’une crème anesthésiante 45 minutes avant rend la séance tout à fait gérable.",
            "تضيف الترددات الراديوية إحساساً عابراً بالدفء، غير أن وضع المخدر الموضعي المسبق يجعل الجلسة محتملة ومريحة.",
          ),
        },
        {
          question: t(
            "Combien de séances sont nécessaires ?",
            "كم عدد الجلسات المطلوبة عادة؟",
          ),
          answer: t(
            "Un protocole de 3 séances espacées de 4 à 6 semaines est habituellement proposé, modulé selon l’état cicatriciel ou la fermeté initiale.",
            "غالباً ما يُقترح برنامج من 3 جلسات بفاصل 4 إلى 6 أسابيع حسب عمق الندبات أو درجة الترهل.",
          ),
        },
        {
          question: t(
            "Peut-il faire fondre la graisse du visage ?",
            "هل يذيب هذا الجهاز دهون الوجه الطبيعية؟",
          ),
          answer: t(
            "Le réglage médical de la profondeur des aiguilles et de l’énergie cible précisément le derme et non les compartiments graisseux profonds lorsqu’il est pratiqué par un médecin expérimenté.",
            "عند ضبط عمق الإبر والطاقة طبياً بدقة، يستهدف الإجراء طبقة الأدمة لتحفيز الكولاجين دون المساس بالدهون العميقة الداعمة للوجه.",
          ),
        },
        {
          question: t(
            "Y a-t-il un risque pour les peaux mates au Maroc ?",
            "هل هو آمن للبشرة القمحية والسمراء في المغرب؟",
          ),
          answer: t(
            "Oui, c’est l’un des intérêts de la RF à aiguilles isolées : l’épiderme pigmenté est largement épargné par la chaleur, ce qui réduit le risque d’hyperpigmentation par rapport aux lasers ablatifs.",
            "نعم، من أهم مزايا الإبر المعزولة حماية سطح البشرة المصطبغ من الحرارة، مما يقلل احتمال التصبغات مقارنة بالليزر الاستئصالي.",
          ),
        },
        {
          question: t(
            "Comment savoir si le cabinet dispose de cette technique ?",
            "كيف أتأكد من توفر هذه التقنية في العيادة؟",
          ),
          answer: t(
            "Contactez le secrétariat du Centre Dr. Zanouni à Kénitra pour confirmer la disponibilité de l’équipement lors de votre prise de rendez-vous.",
            "تواصلوا مع عيادة الدكتور الزنوني بالقنيطرة لتأكيد توفر الجهاز عند حجز الاستشارة.",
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
          "American Academy of Dermatology (AAD) — Radiofrequency microneedling for scars and laxity",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الوخز بالترددات الراديوية للندبات والشد",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Remodelage dermique non chirurgical",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — تحفيز الكولاجين غير الجراحي",
        ),
      ],
    },
    related: {
      eyebrow: t("Actes associés", "روابط ذات صلة"),
      title: t("Autres soins des cicatrices et fermeté", "علاجات مرتبطة للندبات والتماسك"),
      items: [
        {
          title: t("Microneedling médical", "الوخز بالإبر الدقيقة"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Version mécanique classique sans radiofréquence.",
            "النسخة الميكانيكية الكلاسيكية دون طاقة حرارية.",
          ),
          path: "specialites/dermatologie-esthetique-laser/microneedling",
        },
        {
          title: t("Laser Frax®", "ليزر فراكس (Laser Frax®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Laser fractionné non ablatif pour cicatrices et texture.",
            "ليزر جزئي غير استئصالي لتحسين الندبات والملمس.",
          ),
          path: "specialites/dermatologie-esthetique-laser/laser-frax",
        },
        {
          title: t("Traitement de l’acné", "علاج حب الشباب"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Contrôler l’acné active avant de traiter les cicatrices.",
            "علاج حب الشباب النشط قبل البدء بجلسات الندبات.",
          ),
          path: "specialites/dermatologie-medicale/acne",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan remodelage dermique", "تقييم الندبات والشد"),
      title: t(
        "Évaluer le Microneedling RF au Centre Dr. Zanouni à Kénitra",
        "استشارة الوخز بالترددات الراديوية في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Consultez le dermatologue pour évaluer vos cicatrices ou votre tonicité cutanée et confirmer l’option adaptée.",
        "احجزوا موعداً لتقييم نوع الندبات وتماسك البشرة وتأكيد الخيار الأنسب.",
      ),
    },
  },
  {
    slug: "dermaplaning",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Dermaplaning médical à Kénitra | Dr. Zanouni",
      "تقشير ديرمابلانينج في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Exfoliation mécanique douce par dermaplaning (cellules mortes, duvet fin, éclat du teint). Contre-indications et disponibilité au Centre Dr. Zanouni à Kénitra.",
      "تقشير ميكانيكي لطيف للبشرة بتقنية ديرمابلانينج لإزالة الخلايا الميتة والزغب الرفيع وإعادة النضارة. الموانع والتوفر في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Dermaplaning (exfoliation mécanique douce)",
      "تقشير ديرمابلانينج (Dermaplaning)",
    ),
    breadcrumbLabel: t("Dermaplaning", "ديرمابلانينج"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Exfoliation mécanique superficielle à la lame stérile retirant les cellules mortes et le duvet fin du visage pour un teint lisse et lumineux. Disponibilité et éligibilité vérifiées à Kénitra.",
      "تقشير سطحي لطيف بشفرة طبية معقمة يزيل الخلايا الميتة والزغب الرفيع ليمنح البشرة نعومة وإشراقة فورية؛ يتم تأكيد ملاءمته وتوفره في القنيطرة.",
    ),
    heroImage: "/images/illustration-peau-hero.webp",
    heroImageAlt: t(
      "Illustration d’une exfoliation mécanique superficielle douce de la couche cornée",
      "رسم توضيحي للتقشير الميكانيكي السطحي اللطيف للطبقة القرنية",
    ),
    secondaryImage: "/images/journal-acne-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant l’hydratation douce et la protection solaire après exfoliation",
      "صورة توضيحية للعناية المرطبة والواقي الشمسي بعد التقشير اللطيف",
    ),
    reassurancePoints: [
      t("Sans acides ni temps d’éviction", "دون أحماض كيميائية أو فترة نقاهة"),
      t("N’épaissit pas le duvet (mythe courant)", "لا يزيد سماكة أو لون الزغب عند النمو"),
      t("Contre-indiqué sur acné active", "يُمنع تماماً على حب الشباب الملتهب"),
    ],
    understand: {
      eyebrow: t("Principe mécanique", "آلية العمل"),
      title: t("Qu’est-ce que le dermaplaning médical ?", "ما هو الديرمابلانينج وكيف يعمل؟"),
      definition: t(
        "Le dermaplaning est une technique d’exfoliation physique manuelle utilisant une lame chirurgicale stérile tenue selon un angle précis afin d’éliminer en douceur la couche superficielle des cellules mortes (corneocytes) ainsi que le fin duvet du visage (vellus). C’est un soin de surface sans produit chimique ni appareil thermique, particulièrement apprécié des peaux sensibles ou enceintes ne pouvant recevoir certains peelings.",
        "الديرمابلانينج تقنية تقشير فيزيائي يدوي تعتمد على تمرير شفرة طبية معقمة بزاوية دقيقة لإزالة طبقة الخلايا الميتة السطحية والزغب الخفيف جداً عن الوجه. وبما أنه لا يعتمد على أحماض كيميائية أو حرارة، قد يُناقش لبعض البشرات التي لا تتحمل التقشير الكيميائي، شريطة خلوها من الالتهاب.",
      ),
      keyPoints: [
        {
          title: t("Éclat immédiat et toucher lisse", "إشراقة فورية وملمس ناعم"),
          description: t(
            "Facilite une application homogène des soins hydratants, de la protection solaire et du maquillage sans accroche sur les squames.",
            "يجعل سطح البشرة أملس مما يحسن امتصاص المرطبات والواقي الشمسي وتجانس المكياج.",
          ),
        },
        {
          title: t("Mythe de la repousse plus épaisse", "حقيقة نمو الزغب بعد الجلسة"),
          description: t(
            "Couper le duvet fin en surface ne modifie ni la structure du follicule ni le diamètre ou la couleur du poil : il repousse à l’identique.",
            "لا يغيّر قص الزغب السطحي بنية البصيلة ولا يجعل الشعر أكثر سماكة أو سواداً؛ بل ينمو بنفس طبيعته السابقة.",
          ),
        },
        {
          title: t("Limite sur acné active ou rosacée", "موانع مهمة في حب الشباب والوردية"),
          description: t(
            "Strictement contre-indiqué sur boutons inflammatoires actifs (risque de micro-coupures et de propagation bactérienne) ou peau très irritée.",
            "يُمنع استخدامه فوق البثور الملتهبة النشطة أو البشرة المتهيجة لتجنب الجروح السطحية وانتشار العدوى.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Dans quels cas envisager le dermaplaning à Kénitra ?", "متى يُناقش الديرمابلانينج في القنيطرة؟"),
      intro: t(
        "L’examen préalable du dermatologue vérifie l’intégrité cutanée et écarte toute lésion active :",
        "يفحص الطبيب البشرة أولاً للتأكد من سلامتها وخلوها من البثور النشطة أو الآفات:",
      ),
      signs: [
        t(
          "Teint terne, légère sécheresse squameuse ou grain de peau irrégulier sans lésions inflammatoires.",
          "بهتان البشرة أو تراكم خفيف للقشور الجافة دون وجود بثور التهابية.",
        ),
        t(
          "Présence d’un duvet fin et clair (non accessible au laser épilatoire) gênant l’uniformité du teint.",
          "وجود زغب فاتح وناعم لا يستجيب لإزالة الشعر بالليزر ويؤثر على تجانس المظهر.",
        ),
        t(
          "Souhait d’un soin exfoliant doux sans acides chimiques (grossesse ou intolérance aux AHA).",
          "الرغبة في تقشير لطيف خالٍ من الأحماض الكيميائية مثل فترات الحمل أو الحساسية.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل الجلسة"),
      title: t("Déroulement d’une séance et suites normales", "كيف تجري الجلسة وما المتوقع بعدها؟"),
      intro: t(
        "Geste indolore et rapide réalisé dans des conditions d’asepsie avec lame stérile à usage unique.",
        "إجراء غير مؤلم وسريع يُنفذ بشفرة معقمة ذات استخدام واحد.",
      ),
      axes: [
        {
          title: t("1. Vérification cutanée et nettoyage", "1. فحص البشرة وتنظيفها"),
          description: t(
            "Contrôle de l’absence de boutons actifs, verrues planes ou grains de beauté en relief sur le trajet, suivi d’un nettoyage doux.",
            "التأكد من عدم وجود بثور أو ثآليل أو شامات بارزة، ثم تنظيف البشرة وتجفيفها.",
          ),
        },
        {
          title: t("2. Exfoliation douce à la lame stérile", "2. التقشير الدقيق بالشفرة المعقمة"),
          description: t(
            "Passages délicats à 45 degrés sur peau tendue pour retirer cellules mortes et duvet sans douleur.",
            "تمرير لطيف ومضبوط بالشفرة بزاوية دقيقة لإزالة الخلايا الميتة والزغب دون ألم.",
          ),
        },
        {
          title: t("3. Apaisement et protection solaire", "3. التهدئة والحماية الفورية"),
          description: t(
            "Application d’un sérum ou masque hydratant apaisant puis d’un écran SPF 50+ ; aucune éviction sociale n’est nécessaire.",
            "وضع مصل مرطب ومهدئ ثم واقي شمس SPF 50+ مع عودة فورية للحياة اليومية.",
          ),
        },
        {
          title: t("4. Alternatives adaptées aux peaux acnéiques", "4. البدائل للبشرة المعرضة لحب الشباب"),
          description: t(
            "Si vous avez une acné active ou des microkystes, un traitement médical ou un peeling salicylique / HydraFacial® est préféré.",
            "في حال وجود حب شباب نشط، يُفضل العلاج الطبي أو التقشير المناسب أو HydraFacial® بدلاً من الديرمابلانينج.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/hydrafacial",
          relatedLabel: t("Comparer avec HydraFacial®", "مقارنة مع HydraFacial®"),
        },
      ],
      medicalNote: t(
        "La disponibilité du dermaplaning au cabinet est à confirmer lors du rendez-vous ; ce soin superficiel ne traite pas les rides profondes ni les cicatrices d’acné.",
        "يُرجى تأكيد توفر تقنية الديرمابلانينج لدى العيادة؛ وهو إجراء سطحي لا يعالج التجاعيد العميقة أو الندبات.",
      ),
    },
    precautions: {
      eyebrow: t("Sécurité & suites", "الاحتياطات"),
      title: t("Contre-indications et soins après la séance", "موانع الاستعمال وإرشادات ما بعد الجلسة"),
      intro: t(
        "La peau fraîchement exfoliée étant plus perméable, privilégiez la douceur durant les premiers jours :",
        "تصبح البشرة أكثر حساسية قليلاً بعد إزالة الطبقة السطحية، لذا يُنصح بالآتي:",
      ),
      items: [
        {
          title: t("Contre-indications médicales", "الموانع الطبية"),
          description: t(
            "Acné inflammatoire ou kystique active, eczéma ou rosacée en poussée, herpès actif, verrues planes ou troubles de coagulation sous anticoagulants.",
            "حب الشباب الملتهب النشط، الإكزيما أو الوردية النشطة، الهربس، الثآليل المسطحة، أو اضطرابات السيولة.",
          ),
        },
        {
          title: t("Éviter les actifs irritants 48–72 h", "تجنب المقشرات لمدة 48–72 ساعة"),
          description: t(
            "Suspendre rétinoïdes, acides de fruits et gommages pendant quelques jours après le soin.",
            "إيقاف الريتينويدات والأحماض والمقشرات المنزلية لبضعة أيام بعد الجلسة.",
          ),
        },
        {
          title: t("Protection solaire SPF 50+ quotidienne", "واقي شمس SPF 50+ يومياً"),
          description: t(
            "Protégez votre visage du soleil marocain pour éviter toute rougeur ou pigmentation.",
            "استعمال واقي شمس SPF 50+ لحماية البشرة المتجددة من أشعة الشمس.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le dermaplaning", "أسئلتكم حول تقشير ديرمابلانينج"),
      items: [
        {
          question: t(
            "Le duvet du visage repousse-t-il plus épais ou plus noir après un dermaplaning ?",
            "هل ينمو شعر الوجه أكثر سماكة أو سواداً بعد الديرمابلانينج؟",
          ),
          answer: t(
            "Non, c’est un mythe très répandu. Raser ou couper le duvet fin en surface ne change ni le follicule pileux ni la couleur du poil, qui repousse exactement comme avant (l’extrémité coupée nette peut simplement sembler très légèrement plus droite au toucher au début).",
            "لا، هذه فكرة شائعة غير صحيحة؛ فقص الزغب السطحي لا يؤثر في البصيلة ولا يغير لون أو سماكة الشعر الذي يعود للنمو بنفس طبيعته.",
          ),
        },
        {
          question: t(
            "Peut-on faire du dermaplaning si on a de l’acné ?",
            "هل يمكن إجراء الديرمابلانينج مع وجود حب الشباب؟",
          ),
          answer: t(
            "Non sur une acné active avec boutons rouges ou pustules, car la lame risque de blesser les lésions et de propager les bactéries. Il est réservé aux peaux calmées sans poussée active.",
            "لا، يُمنع في حال وجود بثور ملتهبة أو صديدية نشطة لتفادي جرح الحبوب ونشر الالتهاب، ويقتصر على البشرة الهادئة.",
          ),
        },
        {
          question: t(
            "Y a-t-il une différence avec l’épilation laser du visage ?",
            "ما الفرق بينه وبين إزالة شعر الوجه بالليزر؟",
          ),
          answer: t(
            "Le dermaplaning est une exfoliation temporaire qui coupe le duvet fin en surface (sans détruire le bulbe), alors que l’épilation laser cible durablement les poils épais et foncés (et est souvent déconseillée sur le duvet fin du visage).",
            "الديرمابلانينج تقشير سطحي مؤقت يزيل الزغب الناعم دون التأثير على البصيلة، بينما يستهدف الليزر الشعر الخشن الداكن لتقليله على المدى الطويل.",
          ),
        },
        {
          question: t(
            "À quelle fréquence peut-on réaliser ce soin ?",
            "كل كم من الوقت يمكن تكرار الجلسة؟",
          ),
          answer: t(
            "Selon le rythme de renouvellement cellulaire et la tolérance de la peau, un intervalle d’environ 4 semaines est généralement respecté.",
            "وفقاً لدورة تجدد البشرة، يُباعد بين الجلسات بنحو 4 أسابيع في المتوسط.",
          ),
        },
        {
          question: t(
            "Ce soin est-il disponible au cabinet à Kénitra ?",
            "هل يتوفر هذا الإجراء في العيادة بالقنيطرة؟",
          ),
          answer: t(
            "Confirmez sa disponibilité et votre éligibilité cutanée directement auprès du secrétariat ou lors de votre consultation.",
            "يُرجى تأكيد توفر الإجراء وملاءمته لبشرتكم لدى عيادة الدكتور الزنوني بالقنيطرة.",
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
          "American Academy of Dermatology (AAD) — Mechanical exfoliation and dermaplaning safety",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — أمان التقشير الميكانيكي والديرمابلانينج",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Soins d’exfoliation superficielle",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — إجراءات التقشير السطحي للبشرة",
        ),
      ],
    },
    related: {
      eyebrow: t("Soins doux associés", "روابط ذات صلة"),
      title: t("Autres soins d’entretien et d’éclat", "علاجات أخرى للعناية والنضارة"),
      items: [
        {
          title: t("HydraFacial®", "هايدرافيشل (HydraFacial®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Nettoyage, aspiration douce des pores et hydratation par hydro-dermabrasion.",
            "تنظيف لطيف للمسام وترطيب البشرة بتقنية الهيدرا-ديرمابريجن.",
          ),
          path: "specialites/dermatologie-esthetique-laser/hydrafacial",
        },
        {
          title: t("Soins du visage médicaux", "العناية الطبية بالوجه"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Soins nettoyants et hydratants adaptés à chaque type de peau.",
            "بروتوكولات تنظيف وترطيب طبية مخصصة لطبيعة كل بشرة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/soins-visage",
        },
        {
          title: t("Peelings chimiques médicaux", "التقشير الكيميائي الطبي"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Exfoliation chimique contrôlée pour taches brunes et grain de peau.",
            "تقشير طبي مدروس للتصبغات وتنعيم الملمس.",
          ),
          path: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Soin d’éclat doux", "استشارة العناية بالبشرة"),
      title: t(
        "Demander un avis sur le dermaplaning au Centre Dr. Zanouni à Kénitra",
        "استشارة تقشير ديرمابلانينج في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Vérifiez que votre peau ne présente pas de contre-indication et choisissez le soin exfoliant le plus adapté.",
        "تأكدوا مع الطبيب من خلو البشرة من الموانع واختاروا العناية الأنسب لنضارتها.",
      ),
    },
  },
  {
    slug: "soins-visage",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Soins du visage médicaux à Kénitra | Dr. Zanouni",
      "العناية الطبية بالوجه في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Soins du visage encadrés en dermatologie (nettoyage de peau, hydratation, apaisement) adaptés à chaque type de peau au Centre Dr. Zanouni à Kénitra.",
      "جلسات العناية الطبية بالوجه (التنظيف العميق، الترطيب، التهدئة) المخصصة لكل نوع بشرة في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Soins du visage médicaux",
      "العناية الطبية بالوجه",
    ),
    breadcrumbLabel: t("Soins du visage", "العناية بالوجه"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Nettoyage dermatologique des pores, apaisement des peaux réactives ou réhydratation profonde : des soins du visage choisis selon l’état réel de votre peau au cabinet à Kénitra.",
      "تنظيف طبي للمسام، تهدئة البشرة الحساسة أو ترطيب عميق: جلسات عناية بالوجه مصممة وفق التشخيص الفعلي لحالة بشرتكم في عيادتنا بالقنيطرة.",
    ),
    heroImage: "/images/journal-acne-nature-morte.webp",
    heroImageAlt: t(
      "Nature morte illustrant les soins dermatologiques doux et l’hydratation du visage",
      "صورة توضيحية للعناية الطبية اللطيفة وترطيب بشرة الوجه",
    ),
    secondaryImage: "/images/conseil-soleil.webp",
    secondaryImageAlt: t(
      "Illustration sur la protection solaire quotidienne intégrée aux soins du visage",
      "صورة توضيحية لأهمية الحماية اليومية من الشمس ضمن روتين الوجه",
    ),
    reassurancePoints: [
      t("Adaptés aux peaux sensibles ou acnéiques", "ملائمة للبشرة الحساسة أو الدهنية"),
      t("Actifs dermatologiques ciblés", "مستحضرات طبية مختارة دون عطور مهيّجة"),
      t("Complément du suivi médical", "عناية تكميلية لا تغني عن العلاج الدوائي"),
    ],
    understand: {
      eyebrow: t("Approche dermatologique", "مبدأ العناية"),
      title: t("Pourquoi faire un soin du visage en cabinet dermatologique ?", "ما يميز العناية الطبية بالوجه عن الصالونات؟"),
      definition: t(
        "Un soin du visage médical se distingue d’un soin esthétique standard par le diagnostic cutané préalable réalisé par le dermatologue : les produits utilisés sont non comédogènes, sans parfums irritants, et sélectionnés en fonction d’une éventuelle pathologie sous-jacente (acné rétentionnelle, peau sèche atopique, rosacée ou hyperpigmentation). Ces soins accompagnent l’hygiène et le confort de la peau sans jamais remplacer un traitement médical de fond lorsqu’une maladie est diagnostiquée.",
        "تتميز العناية الطبية بالوجه في عيادة الجلد بسبقها بتقييم طبي لطبيعة البشرة؛ فتُختار مستحضرات طبية غير سادة للمسام وخالية من العطور المهيّجة ومناسبة لأي حالة جلدية مصاحبة مثل حب الشباب الاحتباسي أو الجفاف أو التصبغات، وذلك كدعم تكميلي لا يعوض العلاج الدوائي عند وجود مرض جلدي.",
      ),
      keyPoints: [
        {
          title: t("Nettoyage de peau dermatologique", "تنظيف البشرة الطبي"),
          description: t(
            "Désincrustation douce des points noirs et excès de sébum sans traumatisme agressif susceptible de laisser des marques sur peaux mates.",
            "تنظيف لطيف للرؤوس السوداء والدهون الزائدة دون عصر عنيف قد يترك بقعاً داكنة على البشرة السمراء.",
          ),
        },
        {
          title: t("Réhydratation et apaisement", "الترطيب والتهدئة"),
          description: t(
            "Restauration du confort des peaux déshydratées par le soleil, la climatisation ou certains traitements médicaux asséchants.",
            "استعادة راحة البشرة الجافة بسبب الشمس أو المكيفات أو بعض الأدوية المجففة للجلد.",
          ),
        },
        {
          title: t("Préparation ou entretien", "التحضير والمتابعة"),
          description: t(
            "Peut s’inscrire en entretien saisonnier ou en préparation douce avant d’autres protocoles esthétiques.",
            "يمكن برمجتها كعناية دورية موسمية أو لتحضير البشرة بلطف.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Motifs de consultation", "متى نراجع العيادة"),
      title: t("Quand demander un soin du visage médical à Kénitra ?", "متى يُنصح بالعناية الطبية بالوجه في القنيطرة؟"),
      intro: t(
        "Vous pouvez aborder cette demande en consultation lorsque vous souhaitez un protocole sûr adapté à votre tolérance :",
        "تُناقش هذه الجلسات مع الطبيب في الحالات التالية:",
      ),
      signs: [
        t(
          "Points noirs, pores congestionnés et peau mixte à grasse nécessitant un nettoyage doux.",
          "انسداد المسام والرؤوس السوداء في البشرة المختلطة أو الدهنية.",
        ),
        t(
          "Peau sensible, déshydratée ou fragilisée ne supportant pas les soins de parfumerie classiques.",
          "بشرة حساسة أو جافة لا تتحمل مستحضرات التنظيف التقليدية.",
        ),
        t(
          "Souhait d’un entretien cutané encadré et de conseils personnalisés pour votre routine à domicile.",
          "الرغبة في تنظيف وترطيب تحت إشراف طبي مع ضبط الروتين المنزلي.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Déroulement du soin", "مراحل الجلسة"),
      title: t("Étapes habituelles et options complémentaires", "كيف تجري الجلسة وما هي الخيارات المماثلة؟"),
      intro: t(
        "Chaque étape est modulée selon la sensibilité et les besoins précis de votre épiderme.",
        "تُكيّف كل خطوة بحسب درجة حساسية البشرة واحتياجها الفعلي.",
      ),
      axes: [
        {
          title: t("1. Diagnostic de peau et nettoyage doux", "1. تقييم البشرة والتنظيف اللطيف"),
          description: t(
            "Observation du grain de peau et nettoyage sans décapage à l’aide d’un syndet dermatologique.",
            "معاينة حالة البشرة وتنظيفها بغسول طبي لطيف يحافظ على الحاجز الواقي.",
          ),
        },
        {
          title: t("2. Exfoliation légère ou extraction ciblée", "2. تقشير خفيف أو تنقية المسام"),
          description: t(
            "Exfoliation très douce adaptée à la tolérance et extraction hygiénique des comédons ouverts sans pression excessive.",
            "تقشير خفيف جداً وتنقية صحية للرؤوس السوداء دون إيذاء الجلد.",
          ),
        },
        {
          title: t("3. Masque apaisant et photoprotection", "3. قناع مهدئ وحماية شمسية"),
          description: t(
            "Application d’actifs hydratants et calmants (acide hyaluronique non réticulé, niacinamide, panthénol selon tolérance) puis SPF 50+.",
            "وضع مستحضرات مرطبة ومهدئة ثم واقي شمس SPF 50+ مع عودة فورية للنشاط اليومي.",
          ),
        },
        {
          title: t("4. Option hydro-dermabrasion : HydraFacial®", "4. خيار التنظيف المائي HydraFacial®"),
          description: t(
            "Si vous recherchez un protocole standardisé par aspiration douce et infusion de sérums, découvrez aussi HydraFacial®.",
            "إذا كنتم تبحثون عن تنظيف وترطيب بجهاز الشفط المائي اللطيف، تعرّفوا أيضاً على HydraFacial®.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/hydrafacial",
          relatedLabel: t("Découvrir HydraFacial®", "التعرف على HydraFacial®"),
        },
      ],
      medicalNote: t(
        "Les protocoles de soins du visage disponibles au cabinet sont précisés lors de la prise de rendez-vous ; en cas d’acné inflammatoire ou de dermatose active, le traitement médical reste prioritaire.",
        "تُحدد بروتوكولات العناية المتاحة عند حجز الموعد؛ وفي حال وجود حب شباب ملتهب أو مرض جلدي نشط تبقى الأولوية للعلاج الطبي.",
      ),
    },
    precautions: {
      eyebrow: t("Conseils pratiques", "إرشادات مهمة"),
      title: t("Précautions avant et après un soin du visage", "احتياطات قبل وبعد جلسة العناية بالوجه"),
      intro: t(
        "Quelques repères simples préservent l’équilibre du film hydrolipidique :",
        "تساعد هذه الإرشادات البسيطة على حفظ توازن البشرة:",
      ),
      items: [
        {
          title: t("Signaler vos traitements dermatologiques", "إخبار الطبيب أو المختص بعلاجاتكم"),
          description: t(
            "Informez toujours le cabinet si vous utilisez des rétinoïdes topiques, du peroxyde de benzoyle ou de l’isotrétinoïne orale afin d’éviter toute irritation.",
            "أخبروا العيادة دائماً إذا كنتم تستعملون كريمات مقشرة أو أدوية لحب الشباب لتفادي تهيج الجلد.",
          ),
        },
        {
          title: t("Éviter les gommages mécaniques agressifs", "تجنب الفرك والمقشرات القاسية"),
          description: t(
            "Ne multipliez pas les soins décapants à domicile dans les jours qui précèdent ou suivent la séance.",
            "لا تستخدموا مقشرات خشنة في الأيام التي تسبق الجلسة أو تليها.",
          ),
        },
        {
          title: t("Maintenir une routine simple et un SPF 50+", "روتين يومي بسيط وواقي شمس"),
          description: t(
            "Nettoyant doux, hydratant non comédogène et protection solaire suffisent le plus souvent au quotidien.",
            "يكفي غسول لطيف ومرطب لا يسد المسام وواقي شمس SPF 50+ للحفاظ على نضارة البشرة.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur les soins du visage médicaux", "أسئلتكم حول العناية الطبية بالوجه"),
      items: [
        {
          question: t(
            "Un soin du visage suffit-il à guérir l’acné ou les taches ?",
            "هل تكفي جلسات تنظيف الوجه وحدها لعلاج حب الشباب أو الكلف؟",
          ),
          answer: t(
            "Non. Un soin du visage améliore l’hygiène, l’hydratation et le confort de surface, mais ne remplace jamais une ordonnance dermatologique ou un protocole médical ciblé en cas d’acné modérée à sévère ou de mélasma.",
            "لا، تساعد هذه الجلسات على نظافة المسام وترطيب السطح، لكنها لا تغني عن الوصفة الطبية أو العلاج الموجه لحب الشباب أو الكلف.",
          ),
        },
        {
          question: t(
            "Peut-on faire un soin du visage pendant la grossesse ?",
            "هل يمكن إجراء عناية لطيفة بالوجه أثناء الحمل؟",
          ),
          answer: t(
            "Oui, des soins hydratants et apaisants doux sans acide salicylique concentré, sans rétinoïdes ni huiles essentielles irritantes peuvent être adaptés après avis du médecin.",
            "نعم، يمكن اختيار جلسات تنظيف وترطيب لطيفة خالية من الريتينويدات والأحماض القوية بعد استشارة الطبيب.",
          ),
        },
        {
          question: t(
            "Y a-t-il des rougeurs après la séance ?",
            "هل تبقى آثار احمرار بعد الجلسة؟",
          ),
          answer: t(
            "Si une extraction douce de comédons a été réalisée, de petites rougeurs localisées peuvent persister quelques heures avant de s’apaiser.",
            "في حال تنقية الرؤوس السوداء، قد يظهر احمرار موضعي خفيف لساعات قليلة ثم يزول.",
          ),
        },
        {
          question: t(
            "À quelle fréquence faire ce type d’entretien ?",
            "كل كم من الوقت يُنصح بتكرار هذه الجلسة؟",
          ),
          answer: t(
            "Selon le type de peau (souvent à chaque changement de saison ou tous les 1 à 2 mois pour les peaux mixtes à grasses), sans excès.",
            "بحسب نوع البشرة، غالباً مع تغير الفصول أو كل شهر إلى شهرين للبشرة المختلطة والدهنية دون إفراط.",
          ),
        },
        {
          question: t(
            "Comment savoir quel soin convient entre soin du visage, peeling et HydraFacial® ?",
            "كيف أختار بين التنظيف الطبي والتقشير و HydraFacial®؟",
          ),
          answer: t(
            "L’examen dermatologique au cabinet à Kénitra permet d’orienter directement vers la solution la plus utile et disponible selon l’état de votre peau.",
            "يساعدكم الفحص لدى طبيب الجلد في القنيطرة على اختيار الإجراء الأنسب والمتاح لحالتكم.",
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
          "American Academy of Dermatology (AAD) — Skin care routines and facial hygiene",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — العناية اليومية وتنظيف بشرة الوجه",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Cosmétologie et tolérance cutanée",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — مستحضرات العناية وتحمل البشرة",
        ),
      ],
    },
    related: {
      eyebrow: t("Soins associés", "روابط ذات صلة"),
      title: t("Autres soins du visage", "خيارات أخرى للعناية بالبشرة"),
      items: [
        {
          title: t("HydraFacial®", "هايدرافيشل (HydraFacial®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Hydro-dermabrasion douce par aspiration et infusion de sérums.",
            "عناية مائية لتنظيف المسام وترطيب البشرة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/hydrafacial",
        },
        {
          title: t("Dermaplaning", "ديرمابلانينج (Dermaplaning)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Exfoliation mécanique douce des cellules mortes et du duvet fin.",
            "تقشير سطحي لطيف لإزالة الخلايا الميتة والزغب.",
          ),
          path: "specialites/dermatologie-esthetique-laser/dermaplaning",
        },
        {
          title: t("Traitement de l’acné", "علاج حب الشباب"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Prise en charge médicale indispensable en cas d’acné active.",
            "العلاج الطبي الأساسي عند وجود بثور حب الشباب.",
          ),
          path: "specialites/dermatologie-medicale/acne",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Conseil peau & entretien", "استشارة العناية بالوجه"),
      title: t(
        "Planifier un soin du visage adapté au Centre Dr. Zanouni à Kénitra",
        "حجز استشارة العناية الطبية بالوجه في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Bénéficiez d’un avis dermatologique pour choisir des soins respectueux de votre peau.",
        "احصلوا على تقييم طبي لاختيار العناية الأنسب والأكثر أماناً لبشرتكم.",
      ),
    },
  },
  {
    slug: "hydrafacial",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "HydraFacial® à Kénitra | Dr. Zanouni",
      "جلسة هايدرافيشل HydraFacial® في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations sur le soin HydraFacial® (hydro-dermabrasion douce, extraction et hydratation). Soin d’entretien et disponibilité à confirmer à Kénitra.",
      "معلومات طبية حول جلسة هايدرافيشل HydraFacial® لتنظيف المسام وترطيب البشرة. تأكيد التوفر والملاءمة في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "HydraFacial® (hydro-dermabrasion douce)",
      "هايدرافيشل (HydraFacial®)",
    ),
    breadcrumbLabel: t("HydraFacial®", "هايدرافيشل HydraFacial®"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Soin d’entretien non invasif par hydro-dermabrasion associant nettoyage, exfoliation douce, extraction par aspiration et infusion de sérums hydratants. Disponibilité à confirmer au cabinet à Kénitra.",
      "عناية دورية لطيفة بتقنية الهيدرا-ديرمابريجن تجمع بين التنظيف والتقشير الخفيف وتنقية المسام بالشفط المائي مع ترطيب البشرة؛ يُؤكد توفرها في القنيطرة.",
    ),
    heroImage: "/images/journal-acne-nature-morte.webp",
    heroImageAlt: t(
      "Nature morte illustrant l’hydratation douce et le nettoyage cutané de type HydraFacial",
      "صورة توضيحية للعناية المائية والترطيب اللطيف لبشرة الوجه",
    ),
    secondaryImage: "/images/illustration-peau-hero.webp",
    secondaryImageAlt: t(
      "Illustration de la surface épidermique hydratée et des pores nettoyés en douceur",
      "رسم توضيحي لتنقية المسام وترطيب الطبقة السطحية للبشرة",
    ),
    reassurancePoints: [
      t("Hydro-dermabrasion douce sans éviction", "تنظيف مائي لطيف دون فترة نقاهة"),
      t("Soin d’entretien (non substitutif)", "عناية دورية لا تعوض العلاج الطبي"),
      t("Disponibilité à confirmer au cabinet", "تأكيد التوفر والملاءمة مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe du soin", "آلية العمل"),
      title: t("Comment se déroule la technologie HydraFacial® ?", "كيف تعمل تقنية هايدرافيشل HydraFacial®؟"),
      definition: t(
        "HydraFacial® est un protocole de soin d’entretien cutané réalisé à l’aide d’un appareil d’hydro-dermabrasion à embouts tourbillonnants jetables. Il enchaîne quatre temps doux : nettoyage et exfoliation superficielle, application d’une solution acide très légère pour décoller les impuretés, extraction indolore des comédons par aspiration contrôlée, puis infusion de sérums hydratants et antioxydants. Il complète l’hygiène cutanée mais ne remplace jamais un traitement médical dermatologique de fond.",
        "هايدرافيشل HydraFacial® بروتوكول عناية دورية بالبشرة يستخدم جهازاً مائياً برؤوس طبية ذات استخدام واحد، ويمر بمراحل متسلسلة: تنظيف وتقشير سطحي لطيف، ثم تليين الشوائب بمحلول خفيف، فشفط لطيف للرؤوس السوداء، وأخيراً تغذية البشرة بأمصال مرطبة ومضادة للأكسدة. وهو إجراء صيانة وعناية ولا يغني عن العلاج الطبي عند وجود مرض جلدي.",
      ),
      keyPoints: [
        {
          title: t("Extraction par aspiration douce", "تنقية المسام بالشفط اللطيف"),
          description: t(
            "Aide à désincruster points noirs et excès de sébum de la zone T sans pincement manuel agressif.",
            "يساعد على إزالة الرؤوس السوداء والدهون المتراكمة في الأنف والذقن دون ضغط يدوي مؤلم.",
          ),
        },
        {
          title: t("Éclat et hydratation immédiate", "نضارة وترطيب فوري"),
          description: t(
            "Convient particulièrement en soin d’entretien avant un événement ou aux changements de saison, sans aucune éviction sociale.",
            "مناسب كعناية دورية لإشراقة فورية أو مع تغير الفصول دون احمرار طويل أو توقف عن الأنشطة.",
          ),
        },
        {
          title: t("Limites cliniques claires", "حدود الإجراء"),
          description: t(
            "N’efface ni les cicatrices d’acné en creux, ni les rides profondes, ni un mélasma établi, et ne se substitue pas aux traitements médicaux de l’acné ou de la rosacée.",
            "لا يعالج الندبات الغائرة ولا التجاعيد العميقة ولا الكلف المترسخ، ولا يعوض الأدوية الموصوفة لحب الشباب أو الوردية.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications d’entretien", "الاستطبابات"),
      title: t("Dans quels cas envisager HydraFacial® à Kénitra ?", "متى يُناقش خيار HydraFacial® في القنيطرة؟"),
      intro: t(
        "Le dermatologue vérifie que la peau ne présente pas de dermatose inflammatoire active contre-indiquant l’aspiration ou les acides légers :",
        "يتحقق الطبيب من عدم وجود التهاب حاد يمنع الشفط أو المحاليل الخفيفة:",
      ),
      signs: [
        t(
          "Pores dilatés, excès de sébum et points noirs sur une peau sans poussée d’acné inflammatoire sévère.",
          "مسام متسعة وإفرازات دهنية ورؤوس سوداء دون التهاب شديد.",
        ),
        t(
          "Teint terne et peau déshydratée cherchant un soin doux sans peeling agressif.",
          "بشرة باهتة أو جافة تبحث عن تنظيف وترطيب لطيف دون تقشير قوي.",
        ),
        t(
          "Entretien régulier entre des protocoles médicaux ou esthétiques plus ciblés.",
          "عناية دورية للمحافظة على صفاء البشرة بين الجلسات الطبية الأخرى.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Étapes & alternatives", "مراحل الجلسة"),
      title: t("Déroulement d’une séance et suites normales", "كيف تجري جلسة HydraFacial® وما بعدها؟"),
      intro: t(
        "Une séance confortable d’une trentaine de minutes, suivie d’un retour immédiat aux activités.",
        "جلسة مريحة تستغرق نحو نصف ساعة تقريباً وتسمح بالعودة الفورية للحياة اليومية.",
      ),
      axes: [
        {
          title: t("1. Nettoyage et exfoliation douce", "1. التنظيف والتقشير اللطيف"),
          description: t(
            "Élimination des cellules mortes de surface grâce à l’embout hydro-dermabrasif et une solution nettoyante adaptée.",
            "إزالة الخلايا الميتة بلطف عبر التدفق المائي الموجه.",
          ),
        },
        {
          title: t("2. Solution acide légère et extraction", "2. تليين المسام والشفط المائي"),
          description: t(
            "Aspiration ciblée des impuretés des pores (notamment nez, front, menton) sans douleur ni marque.",
            "شفط لطيف للشوائب والزهم من المسام دون ألم أو خدوش.",
          ),
        },
        {
          title: t("3. Infusion hydratante et protection solaire", "3. الترطيب بالأمصال والحماية من الشمس"),
          description: t(
            "Apport d’actifs hydratants et apaisants, terminé par l’application d’un SPF 50+ ; une légère rougeur rosée s’estompe en moins d’une heure.",
            "تغذية البشرة بسيروم مرطب ثم واقي شمس SPF 50+، ويزول أي احمرار خفيف خلال أقل من ساعة.",
          ),
        },
        {
          title: t("4. Quand préférer un traitement médical ?", "4. متى يُفضل العلاج الطبي بدلاً عنه؟"),
          description: t(
            "En présence d’acné inflammatoire, de microkystes nombreux ou de taches pigmentaires marquées, un traitement médical ou un peeling dermatologique est plus adapté.",
            "في حال وجود حب شباب ملتهب أو تصبغات واضحة، تكون الأولوية للعلاج الدوائي أو التقشير الطبي.",
          ),
          relatedPath: "specialites/dermatologie-medicale/acne",
          relatedLabel: t("Voir le traitement médical de l’acné", "الاطلاع على علاج حب الشباب الطبي"),
        },
      ],
      medicalNote: t(
        "La disponibilité du dispositif HydraFacial® authentique au cabinet est à confirmer auprès du secrétariat ; il s’agit d’un soin d’entretien complémentaire.",
        "يُرجى تأكيد توفر جهاز HydraFacial® لدى العيادة؛ ويُعد هذا الإجراء عناية دورية مساعدة لا تغني عن العلاج الطبي.",
      ),
    },
    precautions: {
      eyebrow: t("Précautions", "الاحتياطات"),
      title: t("Contre-indications et conseils simples", "موانع الاستعمال وإرشادات السلامة"),
      intro: t(
        "Bien que très doux, le soin doit être évité dans certaines situations cutanées :",
        "رغم لطافة الجلسة، يجب تجنبها في الحالات التالية:",
      ),
      items: [
        {
          title: t("Contre-indications à signaler", "الموانع الطبية"),
          description: t(
            "Acné nodulo-kystique sévère, rosacée inflammatoire en poussée, eczéma actif, herpès labial actif, coup de soleil récent ou allergie à un composant des sérums.",
            "حب الشباب العقدي الشديد، الوردية أو الإكزيما في مرحلة نشاط، الهربس النشط، أو حروق الشمس الحديثة.",
          ),
        },
        {
          title: t("Pause des rétinoïdes avant la séance", "توقف مؤقت عن الريتينويدات"),
          description: t(
            "Suspendez vos crèmes exfoliantes ou rétinoïdes 48 à 72 heures avant le rendez-vous si votre peau est sensible.",
            "أوقفوا الكريمات المقشرة أو الريتينويدات قبل الموعد بيومين إلى ثلاثة أيام للبشرة الحساسة.",
          ),
        },
        {
          title: t("SPF 50+ dès la sortie du cabinet", "واقي شمس SPF 50+ بعد الجلسة"),
          description: t(
            "Protégez votre peau fraîchement exfoliée et évitez les gommages à domicile durant les 3 jours suivants.",
            "استعملوا واقي شمس SPF 50+ وتجنبوا المقشرات المنزلية لمدة 3 أيام بعد الجلسة.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur HydraFacial®", "أسئلتكم حول جلسة هايدرافيشل"),
      items: [
        {
          question: t(
            "HydraFacial® suffit-il pour traiter l’acné ?",
            "هل تكفي جلسة HydraFacial® لعلاج حب الشباب؟",
          ),
          answer: t(
            "Non. Il aide à nettoyer les pores et limiter l’excès de sébum en surface dans les formes très légères, mais ne remplace jamais les traitements médicaux prescrits contre l’acné inflammatoire ou hormonale.",
            "لا، فهو يساعد في تنظيف المسام السطحية فقط، ولا يغني أبداً عن الأدوية الطبية الموصوفة لعلاج حب الشباب الالتهابي أو الهرموني.",
          ),
        },
        {
          question: t(
            "Y a-t-il des rougeurs ou une éviction sociale après ?",
            "هل يسبب احمراراً أو يتطلب البقاء في المنزل؟",
          ),
          answer: t(
            "Non, il n’y a aucune éviction sociale ; la peau paraît simplement plus fraîche, avec parfois une discrète rougeur rosée qui disparaît en moins d’une heure.",
            "لا، لا يتطلب أي فترة نقاهة؛ بل تبدو البشرة منتعشة مع احمرار خفيف جداً يزول في أقل من ساعة إن وُجد.",
          ),
        },
        {
          question: t(
            "Convient-il aux peaux mates et sensibles ?",
            "هل يناسب البشرة القمحية والحساسة؟",
          ),
          answer: t(
            "Oui, les embouts et solutions sont modulables et n’impliquent pas d’énergie thermique, ce qui le rend bien toléré sur tous les phototypes en l’absence de poussée inflammatoire.",
            "نعم، نظراً لعدم استخدام حرارة الليزر وإمكانية ضبط قوة الشفط، يتحمله مختلف ألوان البشرة ما لم يوجد التهاب حاد.",
          ),
        },
        {
          question: t(
            "Quelle différence avec un peeling chimique médical ?",
            "ما الفرق بين HydraFacial® والتقشير الكيميائي الطبي؟",
          ),
          answer: t(
            "HydraFacial® privilégie le nettoyage par aspiration et l’hydratation immédiate en surface, tandis que le peeling chimique médical utilise des acides dosés pour renouveler plus activement l’épiderme sur des taches ou microkystes.",
            "يركز HydraFacial® على التنظيف المائي والترطيب السطحي الفوري، بينما يعتمد التقشير الكيميائي الطبي على أحماض بتركيزات موجهة للتصبغات أو الرؤوس المغلقة.",
          ),
        },
        {
          question: t(
            "Le soin est-il disponible au cabinet à Kénitra ?",
            "هل تتوفر جلسات HydraFacial® في العيادة بالقنيطرة؟",
          ),
          answer: t(
            "Contactez directement le Centre Dr. Zanouni à Kénitra pour confirmer la disponibilité de l’équipement et des soins du visage proposés.",
            "تواصلوا مع عيادة الدكتور الزنوني بالقنيطرة لتأكيد توفر الجهاز وجلسات العناية المتاحة.",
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
          "American Academy of Dermatology (AAD) — Hydradermabrasion and superficial skin maintenance",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — التنظيف المائي والعناية الدورية بالبشرة",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Place des soins cosmétologiques en dermatologie",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — دور العناية التلطيفية إلى جانب العلاج الطبي",
        ),
      ],
    },
    related: {
      eyebrow: t("Soins associés", "روابط ذات صلة"),
      title: t("Autres soins du visage et de l’éclat", "علاجات أخرى للبشرة والنضارة"),
      items: [
        {
          title: t("Soins du visage médicaux", "العناية الطبية بالوجه"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Nettoyage dermatologique personnalisé sans appareil spécifique.",
            "تنظيف طبي مخصص وفق احتياجات كل بشرة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/soins-visage",
        },
        {
          title: t("Peelings chimiques médicaux", "التقشير الكيميائي الطبي"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Action plus ciblée sur les taches brunes et microkystes.",
            "عناية أعمق للبقع الداكنة والحبوب الاحتباسية.",
          ),
          path: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
        },
        {
          title: t("Dermaplaning", "ديرمابلانينج (Dermaplaning)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Exfoliation mécanique douce des squames et du duvet fin.",
            "تقشير لطيف لإزالة الخلايا الميتة والزغب الناعم.",
          ),
          path: "specialites/dermatologie-esthetique-laser/dermaplaning",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Soin d’entretien", "عناية دورية بالبشرة"),
      title: t(
        "Renseignements sur HydraFacial® au Centre Dr. Zanouni à Kénitra",
        "استشارة HydraFacial® في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Contactez le cabinet pour confirmer la disponibilité et vérifier si ce soin d’entretien convient à votre peau.",
        "تواصلوا مع العيادة لتأكيد توفر الجهاز ومعرفة مدى ملاءمته لبشرتكم.",
      ),
    },
  },
  {
    slug: "traitement-capillaire-prp",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Traitement capillaire PRP à Kénitra | Dr. Zanouni",
      "علاج الشعر بالبلازما PRP في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations médicales sur le PRP capillaire (plasma riche en plaquettes autologue) en adjuvant de l’alopécie débutante à modérée au Centre Dr. Zanouni à Kénitra.",
      "معلومات طبية حول حقن البلازما للشعر PRP كعلاج مساعد في حالات التساقط المبكر والمتوسط. تأكيد التوفر والملاءمة في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Traitement capillaire par PRP",
      "علاج الشعر بالبلازما الغنية بالصفائح (PRP)",
    ),
    breadcrumbLabel: t("PRP capillaire", "البلازما للشعر PRP"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Le plasma riche en plaquettes autologue (issu de votre propre sang) est étudié en traitement adjuvant de certaines alopécies débutantes à modérées avec follicules encore actifs. Indication et disponibilité confirmées à Kénitra.",
      "تعتمد تقنية PRP على استخلاص البلازما الغنية بالصفائح من دم المريض نفسه، وتُستعمل كإجراء داعم في حالات ترقق الشعر المبكر إلى المتوسط ما دامت البصيلات حية؛ ويتم تقييم ملاءمتها وتوفرها في القنيطرة.",
    ),
    heroImage: "/images/affection-cheveux-3d.webp",
    heroImageAlt: t(
      "Illustration médicale de la stimulation folliculaire du cuir chevelu par facteurs de croissance autologues",
      "رسم طبي توضيحي لدعم بصيلات الشعر النشطة بالبلازما الغنية بالصفائح",
    ),
    secondaryImage: "/images/journal-cheveux-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant les soins capillaires doux en complément du suivi médical",
      "صورة توضيحية للعناية اللطيفة بالشعر وفروة الرأس",
    ),
    reassurancePoints: [
      t("Plasma autologue (propre sang du patient)", "بلازما ذاتية مستخلصة من دم المريض نفسه"),
      t("Adjuvant sur alopécie débutante à modérée", "علاج مساعد للترقق المبكر إلى المتوسط"),
      t("Bilan capillaire médical préalable", "فحص طبي مسبق لاستبعاد الأسباب الأخرى"),
    ],
    understand: {
      eyebrow: t("Principe biologique", "آلية العمل"),
      title: t("Comment agit le PRP capillaire et quelles sont ses limites ?", "كيف تعمل البلازما للشعر (PRP) وما هي حدودها؟"),
      definition: t(
        "Le PRP (Plasma Riche en Plaquettes) est obtenu par prélèvement sanguin veineux suivi d’une centrifugation stérile qui concentre les plaquettes du patient dans un faible volume de plasma. Réinjecté par micro-injections dans le cuir chevelu, il libère localement des facteurs de croissance autologues visant à soutenir la vascularisation périfolliculaire et la vitalité de follicules miniaturisés encore présents. Il s’agit d’un traitement adjuvant qui ne crée pas de nouveaux follicules sur une zone totalement glabre.",
        "يُحضّر PRP بسحب عينة دم بسيطة من المريض وفصلها بجهاز طرد مركزي معقم لتركيز الصفائح الدموية في البلازما. وعند إعادة حقنها موضعياً في فروة الرأس، تطلق عوامل نمو طبيعية تدعم تغذية البصيلات الضعيفة الموجودة أصلاً. وتُعد البلازما إجراءً مساعداً وليس بديلاً عن الأدوية المرجعية، ولا تنبت شعراً جديداً في مناطق صلع أملس خالٍ تماماً من البصيلات.",
      ),
      keyPoints: [
        {
          title: t("Indication principale : alopécie androgénétique précoce", "الاستطباب الرئيسي: الصلع الوراثي المبكر"),
          description: t(
            "Proposé surtout chez l’homme ou la femme présentant un affinement débutant à modéré (miniaturisation), idéalement en appui d’un traitement médical validé.",
            "يُقترح غالباً لدى النساء والرجال في مراحل الترقق المبكر أو المتوسط بالتوازي مع العلاج الدوائي المعتمد.",
          ),
        },
        {
          title: t("Inefficace sur zone totalement glabre", "لا يغني عن الزراعة في الصلع الكامل"),
          description: t(
            "Lorsqu’une zone est lisse et dépourvue de follicules vivants (ou en cas d’alopécie cicatricielle définitive), le PRP ne permet pas de faire repousser des cheveux.",
            "في المناطق الملساء الخالية من البصيلات أو حالات التندب الدائم للفروة، لا تعطي البلازما أي نمو للشعر.",
          ),
        },
        {
          title: t("Bilan causal indispensable avant", "تشخيص السبب أولاً"),
          description: t(
            "Une chute de cheveux liée à une carence en fer, un trouble thyroïdien ou une pelade relève d’abord de son traitement étiologique.",
            "إذا كان التساقط ناتجاً عن نقص الحديد أو اضطراب الغدة الدرقية أو الثعلبة، فتُعالج تلك الأسباب أولاً.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications cliniques", "متى نراجع الطبيب"),
      title: t("Dans quels cas envisager le PRP capillaire à Kénitra ?", "متى يُناقش خيار البلازما للشعر في القنيطرة؟"),
      intro: t(
        "Une consultation dermatologique avec examen du cuir chevelu (trichoscopie) et bilan sanguin préalable est obligatoire :",
        "تسبق أي جلسة PRP استشارة طبية لفحص الفروة بالمنظار وطلب التحاليل اللازمة:",
      ),
      signs: [
        t(
          "Diminution progressive du calibre des cheveux (raie élargie ou recul modéré des golfes) avec follicules toujours visibles.",
          "ترقق تدريجي للشعر أو اتساع الفرق الوسطي مع استمرار وجود بصيلات حية.",
        ),
        t(
          "Volonté de renforcer un traitement médical de fond déjà instauré (comme le minoxidil).",
          "الرغبة في دعم العلاج الطبي الأساسي لتساقط الشعر وتحسين جودته.",
        ),
        t(
          "Intolérance ou recherche d’un complément autologue sans molécule de synthèse supplémentaire.",
          "البحث عن إجراء داعم ذاتي من دم المريض نفسه عند عدم تحمل بعض المستحضرات.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل الجلسة"),
      title: t("Déroulement d’une séance de PRP et rythme habituel", "كيف تجري جلسة البلازما للشعر وما بعدها؟"),
      intro: t(
        "L’acte est réalisé en conditions d’asepsie stricte, de la prise de sang jusqu’aux micro-injections.",
        "تُجرى كل خطوات الجلسة في ظروف تعقيم طبي صارمة من سحب الدم وحتى الحقن.",
      ),
      axes: [
        {
          title: t("1. Bilan capillaire préalable", "1. الفحص الطبي والتحاليل المسبقة"),
          description: t(
            "Vérification du type d’alopécie, de la numération plaquettaire (NFS) et de l’absence de trouble de la coagulation.",
            "تشخيص نوع التساقط والتأكد من سلامة تعداد الصفائح الدموية وعدم وجود اضطراب في التخثر.",
          ),
          relatedPath: "specialites/dermatologie-medicale/chute-cheveux-alopecie",
          relatedLabel: t("Voir le bilan de chute de cheveux", "الاطلاع على فحص تساقط الشعر"),
        },
        {
          title: t("2. Prélèvement et centrifugation stérile", "2. سحب الدم والفصل المخبري المعقم"),
          description: t(
            "Prise de sang au bras dans un tube stérile dédié puis centrifugation pour isoler le plasma concentré en plaquettes.",
            "سحب عينة دم بسيطة وفصلها في أنابيب طبية معقمة لاستخلاص البلازما المركزة بالصفائح.",
          ),
        },
        {
          title: t("3. Micro-injections dans le cuir chevelu", "3. الحقن الموضعي في فروة الرأس"),
          description: t(
            "Désinfection du cuir chevelu et injections superficielles millimétrées ; une sensibilité transitoire du cuir chevelu pendant 24 h est normale.",
            "تعقيم فروة الرأس وحقن البلازما بجرعات دقيقة جداً، مع إحساس عابر بشد أو تحسس بسيط ليوم واحد.",
          ),
        },
        {
          title: t("4. Séances répétées et évaluation", "4. وتيرة الجلسات والتقييم"),
          description: t(
            "Protocole fréquent de 3 séances espacées d’environ 4 à 6 semaines, puis évaluation objective de la densité avant un éventuel entretien.",
            "غالباً ما تُبرمج 3 جلسات أولية بفاصل شهر ثم تقييم موضوعي للاستجابة قبل أي جلسات متابعة.",
          ),
        },
      ],
      medicalNote: t(
        "La disponibilité du PRP capillaire au cabinet est à confirmer lors du rendez-vous ; la réponse varie selon l’âge, l’ancienneté de la chute et la régularité du traitement de fond.",
        "يُرجى تأكيد توفر جلسات البلازما للشعر لدى العيادة؛ وتختلف الاستجابة من شخص لآخر ولا يمكن ضمان نتائج موحدة.",
      ),
    },
    precautions: {
      eyebrow: t("Sécurité médicale", "الاحتياطات"),
      title: t("Contre-indications et consignes autour de la séance", "موانع الاستعمال وإرشادات ما قبل وبعد الجلسة"),
      intro: t(
        "Parce qu’il utilise les plaquettes sanguines du patient, le PRP comporte des contre-indications hématologiques et infectieuses précises :",
        "نظراً لاعتماده على الصفائح الدموية للمريض، توجد ضوابط وموانع طبية دقيقة:",
      ),
      items: [
        {
          title: t("Contre-indications absolues ou relatives", "الموانع الطبية"),
          description: t(
            "Troubles de la coagulation ou thrombopénie (plaquettes basses), traitement anticoagulant lourd, maladie hématologique ou cancéreuse active, infection du cuir chevelu ou grossesse.",
            "اضطرابات تخثر الدم أو نقص الصفائح، تناول مميعات دموية قوية، أمراض الدم أو الأورام النشطة، التهاب فروة الرأس أو الحمل.",
          ),
        },
        {
          title: t("Avant la séance : cheveux propres, éviter AINS", "قبل الجلسة: شعر نظيف وتجنب مضادات الالتهاب"),
          description: t(
            "Venez les cheveux propres sans produits coiffants et signalez toute prise récente d’anti-inflammatoires (AINS) ou d’aspirine.",
            "يُرجى الحضور بشعر نظيف خالٍ من الزيوت ومثبتات الشعر، وإخبار الطبيب بأي أدوية مضادة للالتهاب.",
          ),
        },
        {
          title: t("Après la séance : patience 24–48 h avant lavage", "بعد الجلسة: تأجيل غسل الشعر 24 ساعة"),
          description: t(
            "Évitez shampooing, coloration, piscine, sauna, hammam et sport intense pendant 24 à 48 heures.",
            "تجنبوا غسل الشعر أو الصبغة أو الحمام الساخن أو الرياضة القوية لمدة 24 إلى 48 ساعة.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le PRP capillaire", "أسئلتكم حول البلازما للشعر (PRP)"),
      items: [
        {
          question: t(
            "Le PRP permet-il de faire repousser des cheveux sur une calvitie complète ?",
            "هل ينبت PRP الشعر في مناطق الصلع الكامل؟",
          ),
          answer: t(
            "Non. Le PRP ne crée pas de nouveaux follicules : il agit uniquement comme soutien sur des zones encore chevelues en cours d’affinage (alopécie débutante à modérée). Sur zone totalement glabre, seule une greffe capillaire peut être discutée.",
            "لا، فالبلازما لا تخلق بصيلات جديدة بل تدعم البصيلات الضعيفة التي ما زالت موجودة؛ أما الصلع الكامل الخالي من البصيلات فلا يستجيب لها.",
          ),
        },
        {
          question: t(
            "Y a-t-il un risque d’allergie ou de rejet ?",
            "هل يوجد خطر تحسس أو رفض من الجسم؟",
          ),
          answer: t(
            "Le plasma étant autologue (prélevé sur vous-même), le risque d’allergie ou de rejet immunitaire est quasiment nul lorsque la préparation est réalisée dans un kit stérile homologué.",
            "نظراً لأن البلازما مستخلصة من دم المريض نفسه وباستخدام أنابيب معقمة مخصصة، فإن احتمال التحسس أو الرفض يكاد يكون معدوماً.",
          ),
        },
        {
          question: t(
            "Combien de temps faut-il pour observer un résultat ?",
            "متى تبدأ ملاحظة التحسن بعد جلسات PRP؟",
          ),
          answer: t(
            "En raison du cycle pilaire, une diminution de la chute et une amélioration de la qualité du cheveu s’apprécient généralement entre 3 et 6 mois après le début du protocole.",
            "بسبب بطء دورة نمو الشعر، يُقيّم تراجع التساقط وتحسن سماكة الشعر عادة بعد 3 إلى 6 أشهر من بدء الجلسات.",
          ),
        },
        {
          question: t(
            "Faut-il continuer ses lotions médicales (comme le minoxidil) ?",
            "هل يجب الاستمرار في البخاخات أو الأدوية الطبية مع البلازما؟",
          ),
          answer: t(
            "Le plus souvent oui, car le PRP est un traitement adjuvant : le dermatologue adapte l’association thérapeutique lors du suivi.",
            "نعم في الغالب، لأن البلازما تُستخدم كعامل داعم، ويضبط طبيب الجلد الجمع بينها وبين العلاج الطبي الأساسي.",
          ),
        },
        {
          question: t(
            "Le PRP capillaire est-il disponible au cabinet à Kénitra ?",
            "هل يتوفر علاج الشعر بالبلازما في العيادة بالقنيطرة؟",
          ),
          answer: t(
            "Confirmez la disponibilité du protocole auprès du secrétariat et réalisez d’abord un bilan capillaire avec le Dr. Zanouni.",
            "يُرجى تأكيد توفر الإجراء لدى العيادة بالقنيطرة والبدء أولاً باستشارة فحص تساقط الشعر.",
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
          "American Academy of Dermatology (AAD) — Platelet-rich plasma (PRP) for hair loss",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — البلازما الغنية بالصفائح لعلاج تساقط الشعر",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Prise en charge des alopécies",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — تدبير حالات تساقط الشعر",
        ),
      ],
    },
    related: {
      eyebrow: t("Parcours capillaire", "روابط ذات صلة"),
      title: t("Sujets capillaires et cutanés associés", "مواضيع مرتبطة بالشعر والبشرة"),
      items: [
        {
          title: t("Chute de cheveux (alopécie)", "تساقط الشعر (الثعلبة)"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Bilan médical complet et recherche de carences avant tout PRP.",
            "الفحص الطبي الكامل والتحاليل الضرورية قبل أي جلسة بلازما.",
          ),
          path: "specialites/dermatologie-medicale/chute-cheveux-alopecie",
        },
        {
          title: t("Microneedling médical", "الوخز بالإبر الدقيقة"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Stimulation mécanique cutanée en dermatologie esthétique.",
            "تحفيز ميكانيكي لطبقات الجلد في العناية التجميلية.",
          ),
          path: "specialites/dermatologie-esthetique-laser/microneedling",
        },
        {
          title: t("Psoriasis du cuir chevelu", "صدفية فروة الرأس"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Traiter d’abord toute inflammation du cuir chevelu.",
            "علاج التهاب فروة الرأس وقشورها قبل أي إجراء تحفيزي.",
          ),
          path: "specialites/dermatologie-medicale/psoriasis",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan capillaire & PRP", "استشارة تساقط الشعر"),
      title: t(
        "Évaluer le PRP capillaire au Centre Dr. Zanouni à Kénitra",
        "استشارة البلازما للشعر في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Prenez rendez-vous pour examiner votre cuir chevelu et vérifier si le PRP est indiqué en complément.",
        "احجزوا موعداً لفحص فروة الرأس ومعرفة مدى ملاءمة جلسات PRP لحالتكم.",
      ),
    },
  },
];
