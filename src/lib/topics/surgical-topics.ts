import type { LocalizedText } from "@/lib/specialty-pillars";
import type { SpecialtyTopic } from "@/lib/specialty-topics";

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });

export const surgicalTopics: SpecialtyTopic[] = [
  {
    slug: "chirurgie-mohs",
    pillarSlug: "dermatologie-chirurgicale",
    kind: "procedure",
    metaTitle: t(
      "Chirurgie de Mohs à Kénitra | Dr. Zanouni",
      "جراحة موس المجهرية في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations médicales sur la chirurgie micrographique de Mohs pour certains cancers cutanés du visage. Indications à confirmer au Centre Dr. Zanouni à Kénitra.",
      "معلومات طبية حول الجراحة المجهرية لموس لبعض سرطانات الجلد في الوجه. تأكيد الملاءمة والتوفر لدى عيادة الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Chirurgie micrographique de Mohs",
      "جراحة موس المجهرية (Mohs)",
    ),
    breadcrumbLabel: t("Chirurgie de Mohs", "جراحة موس"),
    eyebrow: t("Dermatologie chirurgicale", "جراحة الجلد"),
    heroIntro: t(
      "Technique chirurgicale de haute précision permettant l’exérèse par étapes de certains cancers cutanés avec contrôle microscopique des marges. L’indication et la disponibilité au cabinet à Kénitra sont confirmées en consultation.",
      "تقنية جراحية دقيقة تعتمد على استئصال بعض أورام الجلد على مراحل مع فحص مجهري فوري للحواف؛ ويتم تأكيد ملاءمتها وتوفرها في عيادتنا بالقنيطرة خلال الاستشارة.",
    ),
    heroImage: "/images/illustration-chirurgie.webp",
    heroImageAlt: t(
      "Illustration médicale de la chirurgie dermatologique de précision à berges contrôlées",
      "رسم توضيحي للجراحة الجلدية الدقيقة وفحص حواف الاستئصال",
    ),
    secondaryImage: "/images/affection-lesions-3d.webp",
    secondaryImageAlt: t(
      "Illustration médicale d’une lésion cutanée sur zone délicate nécessitant une exérèse économe en tissu",
      "رسم طبي لآفة جلدية في منطقة دقيقة تتطلب استئصالاً يحافظ على الأنسجة السليمة",
    ),
    reassurancePoints: [
      t("Épargne maximale des tissus sains", "الحفاظ الأقصى على الأنسجة السليمة"),
      t("Contrôle microscopique étape par étape", "فحص مجهري دقيق على مراحل"),
      t("Disponibilité à confirmer au cabinet", "تأكيد الملاءمة والتوفر مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe chirurgical", "مبدأ الجراحة"),
      title: t("En quoi consiste la chirurgie micrographique de Mohs ?", "ما هي جراحة موس المجهرية وكيف تعمل؟"),
      definition: t(
        "La chirurgie de Mohs est une technique spécialisée d’exérèse des cancers cutanés (principalement carcinomes basocellulaires ou épidermoïdes situés sur des zones anatomiques critiques ou récidivants). Elle consiste à retirer la tumeur couche par couche avec orientation topographique précise, puis à examiner au microscope la quasi-totalité des berges profondes et latérales avant de procéder à la reconstruction.",
        "جراحة موس تقنية متخصصة لاستئصال بعض سرطانات الجلد، خاصة في المناطق الحساسة بالوجه أو الحالات الراجعة. تعتمد على إزالة الورم طبقة تلو أخرى مع تحديد دقيق للاتجاهات، ثم فحص كامل الحواف الجانبية والعميقة تحت المجهر قبل إغلاق الجرح أو ترميمه.",
      ),
      keyPoints: [
        {
          title: t("Préservation des zones critiques", "حماية المناطق الدقيقة في الوجه"),
          description: t(
            "Particulièrement utile autour des paupières, du nez, des lèvres ou des oreilles, où chaque millimètre de peau saine compte pour l’aspect et la fonction.",
            "مفيدة بشكل خاص حول الجفون والأنف والشفتين والأذنين للحفاظ على الوظيفة والشكل الطبيعي.",
          ),
        },
        {
          title: t("Analyse complète des marges", "فحص شامل لحواف الاستئصال"),
          description: t(
            "Permet d’identifier d’éventuelles prolongations tumorales microscopiques invisibles à l’œil nu avant de refermer la plaie.",
            "يتيح رصد أي امتدادات مجهرية غير مرئية بالعين المجردة والتأكد من إزالتها قبل الترميم.",
          ),
        },
        {
          title: t("Distinction avec l’exérèse standard", "الفرق عن الاستئصال الجراحي التقليدي"),
          description: t(
            "Dans l’exérèse classique, une marge fixe est retirée puis analysée en laboratoire différé ; la méthode de Mohs ajuste le geste en temps réel selon la cartographie microscopique.",
            "في الجراحة التقليدية تُزال حافة أمان ثابتة وتُرسل للمختبر لاحقاً، بينما تُضبط الإزالة في جراحة موس مرحلياً بناءً على القراءة المجهرية.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "دواعي اللجوء إليها"),
      title: t("Quand envisager une chirurgie de Mohs à Kénitra ?", "متى يُنظر في جراحة موس في القنيطرة؟"),
      intro: t(
        "Cette approche n’est pas nécessaire pour toutes les tumeurs cutanées ; elle est discutée après biopsie confirmée dans des indications ciblées :",
        "لا تستدعي جميع أورام الجلد هذه التقنية؛ بل تُناقش بعد تأكيد التشخيص بالخزعة في حالات محددة:",
      ),
      signs: [
        t(
          "Carcinome basocellulaire ou épidermoïde situé sur la zone H du visage (nez, paupières, lèvres, tempes, oreilles).",
          "سرطان الخلايا القاعدية أو الحرشفية في المناطق الحساسة من الوجه كالأنف والجفون والشفاه.",
        ),
        t(
          "Tumeur cutanée à limites cliniques floues ou de sous-type histologique infiltrant (sclérodermiforme).",
          "ورم جلدي بحدود غير واضحة سريرياً أو من نوع نسيجي متسلل.",
        ),
        t(
          "Récidive locale d’un carcinome déjà opéré antérieurement.",
          "عودة موضعياً لورم جلدي سبق استئصاله.",
        ),
        t(
          "Besoin d’une évaluation spécialisée pour choisir entre exérèse classique à marges adaptées et technique micrographique.",
          "الحاجة إلى تقييم طبي يحدد الأنسب بين الاستئصال التقليدي أو الجراحة المجهرية.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Déroulement opératoire", "مراحل التدخل"),
      title: t("Étapes du parcours et suites de l’intervention", "مراحل الإجراء الجراحي وفترة التعافي"),
      intro: t(
        "L’intervention se déroule généralement sous anesthésie locale et requiert une organisation dédiée selon la disponibilité de l’infrastructure histologique extemporanée.",
        "يُجرى التدخل غالباً تحت التخدير الموضعي ويتطلب ترتيباً خاصاً وتنسيقاً مع التحليل النسيجي الفوري.",
      ),
      axes: [
        {
          title: t("1. Bilan préopératoire et confirmation par biopsie", "1. التقييم المسبق وتأكيد الخزعة"),
          description: t(
            "Vérification du compte-rendu anatomopathologique, des traitements en cours (anticoagulants, antiagrégants) et confirmation de la technique adaptée.",
            "مراجعة تقرير الخزعة والأدوية المستخدمة (كمميعات الدم) وتأكيد الخطة الجراحية المناسبة.",
          ),
        },
        {
          title: t("2. Exérèse séquentielle sous anesthésie locale", "2. الاستئصال المرحلي تحت التخدير الموضعي"),
          description: t(
            "Retrait d’une fine couche de tissu cartographiée ; le patient patiente avec un pansement temporaire pendant l’analyse microscopique des berges.",
            "إزالة طبقة رقيقة مرسومة بدقة، مع انتظار المريض بضماد مؤقت ريثما تُفحص الحواف مجهرياً.",
          ),
        },
        {
          title: t("3. Reconstruction adaptée à la perte de substance", "3. الترميم وإغلاق الجرح"),
          description: t(
            "Une fois les marges saines confirmées, le chirurgien dermatologue referme par suture directe, lambeau local ou greffe selon la localisation.",
            "بعد التأكد من خلو الحواف من الخلايا الورمية، يُغلق الجرح بخياطة دقيقة أو سديلة جلدية محلية ملائمة.",
          ),
        },
        {
          title: t("4. Alternative : chirurgie d’exérèse conventionnelle", "4. البديل المرجعي: الاستئصال التقليدي"),
          description: t(
            "Lorsque la chirurgie de Mohs n’est pas indiquée ou disponible, l’exérèse chirurgicale classique avec contrôle histologique complet reste un traitement de référence.",
            "عندما لا تكون جراحة موس ضرورية أو متاحة، يظل الاستئصال الجراحي القياسي مع التحليل المخبري علاجاً مرجعياً فعالاً.",
          ),
          relatedPath: "specialites/dermatologie-chirurgicale/traitement-chirurgical-cancer-peau",
          relatedLabel: t("Voir le traitement chirurgical du cancer cutané", "الاطلاع على العلاج الجراحي لسرطان الجلد"),
        },
      ],
      medicalNote: t(
        "La réalisation de la technique de Mohs nécessite une logistique extemporanée spécifique : confirmez sa disponibilité et les modalités d’organisation directement auprès du cabinet.",
        "تتطلب تقنية موس تجهيزاً مخبرياً فورياً خاصاً؛ لذا يُرجى تأكيد توفرها وترتيباتها مباشرة مع العيادة.",
      ),
    },
    precautions: {
      eyebrow: t("Avant & après", "احتياطات مهمة"),
      title: t("Précautions opératoires et soins cicatriciels", "إرشادات قبل الجراحة وبعدها"),
      intro: t(
        "Une bonne préparation et le suivi des pansements favorisent une cicatrisation régulière :",
        "يساعد الالتزام بالإرشادات الطبية على التئام الجرح بأفضل صورة ممكنة:",
      ),
      items: [
        {
          title: t("Ne jamais stopper vos médicaments sans avis médical", "عدم إيقاف الأدوية دون استشارة"),
          description: t(
            "Signalez systématiquement aspirine, anticoagulants ou allergies aux anesthésiques locaux ; toute adaptation thérapeutique relève du médecin.",
            "أخبروا الطبيب دائماً بأدوية السيولة أو أي حساسية تجاه المخدر الموضعي دون إيقاف أي دواء من تلقاء أنفسكم.",
          ),
        },
        {
          title: t("Soins locaux et ablation des fils", "العناية بالضماد وإزالة الخيوط"),
          description: t(
            "Suivez les consignes de désinfection et de pansement, évitez les efforts augmentant la tension sur le visage et respectez la date de retrait des points.",
            "اتبعوا تعليمات التعقيم وتغيير الضماد، وتجنبوا المجهود البدني القوي إلى حين إزالة الغرز في موعدها.",
          ),
        },
        {
          title: t("Protection solaire stricte de la cicatrice", "حماية الندبة من الشمس SPF 50+"),
          description: t(
            "Au Maroc, protégez impérativement toute cicatrice récente du visage par SPF 50+ pendant plusieurs mois pour éviter une pigmentation brunâtre durable.",
            "احموا الندبة الحديثة في الوجه بواقي شمس SPF 50+ لعدة أشهر لمنع اسمرارها الدائم.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur la chirurgie de Mohs", "أسئلتكم حول جراحة موس"),
      items: [
        {
          question: t(
            "La chirurgie de Mohs nécessite-t-elle une anesthésie générale ?",
            "هل تتطلب جراحة موس تخديراً عاماً؟",
          ),
          answer: t(
            "Dans la grande majorité des cas, elle se réalise sous anesthésie locale en ambulatoire, ce qui évite les risques d’une anesthésie générale et permet au patient de rentrer chez lui le jour même.",
            "تُجرى في الغالبية العظمى من الحالات تحت التخدير الموضعي مع عودة المريض إلى منزله في نفس اليوم.",
          ),
        },
        {
          question: t(
            "Combien de temps dure l’intervention ?",
            "كم تستغرق هذه الجراحة عادة؟",
          ),
          answer: t(
            "La durée est variable et dépend du nombre d’étapes nécessaires pour obtenir des marges saines, car chaque niveau demande un temps de préparation et de lecture microscopique.",
            "تختلف المدة بحسب عدد المراحل اللازمة للوصول إلى حواف خالية من الورم نظراً للوقت المطلوب للفحص المجهري.",
          ),
        },
        {
          question: t(
            "Est-ce réservé uniquement aux cancers de la peau ?",
            "هل تقتصر هذه التقنية على سرطانات الجلد فقط؟",
          ),
          answer: t(
            "Oui, c’est une technique oncologique dédiée à certains carcinomes cutanés ou tumeurs sélectionnées ; elle ne s’applique pas aux lésions bénignes simples comme un kyste ou un lipome.",
            "نعم، هي تقنية مخصصة لبعض سرطانات الجلد المحددة ولا تُستخدم للأكياس الدهنية أو الأورام الحميدة البسيطة.",
          ),
        },
        {
          question: t(
            "Le résultat esthétique est-il meilleur qu’avec une chirurgie classique ?",
            "هل النتيجة التجميلية أفضل من الجراحة العادية؟",
          ),
          answer: t(
            "Sur des zones très contraintes comme la pointe du nez ou le rebord de la paupière, épargner le tissu sain facilite la reconstruction, mais toute chirurgie laisse une cicatrice dont l’aspect dépend de la zone et de la cicatrisation individuelle.",
            "في المناطق الدقيقة كطرف الأنف أو الجفن، يساعد الحفاظ على الأنسجة السليمة في تسهيل الترميم، مع بقاء أثر جراحي يعتمد على طبيعة الالتئام لدى كل شخص.",
          ),
        },
        {
          question: t(
            "Faut-il un suivi dermatologique après une chirurgie de Mohs ?",
            "هل تلزم متابعة طبية بعد جراحة موس؟",
          ),
          answer: t(
            "Oui. Même après exérèse complète, une surveillance périodique de la peau est indispensable pour dépister toute récidive tardive ou l’apparition d’une autre lésion liée au soleil.",
            "نعم، تظل المراقبة الدورية ضرورية بعد الاستئصال الكامل لمتابعة الندبة وفحص باقي الجلد.",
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
          "American Academy of Dermatology (AAD) — Mohs micrographic surgery guidelines",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الإرشادات السريرية لجراحة موس المجهرية",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Chirurgie des carcinomes cutanés",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — جراحة سرطانات الجلد",
        ),
      ],
    },
    related: {
      eyebrow: t("Chirurgie oncologique", "روابط جراحية وطبية"),
      title: t("Sujets et actes associés", "مواضيع وإجراءات مرتبطة"),
      items: [
        {
          title: t("Traitement chirurgical du cancer de la peau", "العلاج الجراحي لسرطان الجلد"),
          pillarTitle: t("Dermatologie chirurgicale", "جراحة الجلد"),
          description: t(
            "Exérèse chirurgicale standard à marges adaptées et reconstruction.",
            "الاستئصال الجراحي المرجعي بهامش أمان والترميم الموضعي.",
          ),
          path: "specialites/dermatologie-chirurgicale/traitement-chirurgical-cancer-peau",
        },
        {
          title: t("Carcinome basocellulaire", "سرطان الخلايا القاعدية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Principale indication de la chirurgie micrographique sur le visage.",
            "أحد أبرز دواعي الجراحة الدقيقة في الوجه.",
          ),
          path: "specialites/dermatologie-medicale/carcinome-basocellulaire",
        },
        {
          title: t("Carcinome épidermoïde", "سرطان الخلايا الحرشفية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Comprendre son diagnostic et l’importance des marges chirurgicales.",
            "فهم تشخيصه وأهمية استئصاله بحدود آمنة.",
          ),
          path: "specialites/dermatologie-medicale/carcinome-epidermoide",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Avis chirurgical", "استشارة جراحية"),
      title: t(
        "Discuter des options chirurgicales au Centre Dr. Zanouni à Kénitra",
        "مناقشة الخيارات الجراحية في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Apportez votre résultat de biopsie ou faites évaluer votre lésion pour définir la prise en charge adaptée.",
        "أحضروا نتيجة الخزعة أو استشيروا الطبيب لتحديد الأسلوب الجراحي الأنسب لحالتكم.",
      ),
    },
  },
  {
    slug: "traitement-chirurgical-cancer-peau",
    pillarSlug: "dermatologie-chirurgicale",
    kind: "procedure",
    metaTitle: t(
      "Chirurgie du cancer de la peau à Kénitra | Dr. Zanouni",
      "جراحة سرطان الجلد في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Exérèse chirurgicale des cancers cutanés avec contrôle anatomopathologique et reconstruction adaptée au Centre Dr. Zanouni à Kénitra.",
      "الاستئصال الجراحي لسرطانات الجلد مع التحليل النسيجي والترميم الجلدي المناسب في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Traitement chirurgical du cancer de la peau",
      "العلاج الجراحي لسرطان الجلد",
    ),
    breadcrumbLabel: t("Chirurgie cancer cutané", "جراحة سرطان الجلد"),
    eyebrow: t("Dermatologie chirurgicale", "جراحة الجلد"),
    heroIntro: t(
      "Retirer la tumeur cutanée en totalité tout en préservant l’esthétique et la fonction de la zone atteinte : découvrez les principes de l’exérèse chirurgicale au cabinet à Kénitra.",
      "استئصال الورم الجلدي كاملاً مع الحفاظ على الوظيفة والمظهر الجمالي للمنطقة المصابة: تعرّفوا على مبادئ الجراحة الجلدية في عيادتنا بالقنيطرة.",
    ),
    heroImage: "/images/illustration-chirurgie.webp",
    heroImageAlt: t(
      "Illustration médicale de l’exérèse chirurgicale d’une tumeur cutanée à marges contrôlées",
      "رسم توضيحي للاستئصال الجراحي لآفة جلدية مع الحفاظ على الأنسجة السليمة",
    ),
    secondaryImage: "/images/expertise-dermatologie-3d.webp",
    secondaryImageAlt: t(
      "Illustration de la précision dermatologique lors de la planification d’une exérèse",
      "رسم توضيحي للتخطيط الطبي الدقيق قبل التدخل الجراحي",
    ),
    reassurancePoints: [
      t("Anesthésie locale ambulatoire", "تخدير موضعي دون مبيت"),
      t("Analyse anatomopathologique systématique", "تحليل مخبري إلزامي للأنسجة"),
      t("Reconstruction selon la zone", "ترميم جراحي ملائم لموضع الجرح"),
    ],
    understand: {
      eyebrow: t("Acte de référence", "المبدأ الجراحي"),
      title: t("Pourquoi la chirurgie est-elle le traitement de référence ?", "لماذا يُعد الاستئصال الجراحي العلاج الأساسي لأورام الجلد؟"),
      definition: t(
        "L’exérèse chirurgicale consiste à retirer la lésion cancéreuse (carcinome basocellulaire, carcinome épidermoïde ou mélanome) avec une marge de sécurité de peau saine mesurée selon les recommandations internationales. La pièce opératoire est ensuite intégralement examinée au microscope par le laboratoire d’anatomopathologie afin de confirmer que l’ablation est complète en largeur et en profondeur.",
        "يعتمد العلاج الجراحي على إزالة الآفة الورمية مع هامش أمان مدروس من الجلد السليم وفق المعايير الطبية، ثم إرسال العينة كاملة إلى مختبر التشريح المرضي للتأكد مجهرياً من سلامة كافة الحواف وعدم بقاء أي خلايا ورمية.",
      ),
      keyPoints: [
        {
          title: t("Marges adaptées au type tumoral", "هوامش أمان مخصصة لكل نوع"),
          description: t(
            "La largeur de marge varie selon la nature exacte de la tumeur, sa taille, son sous-type histologique et sa localisation.",
            "يختلف عرض هامش الأمان حسب نوع الورم وحجمه وعمقه وموضعه التشريحي.",
          ),
        },
        {
          title: t("Techniques de fermeture", "أساليب إغلاق الجرح والترميم"),
          description: t(
            "Suture directe dans les lignes naturelles du visage, cicatrisation dirigée, lambeau cutané local ou greffe de peau selon la taille de la perte de substance.",
            "خياطة مباشرة وفق خطوط الوجه، أو سديلة جلدية مجاورة، أو رقعة جلدية حسب حجم المنطقة المستأصلة.",
          ),
        },
        {
          title: t("Preuve histologique", "التحقق المخبري الحاسم"),
          description: t(
            "Contrairement aux techniques destructrices sans prélèvement, seule l’exérèse fournit un certificat complet des berges saines.",
            "بخلاف الإجراءات الحارقة دون عينة، تمنح الجراحة تأكيداً مجهرياً قاطعاً لاكتمال الإزالة.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Parcours chirurgical", "متى نحتاج للجراحة"),
      title: t("Dans quelles situations recourir à cette chirurgie à Kénitra ?", "متى يُلجأ إلى الجراحة الجلدية في القنيطرة؟"),
      intro: t(
        "L’indication opératoire est posée après examen clinique, dermatoscopique et le plus souvent confirmation par biopsie :",
        "يتقرر التدخل الجراحي بعد الفحص السريري وتنظير الجلد وغالباً بعد تأكيد التشخيص بالخزعة:",
      ),
      signs: [
        t(
          "Diagnostic confirmé de carcinome basocellulaire, de carcinome épidermoïde ou de mélanome nécessitant une exérèse ou reprise de marges.",
          "تأكيد الإصابة بسرطان الخلايا القاعدية أو الحرشفية أو الميلانوما.",
        ),
        t(
          "Lésion pigmentée ou nodulaire suspecte au dermatoscope devant être retirée en entier pour analyse.",
          "آفة صبغية أو عقدة مشتبهة تستدعي الاستئصال الكامل لتحليلها مخبرياً.",
        ),
        t(
          "Lésion précancéreuse épaisse (maladie de Bowen, kératoacanthome) résistante aux soins locaux.",
          "آفة ما قبل سرطانية سميكة لم تستجب للعلاجات السطحية.",
        ),
        t(
          "Besoin d’évaluer si l’acte peut être réalisé au cabinet sous anesthésie locale ou nécessite un plateau opératoire hospitalier.",
          "الحاجة لتحديد ما إذا كان التدخل يتم في العيادة تحت التخدير الموضعي أو في مستشفى للحالات المعقدة.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Déroulement du geste", "مراحل العملية"),
      title: t("Comment se déroule l’intervention et le suivi ?", "كيف تجري العملية الجراحية وما بعد التدخل؟"),
      intro: t(
        "Une planification attentive assure la sécurité carcinologique et le meilleur résultat cicatriciel possible.",
        "يضمن التخطيط المسبق سلامة الاستئصال وتحقيق أفضل تندب ممكن.",
      ),
      axes: [
        {
          title: t("1. Consultation préopératoire", "1. الاستشارة التحضيرية"),
          description: t(
            "Vérification des antécédents (diabète, anticoagulants, allergies), dessin des marges opératoires et explication des modalités de fermeture.",
            "مراجعة الحالة الصحية والأدوية (كمميعات الدم) ورسم حدود الاستئصال وشرح طريقة إغلاق الجرح.",
          ),
        },
        {
          title: t("2. Anesthésie locale et exérèse", "2. التخدير الموضعي والاستئصال"),
          description: t(
            "Acte réalisé en conditions stériles : seule la piqûre d’anesthésie initiale est ressentie, le reste du geste est indolore.",
            "يُجرى التدخل في ظروف تعقيم صارمة تحت تخدير موضعي يجعل العملية خالية من الألم.",
          ),
        },
        {
          title: t("3. Envoi au laboratoire d’anatomopathologie", "3. التحليل المخبري للعينة"),
          description: t(
            "Le prélèvement est analysé pour confirmer le type tumoral et vérifier que toutes les limites sont saines.",
            "تُرسل العينة للمختبر للتأكد من طبيعة الورم وخلو الحواف الجراحية بالكامل.",
          ),
        },
        {
          title: t("4. Suivi cicatriciel et surveillance", "4. متابعة التئام الجرح والمراقبة الدورية"),
          description: t(
            "Retrait des fils selon la zone (souvent 5 à 7 jours au visage, 10 à 14 jours sur le corps), soins cicatriciels et contrôles dermatologiques réguliers.",
            "إزالة الغرز حسب المنطقة، وتقديم نصائح العناية بالندبة مع برمجة فحوصات دورية.",
          ),
        },
      ],
      medicalNote: t(
        "Pour les tumeurs très étendues, profondes ou nécessitant un curage ganglionnaire, le dermatologue coordonne la prise en charge avec les équipes chirurgicales et oncologiques spécialisées.",
        "في الأورام الكبيرة أو العميقة التي تتطلب تدخلاً في غرفة عمليات كبرى، ينسق الطبيب الإحالة مع التخصصات الجراحية المعنية.",
      ),
    },
    precautions: {
      eyebrow: t("Suites opératoires", "العناية بعد الجراحة"),
      title: t("Consignes après une chirurgie cutanée", "إرشادات مهمة بعد جراحة الجلد"),
      intro: t(
        "Les premières semaines conditionnent la qualité de la cicatrisation et la prévention des complications :",
        "تساعد العناية الجيدة في الأسابيع الأولى على التئام سليم وتقليل أثر الندبة:",
      ),
      items: [
        {
          title: t("Repos relatif et pas de tension sur les sutures", "تجنب الشد على الغرز"),
          description: t(
            "Évitez sport intense, port de charges lourdes et étirements brusques de la zone opérée jusqu’à la cicatrisation complète.",
            "تجنبوا الرياضة العنيفة أو حمل الأثقال أو الحركات التي تشد الجرح حتى يلتئم تماماً.",
          ),
        },
        {
          title: t("Surveillance d’éventuels signes locaux", "مراقبة الجرح والالتزام بالضماد"),
          description: t(
            "Contactez le cabinet si apparaissent saignement persistant, hématome tendu, fièvre ou rougeur chaude et douloureuse au niveau des points.",
            "تواصلوا مع العيادة في حال استمرار النزيف أو ظهور تورم مؤلم أو احمرار حار أو ارتفاع الحرارة.",
          ),
        },
        {
          title: t("Photoprotection SPF 50+ et soins cicatriciels", "حماية الندبة من الشمس لمدة أشهر"),
          description: t(
            "Après ablation des fils, massez délicatement la cicatrice avec une crème réparatrice et appliquez un écran SPF 50+ pendant 6 à 12 mois.",
            "بعد إزالة الغرز، اعتنوا بالندبة بكريم مرمم مع حماية يومية بواقي شمس SPF 50+ لعدة أشهر.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur la chirurgie des cancers cutanés", "أسئلتكم حول جراحة سرطان الجلد"),
      items: [
        {
          question: t(
            "Doit-on arrêter l’aspirine ou les anticoagulants avant l’opération ?",
            "هل يجب إيقاف الأسبرين أو مميعات الدم قبل الجراحة الجلدية؟",
          ),
          answer: t(
            "Jamais de votre propre initiative. De nombreux gestes cutanés peuvent être pratiqués sans interrompre un traitement vital à faible risque hémorragique ; le dermatologue décide avec votre médecin traitant si une adaptation est requise.",
            "أبداً دون استشارة طبية. كثير من جراحات الجلد تُجرى دون إيقاف الأدوية الضرورية، ويقرر الطبيب بالتنسيق مع طبيبكم المعالج ما يلزم.",
          ),
        },
        {
          question: t(
            "L’intervention nécessite-t-elle une hospitalisation ?",
            "هل تتطلب العملية المبيت في المصحة؟",
          ),
          answer: t(
            "La plupart des exérèses cutanées se pratiquent sous anesthésie locale en ambulatoire. Seules les reconstructions très complexes ou les atteintes ganglionnaires justifient une hospitalisation.",
            "تُجرى معظم العمليات تحت التخدير الموضعي مع المغادرة في نفس اليوم، ولا تستدعي الإقامة إلا الحالات المعقدة جداً.",
          ),
        },
        {
          question: t(
            "Que se passe-t-il si le laboratoire indique que les marges ne sont pas suffisantes ?",
            "ماذا يحدث إذا أظهر التحليل أن الحواف لم تكن كافية؟",
          ),
          answer: t(
            "C’est précisément l’intérêt du contrôle histologique : si une bordure reste proche de la tumeur, une reprise chirurgicale ciblée (élargissement de marge) est planifiée pour garantir la sécurité complète.",
            "هذه هي فائدة التحليل المخبري: إذا بقيت حافة قريبة من الخلايا الورمية، تُجرى عملية تكميلية محدودة لتوسيع الهامش وضمان الأمان الكامل.",
          ),
        },
        {
          question: t(
            "Au bout de combien de temps la cicatrice devient-elle discrète ?",
            "متى يتحسن مظهر الندبة ويصبح أقل وضوحاً؟",
          ),
          answer: t(
            "Une cicatrice passe normalement par une phase rosée et un peu ferme pendant 2 à 3 mois avant de s’assouplir et de s’éclaircir progressivement sur 6 à 12 mois.",
            "تمر الندبة طبيعياً بمرحلة احمرار وتصلب خفيف خلال الشهرين أو الثلاثة الأولى ثم تلين وتبهت تدريجياً خلال 6 إلى 12 شهراً.",
          ),
        },
        {
          question: t(
            "Peut-on améliorer ensuite une cicatrice chirurgicale visible ?",
            "هل يمكن تحسين مظهر الندبة لاحقاً إذا ظلت واضحة؟",
          ),
          answer: t(
            "Oui, une fois la cicatrisation mature et les contrôles oncologiques rassurants, des soins complémentaires (gels de silicone, parfois techniques de lissage selon la zone) peuvent être discutés.",
            "نعم، بعد اكتمال نضج الندبة والاطمئنان الطبي، يمكن مناقشة وسائل تجميلية داعمة لتحسين ملمسها.",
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
          "Société Française de Dermatologie (SFD) — Chirurgie dermatologique des tumeurs cutanées",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الجراحة الجلدية للأورام",
        ),
        t(
          "European Academy of Dermatology and Venereology (EADV) — Skin cancer surgical management",
          "الأكاديمية الأوروبية للأمراض الجلدية (EADV) — التدبير الجراحي لأورام الجلد",
        ),
      ],
    },
    related: {
      eyebrow: t("Parcours associé", "روابط ذات صلة"),
      title: t("Fiches médicales et chirurgicales liées", "مواضيع طبية وجراحية مرتبطة"),
      items: [
        {
          title: t("Chirurgie de Mohs", "جراحة موس المجهرية"),
          pillarTitle: t("Dermatologie chirurgicale", "جراحة الجلد"),
          description: t(
            "Technique micrographique sélective pour certaines tumeurs du visage.",
            "تقنية مجهرية دقيقة لبعض أورام الوجه الحساسة.",
          ),
          path: "specialites/dermatologie-chirurgicale/chirurgie-mohs",
        },
        {
          title: t("Dépistage du cancer de la peau", "الكشف عن سرطان الجلد"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Contrôle dermatoscopique avant et après toute prise en charge tumorale.",
            "الفحص بمنظار الجلد قبل وبعد العلاج الجراحي.",
          ),
          path: "specialites/dermatologie-medicale/depistage-cancer-peau",
        },
        {
          title: t("Carcinome basocellulaire", "سرطان الخلايا القاعدية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Comprendre cette tumeur cutanée fréquente et ses indications opératoires.",
            "فهم هذا الورم الشائع ومؤشرات استئصاله.",
          ),
          path: "specialites/dermatologie-medicale/carcinome-basocellulaire",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Consultation chirurgicale", "استشارة جراحية"),
      title: t(
        "Planifier votre prise en charge chirurgicale au Centre Dr. Zanouni à Kénitra",
        "التخطيط للجراحة الجلدية في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Consultez le dermatologue pour évaluer la lésion et organiser l’exérèse dans des conditions médicales sûres.",
        "استشيروا الطبيب لتقييم الآفة وتنظيم الاستئصال الجراحي بأعلى معايير الأمان.",
      ),
    },
  },
  {
    slug: "prise-en-charge-lesions-bosses",
    pillarSlug: "dermatologie-chirurgicale",
    kind: "procedure",
    metaTitle: t(
      "Exérèse kystes & lésions à Kénitra | Dr. Zanouni",
      "استئصال الأكياس والكتل الجلدية في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Ablation chirurgicale des kystes, lipomes, grains de beauté atypiques et lésions cutanées sous anesthésie locale au Centre Dr. Zanouni à Kénitra.",
      "إزالة الأكياس الدهنية والأورام الشحمية والشامات والكتل الجلدية تحت التخدير الموضعي في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Chirurgie des lésions et bosses cutanées",
      "استئصال الآفات والأكياس والكتل الجلدية",
    ),
    breadcrumbLabel: t("Exérèse lésions & kystes", "جراحة الأكياس والكتل"),
    eyebrow: t("Dermatologie chirurgicale", "جراحة الجلد"),
    heroIntro: t(
      "Kyste épidermique gênant, lipome superficiel ou grain de beauté à retirer pour analyse ou confort : l’intervention sous anesthésie locale est planifiée au cabinet à Kénitra.",
      "كيس دهني متكرر، ورم شحمي سطحي أو شامة تستوجب الإزالة للتحليل أو للراحة: يُبرمج التدخل تحت التخدير الموضعي في عيادتنا بالقنيطرة.",
    ),
    heroImage: "/images/illustration-chirurgie.webp",
    heroImageAlt: t(
      "Illustration médicale de l’ablation chirurgicale d’un kyste ou d’une lésion bénigne cutanée",
      "رسم توضيحي لإزالة كيس جلدي أو كتلة حميدة تحت التخدير الموضعي",
    ),
    secondaryImage: "/images/affection-lesions-3d.webp",
    secondaryImageAlt: t(
      "Illustration médicale de la structure d’un nodule sous-cutané bénin",
      "رسم طبي يوضح بنية الكيس أو العقدة السطحية تحت الجلد",
    ),
    reassurancePoints: [
      t("Retrait complet de la coque du kyste", "إزالة الكيس بغلافه لمنع عودته"),
      t("Anesthésie locale rapide", "تخدير موضعي مريح وسريع"),
      t("Analyse histologique si nécessaire", "تحليل نسيجي عند أي شك"),
    ],
    understand: {
      eyebrow: t("Principe de l’acte", "مبدأ الإجراء"),
      title: t("Pourquoi retirer chirurgicalement un kyste ou une lésion ?", "متى وكيف يتم استئصال الأكياس والكتل الجلدية؟"),
      definition: t(
        "Si beaucoup de lésions bénignes ne nécessitent qu’une surveillance, certaines grosses boules sous-cutanées (kystes épidermiques, kystes trichilemmaux du cuir chevelu, lipomes bien limités) ou lésions en relief exposées aux frottements ou jugées atypiques au dermatoscope relèvent d’une exérèse chirurgicale minutieuse. Pour un kyste, le retrait complet de son enveloppe (coque) est essentiel pour limiter le risque de récidive.",
        "رغم أن كثيراً من الكتل الحميدة تكتفي بالمراقبة، فإن الأكياس الدهنية المزعجة أو المتكررة الالتهاب، وبعض الأورام الشحمية، والشامات المتغيرة أو المعرضة للاحتكاك تُزال جراحياً بدقة. وبالنسبة للأكياس، فإن استئصال الغلاف المحيط بالكامل ضروري لتقليل احتمال عودة الكيس.",
      ),
      keyPoints: [
        {
          title: t("Kystes épidermiques et pilaires", "الأكياس الجلدية وأكياس فروة الرأس"),
          description: t(
            "Poches sous-cutanées contenant de la kératine ; l’exérèse programmée se fait idéalement « à froid », en dehors d’une poussée d’infection aiguë.",
            "يُفضل استئصال الكيس جراحياً في فترة الهدوء بعد زوال أي التهاب حاد لضمان إزالة غلافه كاملاً.",
          ),
        },
        {
          title: t("Lipomes sous-cutanés", "الأورام الشحمية السطحية"),
          description: t(
            "Nodule graisseux mou et bénin retiré par une incision discrète lorsque son volume gêne ou augmente progressivement.",
            "كتلة دهنية حميدة ولينة تُزال عبر شق دقيق إذا أصبحت مزعجة أو زاد حجمها.",
          ),
        },
        {
          title: t("Nævus atypiques et lésions douteuses", "الشامات اللانمطية والآفات المشتبهة"),
          description: t(
            "Exérèse en fuseau avec suture soigneuse et envoi systématique au laboratoire d’anatomopathologie.",
            "استئصال كامل مع خياطة دقيقة وإرسال حتمي للعينة إلى المختبر للتأكد من سلامتها.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Motifs fréquents", "دواعي التدخل"),
      title: t("Quand consulter pour retirer une lésion à Kénitra ?", "متى تستشير الطبيب لإزالة كيس أو آفة جلدية في القنيطرة؟"),
      intro: t(
        "Un avis préalable en consultation permet de poser l’indication opératoire et de choisir le meilleur moment pour intervenir :",
        "تسمح الاستشارة المسبقة بتحديد ضرورة الاستئصال واختيار التوقيت الأنسب:",
      ),
      signs: [
        t(
          "Un kyste se ré-enflamme périodiquement ou laisse suinter une matière malodorante.",
          "تكرار التهاب كيس دهني أو خروج إفرازات متكررة منه.",
        ),
        t(
          "Une boule sous-cutanée augmente de taille, appuie sur un nerf ou devient gênante au quotidien.",
          "ازدياد حجم كتلة تحت الجلد أو تسببها في ضغط أو انزعاج مع الحركة أو الملابس.",
        ),
        t(
          "Un grain de beauté ou une excroissance subit des frottements répétés (col de chemise, soutien-gorge, rasage) ou paraît atypique.",
          "تعرض شامة أو زائدة لاحتكاك مستمر أو ظهور علامات غير معتادة فيها.",
        ),
        t(
          "Vous souhaitez confirmer si l’ablation peut se faire simplement sous anesthésie locale au cabinet.",
          "الرغبة في معرفة إمكانية إجراء الاستئصال ببساطة تحت التخدير الموضعي في العيادة.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole chirurgical", "خطوات الإجراء"),
      title: t("Comment se déroule l’intervention et que prévoir ensuite ?", "كيف تجري عملية الاستئصال وما هي مراحل التعافي؟"),
      intro: t(
        "Selon le caractère inflammatoire ou non de la lésion, l’acte est réalisé d’emblée ou après refroidissement médical.",
        "بحسب حالة الآفة واستقرارها، يُبرمج الاستئصال مباشرة أو بعد تهدئة الالتهاب أولاً.",
      ),
      axes: [
        {
          title: t("Laser CO₂ pour certaines lésions bénignes", "ليزر ثاني أكسيد الكربون لبعض الآفات الحميدة"),
          description: t("Après examen et confirmation du caractère bénin, le laser CO₂ peut être discuté pour certaines lésions sélectionnées, notamment certaines verrues. Une lésion suspecte nécessite une évaluation et, si indiqué, une biopsie plutôt qu’une destruction au laser. Disponibilité à confirmer auprès du cabinet.", "بعد الفحص والتأكد من أن الآفة حميدة، يمكن مناقشة ليزر ثاني أكسيد الكربون لبعض الآفات المختارة، ومنها بعض الثآليل. أما الآفة المشتبه بها فتحتاج إلى تقييم وخزعة عند الحاجة بدلاً من إتلافها بالليزر. يرجى تأكيد توفر الإجراء لدى العيادة."),
        },
        {
          title: t("1. Cas d’un kyste chaud (abcédé)", "1. التعامل مع الكيس الملتهب حاداً"),
          description: t(
            "Si le kyste est très rouge et douloureux le jour de la visite, un drainage ou un traitement médical est d’abord privilégié ; l’exérèse de la coque est programmée quelques semaines plus tard.",
            "إذا كان الكيس متقيحاً ومؤلماً بشدة، يُفضّل تصريفه وتهدئته طبياً أولاً ثم استئصال الغلاف لاحقاً بعد زوال الالتهاب.",
          ),
        },
        {
          title: t("2. Exérèse sous anesthésie locale", "2. الاستئصال تحت التخدير الموضعي"),
          description: t(
            "Incision calibrée dans le sens des plis cutanés, dissection douce de la lésion et fermeture en un ou deux plans par fils fins.",
            "شق دقيق موازٍ لخطوط الجلد الطبيعية، وإخراج الكيس أو الآفة بلطف، ثم خياطة تجميلية بخيوط رفيعة.",
          ),
        },
        {
          title: t("3. Analyse anatomopathologique si indiquée", "3. التحليل النسيجي عند اللزوم"),
          description: t(
            "Toute lésion pigmentée ou inhabituelle est systématiquement analysée au laboratoire pour confirmer le diagnostic.",
            "تُرسل أي آفة صبغية أو غير معتادة للفحص المخبري لضمان التشخيص النهائي.",
          ),
        },
        {
          title: t("4. Évaluation préalable en dermatologie médicale", "4. الفحص المسبق قبل الجراحة"),
          description: t(
            "Avant de programmer l’exérèse, l’examen dermatoscopique vérifie l’absence d’élément tumoral suspect nécessitant des marges spécifiques.",
            "يسبق الجراحة فحص سريري وبالمنظار للتأكد من طبيعة الآفة وتحديد حدود الإزالة.",
          ),
          relatedPath: "specialites/dermatologie-medicale/lesions-bosses-cutanees",
          relatedLabel: t("Voir l’évaluation des lésions cutanées", "الاطلاع على تقييم الآفات الجلدية"),
        },
      ],
      medicalNote: t(
        "Certains lipomes très volumineux ou profonds (sous-aponévrotiques) peuvent nécessiter une échographie préalable et une orientation vers un bloc opératoire hospitalier.",
        "بعض الأورام الشحمية العميقة جداً أو الكبيرة قد تستدعي تصويراً بالموجات فوق الصوتية أولاً وتوجيهاً إلى مصحة متخصصة.",
      ),
    },
    precautions: {
      eyebrow: t("Soins & prévention", "الاحتياطات"),
      title: t("Précautions avant et après le retrait d’une lésion", "إرشادات قبل وبعد استئصال الكتل والآفات"),
      intro: t(
        "Ces mesures simples limitent le risque de saignement, d’infection ou de cicatrice élargie :",
        "تساعد هذه الخطوات البسيطة على حماية الجرح وتسريع التئامه بشكل سليم:",
      ),
      items: [
        {
          title: t("Informer le médecin de vos traitements", "إخبار الطبيب بالأدوية والحساسية"),
          description: t(
            "Signalez anticoagulants, antiagrégants, diabète ou tendance aux cicatrices chéloïdes (cicatrices épaisses en relief).",
            "أخبروا الطبيب بأي مميعات دم أو مرض سكري أو قابلية لتكون ندبات سميكة (الجدرة).",
          ),
        },
        {
          title: t("Protéger les sutures et éviter l’immersion", "حماية الغرز من الماء والشد"),
          description: t(
            "Gardez le pansement propre et sec les premiers jours, évitez piscine, bain prolongé et hammam jusqu’au retrait complet des fils.",
            "حافظوا على جفاف الضماد في الأيام الأولى، وتجنبوا السباحة والحمام الساخن حتى إزالة الخيوط.",
          ),
        },
        {
          title: t("Écran solaire SPF 50+ sur la cicatrice", "حماية الندبة بواقي شمس SPF 50+"),
          description: t(
            "Une cicatrice récente exposée au soleil brunit durablement ; protégez-la pendant plusieurs mois par vêtements ou SPF 50+.",
            "احموا موضع الجرح بعد التئامه بالملابس أو واقي شمس SPF 50+ لعدة أشهر لتفادي التصبغ.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur l’exérèse des kystes et lésions", "أسئلتكم حول جراحة الأكياس والكتل"),
      items: [
        {
          question: t(
            "Un kyste peut-il revenir après l’opération ?",
            "هل يمكن أن يعود الكيس الدهني بعد استئصاله؟",
          ),
          answer: t(
            "Le risque de récidive est très faible lorsque toute la capsule (coque) du kyste a pu être retirée intacte en dehors d’une infection active. S’il a été simplement incisé en urgence infectieuse, il peut se reformer tant que la coque reste en place.",
            "يقل احتمال العودة بشكل كبير عند إزالة الكيس مع غلافه كاملاً في فترة هدوء، أما إذا فُتح لتصريف التهاب حاد فقط فقد يمتلئ مجدداً.",
          ),
        },
        {
          question: t(
            "L’intervention est-elle douloureuse ?",
            "هل عملية إزالة الكيس أو الشامة مؤلمة؟",
          ),
          answer: t(
            "Seule l’injection de l’anesthésie locale pique quelques secondes ; pendant l’ablation elle-même, vous sentez seulement un léger contact sans douleur.",
            "يقتصر الألم على وخزة بسيطة للتخدير الموضعي لبضع ثوانٍ، ولا يشعر المريض بألم أثناء الإزالة نفسها.",
          ),
        },
        {
          question: t(
            "Faut-il faire une prise de sang ou une échographie avant ?",
            "هل تتطلب العملية تحاليل دم أو فحصاً بالصدى قبل إجرائها؟",
          ),
          answer: t(
            "Pour une petite lésion superficielle évidente, aucun examen n’est systématique. Une échographie peut être demandée si la masse est profonde ou mal limitée.",
            "بالنسبة للآفات السطحية البسيطة لا تلزم فحوصات إضافية عادة، بينما يُطلب الفحص بالصدى للكتل العميقة أو غير الواضحة.",
          ),
        },
        {
          question: t(
            "Puis-je reprendre le travail le jour même ou le lendemain ?",
            "هل يمكنني العودة للعمل في نفس اليوم أو اليوم الموالي؟",
          ),
          answer: t(
            "Pour un travail sédentaire, la reprise est généralement possible rapidement. Un travail physique tirant sur la zone suturée (dos, épaule, main) peut demander quelques précautions.",
            "في الأعمال المكتبية يمكن العودة سريعاً، أما المجهود البدني الذي يشد موضع الغرز فيستلزم بعض الاحتياط لبضعة أيام.",
          ),
        },
        {
          question: t(
            "La cicatrice sera-t-elle aussi grande que la boule ?",
            "هل يكون طول الجرح مساوياً لحجم الكتلة؟",
          ),
          answer: t(
            "Le chirurgien oriente l’incision dans les plis naturels pour qu’elle soit la plus courte et discrète possible tout en permettant un retrait complet et sûr.",
            "يحرص الطبيب على جعل الشق في أقصر طول ممكن وضمن خطوط الجلد الطبيعية مع ضمان الإزالة الكاملة والآمنة.",
          ),
        },
      ],
    },
    eeat: {
      reviewed: false,
      authorName: "Dr. Zanouni",
      roleLabel: t("Dermatologue à Kénitra", "أخصائي الأمراض الجلدية بالقنيطرة"),
      validatedPrefix: t("Mise à jour à faire valider par", "تحتاج التحديثات إلى مراجعة طبية من"),
      updatedAtIso: "2026-11-29",
      updatedLabel: t("Mise à jour : novembre 2026", "آخر تحديث: نوفمبر 2026"),
      sourcesLabel: t("Références cliniques :", "المراجع السريرية:"),
      sources: [
        t(
          "Société Française de Dermatologie (SFD) — Gestes de petite chirurgie dermatologique",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — إجراءات الجراحة الجلدية الصغرى",
        ),
        t(
          "American Academy of Dermatology (AAD) — Surgical excision of benign and atypical skin lesions",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الاستئصال الجراحي للآفات الجلدية",
        ),
      ],
    },
    related: {
      eyebrow: t("Orientation clinique", "روابط ذات صلة"),
      title: t("Fiches associées", "مواضيع طبية وجراحية مرتبطة"),
      items: [
        {
          title: t("Lésions et bosses cutanées", "الآفات والكتل الجلدية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Comprendre les causes des kystes, lipomes et excroissances avant exérèse.",
            "التعرف على أنواع الأكياس والأورام الشحمية قبل الجراحة.",
          ),
          path: "specialites/dermatologie-medicale/lesions-bosses-cutanees",
        },
        {
          title: t("Traitement chirurgical du cancer de la peau", "العلاج الجراحي لسرطان الجلد"),
          pillarTitle: t("Dermatologie chirurgicale", "جراحة الجلد"),
          description: t(
            "Exérèse oncologique à marges élargies lorsque la lésion est maligne.",
            "الاستئصال الجراحي بهوامش أمان عند تشخيص الأورام الجلدية.",
          ),
          path: "specialites/dermatologie-chirurgicale/traitement-chirurgical-cancer-peau",
        },
        {
          title: t("Dépistage du cancer de la peau", "الكشف عن سرطان الجلد"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Examen dermatoscopique préalable pour vérifier toute tache ou grain de beauté.",
            "فحص أولي بمنظار الجلد قبل اتخاذ قرار الإزالة.",
          ),
          path: "specialites/dermatologie-medicale/depistage-cancer-peau",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Avis chirurgical", "استشارة جراحية"),
      title: t(
        "Faire évaluer un kyste ou une lésion au Centre Dr. Zanouni à Kénitra",
        "تقييم واستئصال الأكياس والكتل في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Prenez rendez-vous pour examiner votre lésion et planifier, si nécessaire, son retrait sous anesthésie locale.",
        "احجزوا موعداً لفحص الكيس أو الآفة الجلدية وتحديد أنسب خطة علاجية.",
      ),
    },
  },
  {
    slug: "reparation-lobe-oreille",
    pillarSlug: "dermatologie-chirurgicale",
    kind: "procedure",
    metaTitle: t(
      "Réparation du lobe d’oreille à Kénitra | Dr. Zanouni",
      "ترميم شحمة الأذن في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Chirurgie réparatrice du lobe d’oreille fendu, déchiré ou élargi sous anesthésie locale au Centre Dr. Zanouni à Kénitra. Informations et soins.",
      "جراحة ترميم شحمة الأذن المنشقة أو المتسعة تحت التخدير الموضعي في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Réparation du lobe de l’oreille",
      "ترميم شحمة الأذن",
    ),
    breadcrumbLabel: t("Lobe d’oreille", "ترميم شحمة الأذن"),
    eyebrow: t("Dermatologie chirurgicale", "جراحة الجلد"),
    heroIntro: t(
      "Lobe fendu par le port de boucles d’oreilles lourdes, déchirure accidentelle ou orifice très élargi : la chirurgie réparatrice sous anesthésie locale restaure un contour harmonieux à Kénitra.",
      "انشقاق شحمة الأذن بسبب الأقراط الثقيلة أو التمزق العرضي أو اتساع الثقب: يتيح الترميم الجراحي تحت التخدير الموضعي استعادة الشكل المتناسق للأذن في القنيطرة.",
    ),
    heroImage: "/images/illustration-chirurgie.webp",
    heroImageAlt: t(
      "Illustration de la réparation chirurgicale fine d’un lobe d’oreille fendu",
      "رسم توضيحي للجراحة الترميمية الدقيقة لشحمة الأذن المنشقة",
    ),
    secondaryImage: "/images/expertise-dermatologie-3d.webp",
    secondaryImageAlt: t(
      "Illustration de la cicatrisation cutanée fine après suture reconstructrice",
      "رسم توضيحي لالتئام الجلد الدقيق بعد الخياطة الترميمية",
    ),
    reassurancePoints: [
      t("Geste ambulatoire sous anesthésie locale", "إجراء بسيط تحت التخدير الموضعي"),
      t("Suture fine en plusieurs plans", "خياطة تجميلية دقيقة للأنسجة"),
      t("Re-perçage possible après maturation", "إمكانية إعادة الثقب بعد تمام الالتئام"),
    ],
    understand: {
      eyebrow: t("Chirurgie reconstructrice", "مبدأ الترميم"),
      title: t("Pourquoi un lobe d’oreille se fend-il et comment le réparer ?", "كيف تنشق شحمة الأذن وكيف يتم ترميمها؟"),
      definition: t(
        "Le lobe de l’oreille est constitué de peau et de tissu graisseux souple dépourvu de cartilage. Sous l’effet du poids répété des boucles d’oreilles, d’un accrochage brusque ou d’un écarteur, l’orifice s’étire progressivement jusqu’à former une fente partielle ou complète. Comme les bords de cette fente cicatrisent séparément avec de la peau, ils ne peuvent pas se ressouder spontanément sans geste chirurgical.",
        "تتكون شحمة الأذن من جلد ونسيج دهني مرن خالٍ من الغضاريف؛ ومع ثقل الأقراط أو شدها المفاجئ يتمدد الثقب تدريجياً أو ينشق بالكامل. وبمجرد التئام حافتي الشق بشكل منفصل لا يمكنهما الالتحام تلقائياً دون تدخل جراحي دقيق.",
      ),
      keyPoints: [
        {
          title: t("Fente partielle ou complète", "انشقاق جزئي أو كامل"),
          description: t(
            "Orifice allongé vers le bas (fente incomplète) ou séparation totale du bord inférieur du lobe en deux fragments.",
            "إما استطالة الثقب للأسفل دون انفصال تام، أو انقسام الحافة السفلية للشحمة إلى جزأين.",
          ),
        },
        {
          title: t("Avivement des berges et suture", "تجديد الحواف والخياطة الدقيقة"),
          description: t(
            "La réparation consiste à rafraîchir finement la peau cicatricielle des deux bords pour les suturer plan par plan et recréer un galbe régulier.",
            "تُزال الطبقة الجلدية الملتئمة على حافتي الشق بدقة ثم يُعاد وصلهما وخياطتهما لاستعادة استدارة الشحمة.",
          ),
        },
        {
          title: t("Un ou deux lobes en une séance", "أذن واحدة أو كلتا الأذنين"),
          description: t(
            "Selon votre situation, la réparation peut concerner un seul lobe ou les deux au cours de la même séance.",
            "يمكن إصلاح شحمة أذن واحدة أو كلتيهما في نفس الجلسة حسب التقييم.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Motifs de consultation", "دواعي الاستشارة"),
      title: t("Quand consulter pour réparer un lobe à Kénitra ?", "متى تستشير الطبيب لترميم شحمة الأذن في القنيطرة؟"),
      intro: t(
        "La réparation est envisagée aussi bien en cas de déchirure récente que sur une fente ancienne :",
        "يُجرى الترميم سواء بعد تمزق حديث أو لتصحيح شق قديم:",
      ),
      signs: [
        t(
          "Vos boucles d’oreilles glissent vers le bas ou risquent de déchirer la fine bande de peau restante.",
          "تدلي الأقراط للأسفل بشكل واضح أو اقتراب الثقب من حافة الأذن.",
        ),
        t(
          "Le lobe est fendu en deux après un accrochage accidentel ou une traction ancienne.",
          "انقسام الشحمة إلى جزأين بعد شد مفاجئ أو تمزق قديم.",
        ),
        t(
          "Un orifice élargi par des bijoux lourds ou des écarteurs crée une asymétrie entre les deux oreilles.",
          "اتساع واضح في الثقب يسبب عدم تناسق بين الأذنين.",
        ),
        t(
          "Vous souhaitez réparer le lobe avant d’envisager ultérieurement un nouveau perçage en zone saine.",
          "الرغبة في ترميم الأذن قبل التفكير في ثقب جديد بموضع سليم بعد الشفاء.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole opératoire", "مراحل التدخل"),
      title: t("Comment se déroule la réparation et quelles suites prévoir ?", "كيف تجري عملية الترميم وما بعد الإجراء؟"),
      intro: t(
        "C’est un geste chirurgical minutieux réalisé sous anesthésie locale avec reprise rapide des activités habituelles.",
        "إجراء جراحي دقيق يُنفذ تحت التخدير الموضعي ولا يعيق الحياة اليومية.",
      ),
      axes: [
        {
          title: t("1. Examen du lobe et recherche d’antécédents", "1. فحص الأذن واستبعاد الموانع"),
          description: t(
            "Vérification de l’absence d’infection active, d’eczéma du lobe (allergie au nickel) ou d’antécédent de cicatrice chéloïde sur les oreilles.",
            "التأكد من عدم وجود التهاب نشط أو حساسية معادن أو قابلية سابقة لتكون ندبات سميكة (الجدرة) في الأذن.",
          ),
        },
        {
          title: t("2. Anesthésie locale et plastie du lobe", "2. التخدير الموضعي وإعادة التشكيل"),
          description: t(
            "Retrait millimétré de la bordure cicatricielle, alignement du bord inférieur pour éviter toute encoche visible et suture par fils très fins.",
            "تجديد حواف الشق بدقة ومحاذاة الحافة السفلية لتفادي أي تعرج، ثم الخياطة بخيوط تجميلية رفيعة.",
          ),
        },
        {
          title: t("3. Suites simples et retrait des fils", "3. فترة التعافي وإزالة الخيوط"),
          description: t(
            "Un discret œdème ou petite ecchymose peut durer quelques jours ; les fils sont habituellement retirés autour de 7 à 10 jours.",
            "قد يظهر تورم خفيف أو كدمة بسيطة لبضعة أيام، وتُزال الغرز غالباً بعد 7 إلى 10 أيام.",
          ),
        },
        {
          title: t("4. Délai avant un nouveau perçage", "4. التوقيت الآمن لإعادة الثقب"),
          description: t(
            "Il est recommandé d’attendre la maturation cicatricielle (souvent 2 à 3 mois minimum selon avis médical) et de percer légèrement à côté de la ligne de suture.",
            "يُنصح بالانتظار حتى نضج النسيج الملتئم (عادة شهرين إلى ثلاثة أشهر حسب تقييم الطبيب) والثقب بجانب خط الندبة وليس فوقه مباشرة.",
          ),
        },
      ],
      medicalNote: t(
        "Si le lobe présente déjà une cicatrice épaisse et dure (chéloïde), la prise en charge diffère et nécessite une discussion spécifique des risques de récidive avant toute chirurgie.",
        "إذا كانت شحمة الأذن مصابة أصلاً بندبة ضخامية بارزة (جدرة)، فإن التدبير يختلف تماماً ويستوجب مناقشة خاصة قبل أي جراحة.",
      ),
    },
    precautions: {
      eyebrow: t("Après l’intervention", "الاحتياطات"),
      title: t("Précautions pour une cicatrisation fine", "نصائح للحفاظ على التئام تجميلي سليم"),
      intro: t(
        "Protéger la suture des tractions et du soleil permet d’obtenir une ligne cicatricielle discrète :",
        "حماية الغرز من الشد والشمس أساس لالتئام دقيق وغير ملحوظ:",
      ),
      items: [
        {
          title: t("Aucune boucle ni clip pendant la cicatrisation", "عدم ارتداء أي أقراط خلال فترة الالتئام"),
          description: t(
            "Évitez également les écouteurs lourds ou casques serrés appuyant sur les lobes pendant les premières semaines.",
            "تجنبوا أي أقراط أو سماعات رأس ضاغطة على شحمة الأذن خلال الأسابيع الأولى.",
          ),
        },
        {
          title: t("Soins antiseptiques doux et sommeil adapté", "تنظيف لطيف وتجنب الضغط أثناء النوم"),
          description: t(
            "Appliquez le soin prescrit après la douche et évitez de dormir directement en appui prolongé sur une oreille fraîchement suturée les premiers jours.",
            "التزموا بالتعقيم الموصوف وحاولوا تجنب الضغط المباشر على الأذن أثناء النوم في الأيام الأولى.",
          ),
        },
        {
          title: t("Photoprotection SPF 50+ et boucles légères ensuite", "واقي شمس SPF 50+ واختيار أقراط خفيفة لاحقاً"),
          description: t(
            "Protégez la cicatrice du soleil et, après autorisation de re-perçage, privilégiez des boucles légères en métaux hypoallergéniques.",
            "احموا موضع الندبة من الشمس، وبعد السماح بالثقب لاحقاً اختاروا أقراطاً خفيفة لا تسبب حساسية.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur la réparation du lobe d’oreille", "أسئلتكم حول ترميم شحمة الأذن"),
      items: [
        {
          question: t(
            "Peut-on porter à nouveau des boucles d’oreilles après la réparation ?",
            "هل يمكن ارتداء الأقراط مجدداً بعد ترميم شحمة الأذن؟",
          ),
          answer: t(
            "Oui, dans la grande majorité des cas, une fois que le médecin confirme que le lobe est solidement cicatrisé (habituellement après 2 à 3 mois). Le nouveau perçage est alors réalisé légèrement à distance de la cicatrice.",
            "نعم في معظم الحالات، بعد تأكيد الطبيب لصلابة الالتئام (عادة بعد شهرين إلى ثلاثة أشهر)، ويتم الثقب الجديد على مسافة طفيفة من خط الندبة.",
          ),
        },
        {
          question: t(
            "Si la déchirure vient juste de se produire, faut-il consulter vite ?",
            "إذا حدث التمزق للتو، هل يُفضل الحضور بسرعة؟",
          ),
          answer: t(
            "Oui : sur une plaie toute récente et propre, la suture rapide peut parfois éviter d’attendre une cicatrisation séparée des berges. Sinon, la réparation reste tout à fait possible à froid plus tard.",
            "نعم، ففي التمزق الحديث والنظيف قد تُجرى الخياطة مباشرة، كما تظل الجراحة ممكنة تماماً في أي وقت لاحقاً.",
          ),
        },
        {
          question: t(
            "Reste-t-il une marque visible sur l’oreille ?",
            "هل تبقى علامة واضحة على الأذن بعد العملية؟",
          ),
          answer: t(
            "Toute suture laisse une fine ligne cicatricielle, mais elle est réalisée avec des fils très fins et s’estompe progressivement en quelques mois pour devenir habituellement très discrète.",
            "تترك الخياطة خطاً دقيقاً جداً، لكنه يبهت تدريجياً خلال أشهر ليصبح غير ملحوظ في الغالب.",
          ),
        },
        {
          question: t(
            "Combien de temps dure l’acte au cabinet ?",
            "كم يستغرق هذا التدخل في العيادة؟",
          ),
          answer: t(
            "C’est une petite intervention ambulatoire courte sous anesthésie locale ; le patient repart immédiatement après la pose d’un petit pansement.",
            "هو تدخل جراحي بسيط وقصير تحت التخدير الموضعي، ويعود المريض إلى منزله فور انتهاء الضماد.",
          ),
        },
        {
          question: t(
            "Existe-t-il un risque de cicatrice chéloïde sur le lobe ?",
            "هل يوجد خطر تكون ندبة ضخامية (جدرة) في شحمة الأذن؟",
          ),
          answer: t(
            "Le lobe de l’oreille est une zone connue pour le risque de chéloïde chez les personnes prédisposées. Signalez toujours tout antécédent personnel ou familial au dermatologue avant l’intervention.",
            "نعم، لدى الأشخاص ذوي القابلية الوراثية قد تظهر ندبات سميكة في الأذن؛ لذا يجب إبلاغ الطبيب بأي سوابق مماثلة قبل الإجراء.",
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
          "Société Française de Dermatologie (SFD) — Chirurgie réparatrice cutanée et prise en charge des cicatrices",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الجراحة الجلدية الترميمية والعناية بالندبات",
        ),
        t(
          "American Academy of Dermatology (AAD) — Earlobe repair and keloid prevention guidance",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — إرشادات ترميم شحمة الأذن والوقاية من الجدرة",
        ),
      ],
    },
    related: {
      eyebrow: t("Actes associés", "روابط ذات صلة"),
      title: t("Autres prises en charge chirurgicales et cicatricielles", "إجراءات جراحية وعناية بالندبات"),
      items: [
        {
          title: t("Chirurgie des lésions et bosses cutanées", "استئصال الآفات والكتل الجلدية"),
          pillarTitle: t("Dermatologie chirurgicale", "جراحة الجلد"),
          description: t(
            "Exérèse de kystes, lipomes et lésions gênantes sous anesthésie locale.",
            "إزالة الأكياس والأورام الحميدة والآفات المزعجة تحت التخدير الموضعي.",
          ),
          path: "specialites/dermatologie-chirurgicale/prise-en-charge-lesions-bosses",
        },
        {
          title: t("Traitement chirurgical du cancer de la peau", "العلاج الجراحي لسرطان الجلد"),
          pillarTitle: t("Dermatologie chirurgicale", "جراحة الجلد"),
          description: t(
            "Reconstruction cutanée adaptée aux zones anatomiques du visage et des oreilles.",
            "تقنيات الترميم الجلدي الدقيقة في مناطق الوجه والأذنين.",
          ),
          path: "specialites/dermatologie-chirurgicale/traitement-chirurgical-cancer-peau",
        },
        {
          title: t("Microneedling médical", "الوخز بالإبر الدقيقة"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Soin dermatologique de remodelage des cicatrices atrophiques.",
            "عناية طبية لتحسين مظهر بعض الندبات الجلدية.",
          ),
          path: "specialites/dermatologie-esthetique-laser/microneedling",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Réparation du lobe", "استشارة جراحة ترميمية"),
      title: t(
        "Réparer un lobe d’oreille au Centre Dr. Zanouni à Kénitra",
        "ترميم شحمة الأذن في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Faites examiner la déchirure ou l’élargissement du lobe pour planifier une réparation fine sous anesthésie locale.",
        "احجزوا موعداً لتقييم شحمة الأذن وبرمجة الترميم التجميلي تحت التخدير الموضعي.",
      ),
    },
  },
];
