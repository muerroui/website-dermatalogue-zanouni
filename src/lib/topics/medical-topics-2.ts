import type { LocalizedText } from "@/lib/specialty-pillars";
import type { SpecialtyTopic } from "@/lib/specialty-topics";

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });

export const medicalTopicsPart2: SpecialtyTopic[] = [
  {
    slug: "lesions-bosses-cutanees",
    pillarSlug: "dermatologie-medicale",
    kind: "condition",
    metaTitle: t(
      "Lésions et bosses cutanées à Kénitra | Dr. Zanouni",
      "فحص الآفات والكتل الجلدية في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Examen dermatologique des kystes, lipomes, grains de beauté et bosses sous-cutanées au Centre Dr. Zanouni à Kénitra. Diagnostic précis et orientation.",
      "فحص الكتل والأكياس الجلدية والشامات والنتوءات في مركز الدكتور الزنوني للأمراض الجلدية بالقنيطرة. تشخيص سريري وتوجيه طبي.",
    ),
    title: t(
      "Lésions et bosses cutanées",
      "تقييم الآفات والنتوءات الجلدية",
    ),
    breadcrumbLabel: t("Lésions & bosses", "الآفات والنتوءات"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Apparition d’une grosseur sous la peau, d’un kyste, d’une excroissance ou d’une lésion qui évolue : faites-la examiner avec précision au cabinet à Kénitra.",
      "ظهور كتلة تحت الجلد أو كيس دهني أو زائدة جلدية متغيرة: اخضعوا لفحص جلدي دقيق لتحديد طبيعتها والخطوة المناسبة في القنيطرة.",
    ),
    heroImage: "/images/illustration-lesions-medicale.webp",
    heroImageAlt: t(
      "Illustration stylisée de différentes bosses à la surface et sous la peau",
      "رسم توضيحي لنتوءات مختلفة على سطح الجلد وتحته",
    ),
    secondaryImage: "/images/illustration-dermatologie.webp",
    secondaryImageAlt: t(
      "Illustration sur l’observation clinique et le suivi des lésions cutanées",
      "رسم توضيحي لمراقبة العلامات والآفات الجلدية عند طبيب الجلد",
    ),
    reassurancePoints: [
      t("Examen clinique & dermatoscopie", "فحص سريري وتنظير جلدي"),
      t("Distinction bénin / suspect", "تمييز الآفات الحميدة عن المشتبهة"),
      t("Orientation chirurgicale si besoin", "توجيه جراحي أو أخذ خزعة عند اللزوم"),
    ],
    understand: {
      eyebrow: t("Évaluation cutanée", "فهم الآفات"),
      title: t("Comprendre les lésions et nodules de la peau", "ما هي أسباب الكتل والنتوءات الجلدية؟"),
      definition: t(
        "Sous le terme général de « bosses et lésions cutanées » (lumps & bumps) se regroupent des entités très différentes : lésions bénignes fréquentes (kystes épidermiques, lipomes, fibromes, kératoses séborrhéiques, verrues), réactions inflammatoires localisées, mais parfois aussi tumeurs cutanées nécessitant une prise en charge rapide.",
        "يشمل هذا المصطلح طيفاً واسعاً من التغيرات الجلدية، معظمها حميد مثل الأكياس الدهنية والأورام الشحمية والثآليل والزوائد الليفية، غير أن بعضها قد يستدعي فحصاً دقيقاً لاستبعاد الآفات غير الحميدة.",
      ),
      keyPoints: [
        {
          title: t("Kystes et lipomes", "الأكياس والأورام الشحمية"),
          description: t(
            "Formations sous-cutanées généralement bénignes, mobiles ou rénitentes, pouvant parfois s’enflammer ou gêner par leur volume.",
            "تجمعات تحت الجلد غالباً ما تكون حميدة، لكنها قد تلتهب أحياناً أو تسبب انزعاجاً بسبب حجمها أو موضعها.",
          ),
        },
        {
          title: t("Excroissances superficielles", "الزوائد السطحية"),
          description: t(
            "Molluscum pendulum (acrochordons), kératoses séborrhéiques, grains de beauté en relief ou verrues virales.",
            "زوائد جلدية أو تقرنات دهنية أو شامات بارزة أو ثآليل فيروسية تختلف طرق التعامل معها.",
          ),
        },
        {
          title: t("Lésions à surveiller", "آفات تستوجب الفحص الدقيق"),
          description: t(
            "Nodule ferme qui grossit rapidement, plaie qui ne cicatrise pas ou lésion qui saigne au moindre contact.",
            "عقدة صلبة تنمو بسرعة أو جرح لا يلتئم أو آفة تنزف بسهولة عند التلامس.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Critères d’examen", "دواعي الاستشارة"),
      title: t("Quand consulter pour une bosse ou lésion à Kénitra ?", "متى تستشير طبيب الجلد بشأن كتلة أو آفة في القنيطرة؟"),
      intro: t(
        "Ne tentez jamais de percer ou d’inciser vous-même une grosseur sous-cutanée. Un avis médical est indiqué dans les situations suivantes :",
        "لا تحاولوا أبداً ثقب أي كيس أو كتلة تحت الجلد ذاتياً. يُنصح بالاستشارة عند ملاحظة:",
      ),
      signs: [
        t(
          "Une boule ou un nodule apparaît, augmente de taille ou devient dur et adhérent aux tissus profonds.",
          "ظهور كتلة جديدة أو ازدياد حجمها أو تحولها إلى ملمس صلب.",
        ),
        t(
          "Un kyste devient rouge, chaud, douloureux ou commence à suinter (poussée inflammatoire ou surinfection).",
          "احمرار الكيس أو تورمه وألمه أو خروج إفرازات منه.",
        ),
        t(
          "Une croûte ou petite plaie saigne de façon répétée et ne guérit pas après plusieurs semaines.",
          "وجود قشرة أو تقرح ينزف بشكل متكرر ولا يلتئم بعد عدة أسابيع.",
        ),
        t(
          "Une lésion frotte contre les vêtements, le rasage ou vous gêne sur le plan fonctionnel ou esthétique.",
          "احتكاك الزائدة الجلدية بالملابس أو أثناء الحلاقة أو تسببها في انزعاج يومي.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Démarche diagnostique", "التشخيص والتدبير"),
      title: t("Comment sont évaluées et traitées ces lésions ?", "كيف يتم تقييم وعلاج الآفات والكتل الجلدية؟"),
      intro: t(
        "La conduite à tenir dépend entièrement de la nature clinique de la lésion après inspection, palpation et examen au dermatoscope.",
        "تعتمد الخطوة الطبية المناسبة كلياً على طبيعة الآفة بعد معاينتها وجسّها وفحصها بالمنظار الجلدي.",
      ),
      axes: [
        {
          title: t("Examen clinique et dermatoscopique", "الفحص السريري وتنظير الجلد"),
          description: t(
            "Évaluation de la consistance, des limites, de la profondeur et des structures vasculaires ou pigmentaires pour orienter le diagnostic.",
            "فحص الملمس والحدود والعمق والبنية السطحية لتحديد ما إذا كانت الآفة حميدة أو تحتاج لفحص إضافي.",
          ),
        },
        {
          title: t("Imagerie ou biopsie si nécessaire", "الفحوصات التكميلية أو الخزعة"),
          description: t(
            "Selon la profondeur ou en cas de doute clinique, le dermatologue peut prescrire une échographie cutanée ou réaliser une biopsie pour analyse histologique.",
            "عند الحاجة، قد يطلب الطبيب فحصاً بالموجات فوق الصوتية أو يأخذ عينة صغيرة للتحليل المخبري الدقيق.",
          ),
          relatedPath: "specialites/dermatologie-medicale/depistage-cancer-peau",
          relatedLabel: t("Voir le dépistage des lésions cutanées", "الاطلاع على فحص سرطان الجلد"),
        },
        {
          title: t("Traitement médical ou surveillance", "العلاج الدوائي أو المراقبة"),
          description: t(
            "Les lésions strictement bénignes et asymptomatiques peuvent simplement être surveillées ; un kyste inflammatoire peut nécessiter un traitement médical préalable.",
            "الآفات الحميدة التي لا تسبب أعراضاً قد تكتفي بالمراقبة، بينما قد يستلزم الكيس الملتهب علاجاً طبياً أولياً.",
          ),
        },
        {
          title: t("Exérèse ou geste dermatologique adapté", "الاستئصال الجلدي عند الحاجة"),
          description: t(
            "Si une ablation est envisagée pour raison médicale ou de confort, l’acte et son éventuelle analyse anatomopathologique sont discutés en consultation.",
            "في حال استدعت الحالة الإزالة أو التحليل النسيجي، يناقش الطبيب معكم خيارات الإجراء وخطواته.",
          ),
        },
      ],
      medicalNote: t(
        "Toute lésion retirée pour doute diagnostique doit faire l’objet d’une analyse anatomopathologique ; aucune ablation à l’aveugle (chimique ou thermique) ne doit être faite sur une lésion suspecte.",
        "يجب أن تخضع أي آفة تُستأصل لوجود شك تشخيصي إلى تحليل نسيجي مخبري؛ ويُمنع إزالة أي آفة مشبوهة بطرق عشوائية.",
      ),
    },
    precautions: {
      eyebrow: t("Prudence clinique", "إرشادات السلامة"),
      title: t("Gestes à éviter devant une bosse cutanée", "تصرفات يجب تجنبها عند ظهور كتلة جلدية"),
      intro: t(
        "Manipuler une lésion cutanée avant l’avis du médecin complique souvent le diagnostic et favorise les complications :",
        "العبث بأي نتوء جلدي قبل الفحص الطبي يزيد من خطر الالتهاب ويعقد التقييم:",
      ),
      items: [
        {
          type: "avoid",
          title: t("Ne jamais presser ni percer un kyste", "عدم عصر الكيس أو ثقبه"),
          description: t(
            "Presser un kyste rompt sa paroi sous la peau et provoque une inflammation douloureuse intense ainsi que des adhérences cicatricielles.",
            "الضغط على الكيس قد يمزق جداره تحت الجلد مسبباً التهاباً حاداً وصعوبة أكبر عند الإزالة لاحقاً.",
          ),
        },
        {
          type: "avoid",
          title: t("Éviter les produits caustiques ou brûlures maison", "تجنب المواد الكاوية والوصفات المنزلية"),
          description: t(
            "N’appliquez ni acides vendus sans contrôle ni remèdes caustiques sur un grain de beauté ou une lésion indéterminée.",
            "لا تضعوا أي أحماض أو مواد كاوية على الشامات أو الزوائد غير المشخصة طبياً.",
          ),
        },
        {
          type: "recommend",
          title: t("Documenter l’évolution par photos datées", "توثيق التغيرات بصور واضحة"),
          description: t(
            "Si la lésion change d’aspect ou de volume, prenez une photo nette avec un repère de taille avant la consultation.",
            "إذا لاحظتم تغير حجم أو شكل الآفة، يمكن التقاط صورة واضحة قبل الموعد لتسهيل المتابعة.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur les bosses et lésions", "أسئلتكم حول الآفات والكتل الجلدية"),
      items: [
        {
          question: t(
            "Une boule sous la peau est-elle forcément grave ?",
            "هل تعني الكتلة تحت الجلد وجود مشكلة خطيرة بالضرورة؟",
          ),
          answer: t(
            "Non, la grande majorité des petites bosses sous-cutanées sont bénignes (kyste sébacé/épidermique, lipome, ganglion réactionnel). L’examen médical sert justement à le vérifier avec certitude.",
            "لا، فمعظم الكتل السطحية تكون حميدة كالأكياس الدهنية أو الأورام الشحمية؛ ويكمن دور الفحص الطبي في التأكد من ذلك بدقة.",
          ),
        },
        {
          question: t(
            "Un kyste peut-il disparaître tout seul après un traitement par crème ?",
            "هل يختفي الكيس الدهني نهائياً بالكريمات فقط؟",
          ),
          answer: t(
            "Un traitement local ou oral peut calmer l’inflammation d’un kyste infecté, mais seule l’ablation complète de sa coque (en dehors de la phase aiguë) permet d’éviter qu’il ne se remplisse à nouveau.",
            "تهدئ الأدوية التهاب الكيس مؤقتاً، لكن إزالة الغلاف الكامل للكيس بعد هدوء الالتهاب هي الطريقة التي تمنع امتلاءه مجدداً.",
          ),
        },
        {
          question: t(
            "Faut-il toujours opérer une lésion cutanée ?",
            "هل تستدعي كل آفة جلدية تدخلاً جراحياً؟",
          ),
          answer: t(
            "Pas nécessairement. De nombreuses lésions bénignes ne nécessitent qu’une simple surveillance, tandis que d’autres relèvent d’un geste ciblé ou d’une exérèse si elles sont gênantes ou suspectes.",
            "ليس بالضرورة؛ فكثير من الآفات الحميدة لا تتطلب سوى المراقبة، بينما يُقترح الاستئصال إذا كانت مزعجة أو مشتبهاً بها.",
          ),
        },
        {
          question: t(
            "Pourquoi faut-il analyser une lésion après l’avoir retirée ?",
            "لماذا يتم إرسال الآفة المستأصلة للتحليل المخبري؟",
          ),
          answer: t(
            "L’examen anatomopathologique au microscope confirme de façon définitive la nature bénigne ou non de la lésion et vérifie que ses bords ont été retirés en totalité.",
            "يؤكد الفحص المجهري النسيجي طبيعة الخلايا بدقة قاطعة ويتحقق من استئصال الحواف بالكامل.",
          ),
        },
        {
          question: t(
            "Comment savoir si une lésion est un simple grain de beauté ou un cancer cutané ?",
            "كيف نميز بين شامة عادية وآفة جلدية مشتبهة؟",
          ),
          answer: t(
            "Seul un examen clinique et dermatoscopique réalisé par un médecin formé permet de l’évaluer. Tout changement récent, saignement ou asymétrie justifie une consultation.",
            "يستطيع طبيب الجلد وحده تقييم ذلك عبر الفحص السريري ومنظار الجلد؛ وأي تغير حديث أو نزيف يستدعي الاستشارة.",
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
          "Société Française de Dermatologie (SFD) — Tumeurs bénignes et lésions cutanées",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — تقييم الآفات والكتل الجلدية",
        ),
        t(
          "American Academy of Dermatology (AAD) — Skin growths, cysts, and dermatologic evaluation",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — تقييم النتوءات والأكياس الجلدية",
        ),
      ],
    },
    related: {
      eyebrow: t("Orientation clinique", "روابط ذات صلة"),
      title: t("Examens et pathologies associés", "فحوصات وحالات مرتبطة"),
      items: [
        {
          title: t("Dépistage du cancer de la peau", "الكشف عن سرطان الجلد"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Examen complet de la peau et dermatoscopie des grains de beauté et taches récentes.",
            "فحص شامل للجلد والشامات والآفات الجديدة بمنظار الجلد.",
          ),
          path: "specialites/dermatologie-medicale/depistage-cancer-peau",
        },
        {
          title: t("Carcinome basocellulaire", "سرطان الخلايا القاعدية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Reconnaître une lésion perlée ou une petite plaie persistante sur zone exposée.",
            "التعرف على الآفات اللؤلؤية أو الجروح التي لا تلتئم في المناطق المعرضة للشمس.",
          ),
          path: "specialites/dermatologie-medicale/carcinome-basocellulaire",
        },
        {
          title: t("Mélanome", "الميلانوما"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Signes d’alerte ABCDE d’une tache pigmentée évolutive.",
            "علامات الإنذار لتغير الشامات أو البقع الصبغية.",
          ),
          path: "specialites/dermatologie-medicale/melanome",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Examen clinique", "فحص سريري"),
      title: t(
        "Faire examiner une lésion au Centre Dr. Zanouni à Kénitra",
        "فحص الآفات والكتل الجلدية في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Ne laissez pas une grosseur ou une lésion évoluer sans avis : demandez une évaluation dermatologique au cabinet.",
        "لا تتركوا أي كتلة أو علامة جلدية متغيرة دون تقييم طبي؛ احجزوا موعداً للفحص.",
      ),
    },
  },
  {
    slug: "carcinome-basocellulaire",
    pillarSlug: "dermatologie-medicale",
    kind: "condition",
    metaTitle: t(
      "Carcinome basocellulaire à Kénitra | Dr. Zanouni",
      "سرطان الخلايا القاعدية في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Dépistage et prise en charge dermatologique du carcinome basocellulaire au Centre Dr. Zanouni à Kénitra. Examen au dermatoscope et orientation médicale.",
      "الكشف عن سرطان الخلايا القاعدية وتشخيصه بمنظار الجلد في مركز الدكتور الزنوني بالقنيطرة. مراجعة طبية متخصصة.",
    ),
    title: t(
      "Carcinome basocellulaire",
      "سرطان الخلايا القاعدية",
    ),
    breadcrumbLabel: t("Carcinome basocellulaire", "سرطان الخلايا القاعدية"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Petite perle translucide ou plaie qui ne cicatrise pas sur le visage ou le cou : un dépistage précoce au cabinet à Kénitra permet un diagnostic précis et une prise en charge adaptée.",
      "نتوء صغير شفاف أو جرح لا يلتئم على الوجه أو الرقبة: يتيح الفحص المبكر في عيادتنا بالقنيطرة تشخيصاً دقيقاً وتوجيهاً علاجياً سريعاً.",
    ),
    heroImage: "/images/illustration-carcinome-basocellulaire-medicale.webp",
    heroImageAlt: t(
      "Illustration stylisée d’une lésion évoquant une forme de carcinome basocellulaire",
      "رسم توضيحي لآفة قد تشبه أحد أشكال سرطان الخلايا القاعدية",
    ),
    secondaryImage: "/images/conseil-soleil.webp",
    secondaryImageAlt: t(
      "Illustration sur la prévention solaire face aux cancers cutanés liés aux UV",
      "صورة توضيحية لأهمية الوقاية من الشمس للحد من مخاطر أورام الجلد",
    ),
    reassurancePoints: [
      t("Cancer cutané le plus fréquent", "أكثر سرطانات الجلد شيوعاً"),
      t("Évolution généralement lente", "تطور بطيء غالباً عند الاكتشاف المبكر"),
      t("Diagnostic confirmé par biopsie", "تأكيد التشخيص بالخزعة والتحليل"),
    ],
    understand: {
      eyebrow: t("Oncologie cutanée", "فهم المرض"),
      title: t("Comprendre le carcinome basocellulaire", "ما هو سرطان الخلايا القاعدية؟"),
      definition: t(
        "Le carcinome basocellulaire est le cancer de la peau le plus fréquent chez l’adulte. Issu des cellules basales de l’épiderme et fortement lié à l’exposition solaire cumulée au fil de la vie, il présente une évolution locale lente et reste exceptionnellement métastatique, mais doit être retiré complètement pour éviter une extension en profondeur ou en surface.",
        "يُعد سرطان الخلايا القاعدية أكثر أورام الجلد شيوعاً لدى البالغين، ويرتبط بشكل أساسي بالتعرض التراكمي لأشعة الشمس على مدار السنوات. يتطور موضعياً ببطء ونادراً ما ينتشر لأعضاء أخرى، لكنه يتطلب علاجاً مبكراً لمنع تمدده الموضعي.",
      ),
      keyPoints: [
        {
          title: t("Zones photo-exposées", "المناطق المعرضة للشمس"),
          description: t(
            "Touche principalement le visage (nez, front, paupières, joues, oreilles), le cuir chevelu dégarni, le cou et le haut du dos.",
            "يظهر غالباً في الوجه (الأنف والجبهة والجفون والخدين والأذنين) والرقبة وأعلى الظهر.",
          ),
        },
        {
          title: t("Aspects cliniques trompeurs", "مظاهر سريرية قد تبدو بسيطة"),
          description: t(
            "Petit nodule lisse à bordure perlée parcourue de fins vaisseaux, plaque rouge persistante qui desquame (forme superficielle) ou petite ulcération croûteuse.",
            "حبة ملساء بحافة لؤلؤية وشعيرات دقيقة، أو بقعة حمراء متقشرة مستمرة، أو قرحة صغيرة تنزف وتتقشر دون التئام.",
          ),
        },
        {
          title: t("Facteurs de risque", "عوامل الخطورة"),
          description: t(
            "Exposition solaire chronique (travail ou loisirs en plein air), coups de soleil passés, peau claire et antécédents personnels de cancer cutané.",
            "التعرض المزمن للشمس، حروق الشمس السابقة، البشرة الفاتحة، أو وجود إصابة سابقة بورم جلدي.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Signes d’alerte", "متى نراجع الطبيب"),
      title: t("Quand consulter pour un carcinome suspecté à Kénitra ?", "متى تستشير طبيب الجلد للاشتباه بسرطان الخلايا القاعدية في القنيطرة؟"),
      intro: t(
        "Parce qu’il est indolore au début, il est souvent confondu avec un bouton banal ou une égratignure. Consultez sans tarder si :",
        "نظراً لعدم تسببه بألم في البداية، قد يُظن أنه بثرة عادية أو خدش بسيط. استشيروا الطبيب إذا لاحظتم:",
      ),
      signs: [
        t(
          "Une petite plaie ou croûte sur le visage saigne légèrement au lavage, se referme puis se rouvre sans jamais guérir au-delà de 3 à 4 semaines.",
          "جرحاً صغيراً أو قشرة تنزف عند غسل الوجه وتعود للظهور دون أن تلتئم تماماً خلال 3 إلى 4 أسابيع.",
        ),
        t(
          "Un petit bouton translucide ou brillant (« perle ») persiste et s’élargit progressivement.",
          "بقاء نتوء صغير لامع أو لؤلؤي المظهر واتساعه ببطء مع الوقت.",
        ),
        t(
          "Une tache rouge plane et légèrement squameuse reste fixe au même endroit sur le tronc ou le visage.",
          "بقعة حمراء مسطحة ومتقشرة تظل ثابتة في نفس الموضع لعدة أشهر.",
        ),
        t(
          "Vous avez déjà eu un carcinome cutané par le passé et remarquez une nouvelle lésion.",
          "وجود إصابة سابقة بسرطان الجلد مع ظهور آفة جديدة.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Prise en charge médicale", "التشخيص والعلاج"),
      title: t("Diagnostic et options de prise en charge", "كيف يتم تشخيص وعلاج سرطان الخلايا القاعدية؟"),
      intro: t(
        "Un diagnostic rapide permet généralement une prise en charge locale ciblée avec un meilleur résultat fonctionnel et esthétique.",
        "يتيح التشخيص المبكر علاجاً موضعياً دقيقاً يحافظ على سلامة الأنسجة المجاورة والمظهر الجمالي.",
      ),
      axes: [
        {
          title: t("Dermatoscopie et biopsie cutanée", "منظار الجلد والخزعة التشخيصية"),
          description: t(
            "L’examen au dermatoscope repère les signes caractéristiques ; une biopsie sous anesthésie locale confirme le diagnostic histologique et le sous-type.",
            "يكشف منظار الجلد العلامات المميزة، وتؤكد الخزعة الموضعية نوع الورم بدقة مخبرية.",
          ),
          relatedPath: "specialites/dermatologie-medicale/depistage-cancer-peau",
          relatedLabel: t("Découvrir l’examen de dépistage", "تفاصيل فحص الكشف المبكر"),
        },
        {
          title: t("Exérèse chirurgicale complète", "الاستئصال الجراحي الكامل"),
          description: t(
            "Traitement de référence visant à retirer la lésion avec une marge de sécurité contrôlée à l’examen anatomopathologique.",
            "العلاج الأساسي لإزالة الآفة مع هامش أمان مدروس يخضع للتحليل المخبري لضمان الإزالة التامة.",
          ),
        },
        {
          title: t("Options locales dans les formes superficielles", "خيارات موضعية لبعض الأشكال السطحية"),
          description: t(
            "Selon la localisation et le sous-type confirmé par biopsie, des alternatives non chirurgicales encadrées peuvent parfois être discutées en concertation médicale.",
            "في بعض الأشكال السطحية جداً والمؤكدة بالخزعة، يمكن للطبيب مناقشة بدائل موضعية مناسبة للحالة.",
          ),
        },
        {
          title: t("Surveillance dermatologique régulière", "المراقبة الدورية بعد العلاج"),
          description: t(
            "Un suivi périodique de toute la peau est instauré après traitement pour dépister précocement toute récidive ou nouvelle lésion photo-induite.",
            "تُبرمج فحوصات دورية لكامل الجلد بعد العلاج للكشف المبكر عن أي آفة جديدة.",
          ),
        },
      ],
      medicalNote: t(
        "Le choix de la technique dépend de la taille, de la localisation (notamment zones péri-orificielles du visage) et du type histologique déterminé par le laboratoire.",
        "يتحدد الأسلوب العلاجي بحسب حجم الآفة وموقعها الدقيق في الوجه أو الجسم ونتيجة التحليل النسيجي.",
      ),
    },
    precautions: {
      eyebrow: t("Prévention UV", "الوقاية من الشمس"),
      title: t("Réduire le risque de récidive ou de nouvelle lésion", "تقليل خطر عودة الآفة أو ظهور آفات جديدة"),
      intro: t(
        "La prévention solaire reste le levier le plus efficace à tous les âges, particulièrement sous fort ensoleillement :",
        "تظل الوقاية الصارمة من الأشعة فوق البنفسجية الوسيلة الأهم لتقليل المخاطر:",
      ),
      items: [
        {
          title: t("Protection solaire SPF 50+ quotidienne", "واقي شمس SPF 50+ يومياً"),
          description: t(
            "Appliquez un écran large spectre UVA/UVB sur le visage, le cou, les oreilles et les mains chaque matin, à renouveler en extérieur.",
            "ضعوا واقي شمس واسع الطيف على الوجه والرقبة والأذنين واليدين يومياً مع تجديده عند البقاء في الخارج.",
          ),
        },
        {
          title: t("Protection vestimentaire et ombre", "الحماية بالملابس وتجنب ساعات الذروة"),
          description: t(
            "Portez un chapeau à larges bords et évitez l’exposition directe aux heures d’ensoleillement maximal (11h–16h).",
            "ارتدوا قبعة ذات حواف عريضة وتجنبوا التعرض المباشر للشمس في ساعات الذروة.",
          ),
        },
        {
          title: t("Auto-surveillance et visite annuelle", "الفحص الذاتي والزيارة السنوية"),
          description: t(
            "Inspectez régulièrement votre peau et respectez le rythme de suivi fixé par votre dermatologue après un premier carcinome.",
            "راقبوا بشرتكم بانتظام والتزموا بمواعيد المتابعة التي يحددها طبيب الجلد.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le carcinome basocellulaire", "أسئلتكم حول سرطان الخلايا القاعدية"),
      items: [
        {
          question: t(
            "Le carcinome basocellulaire se propage-t-il à d’autres organes ?",
            "هل ينتشر سرطان الخلايا القاعدية إلى أعضاء أخرى في الجسم؟",
          ),
          answer: t(
            "Il ne donne des métastases à distance que de manière tout à fait exceptionnelle. Son risque principal est l’extension locale progressive en surface et en profondeur s’il n’est pas retiré à temps.",
            "نادراً جداً ما ينتقل إلى أعضاء بعيدة؛ ويكمن خطره الأساسي في نموه الموضعي البطيء وتخريبه للأنسجة المجاورة إذا أُهمل.",
          ),
        },
        {
          question: t(
            "Pourquoi faut-il retirer même une toute petite lésion ?",
            "لماذا يجب علاج آفة صغيرة جداً ما دامت لا تؤلم؟",
          ),
          answer: t(
            "Plus la lésion est retirée tôt, plus le geste est simple et plus la cicatrice est discrète, notamment sur des zones délicates comme le nez ou les paupières.",
            "كلما أُزيلت الآفة وهي صغيرة، كان التدخل أبسط والأثر التجميلي أدق وأقل وضوحاً خصوصاً في الوجه.",
          ),
        },
        {
          question: t(
            "Une personne à peau mate peut-elle développer un carcinome basocellulaire ?",
            "هل يمكن أن يظهر هذا الورم لدى أصحاب البشرة السمراء أو القمحية؟",
          ),
          answer: t(
            "Oui. Bien que les peaux claires soient plus exposées, le carcinome basocellulaire existe sur tous les phototypes, notamment en cas d’exposition solaire professionnelle ou cumulée importante.",
            "نعم، رغم شيوعه أكثر لدى ذوي البشرة الفاتحة، فإنه قد يصيب البشرة القمحية والسمراء خاصة مع التعرض الطويل للشمس.",
          ),
        },
        {
          question: t(
            "Quelle différence avec un mélanome ?",
            "ما الفرق بينه وبين الميلانوما؟",
          ),
          answer: t(
            "Le mélanome naît des mélanocytes (cellules pigmentaires) et présente un risque métastatique beaucoup plus élevé, tandis que le carcinome basocellulaire naît des kératinocytes basaux et reste presque toujours local.",
            "تنشأ الميلانوما من الخلايا الصبغية وتحمل خطراً أكبر للانتشار في الجسم، بينما ينشأ سرطان الخلايا القاعدية من خلايا البشرة القاعدية ويبقى موضعياً في الغالبية العظمى من الحالات.",
          ),
        },
        {
          question: t(
            "Le traitement laisse-t-il une cicatrice ?",
            "هل يترك العلاج ندبة؟",
          ),
          answer: t(
            "Tout geste chirurgical incisant le derme laisse une cicatrice, mais le médecin choisit le tracé et la technique de suture adaptés pour qu’elle s’intègre le plus discrètement possible aux plis naturels.",
            "أي استئصال جراحي يترك أثراً، لكن الطبيب يراعي خطوط الوجه الطبيعية وتقنية الخياطة للحصول على أفضل نتيجة جمالية ممكنة.",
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
          "Société Française de Dermatologie (SFD) — Carcinome basocellulaire : diagnostic et traitement",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — تشخيص وعلاج سرطان الخلايا القاعدية",
        ),
        t(
          "European Academy of Dermatology and Venereology (EADV) — European consensus on basal cell carcinoma",
          "الأكاديمية الأوروبية للأمراض الجلدية (EADV) — الإرشادات الأوروبية لسرطان الخلايا القاعدية",
        ),
      ],
    },
    related: {
      eyebrow: t("Oncologie dermatologique", "روابط طبية"),
      title: t("Sujets associés", "حالات وفحوصات مرتبطة"),
      items: [
        {
          title: t("Dépistage du cancer de la peau", "الكشف عن سرطان الجلد"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Examen complet du revêtement cutané par dermatoscopie au cabinet.",
            "فحص شامل للجلد بمنظار الجلد في العيادة.",
          ),
          path: "specialites/dermatologie-medicale/depistage-cancer-peau",
        },
        {
          title: t("Carcinome épidermoïde", "سرطان الخلايا الحرشفية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Comprendre cet autre carcinome cutané et ses lésions précurseurs.",
            "التعرف على سرطان الخلايا الحرشفية والآفات الممهدة له.",
          ),
          path: "specialites/dermatologie-medicale/carcinome-epidermoide",
        },
        {
          title: t("Mélanome", "الميلانوما"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Reconnaître les signes d’alerte sur une tache pigmentée.",
            "معرفة علامات الخطر في الشامات والبقع الصبغية.",
          ),
          path: "specialites/dermatologie-medicale/melanome",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Dépistage rapide", "فحص مبكر"),
      title: t(
        "Faire contrôler une lésion suspecte au Centre Dr. Zanouni à Kénitra",
        "فحص الآفات المشتبهة في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Une plaie persistante ou un bouton perlé mérite un examen au dermatoscope sans attendre.",
        "أي جرح لا يلتئم أو نتوء متغير يستحق فحصاً طبياً دقيقاً دون تأخير.",
      ),
    },
  },
  {
    slug: "carcinome-epidermoide",
    pillarSlug: "dermatologie-medicale",
    kind: "condition",
    metaTitle: t(
      "Carcinome épidermoïde à Kénitra | Dr. Zanouni",
      "سرطان الخلايا الحرشفية في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Dépistage du carcinome épidermoïde (spinocellulaire) et des kératoses actiniques au Centre Dr. Zanouni à Kénitra. Examen dermatologique spécialisé.",
      "الكشف عن سرطان الخلايا الحرشفية والتقرنات الشمسية وتشخيصها في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Carcinome épidermoïde (spinocellulaire)",
      "سرطان الخلايا الحرشفية الجلدية",
    ),
    breadcrumbLabel: t("Carcinome épidermoïde", "سرطان الخلايا الحرشفية"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Croûte rugueuse persistante, lésion bourgeonnante ou ulcération sur une zone exposée au soleil : un examen dermatologique rapide à Kénitra permet d’agir sans délai.",
      "قشرة خشنة مستمرة أو تقرح ينمو على منطقة معرضة للشمس: يمكّنكم الفحص الطبي السريع في القنيطرة من التشخيص الدقيق والتعامل المناسب.",
    ),
    heroImage: "/images/illustration-carcinome-epidermoide-medicale.webp",
    heroImageAlt: t(
      "Illustration stylisée d’une lésion évoquant une forme de carcinome épidermoïde",
      "رسم توضيحي لآفة قد تشبه أحد أشكال سرطان الخلايا الحرشفية",
    ),
    secondaryImage: "/images/conseil-soleil.webp",
    secondaryImageAlt: t(
      "Illustration sur la protection solaire face aux kératoses actiniques et carcinomes",
      "صورة توضيحية لأهمية الوقاية من الأشعة فوق البنفسجية",
    ),
    reassurancePoints: [
      t("Repérage des kératoses actiniques", "رصد التقرنات الشمسية الممهدة"),
      t("Biopsie & examen ganglionnaire", "خزعة تشخيصية وفحص العقد اللمفاوية"),
      t("Prise en charge précoce essentielle", "أهمية التدخل الطبي المبكر"),
    ],
    understand: {
      eyebrow: t("Oncologie cutanée", "فهم المرض"),
      title: t("Comprendre le carcinome épidermoïde cutané", "ما هو سرطان الخلايا الحرشفية؟"),
      definition: t(
        "Le carcinome épidermoïde (anciennement appelé spinocellulaire) se développe à partir des kératinocytes des couches superficielles de l’épiderme. Il survient souvent sur une lésion précancéreuse préexistante appelée kératose actinique (plaque sèche et râpeuse due au soleil) ou sur une cicatrice chronique, et nécessite une prise en charge rapide en raison de son potentiel d’extension locale et parfois ganglionnaire.",
        "ينشأ سرطان الخلايا الحرشفية من الخلايا القرنية للطبقة السطحية من الجلد، وغالباً ما يسبقه تغير ما قبل سرطاني يُعرف بالتقرن الشمسي (بقع خشنة وجافة نتيجة الشمس المزمنة)، أو يظهر فوق ندبات أو جروح قديمة. ويستدعي تدخلاً مبكراً لقدرته على التمدد الموضعي أو الانتشار العقدي أحياناً.",
      ),
      keyPoints: [
        {
          title: t("Rôle des kératoses actiniques", "التقرنات الشمسية الممهدة"),
          description: t(
            "Petites zones rugueuses au toucher (« papier de verre ») sur le front, les tempes, le cuir chevelu dégarni, les oreilles ou le dos des mains.",
            "بقع صغيرة خشنة الملمس تظهر على الجبهة أو الصدغين أو فروة الرأس المكشوفة أو الأذنين أو ظهر اليدين.",
          ),
        },
        {
          title: t("Signes cliniques suspects", "المظهر السريري المشتبه"),
          description: t(
            "Lésion croûteuse épaisse, nodule ferme qui grossit en quelques semaines, ou ulcération à bords durs qui saigne facilement.",
            "آفة متقرنة سميكة، أو عقدة صلبة تنمو خلال أسابيع، أو قرحة صلبة الحواف تنزف بسهولة.",
          ),
        },
        {
          title: t("Terrains à risque", "الفئات الأكثر عرضة"),
          description: t(
            "Exposition solaire cumulée importante, âge avancé, immunosuppression thérapeutique ou antécédents de brûlures et plaies chroniques.",
            "التعرض الطويل للشمس، التقدم في السن، ضعف المناعة الدوائي، أو وجود ندبات حروق قديمة.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Urgence relative", "متى نراجع الطبيب"),
      title: t("Quand consulter pour un carcinome épidermoïde à Kénitra ?", "متى تستشير طبيب الجلد بشأن هذه الآفات في القنيطرة؟"),
      intro: t(
        "Contrairement au carcinome basocellulaire, le carcinome épidermoïde peut évoluer plus vite. Consultez rapidement si vous observez :",
        "قد يتطور سرطان الخلايا الحرشفية بوتيرة أسرع؛ لذا يُنصح بعدم التأخير عند ملاحظة:",
      ),
      signs: [
        t(
          "Une croûte ou plaque rugueuse sur le visage, les lèvres, les oreilles ou les mains s’épaissit ou devient sensible.",
          "تسمّك قشرة أو بقعة خشنة على الوجه أو الشفة السفلى أو الأذنين أو اليدين أو تحولها لمؤلمة.",
        ),
        t(
          "Une masse ferme apparaît et grossit en quelques semaines sur une zone exposée au soleil.",
          "ظهور كتلة صلبة تنمو بسرعة نسبية خلال أسابيع قليلة.",
        ),
        t(
          "Une plaie sur une ancienne cicatrice ou brûlure ne guérit pas et s’ulcère.",
          "تقرح فوق ندبة قديمة أو حرق سابق لا يلتئم ويزداد عمقاً.",
        ),
        t(
          "Une plaque rouge persistante sur la lèvre inférieure (chéilite actinique) se fissure ou forme des croûtes.",
          "تشقق مستمر أو قشور متكررة على الشفة السفلى لدى المعرضين للشمس.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Prise en charge médicale", "التشخيص والعلاج"),
      title: t("Diagnostic et traitement du carcinome épidermoïde", "كيف يتم تشخيص وعلاج سرطان الخلايا الحرشفية؟"),
      intro: t(
        "La prise en charge associe confirmation histologique, bilan d’extension clinique et exérèse complète adaptée.",
        "يجمع التدبير الطبي بين التأكيد النسيجي بالخزعة، وتقييم الغدد اللمفاوية المجاورة، والاستئصال الدقيق.",
      ),
      axes: [
        {
          title: t("Biopsie et bilan ganglionnaire", "الخزعة وفحص الغدد اللمفاوية"),
          description: t(
            "Prélèvement sous anesthésie locale pour confirmer le diagnostic et évaluer le degré de différenciation, accompagné d’une palpation des aires ganglionnaires.",
            "أخذ عينة تحت التخدير الموضعي لتأكيد التشخيص، مع فحص الغدد اللمفاوية القريبة سريرياً.",
          ),
        },
        {
          title: t("Traitement préventif des kératoses actiniques", "علاج التقرنات الشمسية قبل تحولها"),
          description: t(
            "Cryothérapie ou traitements topiques ciblés des lésions précurseurs pour réduire le risque d’évolution vers un carcinome invasif.",
            "علاج التقرنات الشمسية الممهدة بالتبريد الطبي أو بمستحضرات موضعية للحد من خطر تطورها.",
          ),
          relatedPath: "specialites/dermatologie-medicale/depistage-cancer-peau",
          relatedLabel: t("En savoir plus sur le dépistage", "تفاصيل فحص الكشف المبكر"),
        },
        {
          title: t("Chirurgie d’exérèse à marges contrôlées", "الاستئصال الجراحي مع هامش أمان"),
          description: t(
            "L’ablation chirurgicale complète avec contrôle anatomopathologique des marges constitue le traitement principal.",
            "يمثل الاستئصال الجراحي الكامل مع التأكد المخبري من سلامة الحواف العلاج المرجعي الأساسي.",
          ),
        },
        {
          title: t("Concertation et suivi rapproché", "المتابعة الدورية الدقيقة"),
          description: t(
            "Pour les formes à risque, une prise en charge pluridisciplinaire et une surveillance régulière cutanée et ganglionnaire sont organisées.",
            "في الحالات ذات الخطورة الأعلى، تُنسق الرعاية ضمن فريق طبي مع مراقبة منتظمة للجلد والغدد.",
          ),
        },
      ],
      medicalNote: t(
        "Le traitement précoce des kératoses actiniques et la consultation dès qu’une lésion s’épaissit ou saigne restent les mesures les plus déterminantes.",
        "يُعد علاج التقرنات الشمسية مبكراً ومراجعة الطبيب فور سماكة أو نزيف أي بقعة أهم خطوة وقائية.",
      ),
    },
    precautions: {
      eyebrow: t("Prévention solaire", "الوقاية"),
      title: t("Protéger les zones sensibles des UV", "حماية المناطق الحساسة من الأشعة فوق البنفسجية"),
      intro: t(
        "Certaines zones souvent oubliées lors de l’application solaire sont pourtant très exposées :",
        "تتعرض مناطق محددة للشمس بكثرة وتُنسى غالباً عند وضع الواقي الشمسي:",
      ),
      items: [
        {
          title: t("Protéger lèvres, oreilles et cuir chevelu", "حماية الشفتين والأذنين وفروة الرأس"),
          description: t(
            "Utilisez un stick labial SPF 50+, appliquez l’écran solaire sur les pavillons d’oreilles et portez un couvre-chef sur un cuir chevelu dégarni.",
            "استخدموا مرطب شفاه بوقاية SPF 50+، ولا تنسوا الأذنين وتغطية فروة الرأس في حال خفة الشعر.",
          ),
        },
        {
          title: t("Ne pas gratter les croûtes rugueuses", "تجنب خدش القشور الخشنة"),
          description: t(
            "Une croûte qui se reforme toujours au même endroit ne doit pas être arrachée mais montrée à un dermatologue.",
            "إذا استمرت قشرة في التكون بنفس المكان، فلا تنزعوها بل اعرضوها على طبيب الجلد.",
          ),
        },
        {
          title: t("Suivi régulier après un premier carcinome", "المتابعة المنتظمة بعد الإصابة الأولى"),
          description: t(
            "Un antécédent de carcinome cutané augmente le risque d’en développer un second sur les zones exposées : respectez vos contrôles périodiques.",
            "يزيد وجود إصابة سابقة من احتمال ظهور آفة أخرى في المناطق المعرضة للشمس؛ لذا التزموا بالمواعيد الدورية.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le carcinome épidermoïde", "أسئلتكم حول سرطان الخلايا الحرشفية"),
      items: [
        {
          question: t(
            "Quelle est la différence entre kératose actinique et carcinome épidermoïde ?",
            "ما الفرق بين التقرن الشمسي وسرطان الخلايا الحرشفية؟",
          ),
          answer: t(
            "La kératose actinique est une lésion superficielle précurseure limitée à l’épiderme, tandis que le carcinome épidermoïde franchit la jonction dermo-épidermique. Traiter la kératose tôt vise à prévenir cette évolution.",
            "التقرن الشمسي تغير سطحي ممهد يقتصر على البشرة السطحية، بينما يخترق سرطان الخلايا الحرشفية الطبقات الأعمق؛ لذلك يُنصح بعلاج التقرن مبكراً.",
          ),
        },
        {
          question: t(
            "Le carcinome épidermoïde est-il plus sérieux que le basocellulaire ?",
            "هل يُعد سرطان الخلايا الحرشفية أخطر من سرطان الخلايا القاعدية؟",
          ),
          answer: t(
            "Oui, car même si la majorité des cas pris tôt sont guéris par chirurgie locale, il possède un potentiel d’extension ganglionnaire ou métastatique qui impose de ne pas retarder le diagnostic.",
            "نعم نسبياً، لأنه وإن كان يُعالج بنجاح عند اكتشافه مبكراً، إلا أن لديه قابلية أكبر للنمو السريع أو الانتشار إلى الغدد اللمفاوية إذا تأخر العلاج.",
          ),
        },
        {
          question: t(
            "Pourquoi le tabac augmente-t-il le risque sur les lèvres ?",
            "لماذا يزيد التدخين من خطر الإصابة على الشفاه؟",
          ),
          answer: t(
            "L’association de l’exposition solaire et du tabagisme fragilise particulièrement la muqueuse de la lèvre inférieure, zone fréquente de carcinome épidermoïde.",
            "يؤدي اجتماع التعرض للشمس مع التدخين إلى إضعاف أنسجة الشفة السفلى ورفع خطر حدوث تغيرات خلوية فيها.",
          ),
        },
        {
          question: t(
            "Une biopsie risque-t-elle de faire « flamber » la tumeur ?",
            "هل تسبب الخزعة انتشار الورم؟",
          ),
          answer: t(
            "Non, c’est une idée reçue fausse. La biopsie diagnostique est indispensable pour connaître la nature exacte de la lésion et planifier le traitement adapté sans retard.",
            "لا، هذا اعتقاد خاطئ تماماً؛ فالخزعة إجراء طبي آمن وضروري لتحديد نوع الآفة واختيار العلاج الصحيح.",
          ),
        },
        {
          question: t(
            "Un peeling esthétique peut-il traiter un carcinome épidermoïde ?",
            "هل يعالج التقشير التجميلي هذه الآفات؟",
          ),
          answer: t(
            "Jamais. Toute lésion suspecte de carcinome relève exclusivement d’un diagnostic médical et d’un traitement oncologique adapté, jamais d’un acte esthétique.",
            "أبداً، أي آفة يُشتبه بكونها سرطانية تتطلب تشخيصاً وعلاجاً طبياً متخصصاً ولا تعالج بأي إجراء تجميلي.",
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
          "Société Française de Dermatologie (SFD) — Carcinome épidermoïde cutané",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — سرطان الخلايا الحرشفية الجلدية",
        ),
        t(
          "European Academy of Dermatology and Venereology (EADV) — EDF-EADO-EORTC consensus on cutaneous squamous cell carcinoma",
          "الأكاديمية الأوروبية للأمراض الجلدية (EADV) — الإرشادات الأوروبية لسرطان الخلايا الحرشفية",
        ),
      ],
    },
    related: {
      eyebrow: t("Oncologie cutanée", "روابط طبية"),
      title: t("Autres pages de dépistage", "مواضيع وفحوصات مرتبطة"),
      items: [
        {
          title: t("Carcinome basocellulaire", "سرطان الخلايا القاعدية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Cancer cutané local le plus répandu sur les zones exposées.",
            "الورم الجلدي الموضعي الأكثر شيوعاً في المناطق المعرضة للشمس.",
          ),
          path: "specialites/dermatologie-medicale/carcinome-basocellulaire",
        },
        {
          title: t("Dépistage du cancer de la peau", "الكشف عن سرطان الجلد"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Examen complet par dermatoscopie au cabinet.",
            "فحص شامل للجلد والشامات بمنظار الجلد.",
          ),
          path: "specialites/dermatologie-medicale/depistage-cancer-peau",
        },
        {
          title: t("Lésions et bosses cutanées", "الآفات والنتوءات الجلدية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Évaluation clinique de toute grosseur, croûte ou nodule récent.",
            "تقييم سريري لأي كتلة أو قشرة أو نتوء جلدي حديث.",
          ),
          path: "specialites/dermatologie-medicale/lesions-bosses-cutanees",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Avis spécialisé", "استشارة متخصصة"),
      title: t(
        "Faire évaluer une lésion croûteuse au Centre Dr. Zanouni à Kénitra",
        "فحص الآفات الجلدية في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Consultez rapidement devant toute lésion rugueuse ou plaie persistante sur le visage, les lèvres ou les mains.",
        "لا تترددوا في طلب الفحص الطبي عند استمرار أي قشرة خشنة أو جرح لا يلتئم.",
      ),
    },
  },
  {
    slug: "melanome",
    pillarSlug: "dermatologie-medicale",
    kind: "condition",
    metaTitle: t(
      "Dépistage du mélanome à Kénitra | Dr. Zanouni",
      "الكشف عن الميلانوما في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Surveillance des grains de beauté, règle ABCDE et dépistage du mélanome au Centre Dr. Zanouni à Kénitra. Examen dermatoscopique rigoureux.",
      "فحص الشامات والكشف المبكر عن الميلانوما بمنظار الجلد في مركز الدكتور الزنوني بالقنيطرة. قاعدة ABCDE واستشارة متخصصة.",
    ),
    title: t(
      "Mélanome et surveillance des grains de beauté",
      "الميلانوما ومراقبة الشامات",
    ),
    breadcrumbLabel: t("Mélanome", "الميلانوما"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Un grain de beauté qui change d’aspect ou une tache pigmentée nouvelle et atypique : l’examen au dermatoscope à Kénitra permet un repérage précoce déterminant.",
      "شامة يتغير شكلها أو بقعة داكنة جديدة غير مألوفة: يتيح الفحص بمنظار الجلد في القنيطرة الكشف المبكر الحاسم.",
    ),
    heroImage: "/images/illustration-melanome-medicale.webp",
    heroImageAlt: t(
      "Illustration stylisée d’une lésion pigmentée évoquant une forme de mélanome",
      "رسم توضيحي لآفة صبغية قد تشبه أحد أشكال الميلانوما",
    ),
    secondaryImage: "/images/conseil-pigmentation.webp",
    secondaryImageAlt: t(
      "Illustration sur la surveillance dermatologique des taches pigmentées et grains de beauté",
      "صورة توضيحية لمراقبة التصبغات والشامات الجلدية",
    ),
    reassurancePoints: [
      t("Dermatoscopie haute précision", "فحص دقيق بمنظار الجلد"),
      t("Règle d’alerte ABCDE", "معايير الإنذار ABCDE"),
      t("Dépistage précoce décisif", "أهمية الكشف المبكر في التشخيص"),
    ],
    understand: {
      eyebrow: t("Surveillance pigmentaire", "فهم المرض"),
      title: t("Comprendre le mélanome et son origine", "ما هي الميلانوما وكيف تنشأ؟"),
      definition: t(
        "Le mélanome est une tumeur maligne développée à partir des mélanocytes, les cellules qui produisent le pigment de la peau. Bien qu’il soit moins fréquent que les carcinomes, il représente la forme la plus sérieuse de cancer cutané en raison de sa capacité à disséminer s’il n’est pas diagnostiqué à un stade très précoce. Dans la majorité des cas, il apparaît sur une peau auparavant saine (de novo), et plus rarement sur un grain de beauté préexistant.",
        "الميلانوما ورم جلدي ينشأ من الخلايا الصبغية (الميلانوسيت). ورغم أنه أقل شيوعاً من سرطانات الجلد الأخرى، فإنه الأشد خطورة لكونه قابلاً للانتشار إذا لم يُكتشف في مراحله المبكرة جداً. وغالباً ما يظهر كبقعة جديدة على جلد سليم، وأحياناً فوق شامة موجودة مسبقاً.",
      ),
      keyPoints: [
        {
          title: t("La règle ABCDE", "قاعدة ABCDE للإنذار"),
          description: t(
            "Asymétrie, Bords irréguliers, Couleur inhomogène (plusieurs teintes : brun, noir, rouge, blanc), Diamètre > 6 mm, Évolution récente.",
            "عدم التماثل (A)، حواف غير منتظمة (B)، تعدد الألوان (C)، قطر يتجاوز 6 ملم (D)، وأي تغير حديث (E).",
          ),
        },
        {
          title: t("Le signe du « vilain petit kanard »", "علامة البقعة المختلفة"),
          description: t(
            "Une tache pigmentée qui ne ressemble pas du tout aux autres grains de beauté de votre corps doit toujours attirer l’attention.",
            "أي شامة أو بقعة تختلف بوضوح عن باقي الشامات في الجسم تستدعي الفحص.",
          ),
        },
        {
          title: t("Zones parfois cachées", "مناطق قد تغيب عن الملاحظة"),
          description: t(
            "Sur les peaux mates notamment, le mélanome peut toucher la plante des pieds, la paume des mains ou le lit des ongles (mélanome acral-lentigineux).",
            "قد تظهر الميلانوما أحياناً في باطن القدم أو راحة اليد أو تحت الأظافر، خصوصاً لدى أصحاب البشرة القمحية والسمراء.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Signes d’alerte", "دواعي الاستشارة العاجلة"),
      title: t("Quand consulter pour un grain de beauté à Kénitra ?", "متى تستشير طبيب الجلد بشأن شامة في القنيطرة؟"),
      intro: t(
        "Un contrôle rapide est recommandé devant tout changement inhabituel, sans attendre qu’une tache devienne douloureuse :",
        "يُنصح بالفحص الطبي دون انتظار حدوث ألم عند ملاحظة أي من العلامات التالية:",
      ),
      signs: [
        t(
          "Une tache brune ou noire nouvelle apparaît après 30–35 ans et évolue visiblement en quelques mois.",
          "ظهور بقعة داكنة جديدة بعد سن الثلاثين تتغير أو تكبر خلال أشهر.",
        ),
        t(
          "Un grain de beauté existant change de forme, de taille, s’assombrit ou présente plusieurs couleurs.",
          "تغير شكل أو حجم أو لون شامة قديمة أو ظهور عدة ألوان بداخلها.",
        ),
        t(
          "Une bande brune ou noire longitudinale apparaît sous un ongle sans traumatisme récent.",
          "ظهور خط طولي داكن في الظفر دون وجود كدمة أو إصابة سابقة.",
        ),
        t(
          "Une lésion pigmentée ou nodulaire (même rosée/achromique) saigne spontanément ou devient ulcérée.",
          "نزيف تلقائي أو تقرح في بقعة صبغية أو نتوء جلدي.",
        ),
        t(
          "Vous avez des antécédents familiaux de mélanome, de très nombreux grains de beauté (> 50) ou des antécédents de coups de soleil intenses.",
          "وجود تاريخ عائلي للميلانوما أو عدد كبير جداً من الشامات أو حروق شمسية شديدة سابقة.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Parcours diagnostique", "التشخيص والتدبير"),
      title: t("Comment se déroule l’évaluation et la prise en charge ?", "كيف يتم تقييم وعلاج الميلانوما المشتبهة؟"),
      intro: t(
        "Le pronostic du mélanome dépend directement de la précocité du diagnostic (épaisseur tumorale au moment de l’exérèse).",
        "يعتمد مآل الحالة بشكل مباشر على التشخيص المبكر وسمك الآفة عند استئصالها.",
      ),
      axes: [
        {
          title: t("Examen clinique et dermatoscopique complet", "الفحص السريري ومنظار الجلد"),
          description: t(
            "Inspection de l’ensemble de la peau (y compris cuir chevelu, plantes, paumes et ongles) avec dermatoscope pour analyser l’architecture pigmentaire.",
            "فحص شامل للجلد وفروة الرأس وراحتي اليدين والقدمين والأظافر باستخدام منظار الجلد.",
          ),
          relatedPath: "specialites/dermatologie-medicale/depistage-cancer-peau",
          relatedLabel: t("Voir le déroulement du dépistage complet", "تفاصيل فحص الكشف الشامل"),
        },
        {
          title: t("Exérèse diagnostique complète", "الاستئصال التشخيصي الكامل"),
          description: t(
            "Devant une lésion suspecte de mélanome, on procède en règle générale à son exérèse complète (et non à une destruction au laser) pour analyse anatomopathologique précise.",
            "عند الاشتباه بالميلانوما، تُستأصل الآفة كاملة لتحليلها نسيجياً بدقة، ولا تُزال أبداً بالليزر التجميلي.",
          ),
        },
        {
          title: t("Prise en charge selon le stade histologique", "المتابعة العلاجية بحسب التحليل النسيجي"),
          description: t(
            "Si l’analyse confirme un mélanome, les mesures complémentaires (reprise de marges, bilan éventuel, avis spécialisé onco-dermatologique) sont organisées selon les recommandations en vigueur.",
            "إذا أكد التحليل وجود ميلانوما، تُستكمل الإجراءات الطبية المقررة عالمياً حسب المرحلة والعمق.",
          ),
        },
        {
          title: t("Surveillance rapprochée à long terme", "المراقبة الدورية طويلة الأمد"),
          description: t(
            "Suivi dermatologique régulier de la cicatrice et de l’ensemble des nævus, avec éducation à l’auto-examen.",
            "متابعة منتظمة في العيادة لموضع العملية وباقي الشامات مع إرشادات للفحص الذاتي.",
          ),
        },
      ],
      medicalNote: t(
        "Aucun grain de beauté ne doit jamais être brûlé ou retiré au laser esthétique sans examen dermatoscopique préalable ni analyse histologique s’il est douteux.",
        "يُمنع منعاً باتاً حرق أي شامة أو إزالتها بالليزر التجميلي دون فحص دقيق بمنظار الجلد وتحليل نسيجي عند أدنى شك.",
      ),
    },
    precautions: {
      eyebrow: t("Prévention & vigilance", "الوقاية والمراقبة"),
      title: t("Protéger sa peau et surveiller ses taches", "حماية البشرة ومراقبة الشامات"),
      intro: t(
        "Quelques réflexes simples contribuent à réduire les risques liés aux UV et à repérer tout changement tôt :",
        "تساعد عادات بسيطة على تقليل أضرار الأشعة فوق البنفسجية واكتشاف أي تغير مبكراً:",
      ),
      items: [
        {
          title: t("Photoprotection rigoureuse dès l’enfance", "حماية صارمة من الشمس منذ الطفولة"),
          description: t(
            "Les coups de soleil intenses pendant l’enfance et l’adolescence augmentent le risque ultérieur ; protégez les plus jeunes avec chapeau, t-shirt anti-UV et SPF 50+.",
            "تزيد حروق الشمس في الصغر من المخاطر المستقبلية؛ لذا يجب حماية الأطفال بالقبعات والملابس الواقية والواقي الشمسي SPF 50+.",
          ),
        },
        {
          title: t("Proscrire les cabines de bronzage UV", "تجنب أجهزة التسمير بالأشعة فوق البنفسجية"),
          description: t(
            "Les lampes à UV artificiels sont reconnues cancérigènes pour la peau et augmentent nettement le risque de mélanome.",
            "تزيد مصابيح التسمير الاصطناعي بشكل مؤكد من خطر الإصابة بسرطانات الجلد والميلانوما.",
          ),
        },
        {
          title: t("Auto-examen trimestriel", "الفحص الذاتي الدوري"),
          description: t(
            "Observez votre peau devant un miroir (sans oublier le dos, les pieds et les ongles) et consultez si une tache évolue.",
            "افحصوا بشرتكم دورياً أمام المرآة بما في ذلك الظهر والقدمين والأظافر، واستشيروا الطبيب عند أي تغير.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le mélanome et les grains de beauté", "أسئلتكم حول الميلانوما والشامات"),
      items: [
        {
          question: t(
            "Tous les grains de beauté qui grossissent sont-ils des mélanomes ?",
            "هل كل شامة يكبر حجمها تعني أنها ميلانوما؟",
          ),
          answer: t(
            "Non. Les grains de beauté bénins (nævus) peuvent évoluer lentement au cours de la vie, en particulier durant l’adolescence ou la grossesse. Néanmoins, toute modification rapide, asymétrique ou multicolore doit être montrée au dermatologue.",
            "لا، فقد يتغير حجم بعض الشامات الحميدة ببطء خاصة في المراهقة أو الحمل، لكن أي تغير سريع أو غير متماثل أو متعدد الألوان يستوجب الفحص الطبي.",
          ),
        },
        {
          question: t(
            "Égratigner un grain de beauté le transforme-t-il en cancer ?",
            "هل يؤدي جرح شامة عن طريق الخطأ إلى تحولها لسرطان؟",
          ),
          answer: t(
            "Non, un traumatisme accidentel (rasoir, ongle) ne transforme pas un grain de beauté bénin en mélanome. En revanche, si un « grain de beauté » saigne spontanément et facilement sans choc important, il faut le faire examiner.",
            "لا، لا يؤدي الجرح العرضي إلى تحويل الشامة الحميدة إلى سرطان؛ لكن النزيف التلقائي المتكرر دون سبب واضح يستدعي الفحص.",
          ),
        },
        {
          question: t(
            "Peut-on faire enlever un grain de beauté au laser pour des raisons esthétiques ?",
            "هل يمكن إزالة شامة بالليزر لأسباب تجميلية؟",
          ),
          answer: t(
            "Les grains de beauté mélanocytaires sont retirés chirurgicalement avec analyse au laboratoire et non détruits au laser, afin de ne jamais masquer une lésion atypique.",
            "تُزال الشامات الصبغية جراحياً مع تحليلها مخبرياً ولا تُزال بالليزر لضمان عدم إغفال أي تغير خفي.",
          ),
        },
        {
          question: t(
            "Les peaux mates ou foncées sont-elles protégées contre le mélanome ?",
            "هل أصحاب البشرة السمراء محصنون ضد الميلانوما؟",
          ),
          answer: t(
            "Le risque global est plus faible que sur peau très claire, mais il n’est pas nul : chez les phototypes mats ou foncés, le mélanome siège plus souvent sur les paumes, les plantes de pieds ou sous les ongles.",
            "الخطر أقل مقارنة بالبشرة الفاتحة جداً لكنه غير منعدم، ويميل في البشرة السمراء إلى الظهور أحياناً في راحتي اليدين وباطن القدمين أو تحت الأظافر.",
          ),
        },
        {
          question: t(
            "À quelle fréquence faut-il faire contrôler ses grains de beauté ?",
            "كل كم من الوقت ينبغي فحص الشامات؟",
          ),
          answer: t(
            "La fréquence dépend de vos facteurs de risque (nombre de nævus, antécédents familiaux ou personnels). Le dermatologue fixe un rythme personnalisé, souvent annuel chez les personnes à risque.",
            "تختلف الوتيرة بحسب عوامل الخطورة لدى كل شخص، وغالباً ما يوصي الطبيب بفحص سنوي لمن لديهم عدد كبير من الشامات أو سوابق عائلية.",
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
          "Société Française de Dermatologie (SFD) — Dépistage et prise en charge du mélanome",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الكشف المبكر وعلاج الميلانوما",
        ),
        t(
          "American Academy of Dermatology (AAD) — Melanoma clinical guidelines & ABCDE",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الإرشادات السريرية للميلانوما",
        ),
      ],
    },
    related: {
      eyebrow: t("Prévention cutanée", "روابط ذات صلة"),
      title: t("Examens et pathologies associés", "فحوصات وحالات مرتبطة"),
      items: [
        {
          title: t("Dépistage du cancer de la peau", "الكشف عن سرطان الجلد"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Consultation de contrôle global par dermatoscopie au cabinet.",
            "استشارة فحص شاملة للجلد والشامات بمنظار الجلد.",
          ),
          path: "specialites/dermatologie-medicale/depistage-cancer-peau",
        },
        {
          title: t("Carcinome basocellulaire", "سرطان الخلايا القاعدية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Autre cancer cutané lié aux UV, généralement à évolution lente.",
            "ورم جلدي شائع مرتبط بالشمس يتطور ببطء في الغالب.",
          ),
          path: "specialites/dermatologie-medicale/carcinome-basocellulaire",
        },
        {
          title: t("Lésions et bosses cutanées", "الآفات والكتل الجلدية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Évaluation médicale de toute tache, excroissance ou nodule récent.",
            "التقييم الطبي لأي بقعة أو كتلة أو زائدة جلدية جديدة.",
          ),
          path: "specialites/dermatologie-medicale/lesions-bosses-cutanees",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Contrôle dermatoscopique", "فحص بمنظار الجلد"),
      title: t(
        "Faire vérifier un grain de beauté au Centre Dr. Zanouni à Kénitra",
        "فحص الشامات في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "En cas de doute sur une tache qui change d’aspect ou de couleur, prenez rendez-vous pour un examen au dermatoscope.",
        "عند الشك في أي شامة أو بقعة متغيرة، احجزوا موعداً للفحص الطبي الدقيق.",
      ),
    },
  },
  {
    slug: "depistage-cancer-peau",
    pillarSlug: "dermatologie-medicale",
    kind: "procedure",
    metaTitle: t(
      "Dépistage cancer de la peau à Kénitra | Dr. Zanouni",
      "فحص الكشف عن سرطان الجلد في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Examen complet des grains de beauté et dépistage des cancers cutanés par dermatoscopie au Centre Dr. Zanouni à Kénitra. Consultation préventive.",
      "فحص شامل للشامات والكشف المبكر عن سرطانات الجلد بمنظار الجلد في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Dépistage du cancer de la peau",
      "الكشف المبكر عن سرطان الجلد",
    ),
    breadcrumbLabel: t("Dépistage cutané", "فحص سرطان الجلد"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Un examen indolore de l’ensemble de la peau à l’aide du dermatoscope permet de repérer très tôt une lésion atypique ou un grain de beauté suspect au cabinet à Kénitra.",
      "فحص شامل وغير مؤلم للجلد باستخدام منظار الجلد يتيح اكتشاف أي شامة غير طبيعية أو آفة مشتبهة في مراحلها المبكرة بعيادتنا في القنيطرة.",
    ),
    heroImage: "/images/expertise-dermatologie-3d.webp",
    heroImageAlt: t(
      "Illustration médicale de l’examen cutané et de l’observation dermatoscopique de précision",
      "رسم طبي يوضح الفحص الدقيق للجلد والشامات بالمنظار",
    ),
    secondaryImage: "/images/conseil-soleil.webp",
    secondaryImageAlt: t(
      "Illustration sur la prévention solaire et la surveillance dermatologique annuelle",
      "صورة توضيحية للوقاية من الشمس والفحص الجلدي الدوري",
    ),
    reassurancePoints: [
      t("Examen indolore et rapide", "فحص سريع وغير مؤلم"),
      t("Dermatoscopie optique de précision", "تنظير جلدي عالي الدقة"),
      t("Bilan complet tête aux pieds", "فحص شامل من الرأس إلى القدمين"),
    ],
    understand: {
      eyebrow: t("Principe de l’examen", "مبدأ الفحص"),
      title: t("En quoi consiste un dépistage dermatologique ?", "ما هو فحص الكشف المبكر عن سرطان الجلد؟"),
      definition: t(
        "Le dépistage cutané est une consultation préventive au cours de laquelle le dermatologue examine l’ensemble du revêtement cutané à l’œil nu puis au dermatoscope — une loupe optique munie d’un éclairage polarisé qui révèle les structures pigmentaires et vasculaires invisibles à l’œil nu. Cet examen non invasif permet de distinguer les lésions bénignes des lésions suspectes nécessitant surveillance ou exérèse.",
        "فحص الكشف المبكر استشارة وقائية يفحص خلالها طبيب الجلد كامل سطح الجسم بالعين المجردة ثم بمنظار الجلد (الدرماتوسكوب)، وهو جهاز بصري مكبر بإضاءة خاصة يكشف التفاصيل الدقيقة للصبغة والأوعية الدموية دون أي ألم، مما يساعد على تمييز الآفات الحميدة عن المشتبهة.",
      ),
      keyPoints: [
        {
          title: t("Indications principales", "الفئات والأشخاص المعنيون"),
          description: t(
            "Toute personne remarquant une tache nouvelle ou évolutive, ou présentant un risque accru (nombreux nævus, antécédents familiaux, exposition solaire chronique).",
            "كل من يلاحظ بقعة جديدة أو متغيرة، أو ذوي الشامات الكثيرة أو السوابق العائلية أو التعرض المستمر للشمس.",
          ),
        },
        {
          title: t("Déroulement complet", "شمولية المعاينة"),
          description: t(
            "Observation du visage, du tronc, du dos, des membres, mais aussi du cuir chevelu, des paumes, des plantes et des ongles.",
            "يشمل الفحص الوجه والجذع والظهر والأطراف، إضافة إلى فروة الرأس وراحتي اليدين وباطن القدمين والأظافر.",
          ),
        },
        {
          title: t("Suites immédiates", "النتيجة والتوجيه الفوري"),
          description: t(
            "Aucune éviction ni gêne : vous repartez immédiatement avec un avis clair (surveillance simple, suivi rythmé ou exérèse ciblée si doute).",
            "لا يترتب عن الفحص أي ألم أو فترة نقاهة؛ ويحدد الطبيب فوراً إما الاطمئنان أو المراقبة الدورية أو أخذ عينة عند الشك.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Quand programmer ce bilan", "متى يُنصح بالفحص"),
      title: t("À qui s’adresse le dépistage cutané à Kénitra ?", "متى ينصح بإجراء فحص الكشف عن سرطان الجلد في القنيطرة؟"),
      intro: t(
        "Selon les recommandations dermatologiques, ce bilan préventif est particulièrement pertinent dans les situations suivantes :",
        "وفقاً للتوصيات الطبية، يُنصح بهذه الاستشارة الوقائية خصوصاً في الحالات التالية:",
      ),
      signs: [
        t(
          "Vous avez plus de 50 grains de beauté ou des grains de beauté atypiques (grands, irréguliers).",
          "وجود أكثر من 50 شامة في الجسم أو شامات كبيرة غير منتظمة الشكل.",
        ),
        t(
          "Un parent proche a déjà présenté un mélanome ou un carcinome cutané.",
          "وجود تاريخ عائلي للإصابة بالميلانوما أو سرطانات الجلد.",
        ),
        t(
          "Votre métier ou vos loisirs vous exposent fréquemment au soleil marocain (agriculture, BTP, mer, sport en extérieur).",
          "العمل أو ممارسة أنشطة لفترات طويلة تحت أشعة الشمس.",
        ),
        t(
          "Vous constatez une lésion qui saigne, ne cicatrise pas ou change d’aspect selon la règle ABCDE.",
          "ملاحظة آفة تنزف أو لا تلتئم أو تتغير حسب معايير ABCDE.",
        ),
        t(
          "Vous suivez un traitement immunosuppresseur ou avez des antécédents personnels de lésion pré-cancéreuse.",
          "استخدام أدوية مثبطة للمناعة أو وجود إصابة سابقة بتقرنات شمسية.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Étapes du bilan", "مراحل الاستشارة"),
      title: t("Comment se déroule la séance de dépistage au cabinet ?", "كيف يجري فحص الكشف المبكر في العيادة؟"),
      intro: t(
        "La consultation est organisée de manière méthodique pour n’omettre aucune zone tout en respectant votre confort.",
        "تُجرى المعاينة بطريقة منظمة لفحص كافة مناطق الجلد بهدوء وخصوصية تامة.",
      ),
      axes: [
        {
          title: t("1. Interrogatoire sur vos facteurs de risque", "1. تقييم عوامل الخطورة والسوابق"),
          description: t(
            "Point sur vos antécédents personnels et familiaux, vos habitudes solaires et les taches qui vous préoccupent particulièrement.",
            "مناقشة السوابق الشخصية والعائلية، وطبيعة التعرض للشمس، وأي علامات تقلقكم بشكل خاص.",
          ),
        },
        {
          title: t("2. Examen corps entier au dermatoscope", "2. الفحص الشامل بمنظار الجلد"),
          description: t(
            "Analyse optique indolore de chaque lésion pigmentée ou suspecte afin d’évaluer sa régularité et ses critères microscopiques de surface.",
            "فحص ضوئي غير مؤلم للشامات والآفات السطحية لتقييم انتظامها وبنيتها الدقيقة.",
          ),
        },
        {
          title: t("3. Décision médicale ciblée", "3. القرار الطبي المناسب"),
          description: t(
            "Rassurance immédiate pour les lésions bénignes, ou proposition d’exérèse sous anesthésie locale avec analyse histologique si une lésion est suspecte.",
            "طمأنة فورية للآفات الحميدة، أو التوصية بإزالة آفة مشتبهة وتحليلها مخبرياً عند الضرورة.",
          ),
        },
        {
          title: t("4. Calendrier de suivi personnalisé", "4. خطة متابعة مخصصة"),
          description: t(
            "Définition du rythme des prochains contrôles et conseils pratiques d’auto-surveillance et de photoprotection adaptés à votre phototype.",
            "تحديد موعد المراقبة القادم مع إرشادات عملية للفحص الذاتي والوقاية من الشمس.",
          ),
        },
      ],
      medicalNote: t(
        "Une simple photo sur smartphone ou une application d’analyse ne remplace jamais un examen dermatoscopique réalisé par un médecin.",
        "لا تغني صور الهاتف أو التطبيقات الذكية أبداً عن الفحص السريري بمنظار الجلد لدى الطبيب المختص.",
      ),
    },
    precautions: {
      eyebrow: t("Préparer son bilan", "الاستعداد للفحص"),
      title: t("Précautions simples avant le rendez-vous", "نصائح بسيطة قبل موعد فحص الجلد"),
      intro: t(
        "Pour que l’observation dermatoscopique soit optimale dès la première visite :",
        "للحصول على أدق قراءة ممكنة أثناء الفحص:",
      ),
      items: [
        {
          title: t("Venir sans maquillage ni vernis à ongles", "الحضور دون مكياج أو طلاء أظافر"),
          description: t(
            "Retirez fond de teint, autobronzant et vernis à ongles des mains et des pieds afin que le médecin puisse examiner clairement la peau et la tablette unguéale.",
            "يُرجى إزالة مستحضرات التجميل وطلاء الأظافر لتمكين الطبيب من فحص بشرة الوجه والأظافر بوضوح.",
          ),
        },
        {
          title: t("Signaler les lésions cachées ou récentes", "الإشارة إلى أي علامات مخفية أو جديدة"),
          description: t(
            "N’hésitez pas à indiquer toute tache sous les cheveux, dans le dos ou sur une zone intime que vous avez vue changer.",
            "أخبروا الطبيب بأي بقعة تحت الشعر أو في الظهر أو أي منطقة لاحظتم تغيرها.",
          ),
        },
        {
          title: t("Apporter vos anciens comptes-rendus", "إحضار التقارير الطبية السابقة"),
          description: t(
            "Si vous avez déjà fait retirer un grain de beauté ou un carcinome, apportez les résultats anatomopathologiques précédents.",
            "إذا سبق أن أُزيلت لديكم شامة أو آفة جلدية، أحضروا تقرير التحليل النسيجي السابق.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le dépistage cutané", "أسئلتكم حول فحص سرطان الجلد"),
      items: [
        {
          question: t(
            "L’examen au dermatoscope fait-il mal ou utilise-t-il des rayons ?",
            "هل يسبب منظار الجلد ألماً أو يعتمد على أشعة ضارة؟",
          ),
          answer: t(
            "Non, le dermatoscope utilise une simple lumière LED polarisée et une loupe de précision. L’examen est totalement indolore, sans irradiation et sans danger, y compris pendant la grossesse.",
            "لا، يستخدم الجهاز ضوءاً عادياً وعدسة مكبرة دقيقة؛ وهو فحص آمن تماماً دون ألم أو إشعاع، ومناسب أيضاً أثناء الحمل.",
          ),
        },
        {
          question: t(
            "À partir de quel âge faut-il faire contrôler ses grains de beauté ?",
            "من أي سن يُنصح بفحص الشامات؟",
          ),
          answer: t(
            "Chez l’enfant, les nouveaux grains de beauté apparaissent normalement avec la croissance ; un examen ciblé suffit en cas de lésion atypique. À l’âge adulte, un bilan est conseillé dès qu’une tache évolue ou en présence de facteurs de risque.",
            "لدى الأطفال تظهر الشامات طبيعياً مع النمو ولا يُفحص إلا ما يثير القلق، بينما يُنصح للبالغين بالفحص عند تغير أي بقعة أو وجود عوامل خطورة.",
          ),
        },
        {
          question: t(
            "Si une lésion paraît suspecte, est-elle retirée le jour même ?",
            "إذا اشتبه الطبيب في شامة، هل تُزال في نفس اليوم؟",
          ),
          answer: t(
            "Cela dépend de la localisation, de la taille de la lésion et de votre traitement (par exemple prise d’anticoagulants). Le médecin vous explique l’organisation optimale lors de la consultation.",
            "يعتمد ذلك على موضع الآفة وحجمها وحالتكم الصحية والأدوية التي تتناولونها؛ ويشرح لكم الطبيب الخطة المناسبة خلال الزيارة.",
          ),
        },
        {
          question: t(
            "Faut-il retirer tous ses grains de beauté par prévention ?",
            "هل يُنصح بإزالة جميع الشامات كإجراء وقائي؟",
          ),
          answer: t(
            "Non. Les grains de beauté bénins ne doivent pas être retirés systématiquement. Seules les lésions atypiques, suspectes ou très gênantes mécaniquement justifient une exérèse.",
            "لا، الشامات الحميدة لا تحتاج للإزالة الوقائية، ولا تُستأصل إلا الآفات المشتبهة أو المزعجة وظيفياً.",
          ),
        },
        {
          question: t(
            "Quel est le meilleur moment de l’année pour faire un bilan ?",
            "ما أفضل وقت خلال السنة لإجراء فحص الشامات؟",
          ),
          answer: t(
            "Il peut être réalisé à tout moment de l’année, idéalement hors période de bronzage récent intense qui peut modifier légèrement la pigmentation superficielle des taches.",
            "يمكن إجراؤه في أي وقت من السنة، ويفضل أن يكون الجلد غير مسمر حديثاً بشدة لتسهيل القراءة الدقيقة للصبغة.",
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
          "Société Française de Dermatologie (SFD) — Prévention et dépistage des cancers cutanés",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الوقاية والكشف المبكر عن سرطانات الجلد",
        ),
        t(
          "American Academy of Dermatology (AAD) — Skin cancer screening and dermoscopy",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — فحص سرطان الجلد وتنظير الجلد",
        ),
      ],
    },
    related: {
      eyebrow: t("Pathologies dépistées", "الحالات المشمولة بالفحص"),
      title: t("En savoir plus sur les lésions surveillées", "مواضيع ذات صلة بالفحص"),
      items: [
        {
          title: t("Mélanome", "الميلانوما"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Comprendre la règle ABCDE et l’importance du repérage précoce.",
            "فهم قاعدة ABCDE وأهمية الكشف المبكر.",
          ),
          path: "specialites/dermatologie-medicale/melanome",
        },
        {
          title: t("Carcinome basocellulaire", "سرطان الخلايا القاعدية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Reconnaître une petite lésion perlée ou une plaie qui ne cicatrise pas.",
            "التعرف على الآفة اللؤلؤية أو القرحة غير الملتئمة.",
          ),
          path: "specialites/dermatologie-medicale/carcinome-basocellulaire",
        },
        {
          title: t("Carcinome épidermoïde", "سرطان الخلايا الحرشفية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Repérer les kératoses actiniques et lésions rugueuses persistantes.",
            "مراقبة التقرنات الشمسية والآفات الخشنة المستمرة.",
          ),
          path: "specialites/dermatologie-medicale/carcinome-epidermoide",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan préventif", "فحص وقائي"),
      title: t(
        "Programmer un dépistage cutané au Centre Dr. Zanouni à Kénitra",
        "حجز فحص الكشف عن سرطان الجلد في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Un contrôle complet et rassurant de vos grains de beauté et taches cutanées au dermatoscope.",
        "فحص شامل ومطمئن للشامات والبقع الجلدية باستخدام منظار الجلد.",
      ),
    },
  },
  {
    slug: "therapie-laser-xtrac",
    pillarSlug: "dermatologie-medicale",
    kind: "procedure",
    metaTitle: t(
      "Thérapie laser XTRAC® à Kénitra | Dr. Zanouni",
      "العلاج بالليزر XTRAC® في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations médicales sur le laser excimère XTRAC® (psoriasis, vitiligo localisé). Indications et disponibilité à confirmer au Centre Dr. Zanouni à Kénitra.",
      "معلومات طبية حول العلاج بالليزر الموجه XTRAC® للصدفية والبهاق الموضعي. يُرجى تأكيد الملاءمة والتوفر لدى عيادة الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Thérapie laser XTRAC®",
      "العلاج بالليزر الطبي XTRAC®",
    ),
    breadcrumbLabel: t("Laser XTRAC®", "الليزر XTRAC®"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Le laser excimère 308 nm délivre une lumière UVB ciblée uniquement sur les plaques localisées de psoriasis ou de vitiligo. L’indication et la disponibilité au cabinet à Kénitra sont confirmées en consultation.",
      "يُصدر ليزر الإكسيمر 308 نانومتر ضوءاً فوق بنفسجي موجهاً نحو بقع الصدفية أو البهاق المحدودة دون تعريض الجلد السليم؛ ويتم تأكيد ملاءمته وتوفره في عيادتنا بالقنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration médicale d’un faisceau lumineux ciblé sur une zone cutanée localisée",
      "رسم توضيحي لشعاع ضوئي طبي موجه بدقة نحو بقعة جلدية محددة",
    ),
    secondaryImage: "/images/affection-pigmentation-3d.webp",
    secondaryImageAlt: t(
      "Illustration médicale de la réponse pigmentaire et épidermique à la photothérapie ciblée",
      "رسم طبي يوضح استجابة البشرة والخلايا الصبغية للعلاج الضوئي الموجه",
    ),
    reassurancePoints: [
      t("Lumière UVB ciblée 308 nm", "ضوء علاجي موجه 308 نانومتر"),
      t("Préservation de la peau saine", "حماية الجلد السليم المحيط بالبقعة"),
      t("Disponibilité à confirmer au cabinet", "تأكيد التوفر والملاءمة مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe thérapeutique", "آلية العمل"),
      title: t("Comment agit le laser excimère XTRAC® ?", "كيف يعمل ليزر الإكسيمر XTRAC®؟"),
      definition: t(
        "XTRAC® est un système de photothérapie médicale ciblée utilisant un faisceau monochromatique d’ultraviolets B à 308 nm. Contrairement aux cabines de photothérapie corps entier, il permet de traiter uniquement les plaques atteintes (psoriasis localisé, certaines plaques de vitiligo ou pelade localisée selon les protocoles) en épargnant les zones saines voisines.",
        "يعتمد نظام XTRAC® على العلاج الضوئي الطبي الموجه بطول موجي 308 نانومتر (UVB). وعلى عكس كابينة العلاج الضوئي لكامل الجسم، يتيح التركيز على اللويحات المصابة فقط مع تفادي تعريض الجلد السليم المجاور للأشعة.",
      ),
      keyPoints: [
        {
          title: t("Ciblage des lésions localisées", "استهداف البقع المحدودة"),
          description: t(
            "Adapté aux surfaces restreintes (coudes, genoux, cuir chevelu, plaques faciales de vitiligo) plutôt qu’aux atteintes très étendues.",
            "مناسب للمناطق المحدودة كالمرفقين والركبتين وبقع البهاق الموضعية وليس للإصابات المنتشرة جداً.",
          ),
        },
        {
          title: t("Effet immunomodulateur local", "تأثير مناعي موضعي"),
          description: t(
            "Freine l’inflammation locale dans le psoriasis et peut stimuler la migration des mélanocytes folliculaires dans le vitiligo.",
            "يخفف الالتهاب الموضعي في الصدفية وقد يحفز تنشيط الخلايا الصبغية في البهاق.",
          ),
        },
        {
          title: t("Paramètres ajustés au phototype", "ضبط الجرعة حسب لون البشرة"),
          description: t(
            "La fluence lumineuse est adaptée progressivement au phototype (I à V) et à la réaction érythémateuse observée.",
            "تُضبط الجرعة الضوئية تدريجياً وفق نمط البشرة واستجابتها السريرية.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications médicales", "الاستطبابات"),
      title: t("Dans quels cas envisager le laser XTRAC® à Kénitra ?", "متى يُناقش خيار ليزر XTRAC® في القنيطرة؟"),
      intro: t(
        "Ce dispositif médical n’est indiqué qu’après diagnostic dermatologique confirmé et vérification de sa disponibilité :",
        "لا يُقترح هذا العلاج الطبي إلا بعد تأكيد التشخيص وتقييم الطبيب للحالة:",
      ),
      signs: [
        t(
          "Plaques de psoriasis localisées persistantes (coudes, genoux, cuir chevelu) résistantes aux traitements locaux seuls.",
          "لويحات صدفية محدودة ومقاومة للعلاجات الموضعية وحدها.",
        ),
        t(
          "Plaques de vitiligo stables ou localisées (notamment visage ou cou) éligibles à une photothérapie ciblée.",
          "بقع بهاق موضعية خصوصاً في الوجه أو الرقبة قابلة للتحفيز الضوئي.",
        ),
        t(
          "Besoin d’éviter une exposition inutile de toute la peau saine aux ultraviolets.",
          "الحاجة إلى علاج موضعي دقيق دون تعريض كامل الجسم للأشعة فوق البنفسجية.",
        ),
        t(
          "Recherche d’un avis médical pour savoir si votre situation relève d’une photothérapie ciblée ou d’un autre protocole.",
          "الرغبة في معرفة ما إذا كانت حالتكم تناسب العلاج الضوئي الموجه أو علاجات أخرى.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole & sécurité", "البروتوكول والأمان"),
      title: t("Déroulement des séances et précautions médicales", "كيف تجري الجلسات وما هي الاحتياطات؟"),
      intro: t(
        "Un protocole de photothérapie ciblée s’inscrit dans la durée et nécessite un suivi dermatologique rigoureux.",
        "يتطلب العلاج الضوئي الموجه سلسلة جلسات منتظمة تحت إشراف طبي مستمر.",
      ),
      axes: [
        {
          title: t("Bilan médical et confirmation d’indication", "التقييم المسبق وتأكيد الملاءمة"),
          description: t(
            "Examen de la peau, recherche de contre-indications (antécédents de mélanome, lupus, photosensibilité, prise de médicaments photosensibilisants) et vérification de disponibilité.",
            "فحص سريري لاستبعاد موانع العلاج الضوئي كالأمراض التحسسية للضوء أو الذئبة أو الأدوية المحسّسة للشمس.",
          ),
        },
        {
          title: t("Séances répétées et progressives", "جلسات متدرجة ومنتظمة"),
          description: t(
            "Des impulsions ciblées sont appliquées sur les plaques avec port obligatoire de lunettes de protection adaptées ; les doses augmentent progressivement selon la tolérance.",
            "تطبيق نبضات ضوئية مركزة على البقع مع ارتداء نظارات واقية خاصة، وزيادة الجرعة تدريجياً حسب تحمل الجلد.",
          ),
        },
        {
          title: t("Suites habituelles", "الأعراض المتوقعة بعد الجلسة"),
          description: t(
            "Une légère rougeur ou sensation de chaleur passagère sur la zone traitée dans les 24 heures est fréquente ; un érythème vif ou des cloques imposent d’ajuster la dose.",
            "قد يظهر احمرار خفيف أو دفء مؤقت في المنطقة المعالجة خلال 24 ساعة؛ ويتم تعديل الجرعة إذا زاد التفاعل.",
          ),
        },
        {
          title: t("Association fréquente à d’autres soins", "الدمج مع العلاجات الموضعية"),
          description: t(
            "Souvent combiné aux soins topiques adaptés (vitiligo ou psoriasis) pour optimiser la réponse clinique.",
            "غالباً ما يُدمج مع العلاجات الموضعية المناسبة لتعزيز الاستجابة العلاجية.",
          ),
          relatedPath: "specialites/dermatologie-medicale/psoriasis",
          relatedLabel: t("Voir la prise en charge du psoriasis", "الاطلاع على علاج الصدفية"),
        },
      ],
      medicalNote: t(
        "La disponibilité de la thérapie laser XTRAC® au cabinet doit être confirmée lors de la prise de rendez-vous ou avec le dermatologue ; les résultats varient selon la pathologie et l’ancienneté des plaques.",
        "يُرجى تأكيد توفر جهاز ليزر XTRAC® لدى العيادة عند الحجز؛ كما تختلف الاستجابة من مريض لآخر بحسب نوع الحالة ومدتها.",
      ),
    },
    precautions: {
      eyebrow: t("Avant & après séance", "الاحتياطات"),
      title: t("Précautions et contre-indications importantes", "الاحتياطات وموانع الاستعمال"),
      intro: t(
        "La sécurité d’une photothérapie UVB repose sur le respect de consignes strictes :",
        "يرتكز أمان العلاج الضوئي الموجه على الالتزام بهذه القواعد الطبية:",
      ),
      items: [
        {
          title: t("Signaler tout traitement photosensibilisant", "الإبلاغ عن الأدوية المحسّسة للضوء"),
          description: t(
            "Certains antibiotiques, diurétiques ou rétinoïdes augmentent le risque de brûlure sous UVB : informez toujours le médecin de vos ordonnances.",
            "تزيد بعض الأدوية من حساسية البشرة للضوء؛ لذا يجب إخبار الطبيب بكل ما تتناولونه.",
          ),
        },
        {
          title: t("Contre-indications médicales", "الموانع الطبية"),
          description: t(
            "Contre-indiqué en cas de dermatoses aggravées par la lumière (lupus, xeroderma pigmentosum), d’antécédents de mélanome ou de zones avec lésion suspecte non diagnostiquée.",
            "يُمنع في حالات الحساسية المرضية للضوء كالذئبة أو وجود سوابق للميلانوما أو آفات غير مشخصة.",
          ),
        },
        {
          title: t("Pas de double exposition solaire le même jour", "تجنب الشمس الإضافية يوم الجلسة"),
          description: t(
            "Évitez l’exposition solaire directe sur les zones traitées le jour de la séance et utilisez un SPF 50+ si elles restent découvertes.",
            "تجنبوا التعرض المباشر للشمس يوم الجلسة مع حماية البشرة بواقي شمس SPF 50+.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur la thérapie laser XTRAC®", "أسئلتكم حول الليزر الطبي XTRAC®"),
      items: [
        {
          question: t(
            "Le laser XTRAC® est-il un laser esthétique d’épilation ou de rajeunissement ?",
            "هل يُعد ليزر XTRAC® ليزراً تجميلياً لإزالة الشعر أو التجميل؟",
          ),
          answer: t(
            "Non. Il s’agit exclusivement d’un laser médical de photothérapie UVB à 308 nm destiné à certaines maladies inflammatoires ou pigmentaires comme le psoriasis localisé et le vitiligo.",
            "لا، هو جهاز طبي مخصص للعلاج الضوئي (UVB 308 nm) لبعض الأمراض الجلدية كالصدفية الموضعية والبهاق وليس للتجميل أو إزالة الشعر.",
          ),
        },
        {
          question: t(
            "Les séances sont-elles douloureuses ?",
            "هل جلسات هذا الليزر مؤلمة؟",
          ),
          answer: t(
            "Le geste est généralement bien toléré et ne nécessite pas d’anesthésie ; on ressent le plus souvent une sensation de chaleur légère ou de picotement bref sur la plaque traitée.",
            "يتحمل المريض الجلسة بسهولة دون تخدير، وغالباً ما يقتصر الإحساس على دفء بسيط أو وخز خفيف مؤقت.",
          ),
        },
        {
          question: t(
            "Combien de séances sont nécessaires ?",
            "كم عدد الجلسات اللازمة؟",
          ),
          answer: t(
            "Le nombre de séances dépend de l’indication (psoriasis vs vitiligo), de la localisation et de la réponse cutanée individuelle. Le vitiligo demande habituellement plus de séances que le psoriasis.",
            "يختلف عدد الجلسات حسب الحالة (الصدفية مقارنة بالبهاق) واستجابة الجلد؛ وعادة ما يتطلب البهاق عدداً أكبر من الجلسات.",
          ),
        },
        {
          question: t(
            "Le traitement empêche-t-il définitivement les plaques de revenir ?",
            "هل يمنع العلاج عودة البقع نهائياً؟",
          ),
          answer: t(
            "Non, comme pour toute photothérapie dans le psoriasis ou le vitiligo, le traitement vise une amélioration ou une rémission durable mais ne supprime pas la prédisposition chronique.",
            "لا، فكأي علاج ضوئي للصدفية أو البهاق، يهدف إلى صفاء طويل الأمد لكنه لا يلغي الطبيعة المزمنة للحالة.",
          ),
        },
        {
          question: t(
            "Comment savoir si le cabinet propose cette séance actuellement ?",
            "كيف أتأكد من توفر هذا العلاج حالياً في العيادة؟",
          ),
          answer: t(
            "Contactez directement le secrétariat du cabinet à Kénitra ou posez la question lors de votre consultation dermatologique afin de confirmer l’équipement disponible.",
            "يمكنكم التواصل مباشرة مع العيادة بالقنيطرة أو الاستفسار أثناء الاستشارة لتأكيد توفر الجهاز وملاءمته لحالتكم.",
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
          "Société Française de Dermatologie (SFD) — Photothérapie et lasers médicaux en dermatologie",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — العلاج الضوئي والليزر الطبي في طب الجلد",
        ),
        t(
          "American Academy of Dermatology (AAD) — Targeted phototherapy guidelines",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — إرشادات العلاج الضوئي الموجه",
        ),
      ],
    },
    related: {
      eyebrow: t("Indications principales", "الاستطبابات المرتبطة"),
      title: t("Pathologies concernées", "الأمراض المرتبطة بهذا العلاج"),
      items: [
        {
          title: t("Psoriasis", "الصدفية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Prise en charge globale des plaques localisées ou étendues.",
            "التدبير الطبي الشامل للويحات الصدفية الموضعية أو المنتشرة.",
          ),
          path: "specialites/dermatologie-medicale/psoriasis",
        },
        {
          title: t("Vitiligo", "البهاق"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Bilan des taches dépigmentées et options de repigmentation encadrées.",
            "تقييم البقع الفاتحة وخيارات استعادة الصبغة بإشراف طبي.",
          ),
          path: "specialites/dermatologie-medicale/vitiligo",
        },
        {
          title: t("Eczéma et dermatite", "الإكزيما والتهاب الجلد"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Autres prises en charge des plaques inflammatoires chroniques.",
            "خيارات علاجية أخرى للالتهابات الجلدية المزمنة.",
          ),
          path: "specialites/dermatologie-medicale/eczema-dermatite-atopique",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Renseignements & avis", "استفسار وموعد"),
      title: t(
        "Vérifier l’indication et la disponibilité au Centre Dr. Zanouni à Kénitra",
        "تأكيد الملاءمة والتوفر في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Prenez rendez-vous ou contactez le cabinet pour faire le point sur les options de photothérapie adaptées à votre peau.",
        "احجزوا استشارة أو تواصلوا مع العيادة لمعرفة خيارات العلاج الضوئي الملائمة لحالتكم.",
      ),
    },
  },
];
