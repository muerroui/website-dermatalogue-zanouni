import type { Locale } from "@/lib/site";
import type { LocalizedText } from "@/lib/specialty-pillars";
import { aestheticInjectablesTopics } from "@/lib/topics/aesthetic-injectables";
import { aestheticLasersPart1 } from "@/lib/topics/aesthetic-lasers-1";
import { aestheticLasersPart2 } from "@/lib/topics/aesthetic-lasers-2";
import { aestheticSkinHairTopics } from "@/lib/topics/aesthetic-skin-hair";
import { aestheticTopicsPart1 } from "@/lib/topics/aesthetic-topics-1";
import { medicalTopicsPart1 } from "@/lib/topics/medical-topics-1";
import { medicalTopicsPart2 } from "@/lib/topics/medical-topics-2";
import { surgicalTopics } from "@/lib/topics/surgical-topics";
import { supplementaryTopics } from "@/lib/topics/supplementary-topics";
import { additionalMedicalTopics } from "@/lib/topics/additional-medical-topics";

export type SpecialtyTopicKind = "condition" | "procedure";

export interface TopicKeyPoint {
  title: LocalizedText;
  description: LocalizedText;
  type?: "avoid" | "recommend" | "neutral";
}

export interface TopicTreatmentAxis {
  title: LocalizedText;
  description: LocalizedText;
  relatedPath?: string;
  relatedLabel?: LocalizedText;
}

export interface TopicFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface TopicRelatedLink {
  title: LocalizedText;
  pillarTitle: LocalizedText;
  description: LocalizedText;
  path: string;
}

export interface SpecialtyTopic {
  slug: string;
  pillarSlug: "dermatologie-medicale" | "dermatologie-chirurgicale" | "dermatologie-esthetique-laser";
  kind: SpecialtyTopicKind;
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
  title: LocalizedText;
  breadcrumbLabel: LocalizedText;
  eyebrow: LocalizedText;
  heroIntro: LocalizedText;
  heroImage: string;
  heroImageAlt: LocalizedText;
  secondaryImage: string;
  secondaryImageAlt: LocalizedText;
  reassurancePoints: [LocalizedText, LocalizedText, LocalizedText];
  understand: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    definition: LocalizedText;
    keyPoints: [TopicKeyPoint, TopicKeyPoint, ...TopicKeyPoint[]];
  };
  whenToConsult: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    intro: LocalizedText;
    signs: LocalizedText[];
  };
  careAndTreatments: {
    layout?: "steps" | "cards";
    eyebrow: LocalizedText;
    title: LocalizedText;
    intro: LocalizedText;
    axes: TopicTreatmentAxis[];
    medicalNote: LocalizedText;
  };
  precautions: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    intro: LocalizedText;
    items: [TopicKeyPoint, TopicKeyPoint, TopicKeyPoint];
  };
  faq: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    items: TopicFaqItem[];
  };
  eeat: {
    reviewed?: boolean;
    authorName: string;
    roleLabel: LocalizedText;
    validatedPrefix: LocalizedText;
    updatedAtIso: string;
    updatedLabel: LocalizedText;
    sourcesLabel: LocalizedText;
    sources: LocalizedText[];
  };
  related: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    items: [TopicRelatedLink, TopicRelatedLink, ...TopicRelatedLink[]];
  };
  finalCta: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    description: LocalizedText;
  };
}

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });

export const specialtyTopicCopy = {
  fr: {
    home: "Accueil",
    booking: "Prendre rendez-vous",
    secondaryHeroCta: "Voir les traitements",
    contactCabinet: "Contacter le cabinet",
    anchorsLabel: "Sommaire de la page",
    anchors: {
      understand: "Comprendre",
      consult: "Quand consulter",
      treatments: "Traitements",
      precautions: "Conseils",
      faq: "FAQ",
    },
    exploreLink: "Découvrir la fiche",
    relatedTopicLink: "En savoir plus",
  },
  ar: {
    home: "الرئيسية",
    booking: "حجز موعد",
    secondaryHeroCta: "الاطلاع على العلاجات",
    contactCabinet: "التواصل مع العيادة",
    anchorsLabel: "فهرس الصفحة",
    anchors: {
      understand: "فهم الحالة",
      consult: "متى نستشير",
      treatments: "العلاجات",
      precautions: "نصائح يومية",
      faq: "الأسئلة الشائعة",
    },
    exploreLink: "عرض التفاصيل",
    relatedTopicLink: "اكتشف المزيد",
  },
} satisfies Record<Locale, unknown>;

const acneTopic: SpecialtyTopic = {
    slug: "acne",
    pillarSlug: "dermatologie-medicale",
    kind: "condition",
    metaTitle: t(
      "Traitement de l’acné à Kénitra | Dr. Zanouni — Dermatologue",
      "علاج حب الشباب في القنيطرة | د. الزنوني — طبيب الجلد",
    ),
    metaDescription: t(
      "Diagnostic et prise en charge de l’acné (adolescent, adulte, hormonale) et des cicatrices d’acné au Centre de Dermatologie Dr. Zanouni à Kénitra. Prenez rendez-vous.",
      "تشخيص وعلاج حب الشباب لدى المراهقين والبالغين وآثار الندبات في مركز الدكتور الزنوني للأمراض الجلدية بالقنيطرة. احجزوا موعدكم الآن.",
    ),
    title: t(
      "Traitement de l’acné",
      "تشخيص وعلاج حب الشباب",
    ),
    breadcrumbLabel: t("Acné", "حب الشباب"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Bénéficiez d’un diagnostic dermatologique précis et d’un protocole de traitement progressif adapté à votre peau au cabinet à Kénitra.",
      "استفيدوا من تشخيص جلدي دقيق وبروتوكول علاجي تدريجي مخصص لبشرتكم في عيادتنا بالقنيطرة.",
    ),
    heroImage: "/images/affection-acne-3d.webp",
    heroImageAlt: t(
      "Illustration médicale de la structure cutanée et des follicules pilo-sébacés concernés par l’acné",
      "رسم طبي توضيحي لبنية الجلد وبصيلات الشعر والغدد الدهنية المتأثرة بحب الشباب",
    ),
    secondaryImage: "/images/journal-acne-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant une routine de soins dermatologiques doux et apaisants",
      "صورة فنية تجسد روتيناً لطيفاً ومهدئاً للعناية بالبشرة",
    ),
    reassurancePoints: [
      t("Adolescents & adultes", "للمراهقين والبالغين"),
      t("Protocole personnalisé", "بروتوكول علاجي مخصص"),
      t("Prévention des cicatrices", "الوقاية من الندبات والبقع"),
    ],
    understand: {
      eyebrow: t("Diagnostic dermatologique", "التشخيص الطبي"),
      title: t("Comprendre l’acné et ses mécanismes", "فهم حب الشباب وأسبابه"),
      definition: t(
        "L’acné est une affection inflammatoire chronique du follicule pilo-sébacé. Elle associe une production excessive de sébum, une obstruction des pores et une inflammation locale. Qu’il s’agisse d’acné juvénile, d’acné de la femme adulte ou d’acné hormonale, l’identification du type de lésions — points noirs, comédons fermés (microkystes), papules, pustules ou nodules — permet d’éviter les taches brunes post-inflammatoires et les cicatrices d’acné.",
        "حب الشباب حالة التهابية مزمنة تصيب بصيلات الشعر والغدد الدهنية، وتنتج عن زيادة إفراز الدهون وانسداد المسام وتفاعل التهابي موضعي. وسواء تعلق الأمر بحب الشباب لدى المراهقين أو البالغين أو حب الشباب الهرموني، فإن تحديد نوع الآفات — كالرؤوس السوداء أو البيضاء أو البثور الحمراء أو العقد العميقة — يتيح التدخل المبكر لتفادي البقع الداكنة والندبات الدائمة.",
      ),
      keyPoints: [
        {
          title: t("Formes cliniques variées", "أشكال سريرية متعددة"),
          description: t(
            "Acné rétentionnelle (points noirs, microkystes), acné inflammatoire (boutons rouges, pustules) ou formes mixtes et nodulaires.",
            "حب الشباب الاحتباسي (رؤوس سوداء وبيضاء)، أو الالتهابي (بثور حمراء وصديدية)، أو الأشكال المختلطة والعقدية.",
          ),
        },
        {
          title: t("Zones les plus touchées", "المناطق الأكثر تأثراً"),
          description: t(
            "Visage (front, joues, menton et mâchoire dans l’acné hormonale), mais aussi dos, décolleté et épaules.",
            "الوجه (الجبهة والخدان والذقن وخط الفك في حب الشباب الهرموني)، إضافة إلى الظهر والصدر والكتفين.",
          ),
        },
        {
          title: t("Profils concernés", "الفئات المعنية"),
          description: t(
            "Adolescents dès la puberté, jeunes adultes et femmes adultes confrontées à des poussées tardives ou récidivantes.",
            "المراهقون منذ البلوغ، والشباب، والنساء البالغات اللواتي يعانين من نوبات متأخرة أو متكررة.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Signes d’alerte", "دواعي الاستشارة"),
      title: t("Quand consulter pour de l’acné à Kénitra ?", "متى تستشير طبيب الجلد بشأن حب الشباب في القنيطرة؟"),
      intro: t(
        "Une prise en charge précoce limite l’inflammation et réduit le risque de marques durables. Il est recommandé de consulter dans les situations suivantes :",
        "يساعد التدخل الطبي المبكر على تهدئة الالتهاب وتقليل خطر الآثار الدائمة. يُنصح بالاستشارة في الحالات التالية:",
      ),
      signs: [
        t(
          "Les points noirs, microkystes ou boutons persistent ou s’aggravent malgré une routine cosmétique adaptée.",
          "استمرار الرؤوس السوداء أو البثور أو تفاقمها رغم استخدام روتين عناية مناسب.",
        ),
        t(
          "Des lésions profondes, douloureuses ou nodulaires apparaissent sur le visage, le dos ou le buste.",
          "ظهور آفات عميقة أو مؤلمة أو عقدية على الوجه أو الظهر أو أعلى الصدر.",
        ),
        t(
          "L’acné laisse des taches brunes (hyperpigmentation) ou des cicatrices en creux sur la peau.",
          "ترك البثور لبقع داكنة أو ندبات غائرة تؤثر في ملمس البشرة.",
        ),
        t(
          "Des poussées d’acné adulte ou hormonale surviennent régulièrement, notamment sur le bas du visage.",
          "تكرر نوبات حب الشباب لدى البالغين أو المرتبطة بالتغيرات الهرمونية، خصوصاً أسفل الوجه.",
        ),
        t(
          "La gêne esthétique ou l’inconfort cutané affecte votre quotidien et votre confiance.",
          "تأثير الحالة على راحتكم اليومية أو ثقتكم بأنفسكم.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Prise en charge & traitements", "الرعاية والخيارات العلاجية"),
      title: t("Quels traitements contre l’acné et ses cicatrices ?", "ما هي علاجات حب الشباب وآثاره؟"),
      intro: t(
        "Chaque peau réagit différemment. Après examen clinique, le traitement associe selon les besoins des soins médicaux ciblés et, une fois l’inflammation apaisée, des actes complémentaires sur les marques.",
        "تختلف استجابة كل بشرة؛ لذلك يجمع العلاج بعد الفحص السريري بين الأدوية الموجهة، وعند استقرار الالتهاب يمكن اللجوء إلى جلسات تكميلية لتحسين الآثار.",
      ),
      axes: [
        {
          title: t("Traitements médicaux locaux", "العلاجات الطبية الموضعية"),
          description: t(
            "Crèmes et gels sur prescription (rétinoïdes, peroxyde de benzoyle, acide azélaïque ou antibiotiques locaux) pour désincruster les pores et calmer l’inflammation.",
            "مستحضرات طبية موضعية موصوفة طبياً لتنظيم تجدد الخلايا وفتح المسام وتخفيف الالتهاب الموضعي.",
          ),
        },
        {
          title: t("Traitements par voie orale", "العلاجات الدوائية عن طريق الفم"),
          description: t(
            "Envisagés selon la sévérité ou la résistance aux soins locaux : cures ciblées, régulation hormonale ou traitements de fond sous stricte surveillance médicale.",
            "تُدرس بحسب شدة الحالة أو عدم الاستجابة للعلاجات الموضعية، وتشمل علاجات مضادة للالتهاب أو تنظيم هرموني تحت إشراف طبي دقيق.",
          ),
        },
        {
          title: t("Peelings dermatologiques au cabinet", "التقشير الطبي في العيادة"),
          description: t(
            "Nettoyage en profondeur des microkystes, régulation du sébum et atténuation des taches brunes post-acné lorsque l’inflammation est maîtrisée.",
            "يساعد على تنقية المسام العميقة وتنظيم الإفرازات الدهنية وتخفيف البقع الداكنة بعد استقرار الالتهاب.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
          relatedLabel: t("Découvrir les peelings chimiques", "اكتشفوا التقشير الكيميائي"),
        },
        {
          title: t("Prise en charge des marques & cicatrices", "علاج الآثار والندبات"),
          description: t(
            "Une fois l’acné stabilisée, des techniques comme le microneedling ou le laser fractionné peuvent être discutées pour lisser le grain de peau.",
            "بعد السيطرة على حب الشباب النشط، يمكن مناقشة تقنيات مثل الوخز بالإبر الدقيقة أو الليزر الجزئي لتحسين ملمس البشرة.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/microneedling",
          relatedLabel: t("Voir les soins des cicatrices (Microneedling)", "خيارات علاج الندبات (الوخز الدقيق)"),
        },
      ],
      medicalNote: t(
        "Le protocole exact, le choix des molécules ou l’opportunité d’un acte esthétique complémentaire sont toujours définis après examen clinique par le dermatologue.",
        "يُحدد البروتوكول العلاجي الدقيق واختيار الأدوية أو الإجراءات التجميلية التكميلية حصراً بعد الفحص السريري لدى طبيب الجلد.",
      ),
    },
    precautions: {
      eyebrow: t("Routine & prévention", "الروتين اليومي والوقاية"),
      title: t("Soins quotidiens et prévention des marques d’acné", "العناية اليومية والوقاية من آثار حب الشباب"),
      intro: t(
        "En complément du traitement prescrit, des habitudes douces protègent la barrière cutanée et évitent d’entretenir l’inflammation.",
        "بالتوازي مع العلاج الطبي، تساعد العادات اللطيفة على حماية حاجز البشرة وتفادي تفاقم الالتهاب.",
      ),
      items: [
        {
          type: "recommend",
          title: t("Nettoyer sans décaper", "تنظيف لطيف دون إفراط"),
          description: t(
            "Utilisez un nettoyant doux matin et soir, sans gommages abrasifs ni lotions alcoolisées qui stimulent la production réactionnelle de sébum.",
            "استخدموا غسولاً لطيفاً صباحاً ومساءً دون مقشرات قاسية أو مستحضرات مهيّجة تزيد من إفراز الدهون.",
          ),
        },
        {
          type: "avoid",
          title: t("Ne pas manipuler les boutons", "تجنب عصر البثور"),
          description: t(
            "Percer les points noirs ou les lésions inflammatoires pousse l’infection plus profondément et favorise les taches brunes et cicatrices durables.",
            "العبث بالبثور أو الرؤوس السوداء يدفع الالتهاب إلى طبقات أعمق ويزيد احتمال ظهور التصبغات والندبات.",
          ),
        },
        {
          type: "recommend",
          title: t("Protéger du soleil & choisir du non-comédogène", "الحماية من الشمس واختيار منتجات غير سادة للمسام"),
          description: t(
            "Appliquez une protection solaire fluide non comédogène : les UV accentuent les marques pigmentaires et certains traitements sensibilisent la peau.",
            "استعملوا واقياً شمسياً خفيفاً لا يسد المسام، لأن الشمس تزيد من اسمرار الآثار وبعض العلاجات تزيد حساسية البشرة.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur l’acné et son traitement", "أسئلتكم حول حب الشباب وعلاجه"),
      items: [
        {
          question: t(
            "Au bout de combien de temps voit-on les résultats d’un traitement contre l’acné ?",
            "متى تظهر نتائج علاج حب الشباب؟",
          ),
          answer: t(
            "Les premiers résultats apparaissent généralement entre 6 et 8 semaines de traitement régulier. Une amélioration durable demande souvent 3 à 6 mois selon la sévérité de l’acné et le protocole prescrit.",
            "تبدأ النتائج الأولية بالظهور عادة بعد 6 إلى 8 أسابيع من الالتزام بالعلاج، بينما يحتاج التحسن المستقر غالباً إلى 3 إلى 6 أشهر بحسب شدة الحالة.",
          ),
        },
        {
          question: t(
            "Peut-on traiter l’acné de l’adulte ou l’acné hormonale ?",
            "هل يمكن علاج حب الشباب لدى البالغين أو حب الشباب الهرموني؟",
          ),
          answer: t(
            "Oui. L’acné adulte touche fréquemment le bas du visage et la mâchoire. Le dermatologue adapte la prise en charge à la sensibilité d’une peau mature, aux cycles hormonaux et aux cosmétiques utilisés.",
            "نعم، يصيب حب الشباب البالغين غالباً منطقة الذقن وأسفل الوجه. ويقوم طبيب الجلد بتكييف العلاج بما يناسب حساسية البشرة والعوامل الهرمونية.",
          ),
        },
        {
          question: t(
            "Comment éviter et traiter les cicatrices et taches brunes d’acné ?",
            "كيف يمكن الوقاية من ندبات حب الشباب والبقع الداكنة وعلاجها؟",
          ),
          answer: t(
            "La meilleure prévention reste de traiter l’inflammation tôt et d’éviter de manipuler les lésions. Une fois l’acné calmée, des soins ciblés (peelings médicaux, microneedling ou laser) peuvent être envisagés au cabinet.",
            "تبدأ الوقاية بعلاج الالتهاب مبكراً وتجنب لمس البثور. وبعد استقرار الحالة، يمكن مناقشة جلسات طبية مثل التقشير أو الوخز بالإبر الدقيقة أو الليزر لتحسين الآثار.",
          ),
        },
        {
          question: t(
            "Faut-il arrêter ses crèmes ou traitements avant le rendez-vous ?",
            "هل يجب إيقاف الكريمات أو العلاجات قبل موعد الفحص؟",
          ),
          answer: t(
            "N’interrompez pas un traitement en cours sans avis médical. Le jour de la consultation, apportez la liste ou les photos des produits utilisés récemment ainsi que vos éventuelles ordonnances ou bilans.",
            "لا توقفوا أي علاج حالي دون استشارة طبية. ويوم الموعد، يُفضل إحضار قائمة أو صور المنتجات المستخدمة مؤخراً مع الوصفات أو التحاليل السابقة إن وجدت.",
          ),
        },
        {
          question: t(
            "Un traitement contre l’acné est-il compatible avec le soleil ou une grossesse ?",
            "هل يتوافق علاج حب الشباب مع التعرض للشمس أو الحمل؟",
          ),
          answer: t(
            "Certaines molécules locales ou orales sont photosensibilisantes ou contre-indiquées pendant la grossesse. Signalez toujours un projet de grossesse ou vos habitudes d’exposition solaire afin d’adapter l’ordonnance en toute sécurité.",
            "بعض العلاجات الموضعية أو الفموية تزيد حساسية البشرة للشمس أو يُمنع استخدامها أثناء الحمل؛ لذا يجب إبلاغ الطبيب دائماً لاختيار البديل الآمن.",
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
          "Société Française de Dermatologie (SFD) — Recommandations sur la prise en charge de l’acné",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — توصيات تدبير حب الشباب",
        ),
        t(
          "American Academy of Dermatology (AAD) — Guidelines of care for the management of acne vulgaris",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الدليل الإرشادي لعلاج حب الشباب",
        ),
      ],
    },
    related: {
      eyebrow: t("Maillage médical & esthétique", "تخصصات وعلاجات ذات صلة"),
      title: t("Pathologies et soins associés", "حالات جلدية وعلاجات مرتبطة"),
      items: [
        {
          title: t("Eczéma atopique (dermatite atopique)", "الأكزيما التأتبية (التهاب الجلد التأتبي)"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Diagnostic et prise en charge des peaux sèches, plaques et démangeaisons.",
            "تشخيص وعلاج جفاف البشرة والاحمرار والحكة الجلدية.",
          ),
          path: "specialites/dermatologie-medicale/eczema-dermatite-atopique",
        },
        {
          title: t("Rosacée et rougeurs du visage", "الوردية واحمرار الوجه"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Évaluation des rougeurs persistantes, sensibilités cutanées et imperfections vasculaires.",
            "تقييم الاحمرار المستمر وحساسية البشرة والشعيرات الدموية.",
          ),
          path: "specialites/dermatologie-medicale/rosacee",
        },
        {
          title: t("Peelings chimiques médicaux", "التقشير الكيميائي الطبي"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Soin encadré pour le grain de peau, les taches post-acné et l’éclat du teint.",
            "عناية طبية لتنعيم ملمس البشرة وتخفيف البقع وتوحيد اللون.",
          ),
          path: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Prise en charge de l’acné", "علاج حب الشباب"),
      title: t(
        "Traiter votre acné au Centre de Dermatologie Dr. Zanouni à Kénitra",
        "عالجوا حب الشباب في مركز الدكتور الزنوني للأمراض الجلدية بالقنيطرة",
      ),
      description: t(
        "Faites évaluer le type de vos lésions et bénéficiez d’un protocole médical adapté pour calmer les poussées et limiter le risque de cicatrices.",
        "احصلوا على تقييم دقيق لنوع البثور وبروتوكول طبي مخصص لتهدئة النوبات والحد من خطر الندبات.",
      ),
    },
};

export const specialtyTopics: SpecialtyTopic[] = [
  ...additionalMedicalTopics,
  ...supplementaryTopics,
  acneTopic,
  ...medicalTopicsPart1,
  ...medicalTopicsPart2,
  ...surgicalTopics,
  ...aestheticTopicsPart1,
  ...aestheticInjectablesTopics,
  ...aestheticLasersPart1,
  ...aestheticLasersPart2,
  ...aestheticSkinHairTopics,
];

export function getSpecialtyTopicBySlugs(pillarSlug: string, topicSlug: string) {
  return specialtyTopics.find(
    (topic) => topic.pillarSlug === pillarSlug && topic.slug === topicSlug,
  );
}
