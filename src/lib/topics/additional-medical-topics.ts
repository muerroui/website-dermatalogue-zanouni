import type { LocalizedText } from "@/lib/specialty-pillars";
import type { SpecialtyTopic } from "@/lib/specialty-topics";

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });
const point = (title: LocalizedText, description: LocalizedText) => ({ title, description });
type MedicalEntry = {
  slug: string;
  title: LocalizedText;
  definition: LocalizedText;
  symptoms: LocalizedText;
  assessment: LocalizedText;
  treatment: LocalizedText;
  precautions: LocalizedText;
  warning: LocalizedText;
  faqQuestion: LocalizedText;
  faqAnswer: LocalizedText;
  source: string;
};

const entries: MedicalEntry[] = [
  {
    slug: "urticaire", title: t("Urticaire", "الشرى"),
    definition: t("L’urticaire se manifeste par des plaques ou des reliefs qui démangent, apparaissent et disparaissent. Elle peut être aiguë ou persister plus de six semaines ; elle n’est pas toujours due à une allergie.", "يظهر الشرى بانتبارات أو بقع حاكة تظهر وتختفي. وقد يكون حاداً أو يستمر أكثر من ستة أسابيع، ولا ينتج دائماً عن حساسية."),
    symptoms: t("Plaques prurigineuses mobiles, parfois accompagnées d’un gonflement localisé.", "انتبارات حاكة ومتغيرة الموضع، وأحياناً تورم موضعي."),
    assessment: t("Le médecin recherche la durée des poussées, les facteurs associés, les médicaments et les signes de gravité. Les examens dépendent du contexte.", "يسأل الطبيب عن مدة النوبات والعوامل المرتبطة والأدوية وعلامات الخطورة، وتُحدد الفحوص بحسب الحالة."),
    treatment: t("Des antihistaminiques peuvent être proposés ; en cas d’urticaire persistante, le médecin adapte la prise en charge et le suivi.", "قد تُقترح مضادات الهيستامين، ويُعدّل الطبيب خطة العلاج والمتابعة عند استمرار الشرى."),
    precautions: t("Notez les circonstances des poussées et les médicaments pris, sans supprimer inutilement des aliments ou traitements.", "سجلوا ظروف النوبات والأدوية المستعملة دون حذف أطعمة أو أدوية بلا داعٍ."),
    warning: t("Un gonflement de la langue ou de la gorge, une difficulté à respirer ou un malaise impose une prise en charge urgente immédiate.", "يستدعي تورم اللسان أو الحلق أو صعوبة التنفس أو الإغماء تدخلاً إسعافياً فورياً."),
    faqQuestion: t("L’urticaire est-elle toujours allergique ?", "هل الشرى دائماً حساسية؟"), faqAnswer: t("Non. Les causes sont diverses et, dans les formes chroniques, aucune cause précise n’est souvent identifiée.", "لا. أسبابه متنوعة، وغالباً لا يُحدد سبب واضح في الأشكال المزمنة."), source: "https://www.aad.org/public/diseases/a-z/hives-overview",
  },
  {
    slug: "zona", title: t("Zona", "الحزام الناري"),
    definition: t("Le zona résulte de la réactivation du virus varicelle-zona. Il provoque souvent une douleur puis une éruption de vésicules localisée, généralement d’un seul côté.", "ينتج الحزام الناري عن إعادة تنشيط فيروس الحماق النطاقي. ويسبب غالباً ألماً ثم طفحاً حويصلياً موضعياً، عادة في جانب واحد."),
    symptoms: t("Douleur ou brûlure suivie de vésicules groupées sur une zone limitée.", "ألم أو حرقة يتبعهما ظهور حويصلات متجمعة في منطقة محددة."),
    assessment: t("Une consultation rapide permet de confirmer la suspicion et d’apprécier le délai, la localisation et les facteurs de risque.", "تساعد الاستشارة السريعة على تقييم التشخيص ومدة ظهور الطفح وموقعه وعوامل الخطورة."),
    treatment: t("Un antiviral peut être prescrit selon le délai et la situation, avec un traitement de la douleur adapté.", "قد يصف الطبيب مضاداً للفيروسات بحسب التوقيت والحالة، مع علاج مناسب للألم."),
    precautions: t("Gardez les lésions propres et couvertes ; évitez le contact direct avec les personnes vulnérables jusqu’à leur dessèchement.", "حافظوا على نظافة الآفات وتغطيتها، وتجنبوا مخالطة الأشخاص الأكثر عرضة للخطر حتى تجف الآفات."),
    warning: t("Une éruption près de l’œil ou du nez, un œil rouge, une baisse de vision ou une immunodépression nécessite une évaluation médicale urgente.", "يتطلب الطفح قرب العين أو الأنف، أو احمرار العين أو تغير الرؤية أو ضعف المناعة تقييماً طبياً عاجلاً."),
    faqQuestion: t("Faut-il consulter rapidement ?", "هل تجب الاستشارة سريعاً؟"), faqAnswer: t("Oui. Certains antiviraux sont plus efficaces lorsqu’ils sont débutés tôt ; le médecin apprécie leur intérêt même si l’éruption date de plusieurs jours.", "نعم. تكون بعض مضادات الفيروسات أنفع عند البدء المبكر، ويقيّم الطبيب فائدتها حتى بعد مرور عدة أيام."), source: "https://www.nhs.uk/conditions/shingles/",
  },
  {
    slug: "herpes", title: t("Herpès cutané", "الهربس الجلدي"),
    definition: t("L’herpès est une infection due aux virus herpès simplex, pouvant entraîner des vésicules douloureuses et des récidives, notamment autour de la bouche ou des organes génitaux.", "الهربس عدوى يسببها فيروس الهربس البسيط وقد تؤدي إلى حويصلات مؤلمة ونوبات متكررة، خاصة حول الفم أو الأعضاء التناسلية."),
    symptoms: t("Picotements, brûlures ou petites vésicules groupées, parfois récidivantes.", "وخز أو حرقة أو حويصلات صغيرة متجمعة قد تتكرر."),
    assessment: t("Le médecin examine les lésions et peut demander un prélèvement lorsque le diagnostic est incertain.", "يفحص الطبيب الآفات وقد يطلب عينة إذا كان التشخيص غير واضح."),
    treatment: t("Un antiviral peut être indiqué selon la localisation, la gravité et la fréquence des épisodes ; il ne supprime pas le virus de l’organisme.", "قد يُستخدم مضاد للفيروسات بحسب الموقع والشدة وتكرار النوبات، لكنه لا يزيل الفيروس من الجسم."),
    precautions: t("Évitez de toucher les lésions et les contacts directs avec la zone atteinte ; lavez-vous les mains.", "تجنبوا لمس الآفات والمخالطة المباشرة للمنطقة المصابة، واغسلوا أيديكم."),
    warning: t("Une atteinte de l’œil, des lésions chez un nouveau-né, une grossesse ou une immunodépression justifie un avis médical rapide ; en cas de douleur oculaire ou de trouble visuel, consultez en urgence.", "تستدعي إصابة العين أو ظهور الآفات عند حديث الولادة أو أثناء الحمل أو ضعف المناعة رأياً طبياً سريعاً؛ وعند ألم العين أو اضطراب الرؤية يجب التوجه للطوارئ."),
    faqQuestion: t("L’herpès peut-il revenir ?", "هل يمكن أن يتكرر الهربس؟"), faqAnswer: t("Oui. Le virus peut rester latent puis se réactiver ; la fréquence des poussées varie.", "نعم. قد يبقى الفيروس كامناً ثم ينشط مجدداً، ويختلف تكرار النوبات."), source: "https://www.nhs.uk/conditions/cold-sores/",
  },
  {
    slug: "gale", title: t("Gale", "الجرب"),
    definition: t("La gale est une infestation cutanée causée par un acarien, transmise principalement par contact cutané prolongé.", "الجرب إصابة جلدية بسبب طفيلي مجهري، ينتقل أساساً عبر التلامس الجلدي المطول."),
    symptoms: t("Démangeaisons souvent plus marquées la nuit, petits boutons et parfois fins sillons.", "حكة تزداد غالباً ليلاً مع حبوب صغيرة وأحياناً خطوط دقيقة على الجلد."),
    assessment: t("Le médecin examine les lésions, leur localisation et les symptômes de l’entourage.", "يفحص الطبيب الآفات ومواقعها ويسأل عن الأعراض لدى المخالطين."),
    treatment: t("Un traitement spécifique est prescrit ; la prise en charge simultanée des contacts proches et du linge est organisée selon les consignes médicales.", "يُوصف علاج خاص، وتُنظم رعاية المخالطين المقربين والملابس والمفروشات في الوقت المناسب وفق تعليمات الطبيب."),
    precautions: t("Suivez les consignes concernant le linge et évitez les contacts cutanés rapprochés jusqu’à la fin du traitement recommandé.", "اتبعوا تعليمات العناية بالملابس والمفروشات وتجنبوا التلامس الجلدي القريب حتى إتمام العلاج الموصى به."),
    warning: t("Consultez rapidement en cas de lésions surinfectées, chez un nourrisson ou en cas d’immunodépression.", "اطلبوا المشورة سريعاً عند التهاب الآفات أو إصابة رضيع أو وجود ضعف في المناعة."),
    faqQuestion: t("La persistance de la démangeaison signifie-t-elle un échec ?", "هل استمرار الحكة يعني فشل العلاج؟"), faqAnswer: t("Pas nécessairement : elle peut persister quelques semaines. Un médecin réévalue si de nouveaux sillons apparaissent ou si elle persiste.", "ليس بالضرورة؛ فقد تستمر الحكة أسابيع قليلة. ويعيد الطبيب التقييم عند ظهور خطوط جديدة أو استمرار الأعراض."), source: "https://www.cdc.gov/scabies/treatment/index.html",
  },
  {
    slug: "dermatite-seborrheique", title: t("Dermatite séborrhéique", "التهاب الجلد الدهني"),
    definition: t("La dermatite séborrhéique est une affection inflammatoire fréquente, souvent récidivante, qui touche les zones riches en glandes sébacées.", "التهاب الجلد الدهني حالة التهابية شائعة تتكرر غالباً وتصيب المناطق الغنية بالغدد الدهنية."),
    symptoms: t("Squames ou pellicules, parfois rougeur et démangeaisons au cuir chevelu, aux sourcils ou autour du nez.", "قشور أو حراشف وقد يصاحبها احمرار وحكة في فروة الرأس أو الحاجبين أو حول الأنف."),
    assessment: t("Le diagnostic repose généralement sur l’examen et permet d’écarter d’autres causes de squames.", "يعتمد التشخيص غالباً على الفحص مع استبعاد الأسباب الأخرى للقشور."),
    treatment: t("Des shampooings ou traitements locaux adaptés, notamment antifongiques, peuvent être proposés. Un entretien est parfois nécessaire.", "قد تُقترح مستحضرات أو شامبوهات علاجية مناسبة، منها مضادات الفطريات، وقد يلزم علاج للمحافظة على التحسن."),
    precautions: t("Utilisez des produits doux et évitez le grattage ; les poussées peuvent revenir.", "استخدموا منتجات لطيفة وتجنبوا الحك، إذ قد تتكرر النوبات."),
    warning: t("Consultez si les plaques s’étendent, suintent, deviennent douloureuses ou si le diagnostic est incertain.", "استشيروا الطبيب إذا امتدت البقع أو أفرزت سائلاً أو أصبحت مؤلمة أو كان التشخيص غير واضح."),
    faqQuestion: t("Est-elle contagieuse ?", "هل هي معدية؟"), faqAnswer: t("Non, la dermatite séborrhéique ne se transmet pas par contact.", "لا، التهاب الجلد الدهني لا ينتقل بالتلامس."), source: "https://dermnetnz.org/topics/seborrhoeic-dermatitis",
  },
  {
    slug: "pityriasis-versicolor", title: t("Pityriasis versicolor", "النخالية المبرقشة"),
    definition: t("Le pityriasis versicolor est une affection superficielle liée à la prolifération de levures présentes sur la peau.", "النخالية المبرقشة حالة سطحية مرتبطة بتكاثر خمائر موجودة على الجلد."),
    symptoms: t("Taches plus claires ou plus foncées, parfois finement squameuses, surtout sur le tronc.", "بقع أفتح أو أغمق من الجلد وقد تكون متقشرة قليلاً، خاصة على الجذع."),
    assessment: t("L’examen clinique suffit souvent ; un examen complémentaire peut aider si le diagnostic est incertain.", "يكفي الفحص السريري غالباً، وقد تساعد فحوص إضافية عند عدم وضوح التشخيص."),
    treatment: t("Un antifongique local est souvent proposé ; le choix dépend de l’étendue et des récidives.", "يُقترح غالباً مضاد فطري موضعي، ويعتمد الاختيار على انتشار الحالة وتكرارها."),
    precautions: t("La couleur de la peau peut mettre des semaines ou des mois à se normaliser après le traitement.", "قد يحتاج لون الجلد إلى أسابيع أو أشهر ليستعيد مظهره بعد العلاج."),
    warning: t("Consultez en cas de doute diagnostique ou de lésions persistantes malgré un traitement adapté.", "استشيروا الطبيب عند الشك في التشخيص أو استمرار البقع رغم العلاج المناسب."),
    faqQuestion: t("Est-ce forcément du vitiligo ?", "هل تعني البقع الفاتحة الإصابة بالبهاق؟"), faqAnswer: t("Non. Plusieurs affections provoquent des taches claires ; l’examen permet de les distinguer.", "لا. قد تسبب حالات متعددة بقعاً فاتحة، ويساعد الفحص على التمييز بينها."), source: "https://www.nhs.uk/conditions/pityriasis-versicolor/",
  },
  {
    slug: "verrues", title: t("Verrues cutanées", "الثآليل الجلدية"),
    definition: t("Les verrues cutanées sont des lésions bénignes liées à certains papillomavirus humains. Elles peuvent disparaître spontanément ou persister.", "الثآليل الجلدية آفات حميدة مرتبطة ببعض أنواع فيروس الورم الحليمي البشري، وقد تختفي تلقائياً أو تستمر."),
    symptoms: t("Petite excroissance rugueuse, parfois douloureuse sous le pied ou gênante selon sa localisation.", "نتوء صغير خشن قد يسبب ألماً تحت القدم أو إزعاجاً بحسب موقعه."),
    assessment: t("Le médecin vérifie la nature de la lésion, sa localisation et les traitements déjà essayés.", "يتحقق الطبيب من طبيعة الآفة وموقعها والعلاجات السابقة."),
    treatment: t("L’observation, des traitements locaux ou la cryothérapie peuvent être discutés ; d’autres méthodes sont réservées à certaines situations.", "يمكن مناقشة المراقبة أو العلاجات الموضعية أو العلاج بالتبريد، وتُخصص وسائل أخرى لحالات مختارة."),
    precautions: t("Évitez de gratter ou de couper la lésion et ne partagez pas les instruments de soin.", "تجنبوا حك الآفة أو قطعها ولا تتشاركوا أدوات العناية."),
    warning: t("Une lésion qui saigne, change d’aspect, présente une pigmentation inhabituelle ou dont le diagnostic est incertain doit être examinée avant tout traitement.", "يجب فحص الآفة النازفة أو المتغيرة أو ذات اللون غير المعتاد أو غير واضحة التشخيص قبل علاجها."),
    faqQuestion: t("Une verrue doit-elle toujours être retirée ?", "هل يجب إزالة الثؤلول دائماً؟"), faqAnswer: t("Non. Certaines disparaissent spontanément ; le choix dépend des symptômes et du contexte.", "لا. قد تختفي بعض الثآليل تلقائياً؛ ويعتمد القرار على الأعراض والحالة."), source: "https://www.nhs.uk/conditions/warts-and-verrucas/",
  },
  {
    slug: "mycoses-cutanees", title: t("Mycoses cutanées", "الفطريات الجلدية"),
    definition: t("Les mycoses cutanées sont des infections provoquées par différents champignons. Leur aspect et leur prise en charge varient selon la zone atteinte.", "الفطريات الجلدية عدوى تسببها أنواع مختلفة من الفطريات، ويختلف مظهرها وعلاجها بحسب المنطقة المصابة."),
    symptoms: t("Plaques squameuses, démangeaisons ou fissures, notamment dans les plis ou entre les orteils.", "بقع متقشرة أو حكة أو تشققات، خاصة في الثنيات أو بين أصابع القدم."),
    assessment: t("Un examen est nécessaire pour distinguer une mycose d’autres affections ; un prélèvement est parfois utile.", "يلزم الفحص للتمييز بين الفطريات والحالات الأخرى، وقد يفيد أخذ عينة أحياناً."),
    treatment: t("Le traitement antifongique dépend du champignon et de la zone ; certaines atteintes nécessitent un traitement oral prescrit.", "يعتمد العلاج المضاد للفطريات على نوع العدوى والمنطقة المصابة، وقد تحتاج بعض الحالات إلى دواء فموي بوصفة طبية."),
    precautions: t("Séchez soigneusement les plis, évitez le partage de serviettes et ne recouvrez pas la lésion d’une crème corticoïde sans avis médical.", "جففوا الثنيات جيداً وتجنبوا مشاركة المناشف ولا تستخدموا كريم الكورتيزون على الآفة دون رأي طبي."),
    warning: t("Consultez rapidement si l’infection s’étend, devient douloureuse, ou en cas de diabète ou de faiblesse immunitaire.", "استشيروا سريعاً إذا امتدت الآفة أو أصبحت مؤلمة، أو عند وجود السكري أو ضعف المناعة."),
    faqQuestion: t("Toute plaque rouge est-elle une mycose ?", "هل كل بقعة حمراء فطريات؟"), faqAnswer: t("Non. L’eczéma et d’autres maladies peuvent lui ressembler ; le diagnostic guide le traitement.", "لا. قد تشبهها الإكزيما وحالات أخرى، ويحدد التشخيص العلاج المناسب."), source: "https://www.nhs.uk/conditions/ringworm/",
  },
  {
    slug: "melasma", title: t("Mélasma", "الكلف"),
    definition: t("Le mélasma est un trouble pigmentaire acquis qui provoque des taches brunes, souvent sur le visage. Le soleil et certains facteurs hormonaux peuvent contribuer à son apparition ou à son aggravation.", "الكلف اضطراب تصبغي مكتسب يسبب بقعاً بنية غالباً على الوجه. وقد تساهم الشمس وبعض العوامل الهرمونية في ظهوره أو تفاقمه."),
    symptoms: t("Taches brunes ou gris-brun, souvent réparties sur les joues, le front ou la lèvre supérieure.", "بقع بنية أو بنية رمادية تظهر غالباً على الخدين أو الجبهة أو فوق الشفة."),
    assessment: t("Le médecin examine la pigmentation et recherche d’autres causes avant de proposer une prise en charge.", "يفحص الطبيب التصبغ ويبحث عن أسباب أخرى قبل اقتراح الرعاية."),
    treatment: t("La photoprotection régulière et des traitements locaux adaptés peuvent être proposés ; les procédures sont discutées au cas par cas avec prudence.", "يمكن اقتراح الوقاية المنتظمة من الشمس وعلاجات موضعية مناسبة؛ وتُناقش الإجراءات الأخرى بحذر بحسب الحالة."),
    precautions: t("Protégez-vous du soleil et évitez les produits irritants ; signalez une grossesse ou un projet de grossesse avant tout traitement.", "احموا البشرة من الشمس وتجنبوا المنتجات المهيجة، وأخبروا الطبيب بالحمل أو التخطيط له قبل أي علاج."),
    warning: t("Une tache nouvelle, asymétrique ou qui évolue doit être examinée avant tout soin dépigmentant.", "يجب فحص البقعة الجديدة أو غير المتناظرة أو المتغيرة قبل أي علاج للتصبغ."),
    faqQuestion: t("Le mélasma peut-il revenir ?", "هل يمكن عودة الكلف؟"), faqAnswer: t("Oui. Les récidives sont possibles ; la protection solaire et le suivi aident à limiter leur risque.", "نعم، قد يتكرر الكلف؛ وتساعد الوقاية من الشمس والمتابعة على تقليل احتمال عودته."), source: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
  },
  {
    slug: "maladie-verneuil", title: t("Maladie de Verneuil", "التهاب الغدد العرقية القيحي"),
    definition: t("La maladie de Verneuil, ou hidradénite suppurée, est une maladie inflammatoire chronique qui touche surtout les zones de plis. Elle n’est pas due à un manque d’hygiène.", "داء فيرنويل أو التهاب الغدد العرقية القيحي مرض التهابي مزمن يصيب غالباً مناطق الثنيات، ولا ينجم عن قلة النظافة."),
    symptoms: t("Nodules douloureux récurrents, parfois écoulements et cicatrices, notamment aux aisselles ou à l’aine.", "عقيدات مؤلمة ومتكررة، وقد تظهر إفرازات وندبات، خاصة في الإبطين أو الأربية."),
    assessment: t("Le médecin évalue les localisations, la fréquence des poussées, les cicatrices et le retentissement sur la vie quotidienne.", "يقيّم الطبيب مواضع الإصابة وتكرار النوبات والندبات وتأثير المرض على الحياة اليومية."),
    treatment: t("Les options comprennent selon la gravité des traitements médicaux et, parfois, des gestes chirurgicaux ou des traitements spécialisés.", "تشمل الخيارات بحسب الشدة علاجات طبية وأحياناً إجراءات جراحية أو علاجات متخصصة."),
    precautions: t("Évitez les frottements et ne percez pas les nodules ; discutez des facteurs aggravants et du suivi avec le médecin.", "تجنبوا الاحتكاك وعصر العقيدات، وناقشوا العوامل المفاقمة والمتابعة مع الطبيب."),
    warning: t("Consultez rapidement en cas de fièvre, de douleur intense ou de rougeur qui s’étend.", "استشيروا سريعاً عند الحمى أو الألم الشديد أو انتشار الاحمرار."),
    faqQuestion: t("Est-elle contagieuse ?", "هل المرض معدٍ؟"), faqAnswer: t("Non. La maladie de Verneuil ne se transmet pas par contact.", "لا. داء فيرنويل لا ينتقل بالتلامس."), source: "https://www.nhs.uk/conditions/hidradenitis-suppurativa/",
  },
  {
    slug: "teigne", title: t("Teigne du cuir chevelu", "سعفة فروة الرأس"),
    definition: t("La teigne du cuir chevelu est une infection fongique des cheveux et de la peau, observée notamment chez l’enfant.", "سعفة فروة الرأس عدوى فطرية تصيب الشعر والجلد، وتظهر خاصة لدى الأطفال."),
    symptoms: t("Plaques squameuses, cheveux cassés ou zones de chute ; une inflammation douloureuse peut parfois survenir.", "بقع متقشرة وشعر متكسر أو مناطق تساقط، وقد يحدث أحياناً التهاب مؤلم."),
    assessment: t("L’examen et un prélèvement mycologique peuvent confirmer l’infection et guider le traitement.", "قد يؤكد الفحص وأخذ عينة للفحص الفطري العدوى ويوجهان العلاج."),
    treatment: t("La teigne du cuir chevelu nécessite généralement un antifongique par voie orale prescrit ; un shampooing peut être associé selon les cas.", "تحتاج سعفة فروة الرأس عادة إلى مضاد فطري فموي بوصفة طبية، وقد يُضاف شامبو بحسب الحالة."),
    precautions: t("Ne partagez pas les peignes, bonnets ou serviettes ; discutez du dépistage des contacts et des animaux avec le médecin.", "لا تتشاركوا الأمشاط أو القبعات أو المناشف، وناقشوا فحص المخالطين والحيوانات مع الطبيب."),
    warning: t("Une plaque très inflammatoire, douloureuse ou suintante nécessite une consultation rapide pour limiter le risque de cicatrice.", "تستدعي البقعة الشديدة الالتهاب أو المؤلمة أو النازّة استشارة سريعة لتقليل خطر التندب."),
    faqQuestion: t("Un shampooing suffit-il ?", "هل يكفي الشامبو وحده؟"), faqAnswer: t("En général non : les cheveux atteints nécessitent habituellement un traitement oral prescrit.", "عادة لا؛ فإصابة الشعر تحتاج غالباً إلى علاج فموي بوصفة طبية."), source: "https://www.cdc.gov/ringworm/treatment/index.html",
  },
  {
    slug: "lichen-plan", title: t("Lichen plan", "الحزاز المسطح"),
    definition: t("Le lichen plan est une affection inflammatoire pouvant toucher la peau, les muqueuses, les ongles ou le cuir chevelu.", "الحزاز المسطح حالة التهابية قد تصيب الجلد أو الأغشية المخاطية أو الأظافر أو فروة الرأس."),
    symptoms: t("Petites lésions souvent violacées et prurigineuses, ou plaques dans la bouche selon la localisation.", "حطاطات صغيرة غالباً بنفسجية وحاكة، أو بقع في الفم بحسب الموقع."),
    assessment: t("L’examen permet d’évaluer les zones atteintes ; une biopsie peut être proposée en cas de doute.", "يساعد الفحص على تقييم المناطق المصابة؛ وقد تُقترح خزعة عند الشك."),
    treatment: t("Les traitements anti-inflammatoires locaux ou d’autres options sont choisis selon la localisation et la sévérité.", "تُختار العلاجات المضادة للالتهاب الموضعية أو غيرها بحسب الموقع والشدة."),
    precautions: t("Évitez les irritations et signalez les lésions buccales ou génitales ainsi que les médicaments utilisés.", "تجنبوا المهيجات وأخبروا الطبيب بآفات الفم أو الأعضاء التناسلية وبالأدوية المستخدمة."),
    warning: t("Une lésion buccale persistante, une douleur importante ou une chute de cheveux localisée justifie une évaluation médicale.", "تستدعي آفة الفم المستمرة أو الألم الشديد أو تساقط الشعر الموضعي تقييماً طبياً."),
    faqQuestion: t("Le lichen plan est-il contagieux ?", "هل الحزاز المسطح معدٍ؟"), faqAnswer: t("Non, il ne se transmet pas par contact.", "لا، لا ينتقل بالتلامس."), source: "https://www.nhs.uk/conditions/lichen-planus/",
  },
  {
    slug: "impetigo", title: t("Impétigo", "القوباء"),
    definition: t("L’impétigo est une infection bactérienne superficielle et contagieuse de la peau, fréquente chez l’enfant.", "القوباء عدوى بكتيرية سطحية ومعدية للجلد، وتكثر لدى الأطفال."),
    symptoms: t("Plaies superficielles ou vésicules pouvant former des croûtes jaunâtres.", "تقرحات سطحية أو حويصلات قد تتغطى بقشور صفراء."),
    assessment: t("Le médecin examine les lésions et leur étendue ; un prélèvement peut être utile dans certaines situations.", "يفحص الطبيب الآفات ومدى انتشارها، وقد تفيد عينة في بعض الحالات."),
    treatment: t("Un traitement local ou antibiotique, choisi selon l’étendue et la situation, peut être nécessaire.", "قد يلزم علاج موضعي أو مضاد حيوي يختاره الطبيب بحسب مدى الإصابة والحالة."),
    precautions: t("Lavez-vous les mains, évitez de gratter et ne partagez pas les serviettes ; suivez les consignes du médecin pour les contacts.", "اغسلوا أيديكم وتجنبوا الحك ومشاركة المناشف، واتبعوا تعليمات الطبيب بشأن المخالطة."),
    warning: t("Consultez rapidement en cas de fièvre, de rougeur qui s’étend, de douleur importante ou d’atteinte près de l’œil.", "استشيروا سريعاً عند الحمى أو انتشار الاحمرار أو الألم الشديد أو الإصابة قرب العين."),
    faqQuestion: t("L’impétigo est-il contagieux ?", "هل القوباء معدية؟"), faqAnswer: t("Oui. Des mesures d’hygiène et le traitement adapté aident à limiter la transmission.", "نعم. تساعد النظافة والعلاج المناسب على الحد من انتقال العدوى."), source: "https://www.nhs.uk/conditions/impetigo/",
  },
  {
    slug: "pelade", title: t("Pelade", "الثعلبة البقعية"),
    definition: t("La pelade est une maladie auto-immune pouvant entraîner une chute de cheveux ou de poils par plaques. Son évolution varie d’une personne à l’autre.", "الثعلبة البقعية مرض مناعي ذاتي قد يسبب تساقط الشعر أو شعر الجسم في بقع، ويختلف تطوره من شخص لآخر."),
    symptoms: t("Une ou plusieurs zones de chute bien délimitées, parfois avec atteinte des ongles.", "بقعة واحدة أو عدة بقع محددة من تساقط الشعر، وأحياناً تغيرات في الأظافر."),
    assessment: t("Le médecin examine le cuir chevelu et les cheveux, parfois à l’aide d’un dermatoscope, afin d’écarter d’autres causes.", "يفحص الطبيب فروة الرأس والشعر، وأحياناً باستخدام منظار الجلد لاستبعاد الأسباب الأخرى."),
    treatment: t("Selon l’étendue, l’âge et l’évolution, une surveillance ou des traitements anti-inflammatoires peuvent être discutés.", "بحسب مدى الإصابة والعمر وتطور الحالة، يمكن مناقشة المراقبة أو العلاجات المضادة للالتهاب."),
    precautions: t("Évitez les tractions et les produits irritants ; protégez les zones dégarnies du soleil.", "تجنبوا شد الشعر والمنتجات المهيجة واحموا المناطق الخالية من الشعر من الشمس."),
    warning: t("Une chute rapide, une plaque douloureuse ou squameuse, ou une zone cicatricielle mérite un examen médical.", "يستدعي التساقط السريع أو وجود بقعة مؤلمة أو متقشرة أو متندبة فحصاً طبياً."),
    faqQuestion: t("La repousse est-elle garantie ?", "هل عودة الشعر مضمونة؟"), faqAnswer: t("Non. Une repousse est possible, parfois spontanée, mais l’évolution et les récidives sont imprévisibles.", "لا. قد ينمو الشعر مجدداً وأحياناً تلقائياً، لكن التطور واحتمال التكرار يختلفان."), source: "https://www.aad.org/public/diseases/hair-loss/types/alopecia",
  },
  {
    slug: "cicatrices-cheloides", title: t("Cicatrices chéloïdes", "الندبات الجدريّة"),
    definition: t("Une chéloïde est une cicatrice en relief qui s’étend au-delà des limites de la blessure initiale. Elle diffère d’une cicatrice hypertrophique qui reste dans ces limites.", "الجدرة ندبة بارزة تتجاوز حدود الجرح الأصلي، وتختلف عن الندبة الضخامية التي تبقى ضمن حدوده."),
    symptoms: t("Cicatrice épaisse, parfois douloureuse ou prurigineuse, qui peut continuer à grandir.", "ندبة سميكة قد تسبب ألماً أو حكة ويمكن أن تستمر في النمو."),
    assessment: t("Le médecin évalue son ancienneté, sa localisation, les symptômes et les traitements précédents.", "يقيّم الطبيب عمر الندبة وموقعها وأعراضها والعلاجات السابقة."),
    treatment: t("Des injections locales, des dispositifs de silicone ou d’autres approches peuvent être discutés ; le choix et le risque de récidive sont individuels.", "يمكن مناقشة الحقن الموضعي أو السيليكون أو وسائل أخرى، ويختلف الاختيار وخطر التكرار بحسب الحالة."),
    precautions: t("Signalez tout antécédent personnel ou familial de chéloïde avant une intervention ou un perçage.", "أخبروا الطبيب بأي سوابق شخصية أو عائلية للجدرة قبل أي تدخل أو ثقب."),
    warning: t("Une cicatrice qui évolue rapidement, saigne ou devient inhabituelle doit être examinée.", "تحتاج الندبة سريعة التغير أو النازفة أو غير المعتادة إلى فحص."),
    faqQuestion: t("Peut-on garantir sa disparition ?", "هل يمكن ضمان اختفاء الجدرة؟"), faqAnswer: t("Non. Le traitement peut améliorer certains symptômes ou l’aspect, mais une récidive reste possible.", "لا. قد يحسن العلاج الأعراض أو المظهر، لكن احتمال عودة الندبة يبقى قائماً."), source: "https://www.aad.org/public/diseases/a-z/keloids-treatment",
  },
  {
    slug: "mycose-ongles", title: t("Mycose des ongles", "فطريات الأظافر"),
    definition: t("Une mycose des ongles est une infection fongique de l’ongle. Tous les ongles épaissis ou décolorés ne sont pas dus à une mycose.", "فطريات الأظافر عدوى فطرية تصيب الظفر، لكن ليس كل تغير في سماكته أو لونه سببه الفطريات."),
    symptoms: t("Ongle épaissi, friable ou décoloré, parfois décollé.", "ظفر سميك أو هش أو متغير اللون، وقد ينفصل جزئياً."),
    assessment: t("Le médecin examine l’ongle et peut demander un prélèvement, notamment avant un traitement antifongique oral.", "يفحص الطبيب الظفر وقد يطلب أخذ عينة، خاصة قبل العلاج الفموي المضاد للفطريات."),
    treatment: t("Un traitement local ou oral peut être proposé selon l’atteinte ; le traitement oral nécessite de vérifier les contre-indications et interactions.", "قد يُقترح علاج موضعي أو فموي بحسب الإصابة؛ ويتطلب العلاج الفموي التحقق من الموانع والتداخلات الدوائية."),
    precautions: t("Gardez les ongles courts et secs, ne partagez pas les coupe-ongles et traitez une mycose du pied associée selon avis médical.", "حافظوا على الأظافر قصيرة وجافة ولا تتشاركوا أدوات قصها، وعالجوا فطريات القدم المصاحبة حسب المشورة الطبية."),
    warning: t("Consultez en cas de douleur, d’inflammation ou si vous avez un diabète ou une immunodépression.", "استشيروا الطبيب عند الألم أو الالتهاب أو وجود السكري أو ضعف المناعة."),
    faqQuestion: t("Pourquoi l’amélioration est-elle lente ?", "لماذا يتحسن الظفر ببطء؟"), faqAnswer: t("L’ongle sain doit repousser, ce qui peut prendre plusieurs mois même après un traitement efficace.", "يحتاج الظفر السليم إلى النمو مجدداً، وقد يستغرق ذلك أشهراً حتى بعد نجاح العلاج."), source: "https://www.nhs.uk/conditions/fungal-nail-infection/",
  },
];

function makeMedicalTopic(c: MedicalEntry): SpecialtyTopic {
  const general = t("Le diagnostic et le choix du traitement reposent sur un examen médical. La disponibilité des soins est à confirmer auprès du cabinet.", "يعتمد التشخيص واختيار العلاج على الفحص الطبي. يرجى تأكيد توفر الرعاية لدى العيادة.");
  const faqTitle = t("Quand consulter ?", "متى تجب الاستشارة؟");
  return {
    slug: c.slug, pillarSlug: "dermatologie-medicale", kind: "condition",
    metaTitle: t(`${c.title.fr} à Kénitra | Dermatologie Dr. Zanouni`, `${c.title.ar} في القنيطرة | د. الزنوني`),
    metaDescription: t(`${c.title.fr} : signes et options de prise en charge après évaluation médicale à Kénitra.`, `تعرفوا على ${c.title.ar} وأعراضه وخيارات الرعاية بعد التقييم الطبي في القنيطرة.`),
    title: c.title, breadcrumbLabel: c.title, eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t("Découvrez les signes possibles de cette affection et les options de prise en charge après évaluation dermatologique.", `معلومات عن ${c.title.ar} وأعراضه والرعاية المناسبة بعد الفحص الجلدي.`),
    heroImage: `/images/affection-${c.slug}-medicale.webp`, heroImageAlt: t(`Illustration schématique : ${c.title.fr}`, `رسم توضيحي يُعبّر عن ${c.title.ar}`),
    secondaryImage: "/images/accueil-dermatologie-medicale-hd.webp", secondaryImageAlt: t("Illustration de dermatologie", "رسم توضيحي للأمراض الجلدية"),
    reassurancePoints: [t("Examen médical", "فحص طبي"), t("Conseils adaptés", "نصائح مناسبة"), t("Suivi selon la situation", "متابعة بحسب الحالة")],
    understand: { eyebrow: t("Comprendre", "فهم الحالة"), title: t(`Comprendre : ${c.title.fr}`, `فهم ${c.title.ar}`), definition: c.definition, keyPoints: [point(t("Signes possibles", "الأعراض المحتملة"), c.symptoms), point(t("Évaluation", "التقييم"), c.assessment)] },
    whenToConsult: { eyebrow: t("Motifs de consultation", "دواعي الاستشارة"), title: faqTitle, intro: t("Un examen permet de préciser l’origine des symptômes et la conduite à tenir.", "يساعد الفحص على تحديد سبب الأعراض والرعاية المناسبة."), signs: [c.symptoms, c.warning] },
    careAndTreatments: { eyebrow: t("Prise en charge", "الرعاية والعلاج"), title: t("Quelles options discuter ?", "ما خيارات الرعاية الممكنة؟"), intro: general, axes: [point(t("Examen et diagnostic", "الفحص والتشخيص"), c.assessment), point(t("Traitements possibles", "العلاجات الممكنة"), c.treatment)], medicalNote: general },
    precautions: { eyebrow: t("Conseils et précautions", "نصائح واحتياطات"), title: t("Points à connaître", "ما الذي ينبغي معرفته؟"), intro: t("Les conseils dépendent de la situation et ne remplacent pas une consultation.", "تختلف النصائح بحسب الحالة ولا تغني عن الاستشارة الطبية."), items: [point(t("Au quotidien", "في الحياة اليومية"), c.precautions), point(t("Quand agir rapidement", "متى نتصرف سريعاً"), c.warning), point(t("Traitement adapté", "العلاج المناسب"), c.treatment)] },
    faq: { eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"), title: t("Vos questions", "أسئلتكم"), items: [{ question: c.faqQuestion, answer: c.faqAnswer }, { question: faqTitle, answer: c.warning }] },
    eeat: { reviewed: false, authorName: "Dr. Zanouni", roleLabel: t("Dermatologue", "طبيب الجلد"), validatedPrefix: t("Validation médicale à confirmer auprès du", "تحتاج المعلومات إلى مراجعة طبية من"), updatedAtIso: "2026-12-01", updatedLabel: t("Rédaction : décembre 2026", "تاريخ الإعداد: ديسمبر 2026"), sourcesLabel: t("Référence :", "المرجع:"), sources: [t(c.source, c.source)] },
    related: { eyebrow: t("À découvrir", "مواضيع ذات صلة"), title: t("Informations associées", "معلومات ذات صلة"), items: [{ title: t("Dermatologie médicale", "الأمراض الجلدية الطبية"), pillarTitle: t("Spécialités", "التخصصات"), description: t("Découvrez les affections et examens dermatologiques.", "اكتشفوا الأمراض والفحوص الجلدية."), path: "specialites/dermatologie-medicale" }, { title: t("Conseils dermatologiques", "نصائح جلدية"), pillarTitle: t("Conseils", "نصائح"), description: t("Conseils généraux pour la peau et les cheveux.", "نصائح عامة للبشرة والشعر."), path: "conseils" }] },
    finalCta: { eyebrow: t("Votre consultation", "استشارتكم"), title: t("Échanger sur votre situation", "ناقشوا حالتكم مع الطبيب"), description: t("Contactez le cabinet pour obtenir un rendez-vous et vérifier les disponibilités.", "تواصلوا مع العيادة لحجز موعد والتأكد من التوفر.") },
  };
}

export const additionalMedicalTopics: SpecialtyTopic[] = entries.map(makeMedicalTopic);
