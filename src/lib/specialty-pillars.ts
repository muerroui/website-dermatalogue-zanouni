import type { Locale } from "@/lib/site";

export type LocalizedText = Record<Locale, string>;

export interface SpecialtyPillarItem {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface SpecialtyPillarCategory {
  slug: string;
  title: LocalizedText;
  introduction: LocalizedText;
  itemDescription: LocalizedText;
  items: SpecialtyPillarItem[];
}

export interface SpecialtyPillarFaq {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface SpecialtyPillarStep {
  icon: "conversation" | "examination" | "plan" | "followUp";
  title: LocalizedText;
  description: LocalizedText;
}

export interface SpecialtyPillar {
  slug: string;
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
  introduction: LocalizedText;
  consultationReasons: LocalizedText[];
  heroImage: string;
  journeySteps: [SpecialtyPillarStep, SpecialtyPillarStep, SpecialtyPillarStep, SpecialtyPillarStep];
  categories: SpecialtyPillarCategory[];
  faq: SpecialtyPillarFaq[];
}

const text = (fr: string, ar: string): LocalizedText => ({ fr, ar });

const step = (
  icon: SpecialtyPillarStep["icon"],
  frTitle: string,
  arTitle: string,
  frDescription: string,
  arDescription: string,
): SpecialtyPillarStep => ({
  icon,
  title: text(frTitle, arTitle),
  description: text(frDescription, arDescription),
});

const item = (
  slug: string,
  frTitle: string,
  arTitle: string,
  frDescription: string,
  arDescription: string,
): SpecialtyPillarItem => ({
  slug,
  title: text(frTitle, arTitle),
  description: text(frDescription, arDescription),
});

const category = (
  slug: string,
  frTitle: string,
  arTitle: string,
  frIntroduction: string,
  arIntroduction: string,
  frItemDescription: string,
  arItemDescription: string,
  items: SpecialtyPillarItem[],
): SpecialtyPillarCategory => ({
  slug,
  title: text(frTitle, arTitle),
  introduction: text(frIntroduction, arIntroduction),
  itemDescription: text(frItemDescription, arItemDescription),
  items,
});

export const specialtyPillars: SpecialtyPillar[] = [
  {
    slug: "dermatologie-medicale",
    heroImage: "/images/accueil-dermatologie-medicale-hd.webp",
    metaTitle: text(
      "Dermatologie médicale à Kénitra",
      "الأمراض الجلدية في القنيطرة",
    ),
    metaDescription: text(
      "Informations sur les affections de la peau, des cheveux et des ongles. Les examens et traitements éventuels sont à confirmer auprès du cabinet à Kénitra.",
      "معلومات حول أمراض الجلد والشعر والأظافر. يرجى تأكيد الفحوصات والعلاجات الممكنة لدى العيادة بالقنيطرة.",
    ),
    introduction: text(
      "Une question sur votre peau, vos cheveux ou vos ongles ? La consultation permet d’échanger sur vos symptômes et de les faire évaluer par le dermatologue.",
      "لديكم سؤال حول بشرتكم أو شعركم أو أظافركم؟ تتيح الاستشارة مناقشة الأعراض وتقييمها من قبل طبيب الجلد.",
    ),
    consultationReasons: [
      text("Des boutons, plaques, rougeurs ou démangeaisons qui persistent ou reviennent.", "بثور أو بقع أو احمرار أو حكة مستمرة أو متكررة."),
      text("Une chute de cheveux ou un changement du cuir chevelu ou des ongles.", "تساقط الشعر أو تغير في فروة الرأس أو الأظافر."),
      text("Une lésion nouvelle ou qui change d’aspect, ou une variation de pigmentation.", "آفة جلدية جديدة أو متغيرة، أو تغير في تصبغ البشرة."),
    ],
    journeySteps: [
      step("conversation", "Écoute & antécédents", "الاستماع والسوابق الطبية", "Analyse de vos symptômes, de leur évolution, de votre mode de vie et de vos éventuels traitements précédents.", "مناقشة الأعراض وتطورها ونمط حياتكم والعلاجات السابقة إن وجدت."),
      step("examination", "Examen clinique & dermatoscopie", "الفحص السريري وتنظير الجلد", "Observation précise de la peau, du cuir chevelu ou des lésions à l’aide d’outils de diagnostic adaptés.", "فحص دقيق للبشرة أو فروة الرأس أو الآفات باستخدام أدوات التشخيص المناسبة."),
      step("plan", "Diagnostic & plan de soin", "التشخيص وخطة الرعاية", "Explication claire de votre situation et mise en place d’un protocole thérapeutique personnalisé.", "شرح واضح لحالتكم ووضع خطة علاجية مخصصة."),
      step("followUp", "Suivi médical", "المتابعة الطبية", "Évaluation de la réponse au traitement, ajustements si nécessaire et conseils de prévention dans la durée.", "تقييم الاستجابة للعلاج وتعديله عند الحاجة، مع تقديم نصائح للوقاية على المدى الطويل."),
    ],
    categories: [
      category("examens-imagerie", "Examens et suivi", "الفحوصات والمتابعة", "L’examen clinique peut être complété par des outils de suivi selon la situation.", "يمكن استكمال الفحص السريري بأدوات للمتابعة بحسب الحالة.", "La disponibilité est à confirmer auprès du cabinet.", "يرجى تأكيد التوفر لدى العيادة.", [
        item("analyse-suivi-peau-imagerie", "Analyse et suivi de la peau par imagerie", "تحليل البشرة ومتابعتها بالتصوير", "Des images cliniques peuvent aider à documenter l’évolution de la peau, avec votre consentement.", "قد تساعد الصور السريرية على توثيق تطور حالة الجلد، بعد موافقتكم."),
      ]),
      category(
        "affections-inflammatoires",
        "Affections cutanées inflammatoires",
        "الأمراض الجلدية الالتهابية",
        "Rougeurs, démangeaisons ou plaques peuvent avoir plusieurs causes et méritent une évaluation adaptée.",
        "قد يكون للاحمرار أو الحكة أو البقع الجلدية أسباب متعددة، ويُحدَّد التقييم المناسب بحسب الحالة.",
        "Ces signes peuvent avoir plusieurs origines ; un examen médical aide à les évaluer.",
        "قد تكون لهذه العلامات أسباب متعددة؛ ويساعد الفحص الطبي على تقييمها.",
        [
          item("acne", "Acné", "حب الشباب", "L’acné est une affection inflammatoire qui peut provoquer points noirs, boutons et parfois cicatrices sur le visage ou le corps.", "حب الشباب حالة التهابية قد تسبب الرؤوس السوداء والبثور وأحياناً الندبات على الوجه أو الجسم."),
          item("urticaire", "Urticaire", "الشرى", "Des plaques qui démangent peuvent apparaître puis disparaître ; leur cause et leur évolution varient.", "قد تظهر انتبارات مصحوبة بحكة ثم تختفي، وتختلف أسبابها وتطورها."),
          item("dermatite-seborrheique", "Dermatite séborrhéique", "التهاب الجلد الدهني", "Des plaques et des squames peuvent toucher le cuir chevelu et certaines zones du visage.", "قد تظهر بقع وقشور في فروة الرأس وبعض مناطق الوجه."),
          item("maladie-verneuil", "Maladie de Verneuil", "التهاب الغدد العرقية القيحي", "Des nodules douloureux et récidivants peuvent apparaître dans les plis cutanés.", "قد تظهر عقيدات مؤلمة ومتكررة في ثنيات الجلد."),
          item("lichen-plan", "Lichen plan", "الحزاز المسطح", "Une affection inflammatoire pouvant toucher la peau, les muqueuses ou les ongles.", "حالة التهابية قد تصيب الجلد أو الأغشية المخاطية أو الأظافر."),
          item("eczema-dermatite-atopique", "Eczéma atopique (dermatite atopique)", "الأكزيما التأتبية (التهاب الجلد التأتبي)", "L’eczéma atopique se manifeste souvent par une peau sèche, des plaques et des démangeaisons, avec des poussées variables.", "تظهر الأكزيما التأتبية غالباً بجفاف الجلد وبقع مصحوبة بحكة، وقد تتكرر على شكل نوبات متفاوتة."),
          item("psoriasis", "Psoriasis", "الصدفية", "Le psoriasis est une maladie inflammatoire chronique pouvant entraîner des plaques épaisses et des squames sur différentes zones du corps.", "الصدفية مرض التهابي مزمن قد يسبب لويحات سميكة وقشوراً في مناطق مختلفة من الجسم."),
          item("rosacee", "Rosacée", "الوردية", "La rosacée touche surtout le visage et peut se traduire par des rougeurs persistantes, une sensibilité cutanée ou de petits boutons.", "تصيب الوردية الوجه بشكل أساسي وقد تظهر باحمرار مستمر أو حساسية في البشرة أو بثور صغيرة."),
        ],
      ),
      category(
        "troubles-pigmentation",
        "Troubles de la pigmentation",
        "اضطرابات التصبغ",
        "Une variation de couleur de la peau peut avoir plusieurs explications ; son contexte aide à l’évaluer.",
        "قد يكون لتغير لون الجلد تفسيرات مختلفة؛ ويساعد سياقه على تقييمه.",
        "Une modification de pigmentation mérite une évaluation tenant compte de son évolution.",
        "يستحق تغير التصبغ تقييماً يراعي تطوره.",
        [
          item("vitiligo", "Vitiligo", "البهاق", "Le vitiligo entraîne une perte de pigmentation par zones, visible sous forme de taches plus claires sur la peau.", "يسبب البهاق فقدان التصبغ في مناطق محددة، فتظهر بقع أفتح من لون الجلد المحيط."),
          item("melasma", "Mélasma", "الكلف", "Des taches pigmentées peuvent apparaître notamment sur le visage.", "قد تظهر بقع صبغية، خاصة على الوجه."),
        ],
      ),
      category(
        "cuir-chevelu-cheveux",
        "Troubles du cuir chevelu et des cheveux",
        "اضطرابات فروة الرأس والشعر",
        "Une chute de cheveux ou une gêne du cuir chevelu peut avoir différentes causes.",
        "قد يكون لتساقط الشعر أو مشاكل فروة الرأس أسباب مختلفة.",
        "L’évolution et le contexte d’une chute de cheveux peuvent être abordés avec le dermatologue.",
        "يمكن مناقشة تطور تساقط الشعر وسياقه مع طبيب الجلد.",
        [
          item("chute-cheveux-alopecie", "Chute de cheveux (alopécie)", "تساقط الشعر (الثعلبة)", "La chute de cheveux peut être diffuse ou localisée et avoir plusieurs causes. L’examen du cuir chevelu aide à orienter le diagnostic.", "قد يكون تساقط الشعر منتشراً أو موضعياً وله أسباب متعددة. ويساعد فحص فروة الرأس على توجيه التشخيص."),
          item("pelade", "Pelade", "الثعلبة البقعية", "Une chute localisée des cheveux nécessite un examen pour en déterminer la cause.", "يحتاج تساقط الشعر الموضعي إلى فحص لتحديد سببه."),
          item("teigne", "Teigne du cuir chevelu", "سعفة فروة الرأس", "Une infection fongique du cuir chevelu peut provoquer des plaques squameuses et une chute de cheveux.", "قد تسبب عدوى فطرية في فروة الرأس بقعاً متقشرة وتساقط الشعر."),
        ],
      ),
      category(
        "lesions-cancers-peau",
        "Lésions cutanées et cancers de la peau",
        "الآفات الجلدية وسرطانات الجلد",
        "Une lésion nouvelle ou qui change d’aspect peut être montrée au médecin pour un avis.",
        "يمكن عرض الآفة الجلدية الجديدة أو المتغيرة على الطبيب للحصول على رأي طبي.",
        "Toute lésion ou évolution préoccupante doit être évaluée par un professionnel de santé.",
        "ينبغي تقييم أي آفة أو تغير مقلق من قبل مهني صحي.",
        [
          item("lesions-bosses-cutanees", "Lésions et bosses cutanées", "الآفات والنتوءات الجلدية", "Les lésions et bosses cutanées peuvent avoir des origines variées. Une lésion nouvelle ou qui change mérite un avis médical.", "قد تكون للآفات والنتوءات الجلدية أسباب متنوعة. وتستدعي الآفة الجديدة أو المتغيرة رأياً طبياً."),
          item("verrues", "Verrues", "الثآليل", "Les verrues sont des lésions virales dont la prise en charge dépend de leur localisation et de leur évolution.", "الثآليل آفات فيروسية تعتمد رعايتها على موقعها وتطورها."),
          item("cicatrices-cheloides", "Cicatrices chéloïdes", "الندبات الجدريّة", "Certaines cicatrices épaisses dépassent les limites de la blessure initiale et nécessitent une évaluation.", "قد تتجاوز بعض الندبات السميكة حدود الجرح الأصلي وتحتاج إلى تقييم."),
          item("carcinome-basocellulaire", "Carcinome basocellulaire", "سرطان الخلايا القاعدية", "Le carcinome basocellulaire est un cancer de la peau qui apparaît souvent sur les zones exposées au soleil. Une lésion suspecte doit être examinée.", "سرطان الخلايا القاعدية نوع من سرطان الجلد يظهر غالباً في المناطق المعرضة للشمس. وتحتاج الآفة المشتبه بها إلى فحص."),
          item("carcinome-epidermoide", "Carcinome épidermoïde (spinocellulaire)", "سرطان الخلايا الحرشفية", "Le carcinome épidermoïde est un cancer cutané pouvant se présenter sous différentes formes. Son diagnostic nécessite une évaluation médicale.", "سرطان الخلايا الحرشفية نوع من سرطان الجلد قد يظهر بأشكال مختلفة، ويتطلب تشخيصه تقييماً طبياً."),
          item("melanome", "Mélanome", "الميلانوما", "Le mélanome est un cancer de la peau pouvant apparaître sur une peau saine ou dans un grain de beauté. Une tache qui change doit être examinée.", "الميلانوما نوع من سرطان الجلد قد يظهر على جلد سليم أو ضمن شامة. ويجب فحص أي بقعة تتغير."),
          item("depistage-cancer-peau", "Dépistage du cancer de la peau", "الكشف عن سرطان الجلد", "L’examen de la peau permet de rechercher des lésions suspectes et de discuter du suivi adapté à vos antécédents et à votre situation.", "يساعد فحص الجلد على البحث عن الآفات المشتبه بها ومناقشة المتابعة المناسبة بحسب السوابق والحالة."),
        ],
      ),
      category("infections-cutanees", "Infections et infestations cutanées", "الالتهابات والعدوى الجلدية", "Les lésions infectieuses ont des causes variées et nécessitent une prise en charge adaptée.", "تختلف أسباب العدوى الجلدية وتتطلب رعاية مناسبة.", "L’examen permet de discuter du diagnostic et des soins adaptés.", "يساعد الفحص على مناقشة التشخيص والرعاية المناسبة.", [
        item("mycoses-cutanees", "Mycoses cutanées", "الفطريات الجلدية", "Les infections fongiques de la peau peuvent prendre différents aspects.", "قد تظهر الالتهابات الفطرية للجلد بأشكال مختلفة."),
        item("mycose-ongles", "Mycose des ongles", "فطريات الأظافر", "Une modification de l’ongle peut nécessiter un examen et parfois un prélèvement.", "قد يتطلب تغير الظفر فحصاً وأحياناً أخذ عينة."),
        item("pityriasis-versicolor", "Pityriasis versicolor", "النخالية المبرقشة", "Cette affection superficielle peut entraîner des taches plus claires ou plus foncées.", "قد تسبب هذه الحالة السطحية بقعاً أفتح أو أغمق من لون الجلد."),
        item("gale", "Gale", "الجرب", "La gale est une infestation cutanée qui provoque souvent des démangeaisons.", "الجرب إصابة جلدية طفيلية تسبب الحكة غالباً."),
        item("zona", "Zona", "الحزام الناري", "Une éruption douloureuse localisée peut nécessiter une consultation rapide.", "قد يتطلب طفح موضعي مؤلم استشارة طبية سريعة."),
        item("herpes", "Herpès cutané", "الهربس الجلدي", "Des lésions vésiculeuses peuvent être évaluées et prises en charge selon leur localisation.", "يمكن تقييم الآفات الحويصلية وعلاجها بحسب موقعها."),
        item("impetigo", "Impétigo", "القوباء", "Cette infection bactérienne de la peau nécessite une évaluation et des soins adaptés.", "تحتاج هذه العدوى البكتيرية الجلدية إلى تقييم ورعاية مناسبة."),
      ]),
      category(
        "traitements-specialises",
        "Traitement spécialisé",
        "علاج متخصص",
        "Les traitements spécialisés dépendent du diagnostic, des indications et des équipements disponibles.",
        "تعتمد العلاجات المتخصصة على التشخيص والاستطبابات والأجهزة المتاحة.",
        "L’indication et la disponibilité de cette option sont à confirmer auprès du cabinet.",
        "يرجى تأكيد ملاءمة هذا الخيار وتوفره لدى العيادة.",
        [
          item("therapie-laser-xtrac", "Thérapie laser XTRAC®", "العلاج بالليزر XTRAC®", "Le laser excimère XTRAC® délivre une lumière UV ciblée, utilisée dans certaines indications dermatologiques comme le psoriasis ou le vitiligo.", "يُصدر ليزر الإكسيمر XTRAC® ضوءاً فوق بنفسجي موجهاً، ويُستخدم في بعض الحالات الجلدية مثل الصدفية أو البهاق."),
        ],
      ),
    ],
    faq: [
      {
        question: text("Quand consulter un dermatologue pour de l’acné, de l’eczéma ou du psoriasis ?", "متى ينبغي استشارة طبيب الجلد بشأن حب الشباب أو الإكزيما أو الصدفية؟"),
        answer: text("Une consultation peut être utile si les symptômes persistent, s’aggravent ou vous gênent au quotidien. Le dermatologue pourra examiner votre peau et discuter d’une prise en charge adaptée.", "قد تكون الاستشارة مفيدة إذا استمرت الأعراض أو ازدادت أو أثرت في حياتكم اليومية. يستطيع طبيب الجلد فحص البشرة ومناقشة الرعاية المناسبة."),
      },
      {
        question: text("Une chute de cheveux peut-elle être examinée en dermatologie ?", "هل يمكن فحص تساقط الشعر لدى طبيب الجلد؟"),
        answer: text("Oui. Le dermatologue peut examiner le cuir chevelu, vous interroger sur l’évolution de la chute et rechercher des causes possibles selon votre situation.", "نعم. يمكن لطبيب الجلد فحص فروة الرأس والسؤال عن تطور التساقط والبحث عن أسبابه المحتملة بحسب حالتكم."),
      },
      {
        question: text("Faut-il faire examiner un grain de beauté qui change ?", "هل ينبغي فحص شامة يتغير شكلها؟"),
        answer: text("Un grain de beauté qui change d’aspect, saigne ou vous inquiète mérite un avis médical. Le dermatologue pourra l’examiner et vous orienter selon ses observations.", "تستدعي الشامة التي يتغير مظهرها أو تنزف أو تثير قلقكم رأياً طبياً. يستطيع طبيب الجلد فحصها وتوجيهكم وفقاً لما يلاحظه."),
      },
      {
        question: text("Puis-je consulter si mes symptômes ne sont pas visibles le jour du rendez-vous ?", "هل يمكنني الاستشارة إذا لم تظهر الأعراض يوم الموعد؟"),
        answer: text("Oui, vous pouvez décrire leur évolution. Des photos prises lors d’une poussée peuvent aider à expliquer ce que vous avez observé.", "نعم، يمكنكم وصف تطورها. وقد تساعد الصور الملتقطة أثناء ظهور الأعراض في شرح ما لاحظتموه."),
      },
      {
        question: text("Puis-je parler de plusieurs problèmes de peau pendant la consultation ?", "هل يمكنني مناقشة أكثر من مشكلة جلدية خلال الاستشارة؟"),
        answer: text("Vous pouvez les signaler lors de la prise de rendez-vous et en parler au médecin pendant la consultation.", "يمكنكم ذكرها عند طلب الموعد ومناقشتها مع الطبيب أثناء الاستشارة."),
      },
      {
        question: text("Faut-il arrêter ses traitements avant une consultation dermatologique ?", "هل يجب إيقاف العلاجات قبل استشارة طبيب الجلد؟"),
        answer: text("N’interrompez pas un traitement sans avis médical. Indiquez au médecin les produits et médicaments que vous utilisez.", "لا توقفوا أي علاج دون استشارة طبية. وأخبروا الطبيب بالمنتجات والأدوية التي تستخدمونها."),
      },
    ],
  },
  {
    slug: "dermatologie-chirurgicale",
    heroImage: "/images/accueil-dermatologie-chirurgicale-hd.webp",
    metaTitle: text(
      "Dermatologie chirurgicale à Kénitra",
      "جراحة الجلد في القنيطرة",
    ),
    metaDescription: text(
      "Informations générales sur les lésions cutanées et la dermatologie chirurgicale. Les actes et leur disponibilité sont à confirmer auprès du cabinet à Kénitra.",
      "معلومات عامة حول الآفات الجلدية وجراحة الجلد. يرجى تأكيد الإجراءات ومدى توفرها لدى العيادة بالقنيطرة.",
    ),
    introduction: text(
      "Une lésion ou une bosse cutanée vous préoccupe ? La consultation permet de l’examiner et de discuter des options qui pourraient être envisagées.",
      "هل تقلقكم آفة أو نتوء جلدي؟ تتيح الاستشارة فحصه ومناقشة الخيارات التي يمكن النظر فيها.",
    ),
    consultationReasons: [
      text("Une lésion ou une bosse cutanée nouvelle, persistante ou qui évolue.", "آفة أو نتوء جلدي جديد أو مستمر أو متغير."),
      text("Une lésion pour laquelle vous souhaitez discuter des options après un avis médical.", "آفة تودون مناقشة الخيارات بشأنها بعد الحصول على رأي طبي."),
      text("Une question concernant la réparation d’un lobe d’oreille.", "سؤال حول ترميم شحمة الأذن."),
    ],
    journeySteps: [
      step("conversation", "Écoute & antécédents", "الاستماع والسوابق الطبية", "Le médecin échange avec vous sur la lésion, son évolution, vos antécédents et les traitements en cours.", "يناقش الطبيب معكم الآفة وتطورها وسوابقكم الطبية والعلاجات الحالية."),
      step("examination", "Examen de la lésion", "فحص الآفة الجلدية", "Le médecin examine la lésion et détermine si des examens complémentaires sont nécessaires.", "يفحص الطبيب الآفة ويحدد الحاجة إلى فحوصات إضافية."),
      step("plan", "Options de prise en charge", "خيارات الرعاية", "Le médecin explique les options possibles selon le diagnostic et leurs suites éventuelles.", "يشرح الطبيب الخيارات الممكنة بحسب التشخيص وما قد يليها."),
      step("followUp", "Suivi & cicatrisation", "المتابعة والتئام الجرح", "Si un geste est réalisé, les conseils de soins et le suivi sont adaptés à l’intervention et à votre situation.", "إذا أُجري تدخل، تُكيّف نصائح العناية والمتابعة بحسب الإجراء وحالتكم."),
    ],
    categories: [
      category(
        "chirurgie-cancer-peau",
        "Chirurgie du cancer de la peau",
        "جراحة سرطان الجلد",
        "Une lésion suspecte doit d’abord faire l’objet d’une évaluation médicale.",
        "ينبغي أولاً تقييم الآفة المشتبه بها طبياً.",
        "Les options éventuelles sont discutées après évaluation ; leur disponibilité est à confirmer.",
        "تُناقش الخيارات الممكنة بعد التقييم؛ ويرجى تأكيد توفرها.",
        [
          item("chirurgie-mohs", "Chirurgie de Mohs (chirurgie micrographique de Mohs)", "جراحة موس (الجراحة المجهرية لموس)", "La chirurgie de Mohs retire certains cancers cutanés par étapes, avec examen microscopique des tissus au fur et à mesure.", "تزيل جراحة موس بعض سرطانات الجلد على مراحل، مع فحص الأنسجة مجهرياً أثناء الإجراء."),
          item("traitement-chirurgical-cancer-peau", "Traitement chirurgical du cancer de la peau", "العلاج الجراحي لسرطان الجلد", "Le traitement chirurgical peut consister à retirer une lésion cancéreuse. La technique dépend notamment du diagnostic et de sa localisation.", "قد يتضمن العلاج الجراحي إزالة آفة سرطانية، وتعتمد التقنية على التشخيص وموقع الآفة وعوامل أخرى."),
        ],
      ),
      category(
        "traitement-lesions-cutanees",
        "Traitement des lésions cutanées",
        "علاج الآفات الجلدية",
        "Une bosse ou une lésion peut avoir différentes causes ; le diagnostic relève du médecin.",
        "قد يكون للنتوء أو الآفة الجلدية أسباب مختلفة؛ ويعود التشخيص للطبيب.",
        "Une évaluation préalable permet de discuter des options adaptées et de leur disponibilité.",
        "يساعد التقييم المسبق على مناقشة الخيارات المناسبة ومدى توفرها.",
        [
          item("prise-en-charge-lesions-bosses", "Prise en charge des lésions et bosses cutanées", "التعامل مع الآفات والنتوءات الجلدية", "Une bosse ou une lésion cutanée peut nécessiter un examen pour identifier sa nature et discuter d’une éventuelle intervention.", "قد يحتاج النتوء أو الآفة الجلدية إلى فحص لتحديد طبيعته ومناقشة إمكانية التدخل."),
        ],
      ),
      category(
        "chirurgie-reconstructrice",
        "Chirurgie reconstructrice",
        "الجراحة الترميمية",
        "Les possibilités dépendent de la zone concernée et de l’évaluation médicale.",
        "تعتمد الإمكانات على المنطقة المعنية والتقييم الطبي.",
        "La possibilité d’un acte et ses suites doivent être discutées avec le médecin.",
        "ينبغي مناقشة إمكانية الإجراء وخطواته مع الطبيب.",
        [
          item("reparation-lobe-oreille", "Réparation du lobe de l’oreille", "ترميم شحمة الأذن", "La réparation du lobe de l’oreille concerne notamment les lobes fendus ou déformés, par exemple après une déchirure.", "يشمل ترميم شحمة الأذن حالات انقسام الشحمة أو تغير شكلها، مثلاً بعد حدوث تمزق."),
        ],
      ),
    ],
    faq: [
      {
        question: text("Quand consulter pour une lésion cutanée ?", "متى ينبغي الاستشارة بشأن آفة جلدية؟"),
        answer: text("Une lésion nouvelle, qui évolue, saigne ou vous préoccupe peut justifier un examen médical. Le médecin évaluera la situation et les options possibles.", "قد تستدعي الآفة الجديدة أو المتغيرة أو النازفة أو التي تثير قلقكم فحصاً طبياً. سيقيّم الطبيب الحالة والخيارات الممكنة."),
      },
      {
        question: text("Une lésion cutanée doit-elle toujours être opérée ?", "هل تستدعي كل آفة جلدية تدخلاً جراحياً؟"),
        answer: text("Pas nécessairement. Seul un professionnel de santé peut évaluer la lésion et discuter des options éventuelles selon la situation.", "ليس بالضرورة. يمكن لمهني صحي تقييم الآفة ومناقشة الخيارات الممكنة بحسب الحالة."),
      },
      {
        question: text("Une intervention cutanée se déroule-t-elle sous anesthésie locale ?", "هل يُجرى التدخل الجلدي تحت التخدير الموضعي؟"),
        answer: text("Une anesthésie locale peut être envisagée selon l’acte et la situation. Le médecin vous expliquera les modalités adaptées après évaluation.", "يمكن التفكير في التخدير الموضعي بحسب الإجراء والحالة. سيشرح لكم الطبيب الطريقة المناسبة بعد التقييم."),
      },
      {
        question: text("Une intervention sur la peau laisse-t-elle une cicatrice ?", "هل يترك التدخل على الجلد ندبة؟"),
        answer: text("Un geste qui incise la peau peut laisser une cicatrice. Son aspect dépend notamment de la zone, de la technique et de la cicatrisation propre à chacun.", "قد يترك الإجراء الذي يتضمن شق الجلد ندبة. ويعتمد مظهرها على المنطقة والتقنية وطبيعة التئام الجلد لدى كل شخص."),
      },
      {
        question: text("Faut-il arrêter ses traitements avant un acte de chirurgie dermatologique ?", "هل يجب إيقاف العلاجات قبل إجراء جراحة جلدية؟"),
        answer: text("N’interrompez pas un traitement sans avis médical. Informez le médecin des médicaments que vous prenez.", "لا توقفوا أي علاج دون استشارة طبية. وأخبروا الطبيب بالأدوية التي تتناولونها."),
      },
      {
        question: text("Quelles sont les suites possibles d’une intervention dermatologique ?", "ما الخطوات المحتملة بعد التدخل الجلدي؟"),
        answer: text("Elles varient selon la situation et l’acte envisagé. Le médecin pourra vous expliquer les suites possibles après évaluation.", "تختلف بحسب الحالة والإجراء المحتمل. ويمكن للطبيب شرح الخطوات المتوقعة بعد التقييم."),
      },
    ],
  },
  {
    slug: "dermatologie-esthetique-laser",
    heroImage: "/images/accueil-dermatologie-laser-net.webp",
    metaTitle: text(
      "Dermatologie esthétique et laser à Kénitra",
      "طب الجلد والعلاجات بالليزر في القنيطرة",
    ),
    metaDescription: text(
      "Informations générales sur les soins esthétiques et le laser. Les indications, appareils et prestations disponibles sont à confirmer auprès du cabinet à Kénitra.",
      "معلومات حول العناية بالجلد والعلاجات بالليزر في القنيطرة. تواصلوا مع عيادة الدكتور الزنوني لمعرفة الخدمات المتوفرة.",
    ),
    introduction: text(
      "Vous souhaitez discuter d’une demande esthétique ou en savoir plus sur le laser ? Une consultation permet d’aborder vos attentes et les options adaptées à votre profil.",
      "للاستفسار عن صحة البشرة أو العلاجات بالليزر، تتيح لكم الاستشارة مناقشة حالتكم والخيارات المناسبة مع الطبيب.",
    ),
    consultationReasons: [
      text("Une question sur l’aspect ou la texture de votre peau.", "سؤال حول مظهر بشرتكم أو ملمسها."),
      text("Une question sur les changements cutanés ou sur les options de prise en charge adaptées à votre situation.", "سؤال حول التغيرات الجلدية أو خيارات الرعاية المناسبة لحالتكم."),
      text("Un souhait d’en savoir plus sur le laser ou les options pour les cheveux.", "الاستفسار عن العلاج بالليزر أو عن خيارات التعامل مع تساقط الشعر."),
    ],
    journeySteps: [
      step("conversation", "Écoute & attentes", "الاستماع والتوقعات", "Vous échangez avec le médecin sur votre demande, vos attentes et vos antécédents.", "تتحدثون مع الطبيب عن طلبكم وتوقعاتكم وسوابقكم الطبية."),
      step("examination", "Évaluation de la peau", "تقييم البشرة", "Le médecin examine les caractéristiques de votre peau et tient compte de votre phototype.", "يفحص الطبيب خصائص بشرتكم ويراعي نمطها اللوني."),
      step("plan", "Choix des options", "مناقشة الخيارات المناسبة", "Selon l’évaluation, le médecin présente les options envisageables, leurs précautions et leurs limites.", "بحسب التقييم، يشرح الطبيب الخيارات الممكنة واحتياطاتها وحدودها."),
      step("followUp", "Suivi personnalisé", "متابعة مخصصة", "Si un traitement est envisagé, ses modalités et le suivi sont discutés selon votre situation.", "إذا نُظر في علاج، تُناقش تفاصيله ومتابعته بحسب حالتكم."),
    ],
    categories: [
      category(
        "traitements-injectables",
        "Traitements injectables",
        "العلاجات بالحقن",
        "Les demandes esthétiques et les options possibles se discutent lors d’une évaluation médicale.",
        "تُناقش الطلبات التجميلية والخيارات الممكنة أثناء التقييم الطبي.",
        "L’indication, les précautions et la disponibilité sont à confirmer avec le médecin.",
        "يرجى تأكيد الاستطباب والاحتياطات ومدى التوفر مع الطبيب.",
        [
          item("botox-muscle-masseter", "BOTOX® pour le muscle masséter", "البوتوكس® لعضلة المضغ", "Les injections dans le muscle masséter peuvent être envisagées dans certaines situations liées à la mâchoire, après évaluation médicale.", "يمكن النظر في حقن عضلة المضغ في بعض الحالات المتعلقة بالفك بعد التقييم الطبي."),
          item("agents-comblement-fillers", "Agents de comblement (fillers)", "مواد التعبئة (الفيلر)", "Les agents de comblement sont des produits injectables utilisés pour restaurer des volumes ou atténuer certains plis du visage.", "مواد التعبئة منتجات قابلة للحقن تُستخدم لاستعادة حجم بعض مناطق الوجه أو تخفيف بعض الثنيات."),
          item("radiesse", "Radiesse®", "راديس®", "Radiesse® est un produit injectable à base d’hydroxyapatite de calcium, utilisé dans certaines indications de comblement.", "راديس® منتج قابل للحقن يحتوي على هيدروكسي أباتيت الكالسيوم، ويُستخدم في بعض استطبابات التعبئة."),
          item("sculptra", "Sculptra®", "سكولبترا®", "Sculptra® est un produit injectable à base d’acide poly-L-lactique, utilisé pour stimuler progressivement la production de collagène.", "سكولبترا® منتج قابل للحقن يحتوي على حمض بولي لاكتيك، ويُستخدم لتحفيز إنتاج الكولاجين تدريجياً."),
        ],
      ),
      category(
        "traitements-laser-lumiere",
        "Traitements au laser et à la lumière",
        "العلاجات بالليزر والضوء",
        "Le choix d’une technologie dépend de la demande, de l’évaluation médicale et des équipements disponibles.",
        "يعتمد اختيار التقنية على الطلب والتقييم الطبي والأجهزة المتاحة.",
        "Le nom figure dans l’arborescence fournie ; l’équipement, l’indication et la disponibilité sont à confirmer.",
        "يرد الاسم في التصنيف المقدم؛ ويجب تأكيد الجهاز والاستطباب ومدى التوفر.",
        [
          item("resurfacage-laser-co2", "Resurfaçage au laser CO₂", "تقشير البشرة بليزر CO₂", "Le laser CO₂ agit sur la peau et peut être envisagé pour certaines cicatrices après évaluation médicale.", "يعمل ليزر CO₂ على الجلد، وقد يُناقش استخدامه لبعض الندبات بعد التقييم الطبي."),
          item("detatouage-laser", "Détatouage au laser", "إزالة الوشم بالليزر", "Le retrait de certains tatouages peut être discuté après évaluation ; disponibilité à confirmer.", "يمكن مناقشة إزالة بعض أنواع الوشم بعد التقييم الطبي؛ يرجى تأكيد التوفر."),
          item("phototherapie-led", "Photothérapie LED dermatologique", "العلاج الضوئي بتقنية LED للأمراض الجلدية", "La lumière LED peut être envisagée en complément pour certaines indications ; disponibilité à confirmer.", "يمكن النظر في ضوء LED علاجاً مكملاً لبعض الحالات؛ يرجى تأكيد التوفر."),
          item("coolpeel", "CoolPeel®", "كول بيل®", "CoolPeel® est une technique de resurfaçage utilisant un laser CO₂ pour agir sur la texture et l’aspect de la peau.", "كول بيل® تقنية لتجديد سطح البشرة تستخدم ليزر CO₂ للتعامل مع ملمس الجلد ومظهره."),
          item("cutera-excel-v", "Cutera Excel V®", "كوتيرا إكسل في®", "Le laser Cutera Excel V® est utilisé dans certaines indications vasculaires et pigmentaires, comme des rougeurs ou des taches cutanées.", "يُستخدم ليزر كوتيرا إكسل في® لبعض الحالات الوعائية والتصبغية، مثل الاحمرار أو البقع الجلدية."),
          item("edge-one-polish", "Edge ONE® Polish", "إيدج وان® بوليش", "Edge ONE® Polish désigne une approche de resurfaçage au laser CO₂ visant l’aspect et la texture de la peau.", "يشير إيدج وان® بوليش إلى أسلوب لتجديد سطح البشرة بليزر CO₂ يستهدف مظهر الجلد وملمسه."),
          item("laser-frax", "Laser Frax®", "ليزر فراكس®", "Le laser Frax® utilise une technologie fractionnée non ablative, notamment pour certaines irrégularités de texture et de pigmentation.", "يستخدم ليزر فراكس® تقنية مجزأة غير استئصالية لبعض مشكلات ملمس البشرة والتصبغ."),
          item("photofacial-ipl", "Photofacial IPL", "التجديد الضوئي IPL", "Le photofacial utilise une lumière pulsée intense (IPL), distincte d’un laser, pour cibler certaines rougeurs ou taches pigmentaires.", "يستخدم التجديد الضوئي ضوءاً نابضاً مكثفاً (IPL) يختلف عن الليزر، لاستهداف بعض حالات الاحمرار أو البقع الصبغية."),
          item("lasemd-ultra", "LaserMD Ultra®", "ليزر إم دي ألترا®", "LaserMD Ultra® est une technologie de laser fractionné utilisée pour le resurfaçage et certaines irrégularités du teint.", "ليزر إم دي ألترا® تقنية ليزر مجزأ تُستخدم لتجديد سطح البشرة وبعض حالات تفاوت اللون."),
          item("laser-genesis", "Laser Genesis®", "ليزر جينيسيس®", "Laser Genesis® est un traitement laser utilisé pour certaines rougeurs diffuses et irrégularités de texture de la peau.", "ليزر جينيسيس® علاج بالليزر يُستخدم لبعض حالات الاحمرار المنتشر وتفاوت ملمس البشرة."),
          item("epilation-laser", "Épilation laser", "إزالة الشعر بالليزر", "L’épilation laser cible le pigment du poil afin de réduire progressivement la pilosité. Le protocole dépend de la peau et des poils.", "تستهدف إزالة الشعر بالليزر صبغة الشعرة لتقليل نمو الشعر تدريجياً، ويعتمد البروتوكول على نوع البشرة والشعر."),
        ],
      ),
      category(
        "rajeunissement-peau",
        "Soins et traitements de la peau",
        "العناية بالبشرة وعلاجاتها",
        "Les méthodes éventuelles et leurs précautions sont à discuter selon le profil de chaque personne.",
        "تُناقش الطرق الممكنة واحتياطاتها بحسب حالة كل شخص.",
        "Toute option dépend d’une évaluation et de la confirmation de sa disponibilité au cabinet.",
        "يعتمد أي خيار على التقييم وتأكيد توفره في العيادة.",
        [
          item("microneedling", "Microneedling (microponcture)", "الوخز بالإبر الدقيقة", "Le microneedling réalise de fines microponctures dans la peau. Il peut être envisagé pour certaines cicatrices ou irrégularités de texture.", "تُحدث تقنية الوخز بالإبر الدقيقة ثقوباً صغيرة في الجلد، ويمكن النظر فيها لبعض الندبات أو تفاوت الملمس."),
          item("microneedling-radiofrequence", "Microneedling par radiofréquence (RF)", "الوخز بالإبر الدقيقة بالترددات الراديوية", "Le microneedling par radiofréquence associe de fines aiguilles à une énergie thermique pour agir sur certaines irrégularités cutanées.", "يجمع الوخز بالإبر الدقيقة بالترددات الراديوية بين إبر رفيعة وطاقة حرارية للتعامل مع بعض مشكلات البشرة."),
          item("peelings-chimiques", "Peelings chimiques", "التقشير الكيميائي", "Un peeling chimique utilise une solution exfoliante dont la profondeur varie selon la peau et l’objectif recherché.", "يستخدم التقشير الكيميائي محلولاً مقشراً يختلف عمق تأثيره بحسب البشرة والهدف المطلوب."),
          item("dermaplaning", "Dermaplaning", "تقشير البشرة بالأداة", "Le dermaplaning est une exfoliation superficielle réalisée à l’aide d’une lame pour retirer des cellules mortes et le duvet du visage.", "تقشير البشرة بالأداة هو تقشير سطحي يستخدم شفرة لإزالة الخلايا الميتة وزغب الوجه."),
          item("soins-visage", "Soins du visage (facials)", "العناية بالوجه", "Les soins du visage regroupent différentes étapes de nettoyage et de soin, choisies selon les besoins et la sensibilité de la peau.", "تشمل العناية بالوجه مراحل مختلفة من التنظيف والعناية تُختار بحسب احتياجات البشرة وحساسيتها."),
          item("hydrafacial", "HydraFacial®", "هايدرافيشل®", "HydraFacial® associe nettoyage, exfoliation et application de sérums dans un soin du visage réalisé avec un appareil dédié.", "يجمع هايدرافيشل® بين تنظيف البشرة وتقشيرها وتطبيق أمصال في عناية للوجه باستخدام جهاز مخصص."),
        ],
      ),
      category(
        "restauration-capillaire",
        "Restauration capillaire",
        "استعادة الشعر",
        "Une demande concernant les cheveux doit être évaluée en tenant compte de son contexte.",
        "ينبغي تقييم طلبات العناية بالشعر مع مراعاة الحالة.",
        "L’indication et la disponibilité de cette option sont à confirmer auprès du cabinet.",
        "يرجى تأكيد ملاءمة هذا الخيار وتوفره لدى العيادة.",
        [
          item("traitement-capillaire-prp", "Traitement capillaire PRP", "علاج الشعر بالبلازما الغنية بالصفائح", "Le PRP capillaire utilise du plasma riche en plaquettes préparé à partir du sang du patient ; son indication dépend du type de chute de cheveux.", "يستخدم علاج الشعر بالبلازما الغنية بالصفائح بلازما تُحضّر من دم المريض، وتعتمد ملاءمته على نوع تساقط الشعر."),
        ],
      ),
    ],
    faq: [
      {
        question: text("Combien de séances de laser ou de soin esthétique faut-il prévoir ?", "كم جلسة علاج قد أحتاج إليها؟"),
        answer: text("Le nombre éventuel dépend de la demande, de la technique envisagée et de l’évaluation médicale. Il ne peut être déterminé sans consultation.", "يعتمد العدد المحتمل على الطلب والتقنية المقترحة والتقييم الطبي. ولا يمكن تحديده دون استشارة."),
      },
      {
        question: text("Existe-t-il des contre-indications aux soins esthétiques ou au laser ?", "هل توجد موانع لبعض علاجات الجلد أو الليزر؟"),
        answer: text("Les précautions dépendent de la personne et de l’option envisagée. Signalez vos antécédents et traitements au médecin afin qu’il puisse vous renseigner.", "تعتمد الاحتياطات على الشخص والخيار المقترح. أخبروا الطبيب بسوابقكم وعلاجاتكم ليتمكن من إرشادكم."),
      },
      {
        question: text("Les traitements laser conviennent-ils à tous les phototypes ?", "هل تناسب علاجات الليزر جميع الأنماط اللونية للبشرة؟"),
        answer: text("Cela dépend de la technique et du profil de la personne. Le phototype et les caractéristiques de la peau doivent être pris en compte par le médecin.", "يعتمد ذلك على التقنية وحالة الشخص. وينبغي للطبيب مراعاة النمط اللوني وخصائص البشرة."),
      },
      {
        question: text("L’épilation laser est-elle définitive ?", "هل إزالة الشعر بالليزر نهائية؟"),
        answer: text("L’épilation laser vise une réduction durable de la pilosité, sans garantir sa disparition définitive. Les résultats varient selon les personnes et des séances d’entretien peuvent être nécessaires.", "تهدف إزالة الشعر بالليزر إلى تقليل نمو الشعر لمدة طويلة، دون ضمان اختفائه نهائياً. تختلف النتائج من شخص لآخر وقد تكون جلسات المتابعة ضرورية."),
      },
      {
        question: text("Peut-on s’exposer au soleil avant ou après une séance de laser ?", "هل يمكن التعرض للشمس قبل جلسة الليزر أو بعدها؟"),
        answer: text("L’exposition au soleil peut nécessiter des précautions avant et après le soin. Demandez au médecin des consignes adaptées à votre peau et à la technique envisagée.", "قد يتطلب التعرض للشمس احتياطات قبل العناية وبعدها. اطلبوا من الطبيب إرشادات تناسب بشرتكم والتقنية المقترحة."),
      },
      {
        question: text("Quelles suites prévoir après un soin esthétique ou laser ?", "ما الذي يمكن توقعه بعد علاج الجلد أو جلسة الليزر؟"),
        answer: text("Les suites et les précautions varient selon la technique et votre peau. Le médecin pourra vous expliquer ce qu’il faut prévoir avant tout soin.", "تختلف الآثار اللاحقة والاحتياطات بحسب التقنية وطبيعة البشرة. يستطيع الطبيب شرح ما ينبغي توقعه قبل أي إجراء."),
      },
    ],
  },
];

export const specialtyPillarPageCopy = {
  fr: {
    home: "Accueil",
    booking: "Prendre rendez-vous",
    discover: "Découvrir les pathologies et traitements",
    reassuranceTitle: "Un parcours médical adapté",
    reasonsTitle: "Quand consulter ?",
    reasonsIntro: "Voici quelques motifs que vous pouvez aborder en consultation.",
    availabilityNote: "Ces sujets sont présentés à titre informatif et ne remplacent pas une consultation. La disponibilité des actes et équipements est à confirmer auprès du cabinet.",
    atlasHint: "Sélectionnez un sujet pour afficher son aperçu et accéder à sa fiche complète.",
    atlasReadMore: "Consulter la fiche complète",
    journeyLabel: "Parcours de soin",
    journeyTitle: "Comment se déroule votre prise en charge",
    journeyIntro: "Une démarche médicale structurée, de l’écoute initiale jusqu’au suivi de votre peau.",
    preparationText: "Pour préparer votre visite : apportez vos ordonnances récentes, bilans ou photos de l’évolution de vos symptômes si vous en disposez.",
    faqTitle: "Questions fréquentes",
    relatedTitle: "Explorer les autres pôles",
    finalCtaTitle: "Une question sur votre situation ?",
    finalCtaText: "Contactez le cabinet pour vérifier les informations et les disponibilités.",
    contact: "Contacter le cabinet",
    relatedLink: "Découvrir ce pôle",
  },
  ar: {
    home: "الرئيسية",
    booking: "طلب موعد",
    discover: "اكتشفوا الأمراض والعلاجات",
    reassuranceTitle: "مسار طبي يناسب الحالة",
    reasonsTitle: "متى يمكنكم استشارة الطبيب؟",
    reasonsIntro: "إليكم بعض الأسباب التي يمكن مناقشتها أثناء الاستشارة.",
    availabilityNote: "تُعرض هذه المواضيع للمعلومات ولا تعوّض الاستشارة الطبية. يرجى تأكيد توفر الإجراءات والأجهزة لدى العيادة.",
    atlasHint: "اختر موضوعاً لعرض نبذة عنه والانتقال إلى صفحته الكاملة.",
    atlasReadMore: "الاطلاع على الصفحة الكاملة",
    journeyLabel: "مسار الرعاية",
    journeyTitle: "كيف تتم رعايتكم",
    journeyIntro: "نهج طبي منظم، يبدأ بالاستماع إليكم ويمتد إلى متابعة صحة بشرتكم.",
    preparationText: "للتحضير لزيارتكم: أحضروا وصفاتكم الطبية الحديثة أو نتائج الفحوصات أو صور تطور الأعراض إن توفرت لديكم.",
    faqTitle: "أسئلة شائعة",
    relatedTitle: "اكتشفوا التخصصات الأخرى",
    finalCtaTitle: "لديكم سؤال حول حالتكم؟",
    finalCtaText: "تواصلوا مع العيادة للتحقق من المعلومات والمواعيد المتاحة.",
    contact: "تواصلوا مع العيادة",
    relatedLink: "اكتشفوا هذا المجال",
  },
} as const;

export function getSpecialtyPillarBySlug(slug: string) {
  return specialtyPillars.find((pillar) => pillar.slug === slug);
}
