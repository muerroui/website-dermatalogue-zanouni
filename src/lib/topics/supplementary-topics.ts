import type { LocalizedText } from "@/lib/specialty-pillars";
import type { SpecialtyTopic, TopicKeyPoint } from "@/lib/specialty-topics";

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });
const point = (title: LocalizedText, description: LocalizedText): TopicKeyPoint => ({ title, description });
const availability = t("La disponibilité de cet examen ou de ce soin et l’équipement adapté sont à confirmer auprès du cabinet. L’indication dépend de l’évaluation médicale.", "يرجى تأكيد توفر هذا الفحص أو العلاج والجهاز المناسب لدى العيادة. وتتحدد ملاءمته بعد التقييم الطبي.");

type Content = {
  slug: string;
  pillarSlug: SpecialtyTopic["pillarSlug"];
  title: LocalizedText;
  intro: LocalizedText;
  definition: LocalizedText;
  points: [TopicKeyPoint, TopicKeyPoint, ...TopicKeyPoint[]];
  signs: LocalizedText[];
  steps: TopicKeyPoint[];
  precautions: [TopicKeyPoint, TopicKeyPoint, TopicKeyPoint];
  faq: SpecialtyTopic["faq"]["items"];
  sources: LocalizedText[];
};

function makeTopic(c: Content): SpecialtyTopic {
  const pillar = c.pillarSlug === "dermatologie-medicale" ? t("Dermatologie médicale", "الأمراض الجلدية الطبية") : t("Dermatologie esthétique et laser", "الأمراض الجلدية التجميلية والليزر");
  return {
    slug: c.slug, pillarSlug: c.pillarSlug, kind: "procedure",
    metaTitle: t(`${c.title.fr} à Kénitra | Dr. Zanouni`, `${c.title.ar} في القنيطرة | د. الزنوني`),
    metaDescription: c.intro, title: c.title, breadcrumbLabel: c.title, eyebrow: pillar, heroIntro: c.intro,
    heroImage: "/images/accueil-dermatologie-medicale-hd.webp", heroImageAlt: t("Illustration d’une consultation dermatologique", "صورة توضيحية لاستشارة في الأمراض الجلدية"),
    secondaryImage: "/images/accueil-dermatologie-laser-net.webp", secondaryImageAlt: t("Illustration de soins dermatologiques", "صورة توضيحية للعناية بالأمراض الجلدية"),
    reassurancePoints: [t("Évaluation médicale", "تقييم طبي"), t("Information personnalisée", "معلومات ملائمة لحالتكم"), t("Disponibilité à confirmer", "التوفر رهن التأكيد")],
    understand: { eyebrow: t("En savoir plus", "معلومات عن الإجراء"), title: c.title, definition: c.definition, keyPoints: c.points },
    whenToConsult: { eyebrow: t("Indications", "دواعي الاستشارة"), title: t("Quand en discuter ?", "متى يمكن مناقشة هذا الخيار؟"), intro: t("La consultation permet de faire le point sur votre situation :", "تتيح الاستشارة تقييم حالتكم، ومنها:"), signs: c.signs },
    careAndTreatments: { eyebrow: t("Déroulement", "مراحل الإجراء"), title: t("Comment se déroule la prise en charge ?", "كيف تتم الرعاية؟"), intro: availability, axes: c.steps, medicalNote: availability },
    precautions: { eyebrow: t("Précautions", "الاحتياطات"), title: t("Les points à connaître", "ما الذي ينبغي معرفته؟"), intro: t("Le médecin vous informe selon votre situation.", "يقدم لكم الطبيب المعلومات المناسبة لحالتكم."), items: c.precautions },
    faq: { eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"), title: t("Vos questions", "أسئلتكم"), items: c.faq },
    eeat: { reviewed: false, authorName: "Dr. Zanouni", roleLabel: t("Dermatologue", "طبيب الجلد"), validatedPrefix: t("Validation médicale à confirmer auprès du", "تحتاج المعلومات إلى مراجعة طبية من"), updatedAtIso: "2026-12-01", updatedLabel: t("Rédaction : décembre 2026", "تاريخ الإعداد: ديسمبر 2026"), sourcesLabel: t("Références :", "المراجع:"), sources: c.sources },
    related: { eyebrow: t("À découvrir", "مواضيع ذات صلة"), title: t("Informations associées", "معلومات ذات صلة"), items: [
      { title: t("Dermatologie médicale", "الأمراض الجلدية الطبية"), pillarTitle: t("Spécialités", "التخصصات"), description: t("Examens et affections de la peau.", "فحوصات وأمراض الجلد."), path: "specialites/dermatologie-medicale" },
      { title: t("Dermatologie et laser", "الأمراض الجلدية والليزر"), pillarTitle: t("Spécialités", "التخصصات"), description: t("Informations sur les soins et technologies.", "معلومات عن الرعاية والتقنيات."), path: "specialites/dermatologie-esthetique-laser" },
    ] },
    finalCta: { eyebrow: t("Votre consultation", "استشارتكم"), title: t("Discuter de votre situation", "ناقشوا حالتكم مع الطبيب"), description: t("Contactez le cabinet pour vérifier la disponibilité et prendre rendez-vous.", "تواصلوا مع العيادة للتأكد من التوفر وحجز موعد.") },
  };
}

export const supplementaryTopics: SpecialtyTopic[] = [
  makeTopic({
    slug: "analyse-suivi-peau-imagerie", pillarSlug: "dermatologie-medicale",
    title: t("Analyse et suivi de la peau par imagerie", "تحليل البشرة ومتابعتها بالتصوير"),
    intro: t("L’imagerie cutanée peut aider à documenter l’état de la peau et son évolution. Disponibilité à confirmer auprès du cabinet.", "قد يساعد التصوير الجلدي على توثيق حالة البشرة ومتابعة تطورها. يرجى تأكيد التوفر لدى العيادة."),
    definition: t("La photographie clinique produit des images de la peau qui peuvent servir de repère lors du suivi. Certains appareils utilisent plusieurs éclairages pour visualiser des caractéristiques cutanées. L’image complète l’examen clinique sans le remplacer ni établir seule un diagnostic.", "يوفر التصوير السريري صوراً للجلد قد تساعد على متابعة تطور الحالة. وتستخدم بعض الأجهزة إضاءات مختلفة لإظهار خصائص البشرة. يكمل التصوير الفحص السريري ولا يحل محله أو يحدد التشخيص وحده."),
    points: [point(t("Observation", "الملاحظة"), t("Les images documentent la zone examinée dans des conditions adaptées.", "توثق الصور المنطقة المفحوصة في ظروف مناسبة.")), point(t("Suivi", "المتابعة"), t("Des clichés comparables peuvent aider à suivre une évolution avec le médecin.", "قد تساعد الصور الملتقطة في ظروف متقاربة على متابعة التطور مع الطبيب."))],
    signs: [t("Une acné, des rougeurs ou une pigmentation dont vous souhaitez suivre l’évolution.", "حب الشباب أو الاحمرار أو التصبغ الذي ترغبون في متابعة تطوره."), t("Une question sur l’intérêt d’images cliniques dans votre suivi dermatologique.", "الرغبة في معرفة فائدة التصوير السريري لمتابعة حالتكم الجلدية.")],
    steps: [point(t("1. Examen et explications", "1. الفحص والشرح"), t("Le dermatologue examine la peau et explique l’intérêt éventuel de l’imagerie.", "يفحص طبيب الجلد البشرة ويشرح الفائدة المحتملة للتصوير.")), point(t("2. Consentement et images", "2. الموافقة والتصوير"), t("Les images sont prises avec votre consentement, dans le respect de votre intimité.", "تُلتقط الصور بعد موافقتكم مع احترام خصوصيتكم.")), point(t("3. Suivi", "3. المتابعة"), t("Le médecin interprète les images avec l’examen et discute si nécessaire d’un suivi.", "يفسر الطبيب الصور مع نتائج الفحص ويناقش المتابعة عند الحاجة."))],
    precautions: [point(t("Confidentialité", "السرية"), t("Demandez comment les images sont conservées et utilisées ; leur diffusion nécessite une information et un accord adaptés.", "استفسروا عن حفظ الصور واستخدامها؛ ويتطلب نشرها إعلامكم والحصول على موافقة مناسبة.")), point(t("Limites", "حدود التصوير"), t("Une image ou un score automatique ne remplace pas l’avis médical.", "لا تحل الصورة أو النتيجة الآلية محل الرأي الطبي.")), point(t("Lésion préoccupante", "الآفة المقلقة"), t("Une lésion qui change, saigne ou inquiète doit être examinée sans attendre une simple comparaison de photos.", "يجب فحص الآفة المتغيرة أو النازفة أو المثيرة للقلق دون الاكتفاء بمقارنة الصور."))],
    faq: [{question:t("La photo remplace-t-elle la dermoscopie ?", "هل يغني التصوير عن تنظير الجلد؟"),answer:t("Non. L’examen clinique et, si nécessaire, la dermoscopie restent distincts de la photographie.", "لا. يظل الفحص السريري وتنظير الجلد عند الحاجة مختلفين عن التصوير.")}, {question:t("Puis-je refuser les photos ?", "هل يمكنني رفض التصوير؟"),answer:t("Vous pouvez en discuter avec le médecin avant toute prise de vue et demander quelles alternatives sont possibles.", "يمكنكم مناقشة ذلك مع الطبيب قبل التصوير والسؤال عن البدائل الممكنة.")}],
    sources: [t("DermNet — Image acquisition in dermatology: dermnetnz.org/topics/image-acquisition-in-dermatology", "DermNet — التصوير السريري للأمراض الجلدية: dermnetnz.org/topics/image-acquisition-in-dermatology")],
  }),
  makeTopic({
    slug: "phototherapie-led", pillarSlug: "dermatologie-esthetique-laser",
    title: t("Photothérapie LED dermatologique", "العلاج الضوئي بتقنية LED للأمراض الجلدية"),
    intro: t("La lumière LED peut être discutée comme soin complémentaire dans certaines situations. Disponibilité à confirmer auprès du cabinet.", "يمكن مناقشة ضوء LED علاجاً مكملاً في بعض الحالات. يرجى تأكيد التوفر لدى العيادة."),
    definition: t("La photothérapie LED utilise une lumière visible, notamment rouge ou bleue selon le dispositif. Elle diffère de la photothérapie UV et du laser. Son intérêt varie selon l’indication ; elle ne remplace pas un traitement médical nécessaire.", "يستخدم العلاج الضوئي بتقنية LED ضوءاً مرئياً، أحمر أو أزرق مثلاً بحسب الجهاز. وهو يختلف عن العلاج بالأشعة فوق البنفسجية والليزر. وتختلف فائدته بحسب الحالة ولا يحل محل العلاج الطبي الضروري."),
    points: [point(t("Soin complémentaire", "علاج مكمل"), t("Dans certaines situations, le médecin peut discuter son intérêt en complément des soins habituels.", "يمكن للطبيب مناقشة فائدته إلى جانب الرعاية المعتادة في بعض الحالات.")), point(t("Résultats variables", "نتائج متفاوتة"), t("Les données et la réponse varient selon la situation, le dispositif et le protocole.", "تختلف الأدلة والاستجابة بحسب الحالة والجهاز والبروتوكول."))],
    signs: [t("Une acné pour laquelle vous souhaitez discuter des options complémentaires.", "حب الشباب عند الرغبة في مناقشة الخيارات العلاجية المكملة."), t("Une question sur les soins après un acte dermatologique.", "وجود سؤال حول العناية بعد إجراء جلدي.")],
    steps: [point(t("1. Évaluation", "1. التقييم"), t("Le médecin examine la peau, les traitements et les antécédents de photosensibilité.", "يفحص الطبيب البشرة ويسأل عن العلاجات وسوابق الحساسية للضوء.")), point(t("2. Séance", "2. الجلسة"), t("Si l’indication est retenue, la peau est exposée à une lumière adaptée, avec protection des yeux selon le dispositif.", "عند ملاءمة الإجراء، تتعرض البشرة لضوء مناسب مع حماية العينين بحسب الجهاز.")), point(t("3. Suivi", "3. المتابعة"), t("Le nombre de séances et la réponse éventuelle sont réévalués selon la situation.", "يُعاد تقييم عدد الجلسات والاستجابة المحتملة بحسب الحالة."))],
    precautions: [point(t("Preuves limitées", "محدودية الأدلة"), t("Pour l’acné, les preuves restent insuffisantes pour recommander systématiquement les appareils lumineux ; les résultats ne sont pas garantis.", "لا تزال الأدلة غير كافية للتوصية الروتينية بالأجهزة الضوئية لعلاج حب الشباب، ولا يمكن ضمان النتيجة.")), point(t("Photosensibilité", "الحساسية للضوء"), t("Signalez toute maladie ou tout médicament entraînant une sensibilité à la lumière.", "أخبروا الطبيب عن أي مرض أو دواء يسبب حساسية للضوء.")), point(t("Protection des yeux", "حماية العينين"), t("Suivez les consignes de protection oculaire et de soins données par le professionnel.", "اتبعوا تعليمات المهني بشأن حماية العينين والعناية بالبشرة."))],
    faq: [{question:t("La LED remplace-t-elle le traitement de l’acné ?", "هل يغني ضوء LED عن علاج حب الشباب؟"),answer:t("Non. Lorsqu’elle est envisagée, elle peut compléter une prise en charge adaptée, sans remplacer les traitements indiqués.", "لا. عند مناقشة هذا الخيار قد يكون مكملاً للرعاية المناسبة، ولا يحل محل العلاجات اللازمة.")}, {question:t("Combien de séances sont nécessaires ?", "كم جلسة نحتاج؟"),answer:t("Il n’existe pas de nombre universel ; cela dépend de l’indication, du dispositif et de l’évaluation médicale.", "لا يوجد عدد موحد؛ فهو يعتمد على الحالة والجهاز والتقييم الطبي.")}],
    sources: [t("American Academy of Dermatology — Guidelines for acne management: aad.org/news/updated-guidelines-acne-management", "الأكاديمية الأمريكية للأمراض الجلدية — إرشادات علاج حب الشباب: aad.org/news/updated-guidelines-acne-management")],
  }),
  makeTopic({
    slug: "detatouage-laser", pillarSlug: "dermatologie-esthetique-laser",
    title: t("Détatouage au laser", "إزالة الوشم بالليزر"),
    intro: t("Le retrait progressif de certains tatouages peut être discuté après examen médical. Disponibilité et équipement adapté à confirmer.", "يمكن مناقشة الإزالة التدريجية لبعض أنواع الوشم بعد الفحص الطبي. يرجى تأكيد التوفر والجهاز المناسب."),
    definition: t("Certains lasers délivrent des impulsions adaptées aux pigments du tatouage ; l’organisme élimine progressivement une partie des fragments. Le choix du dispositif dépend notamment des couleurs, du tatouage et de la peau. L’effacement complet ne peut pas être garanti.", "تصدر بعض أجهزة الليزر نبضات ملائمة لأصباغ الوشم، ويتخلص الجسم تدريجياً من جزء من جزيئاتها. ويعتمد اختيار الجهاز على الألوان ونوع الوشم والبشرة، ولا يمكن ضمان إزالته بالكامل."),
    points: [point(t("Évaluation préalable", "التقييم المسبق"), t("Couleurs, ancienneté, localisation et type de peau influencent le choix du traitement.", "تؤثر الألوان وقدم الوشم وموقعه ونوع البشرة في اختيار العلاج.")), point(t("Résultat progressif", "نتيجة تدريجية"), t("Plusieurs séances espacées sont souvent nécessaires et certains pigments résistent.", "غالباً ما تلزم جلسات متعددة متباعدة، وقد تقاوم بعض الأصباغ العلاج."))],
    signs: [t("Vous souhaitez faire évaluer les possibilités de retrait d’un tatouage.", "الرغبة في تقييم إمكانية إزالة وشم."), t("Vous souhaitez connaître les risques et les alternatives avant de décider.", "الرغبة في معرفة المخاطر والبدائل قبل اتخاذ القرار.")],
    steps: [point(t("1. Consultation", "1. الاستشارة"), t("Le médecin examine le tatouage et la peau, les antécédents et l’équipement approprié.", "يفحص الطبيب الوشم والبشرة ويراجع السوابق ومدى ملاءمة الجهاز.")), point(t("2. Traitement si indiqué", "2. العلاج عند ملاءمته"), t("Une protection oculaire adaptée est utilisée. Le traitement peut être sensible ; les options de soulagement sont discutées.", "تُستخدم حماية مناسبة للعينين. وقد يكون العلاج مؤلماً، وتُناقش خيارات تخفيف الألم.")), point(t("3. Cicatrisation et suivi", "3. الالتئام والمتابعة"), t("Des séances espacées peuvent être proposées après cicatrisation, selon la réponse et la tolérance.", "قد تُقترح جلسات متباعدة بعد الالتئام، بحسب الاستجابة والتحمل."))],
    precautions: [point(t("Risques", "المخاطر"), t("Rougeurs, gonflement ou cloques peuvent survenir ; des brûlures, cicatrices ou modifications de pigmentation sont possibles.", "قد يظهر احمرار أو تورم أو فقاعات، كما قد تحدث حروق أو ندبات أو تغيرات في التصبغ.")), point(t("Couleurs et peau", "الألوان والبشرة"), t("Un seul laser ne traite pas nécessairement toutes les couleurs ; le risque pigmentaire doit être évalué pour chaque peau.", "لا يعالج جهاز واحد بالضرورة جميع الألوان؛ ويجب تقييم خطر تغير التصبغ لكل بشرة.")), point(t("Avant et après", "قبل العلاج وبعده"), t("Signalez vos antécédents et médicaments, évitez de bronzer et suivez les consignes de soins et de protection solaire du médecin.", "أخبروا الطبيب بسوابقكم وأدويتكم، وتجنبوا تسمير الجلد واتبعوا تعليمات العناية والوقاية من الشمس."))],
    faq: [{question:t("Le tatouage disparaît-il toujours complètement ?", "هل يختفي الوشم تماماً دائماً؟"),answer:t("Non. La réponse dépend notamment des pigments, du tatouage et de la peau ; une trace peut persister.", "لا. تعتمد الاستجابة على الأصباغ والوشم والبشرة، وقد يبقى أثر منه.")}, {question:t("Une seule séance suffit-elle ?", "هل تكفي جلسة واحدة؟"),answer:t("Plusieurs séances espacées sont généralement nécessaires ; leur nombre ne peut pas être garanti à l’avance.", "تلزم عادة جلسات متعددة متباعدة، ولا يمكن ضمان عددها مسبقاً.")}],
    sources: [t("American Academy of Dermatology — Laser tattoo removal: aad.org/public/cosmetic/hair-removal/laser-tattoo-removal", "الأكاديمية الأمريكية للأمراض الجلدية — إزالة الوشم بالليزر: aad.org/public/cosmetic/hair-removal/laser-tattoo-removal")],
  }),
];
