import type { LocalizedText } from "@/lib/specialty-pillars";
import type { SpecialtyTopic } from "@/lib/specialty-topics";

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });

export const medicalTopicsPart1: SpecialtyTopic[] = [
  {
    slug: "eczema-dermatite-atopique",
    pillarSlug: "dermatologie-medicale",
    kind: "condition",
    metaTitle: t(
      "Traitement de l’eczéma à Kénitra | Dr. Zanouni",
      "علاج الإكزيما في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Diagnostic et prise en charge de l’eczéma et de la dermatite atopique (enfant et adulte) au cabinet Dr. Zanouni à Kénitra. Prenez rendez-vous.",
      "تشخيص وعلاج الإكزيما والتهاب الجلد التأتبي لدى الأطفال والبالغين في عيادة الدكتور الزنوني بالقنيطرة. احجزوا موعدكم.",
    ),
    title: t(
      "Eczéma et dermatite atopique",
      "الإكزيما والتهاب الجلد التأتبي",
    ),
    breadcrumbLabel: t("Eczéma", "الإكزيما"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Sécheresse intense, plaques rouges ou démangeaisons récurrentes : bénéficiez d’une évaluation dermatologique complète et d’un plan de soin apaisant à Kénitra.",
      "جفاف شديد، احمرار أو حكة متكررة: استفيدوا من تقييم طبي شامل وخطة علاجية لتهدئة البشرة وتقوية حاجزها الواقي في القنيطرة.",
    ),
    heroImage: "/images/affection-eczema-3d.webp",
    heroImageAlt: t(
      "Illustration médicale de la barrière cutanée sèche et inflammatoire dans l’eczéma",
      "رسم طبي يوضح جفاف الحاجز الجلدي والتهابه في حالات الإكزيما",
    ),
    secondaryImage: "/images/journal-acne-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant les soins émollients doux pour apaiser la peau atopique",
      "صورة توضيحية لمستحضرات الترطيب اللطيفة المخصصة للبشرة التأتبية",
    ),
    reassurancePoints: [
      t("Nourrissons, enfants & adultes", "للرضع والأطفال والبالغين"),
      t("Soins de barrière cutanée", "ترميم الحاجز الواقي للبشرة"),
      t("Contrôle des poussées", "السيطرة على النوبات والتهيج"),
    ],
    understand: {
      eyebrow: t("Mécanisme cutané", "فهم الحالة"),
      title: t("Comprendre l’eczéma et ses différentes formes", "فهم الإكزيما وأشكالها السريرية"),
      definition: t(
        "L’eczéma correspond à une inflammation non contagieuse de la peau associée à une altération de la barrière cutanée, rendant l’épiderme plus perméable aux allergènes et aux irritants. La dermatite atopique évolue souvent par poussées entrecoupées de périodes d’accalmie, tandis que l’eczéma de contact survient après exposition à une substance sensibilisante (métaux, parfums, conservateurs, produits professionnels).",
        "الإكزيما التهاب جلدي غير معدٍ يرتبط بضعف الحاجز الواقي للبشرة، مما يجعلها أكثر حساسية للعوامل المهيّجة ومسببات الحساسية. يتطور التهاب الجلد التأتبي غالباً على شكل نوبات متقطعة، بينما تظهر إكزيما التماس بعد ملامسة مادة محسّسة مثل بعض المعادن أو العطور أو المنظفات.",
      ),
      keyPoints: [
        {
          title: t("Dermatite atopique", "التهاب الجلد التأتبي"),
          description: t(
            "Terrain atopique fréquent dès l’enfance, parfois associé à une rhinite allergique ou à un asthme, pouvant persister ou apparaître à l’âge adulte.",
            "يرتبط غالباً باستعداد وراثي تحسسي منذ الطفولة، وقد يستمر أو يظهر في سن البلوغ.",
          ),
        },
        {
          title: t("Eczéma de contact", "إكزيما التماس التحسسية أو التهيجية"),
          description: t(
            "Réaction localisée à la zone en contact avec un allergène ou un irritant (mains, paupières, poignets, cuir chevelu).",
            "تفاعل موضعي في المنطقة التي لامست المادة المسببة للتهيج أو الحساسية كاليدين أو الجفون.",
          ),
        },
        {
          title: t("Signes caractéristiques", "الأعراض المميزة"),
          description: t(
            "Xérose (peau très sèche), placards érythémateux, vésicules suintantes en phase aiguë ou épaississement cutané (lichénification) en phase chronique.",
            "جفاف ملموس، بقع حمراء مصحوبة بحكة شديدة، وقد يظهر تقشر أو سماكة في الجلد عند الاستمرار.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Motifs de consultation", "دواعي الاستشارة"),
      title: t("Quand consulter pour un eczéma à Kénitra ?", "متى تستشير طبيب الجلد بشأن الإكزيما في القنيطرة؟"),
      intro: t(
        "Un avis dermatologique permet de confirmer le diagnostic, d’écarter d’autres affections (psoriasis, mycose) et d’éviter le cercle vicieux démangeaisons-grattage :",
        "يساعد الفحص الطبي على تأكيد التشخيص وتمييز الإكزيما عن أمراض أخرى كالصدفية أو الفطريات، وتفادي مضاعفات الحكة المستمرة:",
      ),
      signs: [
        t(
          "Les démangeaisons perturbent le sommeil, la scolarité ou les activités professionnelles.",
          "تؤثر الحكة في جودة النوم أو التركيز اليومي لدى الطفل أو البالغ.",
        ),
        t(
          "Les plaques suintent, forment des croûtes jaunâtres ou deviennent douloureuses (signe possible de surinfection).",
          "ظهور إفرازات أو قشور صفراء أو ألم موضعي قد يشير إلى التهاب بكتيري ثانوي.",
        ),
        t(
          "Les poussées reviennent fréquemment malgré l’application régulière de crèmes hydratantes.",
          "تكرار النوبات بسرعة رغم المواظبة على استخدام المرطبات اليومية.",
        ),
        t(
          "Vous suspectez une allergie de contact liée à un cosmétique, un bijou ou votre activité professionnelle.",
          "الاشتباه في تحسس ناتج عن مستحضرات تجميل أو معادن أو مواد مهنية.",
        ),
        t(
          "Une atteinte étendue ou localisée sur des zones sensibles (visage, paupières, plis, mains) nécessite un protocole sécurisé.",
          "إصابة مناطق حساسة كالوجه أو الجفون أو اليدين مما يتطلب علاجاً دقيقاً ومضبوطاً.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Stratégie thérapeutique", "المقاربة العلاجية"),
      title: t("Quels traitements pour soulager et espacer les poussées ?", "ما هي خيارات علاج الإكزيما والسيطرة على النوبات؟"),
      intro: t(
        "La prise en charge repose sur deux piliers complémentaires : calmer rapidement l’inflammation pendant les poussées et restaurer la barrière cutanée au quotidien.",
        "ترتكز الخطة العلاجية على محورين أساسيين: تهدئة الالتهاب خلال النوبة بسرعة وأمان، وترميم الحاجز الجلدي يومياً لإطالة فترات الهدوء.",
      ),
      axes: [
        {
          title: t("Traitements anti-inflammatoires locaux", "العلاجات الموضعية المضادة للالتهاب"),
          description: t(
            "Dermocorticoïdes adaptés en puissance à l’âge et à la zone atteinte, ou inhibiteurs topiques de la calcineurine pour les zones fragiles comme le visage et les paupières.",
            "كريمات طبية موضعية تُختار درجتها بعناية حسب العمر والمنطقة المصابة، أو بدائل غير ستيرويدية للمناطق الحساسة كالوجه.",
          ),
        },
        {
          title: t("Émollients et restauration de barrière", "المرطبات الطبية وترميم البشرة"),
          description: t(
            "Application quotidienne de baumes émollients sans parfum pour restaurer le film hydrolipidique, réduire la sécheresse et diminuer la fréquence des rechutes.",
            "استعمال مرطبات طبية خالية من العطور يومياً لتعويض نقص الدهون السطحية وتقليل جفاف الجلد وتكرار النوبات.",
          ),
        },
        {
          title: t("Identification des facteurs déclenchants", "البحث عن المحفزات وتجنبها"),
          description: t(
            "Interrogatoire ciblé sur l’environnement, les lessives, cosmétiques et irritants ; en cas de suspicion d’eczéma de contact, le dermatologue oriente vers des tests adaptés.",
            "تقييم دقيق للمنتجات والبيئة المحيطة لتحديد المهيّجات أو مسببات التحسس التماسي وتفاديها.",
          ),
        },
        {
          title: t("Prise en charge des formes sévères ou surinfectées", "تدبير الحالات الشديدة أو المصحوبة بعدوى"),
          description: t(
            "Dans les formes étendues résistantes aux soins locaux bien conduits, des options systémiques ou de photothérapie peuvent être discutées selon l’évaluation clinique.",
            "في الحالات الواسعة أو المقاومة للعلاج الموضعي المنتظم، يناقش الطبيب خيارات علاجية متقدمة أو علاجاً ضوئياً مناسباً.",
          ),
        },
      ],
      medicalNote: t(
        "Les dermocorticoïdes sont sûrs et efficaces lorsqu’ils sont utilisés selon la posologie et la durée prescrites par le dermatologue ; évitez l’automédication prolongée sans suivi.",
        "تعد العلاجات الموضعية آمنة وفعالة عند الالتزام بالجرعة والمدة المحددة من طرف طبيب الجلد؛ ويجب تجنب استخدامها عشوائياً لفترات طويلة.",
      ),
    },
    precautions: {
      eyebrow: t("Prévention au quotidien", "الروتين اليومي"),
      title: t("Protéger la peau atopique jour après jour", "حماية البشرة المعرضة للإكزيما يومياً"),
      intro: t(
        "Des gestes simples pendant la toilette et l’habillement réduisent nettement les irritations mécaniques et chimiques :",
        "تساعد عادات بسيطة أثناء الاستحمام واختيار الملابس على تقليل التهيج والحفاظ على راحة البشرة:",
      ),
      items: [
        {
          title: t("Toilette tiède et syndet sans savon", "استحمام بماء فاتر وغسول خالٍ من الصابون"),
          description: t(
            "Privilégiez des douches courtes à l’eau tiède avec une huile lavante ou un pain surgras sans parfum, puis séchez par tamponnement doux sans frotter.",
            "يُفضل الاستحمام السريع بماء فاتر باستخدام منظف لطيف خالٍ من الصابون والعطور، ثم تجفيف الجلد بالتربيت دون فرك.",
          ),
        },
        {
          title: t("Hydrater dans les minutes suivant le bain", "الترطيب المباشر بعد التجفيف"),
          description: t(
            "Appliquez l’émollient sur une peau légèrement humide chaque jour, y compris en dehors des poussées, afin de sceller l’hydratation.",
            "ضعوا المرطب الطبي يومياً على بشرة رطبة قليلاً بعد الاستحمام، حتى في فترات هدوء الأعراض.",
          ),
        },
        {
          title: t("Vêtements doux et protection solaire adaptée", "ملابس قطنية وحماية شمسية لطيفة"),
          description: t(
            "Portez du coton ample plutôt que de la laine ou du synthétique irritant, et utilisez une protection solaire haute tolérance SPF 50+ sur les zones exposées.",
            "اختاروا ملابس قطنية مريحة وتجنبوا الأقمشة الخشنة، مع استعمال واقٍ شمسي طبي SPF 50+ مناسب للبشرة الحساسة.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur l’eczéma", "أسئلتكم حول الإكزيما"),
      items: [
        {
          question: t(
            "L’eczéma est-il contagieux ?",
            "هل الإكزيما معدية؟",
          ),
          answer: t(
            "Non, l’eczéma n’est absolument pas contagieux et ne se transmet ni par contact cutané ni par les objets. Seule une éventuelle surinfection bactérienne ou virale associée peut nécessiter des précautions d’hygiène.",
            "لا، الإكزيما ليست مرضاً معدياً ولا تنتقل عبر التلامس المباشر. فقط في حال وجود عدوى ثانوية مصاحبة قد يوصي الطبيب باحتياطات صحية مؤقتة.",
          ),
        },
        {
          question: t(
            "Les crèmes à la cortisone sont-elles dangereuses ?",
            "هل تشكل كريمات الكورتيزون الموضعية خطراً؟",
          ),
          answer: t(
            "Utilisés à la puissance adaptée à l’âge et à la zone, et sur la durée prescrite par le médecin, les dermocorticoïdes sont un traitement de référence sûr. C’est l’utilisation inappropriée et prolongée sans avis médical qu’il faut éviter.",
            "عند استخدامها بالتركيز المناسب للعمر والمنطقة ووفق المدة المحددة طبياً، فهي علاج مرجعي آمن وفعال؛ والخطر يكمن فقط في الاستعمال العشوائي المفرط دون متابعة.",
          ),
        },
        {
          question: t(
            "L’eczéma de l’enfant disparaît-il en grandissant ?",
            "هل تختفي إكزيما الأطفال مع التقدم في السن؟",
          ),
          answer: t(
            "Chez de nombreux enfants, la dermatite atopique s’atténue nettement avec l’âge, mais l’évolution reste variable. Une prise en charge précoce et une hydratation régulière limitent l’intensité des poussées.",
            "تتحسن حالات كثيرة من التهاب الجلد التأتبي تدريجياً مع نمو الطفل، غير أن التطور يختلف من طفل لآخر، وتساعد العناية المبكرة والترطيب المنتظم على تخفيف النوبات.",
          ),
        },
        {
          question: t(
            "Faut-il faire un régime alimentaire particulier en cas d’eczéma ?",
            "هل يستلزم علاج الإكزيما اتباع حمية غذائية خاصة؟",
          ),
          answer: t(
            "Un régime d’éviction alimentaire n’est pas systématique et ne doit jamais être entrepris sans avis médical, surtout chez l’enfant. Un bilan allergologique n’est discuté que si l’histoire clinique évoque une allergie associée.",
            "لا يُنصح بالمنع الغذائي العشوائي أبداً، خصوصاً لدى الأطفال، إلا إذا اشتبه الطبيب سريرياً في وجود حساسية غذائية مصاحبة تستدعي فحصاً متخصصاً.",
          ),
        },
        {
          question: t(
            "Comment distinguer un eczéma d’un psoriasis ?",
            "كيف نميز بين الإكزيما والصدفية؟",
          ),
          answer: t(
            "L’eczéma donne souvent des plaques moins bien limitées, très prurigineuses et parfois suintantes, tandis que le psoriasis forme des plaques plus épaisses, bien délimitées et couvertes de squames blanches. Seul l’examen clinique confirme le diagnostic.",
            "تميل الإكزيما إلى بقع أقل تحديداً ومصحوبة بحكة قوية، بينما تظهر الصدفية غالباً كلويحات واضحة الحدود مغطاة بقشور فضية؛ ويبقى الفحص لدى طبيب الجلد هو الفاصل.",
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
          "Société Française de Dermatologie (SFD) — Prise en charge de la dermatite atopique",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — تدبير التهاب الجلد التأتبي",
        ),
        t(
          "European Academy of Dermatology and Venereology (EADV) — Consensus guidelines for atopic eczema",
          "الأكاديمية الأوروبية للأمراض الجلدية (EADV) — الإرشادات الأوروبية لعلاج الإكزيما",
        ),
      ],
    },
    related: {
      eyebrow: t("Pathologies voisines", "حالات جلدية مشابهة"),
      title: t("Autres motifs en dermatologie médicale", "مواضيع أخرى في الأمراض الجلدية"),
      items: [
        {
          title: t("Psoriasis", "الصدفية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Comprendre les plaques squameuses chroniques et les options médicales de contrôle.",
            "فهم اللويحات القشرية المزمنة وخيارات السيطرة عليها طبياً.",
          ),
          path: "specialites/dermatologie-medicale/psoriasis",
        },
        {
          title: t("Rosacée et rougeurs", "الوردية واحمرار الوجه"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Évaluation des peaux réactives, rougeurs persistantes et bouffées vasomotrices.",
            "تقييم البشرة الحساسة والاحمرار المستمر وتهيج الوجه.",
          ),
          path: "specialites/dermatologie-medicale/rosacee",
        },
        {
          title: t("Traitement de l’acné", "علاج حب الشباب"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Protocoles dermatologiques adaptés aux peaux acnéiques et prévention des marques.",
            "بروتوكولات طبية مخصصة لعلاج حب الشباب والوقاية من الندبات.",
          ),
          path: "specialites/dermatologie-medicale/acne",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Consultation dermatologique", "استشارة جلدية"),
      title: t(
        "Soulager votre eczéma au Centre de Dermatologie Dr. Zanouni à Kénitra",
        "علاج الإكزيما في مركز الدكتور الزنوني للأمراض الجلدية بالقنيطرة",
      ),
      description: t(
        "Confirmez l’origine de vos plaques et repartez avec un protocole apaisant adapté à votre peau ou à celle de votre enfant.",
        "احصلوا على تشخيص دقيق وخطة عناية مريحة لتهدئة البشرة وتقليل النوبات لكم أو لأطفالكم.",
      ),
    },
  },
  {
    slug: "rosacee",
    pillarSlug: "dermatologie-medicale",
    kind: "condition",
    metaTitle: t(
      "Traitement de la rosacée à Kénitra | Dr. Zanouni",
      "علاج الوردية واحمرار الوجه في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Prise en charge médicale des rougeurs du visage, couperose et rosacée au Centre Dr. Zanouni à Kénitra. Évaluation clinique et conseils adaptés.",
      "تشخيص وعلاج الوردية واحمرار الوجه وتوسع الشعيرات الدموية في مركز الدكتور الزنوني بالقنيطرة. احجزوا موعدكم.",
    ),
    title: t(
      "Rosacée et rougeurs du visage",
      "الوردية واحمرار الوجه",
    ),
    breadcrumbLabel: t("Rosacée", "الوردية"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Bouffées de chaleur, rougeurs persistantes des joues ou petits vaisseaux visibles : identifiez la forme de votre rosacée et apaisez votre peau au cabinet à Kénitra.",
      "هبات ساخنة أو احمرار مستمر في الخدين أو شعيرات دموية ظاهرة: حدّدوا نوع الوردية واحصلوا على رعاية طبية مخصصة لبشرتكم في القنيطرة.",
    ),
    heroImage: "/images/affection-inflammation-3d.webp",
    heroImageAlt: t(
      "Illustration médicale de la réactivité vasculaire et inflammatoire cutanée dans la rosacée",
      "رسم طبي توضيحي لتمدد الأوعية الدقيقة والالتهاب السطحي في مرض الوردية",
    ),
    secondaryImage: "/images/conseil-soleil.webp",
    secondaryImageAlt: t(
      "Illustration sur la protection solaire quotidienne indispensable en cas de rosacée",
      "صورة توضيحية لأهمية الحماية اليومية من الشمس للبشرة المصابة بالوردية",
    ),
    reassurancePoints: [
      t("Diagnostic différentiel précis", "تشخيص تفريقي دقيق"),
      t("Soins topiques & vasculaires", "علاجات موضعية وعناية وعائية"),
      t("Photoprotection adaptée au Maroc", "حماية شمسية ملائمة للمناخ المغربي"),
    ],
    understand: {
      eyebrow: t("Comprendre la rosacée", "فهم المرض"),
      title: t("Qu’est-ce que la rosacée et comment évolue-t-elle ?", "ما هي الوردية وكيف تتطور؟"),
      definition: t(
        "La rosacée est une affection inflammatoire et vasculaire chronique qui touche principalement le centre du visage (joues, nez, front, menton). Souvent confondue avec une simple peau sensible, une allergie ou de l’acné, elle associe une hyper-réactivité des vaisseaux sanguins cutanés à des phénomènes inflammatoires locaux.",
        "الوردية حالة جلدية مزمنة تصيب منتصف الوجه (الخدين والأنف والجبهة والذقن) نتيجة فرط تفاعل الأوعية الدموية الدقيقة والتهاب سطحي. وكثيراً ما يُخلط بينها وبين حب الشباب أو الحساسية العابرة.",
      ),
      keyPoints: [
        {
          title: t("Forme vasculaire (couperose)", "الشكل الوعائي (الكوبيروز)"),
          description: t(
            "Bouffées vasomotrices (flushes), rougeurs diffuses (érythrose) et fines télangiectasies visibles sur les joues et les ailes du nez.",
            "احمرار متكرر أو دائم في الوجه مع ظهور شعيرات دموية رفيعة خاصة على الخدين وجانبي الأنف.",
          ),
        },
        {
          title: t("Forme papulo-pustuleuse", "الشكل الحطاطي البثري"),
          description: t(
            "Apparition de petits boutons rouges ou pustules sur un fond d’érythème, sans points noirs contrairement à l’acné.",
            "ظهور بثور حمراء صغيرة على خلفية محمرة، وتختلف عن حب الشباب بغياب الرؤوس السوداء.",
          ),
        },
        {
          title: t("Atteinte oculaire associée", "إصابة العين المصاحبة"),
          description: t(
            "Sensation de sable dans les yeux, sécheresse ou rougeur des paupières nécessitant parfois un avis conjoint ophtalmologique.",
            "قد ترافقها أعراض عينية كالحرقة أو الجفاف أو احمرار الجفون مما يستدعي الانتباه الطبي.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Signes évocateurs", "متى نراجع الطبيب"),
      title: t("Quand consulter pour une rosacée à Kénitra ?", "متى تستشير طبيب الجلد بشأن الوردية في القنيطرة؟"),
      intro: t(
        "La rosacée évolue par poussées que les facteurs climatiques et solaires peuvent accentuer. Il est utile de consulter lorsque :",
        "تتأثر الوردية بالحرارة والشمس، ويُفضل استشارة طبيب الجلد عند ملاحظة العلامات التالية:",
      ),
      signs: [
        t(
          "Vos joues ou votre nez restent durablement rouges après des épisodes de chaleur, d’effort ou d’émotion.",
          "استمرار احمرار الخدين أو الأنف بعد التعرض للحرارة أو المجهود أو الانفعال.",
        ),
        t(
          "Votre peau brûle, tiraille ou ne tolère plus la majorité des crèmes cosmétiques habituelles.",
          "شعور مستمر بالوخز أو السخونة وعدم تحمل معظم مستحضرات التجميل المعتادة.",
        ),
        t(
          "Des boutons inflammatoires apparaissent sur les rougeurs sans présence de comédons.",
          "ظهور بثور ملتهبة فوق مناطق الاحمرار دون وجود رؤوس سوداء.",
        ),
        t(
          "Des vaisseaux dilatés deviennent visibles et s’accentuent avec l’exposition solaire.",
          "تزايد وضوح الشعيرات الدموية المتوسعة مع التعرض لأشعة الشمس.",
        ),
        t(
          "Vous ressentez une gêne oculaire (yeux secs, irrités ou paupières gonflées) associée aux rougeurs.",
          "ظهور جفاف أو تهيج في العينين بالتزامن مع احمرار الوجه.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Prise en charge médicale", "الخيارات العلاجية"),
      title: t("Traitements de la rosacée et des rougeurs au cabinet", "علاجات الوردية واحمرار الوجه في العيادة"),
      intro: t(
        "Le traitement vise à calmer l’inflammation, réduire les rougeurs visibles et diminuer la réactivité cutanée sur la durée.",
        "يهدف التدبير الطبي إلى تهدئة الالتهاب، وتقليل الاحمرار، والحد من نوبات التهيج على المدى الطويل.",
      ),
      axes: [
        {
          title: t("Traitements topiques ciblés", "العلاجات الموضعية الموجهة"),
          description: t(
            "Crèmes ou gels sur prescription (métronidazole, acide azélaïque, ivermectine ou brimonidine selon le type prédominant) adaptés à la sensibilité du visage.",
            "كريمات وجل طبي موصوف بحسب الشكل السريري لتهدئة البثور الالتهابية وتقليل الاحمرار العابر.",
          ),
        },
        {
          title: t("Traitements oraux dans les formes inflammatoires", "العلاجات الفموية للحالات الالتهابية"),
          description: t(
            "Cures ciblées (comme certaines cyclines à visée anti-inflammatoire) prescrites temporairement en cas de poussées papulo-pustuleuses marquées.",
            "أقراص مضادة للالتهاب تُوصف لفترات محددة في الحالات التي يغلب عليها ظهور البثور أو الأعراض العينية.",
          ),
        },
        {
          title: t("Approche vasculaire et dermo-cosmétique", "العناية الوعائية والطبية التلطيفية"),
          description: t(
            "Selon l’examen et les équipements disponibles, des séances à visée vasculaire peuvent être discutées pour les vaisseaux dilatés, en parallèle d’une routine minimaliste.",
            "بعد الفحص السريري، يمكن مناقشة خيارات علاجية مناسبة للشعيرات الدموية الظاهرة مع اعتماد روتين تلطيفي مبسط.",
          ),
        },
        {
          title: t("Distinction avec l’acné et l’eczéma", "التمييز الدقيق عن حب الشباب والإكزيما"),
          description: t(
            "Éviter absolument les crèmes anti-acné irritantes ou les dermocorticoïdes inadaptés sur le visage, qui aggravent la rosacée (rosacée cortico-induite).",
            "تفادي الكريمات المقشرة القاسية أو مراهم الكورتيزون غير الموصوفة للوجه لأنها تزيد تفاقم الوردية.",
          ),
          relatedPath: "specialites/dermatologie-medicale/acne",
          relatedLabel: t("Comparer avec l’acné", "مقارنة مع حب الشباب"),
        },
      ],
      medicalNote: t(
        "L’application de crèmes à base de corticoïdes sur le visage sans prescription médicale est une cause fréquente d’aggravation sévère de la rosacée.",
        "يؤدي استخدام كريمات الكورتيزون على الوجه دون وصفة طبية إلى تفاقم الوردية بشكل ملحوظ وزيادة الشعيرات الدموية.",
      ),
    },
    precautions: {
      eyebrow: t("Hygiène de vie & soleil", "الوقاية اليومية"),
      title: t("Limiter les facteurs déclenchants au quotidien", "تجنب المحفزات وحماية البشرة من الشمس"),
      intro: t(
        "Sous le climat ensoleillé du Maroc, la photoprotection et la maîtrise des écarts thermiques sont essentielles :",
        "في مناخ المغرب المشمس، تمثل الحماية الصارمة من الشمس وتفادي الحرارة المفرطة ركيزة أساسية للعلاج:",
      ),
      items: [
        {
          title: t("Photoprotection SPF 50+ quotidienne", "واقي شمس SPF 50+ يومياً"),
          description: t(
            "Appliquez chaque matin un écran solaire large spectre SPF 50+ formulé pour les peaux réactives (souvent à filtres minéraux ou tolérance testée).",
            "ضعوا يومياً واقياً شمسياً واسع الطيف SPF 50+ مخصصاً للبشرة الحساسة والمتفاعلة لتفادي تهيج الأوعية الدموية.",
          ),
        },
        {
          title: t("Éviter les chocs thermiques et irritants", "الابتعاد عن الحرارة المفاجئة والمهيّجات"),
          description: t(
            "Limitez les bains très chauds, le hammam prolongé, les épices fortes, l’alcool et les gommages ou brosses nettoyantes mécaniques.",
            "قللوا التعرض للحرارة المرتفعة كالحمام الساخن لفترات طويلة، وتجنبوا الأطعمة الحارة جداً والمقشرات الكاشطة.",
          ),
        },
        {
          title: t("Routine douce sans alcool ni parfum", "روتين بسيط خالٍ من الكحول والعطور"),
          description: t(
            "Nettoyez à l’eau tiède avec un lait ou gel doux sans rinçage agressif et évitez de multiplier les sérums actifs sans avis médical.",
            "استخدموا منظفاً لطيفاً خالياً من العطور والكحول، وتجنبوا تكديس المستحضرات النشطة دون استشارة طبية.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur la rosacée", "أسئلتكم حول الوردية"),
      items: [
        {
          question: t(
            "La rosacée peut-elle guérir définitivement ?",
            "هل تُشفى الوردية نهائياً؟",
          ),
          answer: t(
            "La rosacée est une affection chronique qui nécessite une prise en charge dans la durée. Les traitements permettent toutefois de contrôler efficacement les poussées, d’espacer les rougeurs et d’améliorer nettement le confort cutané.",
            "الوردية حالة مزمنة تحتاج إلى متابعة مستمرة، غير أن العلاجات الطبية والوقاية اليومية تتيح السيطرة الجيدة على النوبات وتقليل الاحمرار بشكل ملموس.",
          ),
        },
        {
          question: t(
            "Pourquoi le soleil aggrave-t-il la rosacée au Maroc ?",
            "لماذا تزيد الشمس من حدة الوردية؟",
          ),
          answer: t(
            "Les rayons UV et la chaleur infrarouge dilatent les capillaires superficiels et entretiennent l’inflammation dermique. Une protection SPF 50+ quotidienne et le port d’un chapeau limitent nettement ces poussées.",
            "تؤدي الأشعة فوق البنفسجية والحرارة إلى تمدد الشعيرات السطحية وتنشيط الالتهاب؛ لذلك يُنصح بالواقي الشمسي SPF 50+ وتجنب الشمس المباشرة.",
          ),
        },
        {
          question: t(
            "Quelle est la différence entre rosacée et acné adulte ?",
            "ما الفرق بين الوردية وحب الشباب لدى البالغين؟",
          ),
          answer: t(
            "Contrairement à l’acné, la rosacée ne s’accompagne pas de points noirs ni de microkystes, s’associe à des bouffées de chaleur et tolère très mal les traitements anti-acnéiques décapants.",
            "تغيب في الوردية الرؤوس السوداء والأكياس الدهنية، وتتميز باحمرار متكرر وإحساس بالسخونة، كما لا تتحمل العلاجات المقشرة المخصصة لحب الشباب.",
          ),
        },
        {
          question: t(
            "Peut-on faire un peeling sur une peau atteinte de rosacée ?",
            "هل يمكن إجراء التقشير الكيميائي للبشرة المصابة بالوردية؟",
          ),
          answer: t(
            "Les peelings agressifs sont déconseillés sur une rosacée inflammatoire active. Seul un dermatologue peut évaluer si un soin très doux est envisageable une fois la peau parfaitement stabilisée.",
            "لا يُنصح بالتقشير القوي أثناء نشاط الوردية أو احمرارها، ويحدد الطبيب وحده مدى ملاءمة أي عناية لطيفة بعد استقرار البشرة تماماً.",
          ),
        },
        {
          question: t(
            "Le maquillage est-il autorisé en cas de rosacée ?",
            "هل يُسمح باستخدام مستحضرات التجميل مع الوردية؟",
          ),
          answer: t(
            "Oui, à condition de choisir des formules non comédogènes, sans parfum, adaptées aux peaux intolérantes, et de les démaquiller délicatement sans frotter.",
            "نعم، شريطة اختيار مستحضرات طبية لطيفة خالية من العطور ومخصصة للبشرة الحساسة، مع إزالتها بلطف دون فرك.",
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
          "Société Française de Dermatologie (SFD) — Informations et prise en charge de la rosacée",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — توصيات تشخيص وعلاج الوردية",
        ),
        t(
          "American Academy of Dermatology (AAD) — Rosacea: Diagnosis and treatment",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — تشخيص وعلاج الوردية",
        ),
      ],
    },
    related: {
      eyebrow: t("Orientation clinique", "روابط طبية ذات صلة"),
      title: t("Autres sujets dermatologiques associés", "مواضيع جلدية مرتبطة"),
      items: [
        {
          title: t("Traitement de l’acné", "علاج حب الشباب"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Distinguer acné inflammatoire et rosacée pour choisir le traitement adapté.",
            "التمييز بين حب الشباب الالتهابي والوردية لاختيار العلاج الصحيح.",
          ),
          path: "specialites/dermatologie-medicale/acne",
        },
        {
          title: t("Eczéma et peau sensible", "الإكزيما والبشرة الحساسة"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Restaurer la barrière cutanée en cas de rougeurs, sécheresse et démangeaisons.",
            "ترميم الحاجز الجلدي عند وجود جفاف أو احمرار أو حكة.",
          ),
          path: "specialites/dermatologie-medicale/eczema-dermatite-atopique",
        },
        {
          title: t("Peelings chimiques médicaux", "التقشير الكيميائي الطبي"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Indications, précautions solaires et contre-indications des peelings encadrés.",
            "دواعي التقشير الطبي واحتياطات الشمس وموانع الاستعمال.",
          ),
          path: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Consultation visage", "استشارة طبية للوجه"),
      title: t(
        "Apaiser votre rosacée au Centre de Dermatologie Dr. Zanouni à Kénitra",
        "تهدئة الوردية وعلاجها في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Obtenez un diagnostic précis de vos rougeurs et un protocole adapté aux peaux sensibles et à notre climat ensoleillé.",
        "احصلوا على تقييم دقيق للاحمرار وخطة علاجية تلائم حساسية بشرتكم.",
      ),
    },
  },
  {
    slug: "psoriasis",
    pillarSlug: "dermatologie-medicale",
    kind: "condition",
    metaTitle: t(
      "Traitement du psoriasis à Kénitra | Dr. Zanouni",
      "علاج الصدفية في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Prise en charge médicale du psoriasis en plaques, du cuir chevelu ou des ongles au Centre Dr. Zanouni à Kénitra. Suivi dermatologique personnalisé.",
      "تشخيص وعلاج الصدفية الجلدية وصدفية فروة الرأس والأظافر في مركز الدكتور الزنوني بالقنيطرة. استشارة متخصصة.",
    ),
    title: t(
      "Prise en charge du psoriasis",
      "تشخيص وعلاج الصدفية",
    ),
    breadcrumbLabel: t("Psoriasis", "الصدفية"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Plaques rouges couvertes de squames blanches sur les coudes, genoux ou le cuir chevelu : bénéficiez d’un suivi dermatologique structuré à Kénitra pour contrôler durablement les poussées.",
      "لويحات حمراء مغطاة بقشور فضية في المرفقين أو الركبتين أو فروة الرأس: استفيدوا من متابعة طبية منتظمة للسيطرة على الصدفية في القنيطرة.",
    ),
    heroImage: "/images/affection-inflammation-3d.webp",
    heroImageAlt: t(
      "Illustration médicale du renouvellement épidermique accéléré dans le psoriasis en plaques",
      "رسم طبي يوضح تسارع تجدد خلايا البشرة وتكون القشور في مرض الصدفية",
    ),
    secondaryImage: "/images/journal-cheveux-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant les soins apaisants du cuir chevelu et de la peau squameuse",
      "صورة توضيحية لمستحضرات العناية اللطيفة بفروة الرأس والجلد الجاف",
    ),
    reassurancePoints: [
      t("Peau, cuir chevelu & ongles", "الجلد وفروة الرأس والأظافر"),
      t("Bilan articulaire si besoin", "الانتباه لأي أعراض مفصلية"),
      t("Suivi médical au long cours", "متابعة طبية منتظمة"),
    ],
    understand: {
      eyebrow: t("Maladie inflammatoire", "فهم المرض"),
      title: t("Comprendre le psoriasis et ses localisations", "فهم الصدفية وأماكن ظهورها"),
      definition: t(
        "Le psoriasis est une maladie inflammatoire chronique à médiation immunitaire, non contagieuse, caractérisée par un renouvellement accéléré des cellules de l’épiderme. Au lieu de se renouveler en trois à quatre semaines, les kératinocytes se renouvellent en quelques jours, formant des plaques épaisses bien délimitées recouvertes de squames argentées.",
        "الصدفية مرض التهابي مناعي مزمن غير معدٍ، يتسم بتسارع غير طبيعي في تجدد خلايا الطبقة السطحية للجلد، مما يؤدي إلى تراكمها على شكل لويحات حمراء محددة الحواف ومغطاة بقشور بيضاء أو فضية.",
      ),
      keyPoints: [
        {
          title: t("Psoriasis en plaques", "الصدفية اللويحية"),
          description: t(
            "Forme la plus fréquente, touchant symétriquement les zones de frottement : coudes, genoux, région lombaire et jambes.",
            "الشكل الأكثر شيوعاً، ويظهر غالباً على المرفقين والركبتين وأسفل الظهر.",
          ),
        },
        {
          title: t("Cuir chevelu et ongles", "صدفية فروة الرأس والأظافر"),
          description: t(
            "Squames épaisses à la lisière du cuir chevelu (sans entraîner par elles-mêmes d’alopécie définitive) et ponctuations ou décollement unguéal.",
            "قشور سميكة في فروة الرأس قد تترافق مع تغيرات في شكل الأظافر أو تنقرها.",
          ),
        },
        {
          title: t("Facteurs déclenchants", "العوامل المحفزة للنوبات"),
          description: t(
            "Stress psychologique, infections ORL, traumatismes cutanés (phénomène de Koebner) ou certains médicaments.",
            "التوتر النفسي، بعض الالتهابات الحلقية، جروح الجلد السطحية، أو بعض الأدوية.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Signes cliniques", "دواعي الاستشارة"),
      title: t("Quand consulter pour un psoriasis à Kénitra ?", "متى تستشير طبيب الجلد بشأن الصدفية في القنيطرة؟"),
      intro: t(
        "Un diagnostic précis et un ajustement thérapeutique régulier améliorent considérablement la qualité de vie. Consultez notamment si :",
        "يساعد التشخيص الدقيق وتعديل العلاج دورياً على تحسين جودة الحياة بشكل كبير. يُنصح بالمراجعة الطبية عند:",
      ),
      signs: [
        t(
          "Des plaques rouges squameuses persistent sur le corps, le cuir chevelu ou les plis (psoriasis inversé).",
          "استمرار لويحات حمراء وقشرية على الجسم أو فروة الرأس أو في ثنايا الجلد.",
        ),
        t(
          "Vos ongles présentent de petits trous en « dé à coudre », s’épaississent ou se décollent.",
          "تغير مظهر الأظافر بظهور تنقر سطحي أو سماكة أو انفصال جزئي عن فراش الظفر.",
        ),
        t(
          "Les lésions s’étendent, démangent fortement ou résistent aux shampoings et crèmes habituels.",
          "توسع مساحة اللويحات أو اشتداد الحكة وعدم الاستجابة للمستحضرات المعتادة.",
        ),
        t(
          "Vous ressentez des douleurs ou raideurs articulaires matinales (doigts, poignets, dos) pouvant évoquer un rhumatisme psoriasique.",
          "الشعور بآلام أو تيبس صباحي في المفاصل أو العمود الفقري مما يستوجب تقييم احتمال التهاب المفاصل الصدفي.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Options thérapeutiques", "الخيارات العلاجية"),
      title: t("Comment traiter le psoriasis au cabinet ?", "كيف يتم علاج الصدفية؟"),
      intro: t(
        "Le choix thérapeutique dépend de l’étendue des plaques, de leur retentissement quotidien et de l’état articulaire.",
        "تُختار الخطة العلاجية وفق اتساع الإصابة وموضعها وتأثيرها اليومي ومدى وجود أعراض مفصلية.",
      ),
      axes: [
        {
          title: t("Traitements locaux de première intention", "العلاجات الموضعية"),
          description: t(
            "Association de dermocorticoïdes et d’analogues de la vitamine D3, ou kératolytiques doux (acide salicylique, urée) pour décoller les squames épaisses.",
            "مراهم طبية تجمع بين الكورتيكوستيرويدات الموضعية ومشتقات فيتامين د3، مع مرطبات ومزيلات للقشور عند الحاجة.",
          ),
        },
        {
          title: t("Photothérapie ciblée", "العلاج الضوئي الموجه"),
          description: t(
            "Pour les plaques localisées rebelles, une photothérapie ciblée par laser excimère peut être discutée selon l’indication médicale et la disponibilité au cabinet.",
            "في اللويحات الموضعية المقاومة، يمكن مناقشة العلاج الضوئي الموجه بالليزر بعد تقييم الحالة ومدى توفر الجهاز.",
          ),
          relatedPath: "specialites/dermatologie-medicale/therapie-laser-xtrac",
          relatedLabel: t("En savoir plus sur la thérapie laser XTRAC®", "تعرفوا على العلاج بالليزر XTRAC®"),
        },
        {
          title: t("Traitements systémiques & biothérapies", "العلاجات الجهازية والبيولوجية"),
          description: t(
            "Dans les formes modérées à sévères ou avec atteinte articulaire, le dermatologue évalue l’indication de traitements par voie orale ou injectable encadrés par un bilan préalable.",
            "في الحالات المتوسطة إلى الشديدة أو المصحوبة بإصابة مفصلية، يقيّم الطبيب الحاجة إلى علاجات فموية أو حقن موجهة بعد فحوصات مخبرية لازمة.",
          ),
        },
        {
          title: t("Soins du cuir chevelu", "عناية مخصصة لفروة الرأس"),
          description: t(
            "Shampoings traitants et lotions non grasses adaptés pour décoller les squames sans irriter le cuir chevelu ni fragiliser les cheveux.",
            "شامبوهات طبية ومحاليل غير دهنية تساعد على إزالة القشور دون تهيج الفروة.",
          ),
        },
      ],
      medicalNote: t(
        "Le psoriasis est une pathologie chronique qui peut connaître des rémissions prolongées avec un suivi adapté ; ne grattez pas les plaques à sec pour éviter d’entretenir l’inflammation.",
        "الصدفية حالة مزمنة يمكن تحقيق فترات هدوء طويلة فيها عبر المتابعة الطبية؛ وتجنبوا قشر اللويحات بالقوة لأن الاحتكاك يزيد الالتهاب.",
      ),
    },
    precautions: {
      eyebrow: t("Accompagnement quotidien", "العناية اليومية"),
      title: t("Préserver le confort cutané au quotidien", "نصائح يومية لتهدئة البشرة"),
      intro: t(
        "En complément du traitement médical, l’hygiène quotidienne limite les micro-traumatismes cutanés :",
        "إلى جانب العلاج الطبي، تساهم العادات اللطيفة في تقليل تهيج الجلد وتكرار النوبات:",
      ),
      items: [
        {
          title: t("Hydratation quotidienne des zones sèches", "ترطيب يومي للمناطق الجافة"),
          description: t(
            "Appliquez une crème émolliente riche à l’urée ou aux céramides pour assouplir la peau et réduire les tiraillements et fissures.",
            "استخدموا مرطباً غنياً لتليين البشرة وتقليل الشد والتشققات الجلدية.",
          ),
        },
        {
          title: t("Éviter le grattage et les frottements", "تجنب الحك والاحتكاك القوي"),
          description: t(
            "N’arrachez jamais les squames avec les ongles ou une éponge abrasive : tout traumatisme local favorise l’apparition de nouvelles plaques.",
            "لا تزيلوا القشور بالأظافر أو الليفة الخشنة لأن خدش الجلد يحفز ظهور لويحات جديدة.",
          ),
        },
        {
          title: t("Exposition solaire prudente et progressive", "التعرض المعتدل والآمن للشمس"),
          description: t(
            "Si le soleil améliore souvent le psoriasis, évitez tout coup de soleil (qui aggrave les lésions) et protégez les zones saines avec un SPF 50+.",
            "رغم أن الشمس قد تحسن بعض الحالات، يجب تفادي حروق الشمس تماماً لأنها تثير النوبات، مع حماية المناطق السليمة بواقي شمس SPF 50+.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le psoriasis", "أسئلتكم حول الصدفية"),
      items: [
        {
          question: t(
            "Le psoriasis est-il contagieux ou lié à un manque d’hygiène ?",
            "هل الصدفية معدية أو ناتجة عن قلة النظافة؟",
          ),
          answer: t(
            "Non, le psoriasis n’est ni contagieux ni lié à l’hygiène. C’est une maladie inflammatoire d’origine immunitaire sur un terrain génétique prédisposant.",
            "لا، الصدفية ليست معدية إطلاقاً ولا علاقة لها بالنظافة، بل هي اضطراب مناعي التهابي يرتبط باستعداد وراثي.",
          ),
        },
        {
          question: t(
            "Le psoriasis du cuir chevelu fait-il tomber les cheveux définitivement ?",
            "هل تسبب صدفية فروة الرأس تساقطاً دائماً للشعر؟",
          ),
          answer: t(
            "Non, le psoriasis n’abîme pas le follicule pileux de façon définitive. Une chute passagère peut toutefois survenir en cas d’inflammation intense ou de grattage répété, puis régresse avec le traitement.",
            "لا، لا تتلف الصدفية بصيلات الشعر بشكل دائم، وقد يحدث تساقط مؤقت نتيجة الحك أو الالتهاب الشديد ثم يتحسن الشعر بعد العلاج.",
          ),
        },
        {
          question: t(
            "Le stress déclenche-t-il des poussées de psoriasis ?",
            "هل يؤدي التوتر النفسي إلى نوبات الصدفية؟",
          ),
          answer: t(
            "Oui, le stress émotionnel ou physique est un facteur déclenchant ou aggravant fréquemment rapporté par les patients, bien qu’il ne soit pas la cause unique de la maladie.",
            "نعم، يُعد الضغط النفسي من العوامل المحفزة أو المفاقمة للنوبات لدى كثير من المرضى، وإن لم يكن هو السبب الوحيد.",
          ),
        },
        {
          question: t(
            "Pourquoi surveiller les articulations quand on a du psoriasis ?",
            "لماذا ينبغي الانتباه لآلام المفاصل عند المصابين بالصدفية؟",
          ),
          answer: t(
            "Une proportion de patients peut développer un rhumatisme psoriasique. Signaler toute douleur articulaire persistante permet un dépistage précoce et évite des lésions articulaires durables.",
            "قد يصاب بعض مرضى الصدفية بالتهاب المفاصل الصدفي؛ لذا يساعد الإبلاغ المبكر عن أي ألم أو تيبس مفصلي على حماية المفاصل.",
          ),
        },
        {
          question: t(
            "Peut-on guérir le psoriasis en une seule cure ?",
            "هل يمكن شفاء الصدفية نهائياً بعلاج واحد؟",
          ),
          answer: t(
            "Le psoriasis étant une affection chronique, il n’existe pas de traitement curatif définitif en une fois, mais les protocoles actuels permettent souvent d’obtenir un blanchiment très satisfaisant et durable des plaques.",
            "بما أن الصدفية مرض مزمن، لا يوجد علاج يزيل القابلية نهائياً من مرة واحدة، لكن العلاجات الحديثة تحقق صفاءً واضحاً للجلد وفترات هدوء طويلة.",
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
          "Société Française de Dermatologie (SFD) — Recommandations sur les traitements du psoriasis",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — توصيات علاج الصدفية",
        ),
        t(
          "American Academy of Dermatology (AAD) — Joint AAD-NPF guidelines for psoriasis care",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الدليل الإرشادي لرعاية مرضى الصدفية",
        ),
      ],
    },
    related: {
      eyebrow: t("Parcours médical", "روابط طبية"),
      title: t("Sujets et traitements associés", "حالات وعلاجات مرتبطة"),
      items: [
        {
          title: t("Thérapie laser XTRAC®", "العلاج بالليزر XTRAC®"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Photothérapie ciblée par laser excimère utilisée sur certaines plaques localisées.",
            "علاج ضوئي موجه بالليزر قد يُستخدم لبعض اللويحات الموضعية.",
          ),
          path: "specialites/dermatologie-medicale/therapie-laser-xtrac",
        },
        {
          title: t("Eczéma et dermatite atopique", "الإكزيما والتهاب الجلد التأتبي"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Diagnostic différentiel des plaques rouges sèches et démangeaisons chroniques.",
            "التمييز الطبي بين البقع الجافة المصحوبة بحكة والصدفية.",
          ),
          path: "specialites/dermatologie-medicale/eczema-dermatite-atopique",
        },
        {
          title: t("Chute de cheveux et cuir chevelu", "تساقط الشعر وفروة الرأس"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Évaluation des troubles du cuir chevelu, des squames et de la perte de densité.",
            "تقييم مشكلات فروة الرأس والقشور وتساقط الشعر.",
          ),
          path: "specialites/dermatologie-medicale/chute-cheveux-alopecie",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Suivi du psoriasis", "متابعة الصدفية"),
      title: t(
        "Faire le point sur votre psoriasis au Centre Dr. Zanouni à Kénitra",
        "تقييم وعلاج الصدفية في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Bénéficiez d’un examen attentif et d’un protocole médical adapté à la localisation et à l’évolution de vos plaques.",
        "احصلوا على فحص سريري دقيق وخطة علاجية تلائم شدة الصدفية وموضعها.",
      ),
    },
  },
  {
    slug: "vitiligo",
    pillarSlug: "dermatologie-medicale",
    kind: "condition",
    metaTitle: t(
      "Prise en charge du vitiligo à Kénitra | Dr. Zanouni",
      "علاج البهاق في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Évaluation médicale du vitiligo et options de prise en charge (soins locaux, photothérapie ciblée) au Centre Dr. Zanouni à Kénitra.",
      "تشخيص البهاق وخيارات التعامل الطبي معه (العلاجات الموضعية والعلاج الضوئي) في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Prise en charge du vitiligo",
      "تشخيص وعلاج البهاق",
    ),
    breadcrumbLabel: t("Vitiligo", "البهاق"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Apparition de taches dépigmentées blanches sur la peau : obtenez un diagnostic dermatologique rigoureux et un accompagnement médical adapté à votre phototype à Kénitra.",
      "ظهور بقع بيضاء خالية من الصبغة على الجلد: احصلوا على تشخيص طبي دقيق وخطة رعاية ملائمة للون بشرتكم في القنيطرة.",
    ),
    heroImage: "/images/affection-pigmentation-3d.webp",
    heroImageAlt: t(
      "Illustration médicale des mélanocytes et de la dépigmentation cutanée dans le vitiligo",
      "رسم طبي توضيحي لخلايا الميلانين وفقدان الصبغة في حالات البهاق",
    ),
    secondaryImage: "/images/journal-pigmentation-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant la protection solaire et les soins protecteurs de la peau dépigmentée",
      "صورة توضيحية للعناية الواقية من الشمس للبشرة المصابة باضطرابات التصبغ",
    ),
    reassurancePoints: [
      t("Examen à la lampe de Wood", "فحص دقيق بضوء وود"),
      t("Bilan auto-immun si indiqué", "تقييم طبي متكامل عند اللزوم"),
      t("Accompagnement adapté aux peaux mates", "رعاية مخصصة للبشرة السمراء والفاتحة"),
    ],
    understand: {
      eyebrow: t("Troubles pigmentaires", "فهم الحالة"),
      title: t("Comprendre le vitiligo et ses mécanismes", "فهم البهاق وأسبابه"),
      definition: t(
        "Le vitiligo est une affection auto-immune chronique et non contagieuse caractérisée par une disparition progressive des mélanocytes — les cellules responsables de la production de mélanine. Il se traduit par des macules achromiques bien délimitées, particulièrement contrastées sur les phototypes mats (III à V).",
        "البهاق حالة مناعية مزمنة غير معدية تؤدي إلى فقدان تدريجي للخلايا الصبغية (الميلانين)، مما يظهر على شكل بقع بيضاء واضحة الحدود تبرز بشكل أكبر على البشرة القمحية والسمراء.",
      ),
      keyPoints: [
        {
          title: t("Vitiligo non segmentaire", "البهاق غير القطعي (المنتشر)"),
          description: t(
            "Forme la plus courante, souvent symétrique, touchant fréquemment le contour des yeux et de la bouche, les mains, les poignets ou les zones de frottement.",
            "الشكل الأكثر شيوعاً، يظهر غالباً بشكل متناظر حول العينين والفم وعلى اليدين ومناطق الاحتكاك.",
          ),
        },
        {
          title: t("Vitiligo segmentaire", "البهاق القطعي"),
          description: t(
            "Atteinte unilatérale suivant un territoire limité, qui a tendance à se stabiliser plus rapidement après sa phase initiale.",
            "يقتصر على جانب واحد من الجسم في منطقة محددة، ويميل إلى الاستقرار بعد فترة من ظهوره.",
          ),
        },
        {
          title: t("Évolution imprévisible", "تطور متغير"),
          description: t(
            "Les plaques peuvent rester stables des années ou progresser par poussées, parfois favorisées par un traumatisme cutané ou un stress important.",
            "قد تبقى البقع مستقرة لفترات طويلة أو تتغير تدريجياً، وقد تحفزها الجروح السطحية أو التوتر الشديد.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Évaluation précoce", "متى تستشير الطبيب"),
      title: t("Quand consulter pour un vitiligo à Kénitra ?", "متى تستشير طبيب الجلد بشأن البهاق في القنيطرة؟"),
      intro: t(
        "Toutes les taches blanches ne sont pas un vitiligo (pityriasis versicolor, eczématides achromiantes, nævus dépigmenté). Une consultation est recommandée lorsque :",
        "ليست كل بقعة فاتحة بهاقاً (فقد تكون نخالية مبرقشة أو جفافاً سطحياً). يُنصح بالفحص الطبي عند:",
      ),
      signs: [
        t(
          "Une ou plusieurs taches parfaitement blanches et bien délimitées apparaissent sur le visage, les mains ou le corps.",
          "ظهور بقعة أو بقع بيضاء واضحة الحدود على الوجه أو اليدين أو الجسم.",
        ),
        t(
          "Les taches s’étendent ou apparaissent sur des zones de cicatrice ou de frottement répété.",
          "اتساع البقع أو ظهورها في أماكن الخدوش أو الاحتكاك المتكرر.",
        ),
        t(
          "Des poils ou cheveux deviennent blancs dans la zone concernée (poliose).",
          "تحول لون الشعر داخل البقعة الجلدية إلى اللون الأبيض.",
        ),
        t(
          "Vous avez des antécédents personnels ou familiaux de troubles thyroïdiens ou auto-immuns.",
          "وجود سوابق شخصية أو عائلية لأمراض الغدة الدرقية أو المناعة الذاتية.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Approche dermatologique", "الخيارات الطبية"),
      title: t("Quelles options médicales pour le vitiligo ?", "ما هي الخيارات المتاحة لعلاج البهاق؟"),
      intro: t(
        "La prise en charge vise à freiner l’évolution active de la dépigmentation et à stimuler, lorsque c’est possible, la repigmentation depuis les follicules pileux.",
        "تهدف الرعاية الطبية إلى إيقاف نشاط المرض عندما يكون في مرحلة تمدد، وتحفيز عودة الصبغة من بصيلات الشعر حيثما أمكن.",
      ),
      axes: [
        {
          title: t("Traitements locaux anti-inflammatoires", "العلاجات الموضعية"),
          description: t(
            "Inhibiteurs topiques de la calcineurine (notamment sur le visage et le cou) ou dermocorticoïdes encadrés pour calmer l’attaque immunitaire locale.",
            "كريمات موضعية غير ستيرويدية للوجه والرقبة أو كريمات طبية مضبوطة لتهدئة النشاط المناعي الموضعي.",
          ),
        },
        {
          title: t("Photothérapie ciblée", "العلاج الضوئي الموجه"),
          description: t(
            "L’exposition contrôlée à une lumière UVB ciblée (comme le laser excimère) peut être envisagée sur des plaques localisées pour stimuler les mélanocytes, selon disponibilité.",
            "يمكن اللجوء إلى العلاج الضوئي الموجه بالأشعة فوق البنفسجية (مثل الليزر الموجه) لتحفيز الخلايا الصبغية في البقع المحدودة عند توفره.",
          ),
          relatedPath: "specialites/dermatologie-medicale/therapie-laser-xtrac",
          relatedLabel: t("Découvrir la thérapie laser XTRAC®", "تعرفوا على العلاج بالليزر XTRAC®"),
        },
        {
          title: t("Bilan associé et suivi", "الفحوصات المصاحبة والمتابعة"),
          description: t(
            "Selon le contexte clinique, le médecin peut proposer un bilan sanguin ciblé (notamment thyroïdien) pour assurer une prise en charge globale.",
            "بحسب التقييم السريري، قد يطلب الطبيب تحاليل بسيطة مثل فحص الغدة الدرقية للاطمئنان الشامل.",
          ),
        },
        {
          title: t("Camouflage médical et photoprotection", "التجميل الطبي المصحح والوقاية"),
          description: t(
            "Conseils sur les correcteurs dermatologiques résistants à l’eau et à la transpiration pour harmoniser le teint au quotidien en toute tolérance.",
            "إرشادات حول مستحضرات التمويه الطبي المقاومة للماء والتعرق لتوحيد مظهر البشرة بأمان.",
          ),
        },
      ],
      medicalNote: t(
        "La réponse aux traitements du vitiligo est lente (plusieurs mois) et varie selon la localisation : le visage répond généralement mieux que les extrémités des doigts ou des orteils.",
        "تحتاج استجابة البهاق للعلاج إلى عدة أشهر وتختلف حسب المنطقة؛ فالوجه يستجيب عادة أفضل من أطراف الأصابع.",
      ),
    },
    precautions: {
      eyebrow: t("Protection solaire", "الوقاية اليومية"),
      title: t("Protéger les zones dépigmentées au Maroc", "حماية البقع الفاتحة من الشمس والاحتكاك"),
      intro: t(
        "Dépourvue de mélanine, la peau atteinte de vitiligo ne dispose plus de son bouclier naturel contre les ultraviolets :",
        "بسبب غياب الميلانين، تصبح البقع البيضاء شديدة الحساسية لأشعة الشمس وتحتاج إلى حماية خاصة:",
      ),
      items: [
        {
          title: t("Écran solaire SPF 50+ indispensable", "واقي شمس SPF 50+ بانتظام"),
          description: t(
            "Protégez systématiquement les plaques exposées avec un SPF 50+ renouvelé toutes les deux heures afin d’éviter les coups de soleil et de limiter le contraste avec la peau bronzée.",
            "ضعوا واقي شمس SPF 50+ على المناطق المكشوفة كل ساعتين لتفادي حروق الشمس وتقليل التباين اللوني مع الجلد المحيط.",
          ),
        },
        {
          title: t("Prévenir les traumatismes cutanés", "تفادي الجروح والاحتكاك الشديد"),
          description: t(
            "Évitez les frottements serrés, les éraflures, le gommage vigoureux ou les tatouages, susceptibles de déclencher de nouvelles lésions (phénomène de Koebner).",
            "تجنبوا الفرك القوي أو الخدوش أو الملابس الضيقة التي تحتك بالجلد لأنها قد تحفز ظهور بقع جديدة.",
          ),
        },
        {
          title: t("Méfiance envers les préparations non contrôlées", "الحذر من الخلطات المجهولة"),
          description: t(
            "N’appliquez jamais de préparations traditionnelles irritantes ou photosensibilisantes risquant de provoquer des brûlures sévères.",
            "لا تستعملوا أبداً وصفات عشوائية أو أعشاباً مهيّجة قد تسبب حروقاً والتهابات شديدة للجلد.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le vitiligo", "أسئلتكم حول البهاق"),
      items: [
        {
          question: t(
            "Le vitiligo est-il contagieux ou héréditaire ?",
            "هل البهاق معدٍ أو وراثي؟",
          ),
          answer: t(
            "Le vitiligo n’est jamais contagieux. Une prédisposition familiale existe dans certains cas, mais le fait d’avoir un parent atteint ne signifie pas que les enfants le développeront systématiquement.",
            "البهاق غير معدٍ على الإطلاق. قد يوجد استعداد عائلي في بعض الحالات، لكنه لا ينتقل حتماً إلى الأبناء.",
          ),
        },
        {
          question: t(
            "Comment le dermatologue confirme-t-il un vitiligo ?",
            "كيف يؤكد طبيب الجلد تشخيص البهاق؟",
          ),
          answer: t(
            "L’examen clinique complété par la lampe de Wood (lumière ultraviolette douce en salle sombre) met nettement en évidence la perte de mélanine et permet d’écarter d’autres taches claires.",
            "يعتمد الطبيب على الفحص السريري وضوء وود داخل العيادة لإبراز حدود فقدان الصبغة وتمييز البهاق عن التصبغات السطحية الأخرى.",
          ),
        },
        {
          question: t(
            "Certains aliments aggravent-ils le vitiligo ?",
            "هل توجد أطعمة تزيد من انتشار البهاق؟",
          ),
          answer: t(
            "Aucune preuve scientifique ne lie la consommation de certains aliments (comme le poisson ou les produits laitiers) à l’apparition ou à l’aggravation du vitiligo. Une alimentation équilibrée suffit.",
            "لا يوجد أي دليل علمي يربط بين تناول السمك أو الحليب أو أي طعام محدد وبين ظهور البهاق أو تطوره.",
          ),
        },
        {
          question: t(
            "Les peelings ou lasers esthétiques peuvent-ils enlever le vitiligo ?",
            "هل تعالج جلسات الليزر التجميلي أو التقشير البهاق؟",
          ),
          answer: t(
            "Non, les peelings chimiques et les lasers ablatifs ou pigmentaires esthétiques ne traitent pas le vitiligo et peuvent même l’aggraver par traumatisme cutané. Seules des thérapeutiques médicales ciblées sont indiquées.",
            "لا، لا يعالج التقشير أو الليزر التجميلي البهاق بل قد يفاقم الحالة بسبب تهييج الجلد؛ وتُستخدم فقط العلاجات الطبية المخصصة.",
          ),
        },
        {
          question: t(
            "Peut-on observer une repigmentation des taches ?",
            "هل يمكن أن يعود اللون الطبيعي إلى بقع البهاق؟",
          ),
          answer: t(
            "Une repigmentation partielle ou importante est possible selon la zone, l’ancienneté des plaques et l’adhésion au traitement, mais les résultats ne peuvent jamais être garantis à l’avance.",
            "قد تتحقق استعادة جزئية أو ملحوظة للصبغة حسب المنطقة ومدة الإصابة والالتزام بالعلاج، دون إمكانية ضمان نتيجة موحدة للجميع.",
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
          "Société Française de Dermatologie (SFD) — Le vitiligo : comprendre et prendre en charge",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — فهم البهاق وطرق تدبيره",
        ),
        t(
          "European Academy of Dermatology and Venereology (EADV) — Worldwide expert recommendations for vitiligo",
          "الأكاديمية الأوروبية للأمراض الجلدية (EADV) — التوصيات الدولية لعلاج البهاق",
        ),
      ],
    },
    related: {
      eyebrow: t("Orientation médicale", "روابط ذات صلة"),
      title: t("Sujets et soins associés", "مواضيع وعلاجات مرتبطة"),
      items: [
        {
          title: t("Thérapie laser XTRAC®", "العلاج بالليزر XTRAC®"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Lumière UVB ciblée étudiée dans certaines indications localisées de vitiligo.",
            "ضوء علاجي موجه يُدرس لبعض حالات البهاق الموضعي.",
          ),
          path: "specialites/dermatologie-medicale/therapie-laser-xtrac",
        },
        {
          title: t("Psoriasis", "الصدفية"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Autre affection inflammatoire chronique suivie au long cours en dermatologie.",
            "مرض جلدي مزمن آخر يتطلب متابعة طبية منتظمة.",
          ),
          path: "specialites/dermatologie-medicale/psoriasis",
        },
        {
          title: t("Eczéma et peau sensible", "الإكزيما والبشرة الحساسة"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Différencier les taches claires sèches de l’enfant d’un vitiligo débutant.",
            "تمييز البقع الجافة الفاتحة عن بداية البهاق عبر الفحص الطبي.",
          ),
          path: "specialites/dermatologie-medicale/eczema-dermatite-atopique",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan pigmentaire", "فحص التصبغات"),
      title: t(
        "Évaluer votre vitiligo au Centre de Dermatologie Dr. Zanouni à Kénitra",
        "تشخيص البهاق ومتابعته في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Confirmez l’origine de vos taches claires et discutez des options médicales adaptées à votre peau.",
        "احصلوا على فحص دقيق بضوء وود وخطة طبية مدروسة ومناسبة لبشرتكم.",
      ),
    },
  },
  {
    slug: "chute-cheveux-alopecie",
    pillarSlug: "dermatologie-medicale",
    kind: "condition",
    metaTitle: t(
      "Chute de cheveux à Kénitra | Dr. Zanouni — Dermatologue",
      "علاج تساقط الشعر في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Diagnostic dermatologique de la chute de cheveux et de l’alopécie (homme et femme) au Centre Dr. Zanouni à Kénitra. Bilan du cuir chevelu et traitement.",
      "تشخيص تساقط الشعر والثعلبة لدى الرجال والنساء في مركز الدكتور الزنوني بالقنيطرة. فحص فروة الرأس وخطة علاجية مناسبة.",
    ),
    title: t(
      "Chute de cheveux et alopécie",
      "تشخيص وعلاج تساقط الشعر",
    ),
    breadcrumbLabel: t("Chute de cheveux", "تساقط الشعر"),
    eyebrow: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
    heroIntro: t(
      "Perte de densité diffuse, dégarnissement progressif ou plaques localisées : identifiez la cause exacte de votre chute de cheveux grâce à un bilan dermatologique à Kénitra.",
      "تساقط كثيف، تراجع خط الشعر أو فراغات موضعية: حدّدوا السبب الحقيقي لتساقط الشعر عبر فحص طبي متخصص لفروة الرأس في القنيطرة.",
    ),
    heroImage: "/images/affection-cheveux-3d.webp",
    heroImageAlt: t(
      "Illustration médicale du follicule pileux et du cycle de croissance du cheveu",
      "رسم طبي توضيحي لبصيلة الشعر ودورة نموها في فروة الرأس",
    ),
    secondaryImage: "/images/journal-cheveux-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant les soins doux et la préservation de la fibre capillaire",
      "صورة توضيحية للعناية اللطيفة بفروة الرأس والحفاظ على قوة الشعر",
    ),
    reassurancePoints: [
      t("Trichoscopie du cuir chevelu", "فحص فروة الرأس بالتنظير الدقيق"),
      t("Bilan biologique ciblé", "تقييم مخبري موجه عند اللزوم"),
      t("Protocoles homme & femme", "بروتوكولات للرجال والنساء"),
    ],
    understand: {
      eyebrow: t("Cuir chevelu & follicules", "فهم التساقط"),
      title: t("Comprendre les différentes causes d’alopécie", "فهم أنواع تساقط الشعر وأسبابه"),
      definition: t(
        "Une perte quotidienne modérée (50 à 100 cheveux par jour) fait partie du cycle physiologique normal. Au-delà, on distingue principalement l’effluvium télogène (chute réactionnelle diffuse), l’alopécie androgénétique (affinage progressif lié aux androgènes et au terrain héréditaire), la pelade (plaques rondes auto-immunes) et les alopécies cicatricielles ou de traction.",
        "يُعد فقدان كمية محدودة من الشعر يومياً أمراً طبيعياً ضمن دورة النمو، أما عند زيادة التساقط أو نقص الكثافة فيُفرّق الطبيب بين التساقط التفاعلي المؤقت، والصلع الوراثي التدريجي، والثعلبة البقعية، وتساقط الشد الناتج عن التسريحات المشدودة.",
      ),
      keyPoints: [
        {
          title: t("Effluvium télogène", "التساقط الكربي (التفاعلي)"),
          description: t(
            "Chute diffuse survenant 2 à 3 mois après un stress, une fièvre, une carence (fer, vitamine D), un accouchement ou un régime restrictif.",
            "تساقط منتشر يظهر بعد شهرين إلى ثلاثة أشهر من إجهاد بدني أو نقص الحديد أو الولادة أو حمية قاسية.",
          ),
        },
        {
          title: t("Alopécie androgénétique", "التساقط الوراثي (الأندروجيني)"),
          description: t(
            "Miniaturisation progressive des cheveux : golfes et sommet du crâne chez l’homme, élargissement de la raie médiane chez la femme.",
            "ترقق تدريجي للشعر في مقدمة الرأس والتاج لدى الرجال، واتساع فرق الشعر الوسطي لدى النساء.",
          ),
        },
        {
          title: t("Pelade et atteintes du cuir chevelu", "الثعلبة وأمراض فروة الرأس"),
          description: t(
            "Zones lisses bien délimitées (pelade) ou chute associée à une dermite, un psoriasis ou une mycose nécessitant un traitement ciblé.",
            "فراغات دائرية ملساء في حالات الثعلبة، أو تساقط مصحوب بالتهاب أو فطريات أو قشرة شديدة.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Signes d’alerte", "متى نراجع الطبيب"),
      title: t("Quand consulter pour une chute de cheveux à Kénitra ?", "متى تستشير طبيب الجلد بشأن تساقط الشعر في القنيطرة؟"),
      intro: t(
        "Plus l’évaluation est précoce, plus il est possible de préserver le capital folliculaire existant. Prenez rendez-vous si :",
        "كلما كان التشخيص مبكراً زادت فرص الحفاظ على البصيلات الموجودة. يُنصح بالاستشارة عند ملاحظة:",
      ),
      signs: [
        t(
          "La chute dure plus de trois mois ou s’accompagne d’une baisse visible de densité capillaire.",
          "استمرار التساقط لأكثر من ثلاثة أشهر أو ملاحظة نقص واضح في كثافة الشعر.",
        ),
        t(
          "La raie centrale s’élargit ou les tempes et le sommet du crâne commencent à se dégarnir.",
          "اتساع فرق الشعر الوسطي أو تراجع خط الشعر عند الجبهة والصدغين.",
        ),
        t(
          "Une ou plusieurs plaques rondes sans cheveux apparaissent brutalement.",
          "ظهور بقعة دائرية أو أكثر خالية من الشعر بشكل مفاجئ.",
        ),
        t(
          "Le cuir chevelu démange, brûle, présente des rougeurs, des croûtes ou des zones cicatricielles lisses.",
          "وجود حكة أو حرقة أو احمرار أو قشور سميكة في فروة الرأس.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Stratégie médicale", "الخيارات العلاجية"),
      title: t("Comment traiter la chute de cheveux au cabinet ?", "كيف يتم تشخيص وعلاج تساقط الشعر؟"),
      intro: t(
        "Un traitement efficace commence par l’identification précise du mécanisme en cause et la correction d’éventuels déséquilibres biologiques.",
        "يبدأ العلاج السليم بتحديد نوع التساقط بدقة عبر فحص فروة الرأس وتصحيح أي نقص مخبري محتمل.",
      ),
      axes: [
        {
          title: t("Examen trichoscopique et bilan biologique", "فحص فروة الرأس والتحاليل الموجهة"),
          description: t(
            "Observation du cuir chevelu et du calibre des tiges pilaires, complétée si nécessaire par un bilan sanguin (ferritine, thyroïde, vitamines, statut hormonal).",
            "معاينة كثافة الشعر وسماكته مع طلب تحاليل دموية عند الحاجة مثل مخزون الحديد والغدة الدرقية والفيتامينات.",
          ),
        },
        {
          title: t("Traitements médicaux de référence", "العلاجات الطبية المرجعية"),
          description: t(
            "Prescription adaptée selon le diagnostic : lotions stimulantes (comme le minoxidil), traitements anti-androgéniques encadrés si indiqués, ou soins locaux anti-inflammatoires pour la pelade.",
            "وصف محاليل موضعية محفزة أو علاجات دوائية موجهة للصلع الوراثي، أو علاجات موضعية مخصصة لحالات الثعلبة.",
          ),
        },
        {
          title: t("Correction des carences et facteurs associés", "علاج النقص الغذائي ومشكلات الفروة"),
          description: t(
            "Supplémentation ciblée uniquement sur carence prouvée et traitement des pathologies du cuir chevelu (dermite séborrhéique, psoriasis).",
            "تعويض النقص المثبت مخبرياً فقط، وعلاج أي التهاب أو قشرة مصاحبة في فروة الرأس.",
          ),
        },
        {
          title: t("Approches adjuvantes en consultation", "العلاجات التكميلية الداعمة"),
          description: t(
            "Dans certaines alopécies débutantes à modérées, le dermatologue peut discuter l’intérêt d’approches complémentaires médicales (telles que le PRP ou la mésothérapie) en appui du traitement de fond.",
            "في بعض حالات التساقط المبكر أو المتوسط، يمكن مناقشة جلسات مساعدة تحت إشراف طبي كدعم إضافي للعلاج الأساسي.",
          ),
        },
      ],
      medicalNote: t(
        "Les compléments alimentaires vendus sans ordonnance ne remplacent pas un diagnostic dermatologique et sont inefficaces seuls sur une alopécie androgénétique ou auto-immune.",
        "لا تغني المكملات الغذائية العشوائية عن التشخيص الطبي، ولا تكفي وحدها لعلاج الصلع الوراثي أو الثعلبة.",
      ),
    },
    precautions: {
      eyebrow: t("Préserver ses cheveux", "العناية اليومية"),
      title: t("Bons gestes pour ménager le cuir chevelu", "عادات تحافظ على صحة الشعر وفروة الرأس"),
      intro: t(
        "Limiter les agressions mécaniques et thermiques évite d’ajouter une casse ou une traction à la chute :",
        "يساعد تجنب الشد والحرارة العالية على حماية ألياف الشعر ومنع تكسرها:",
      ),
      items: [
        {
          title: t("Éviter les coiffures serrées et tractions", "تجنب التسريحات المشدودة"),
          description: t(
            "Relâchez chignons serrés, tresses tendues et extensions lourdes qui favorisent à la longue une alopécie de traction irréversible sur les tempes.",
            "قللوا شد الشعر للخلف أو الضفائر المشدودة لأنها تضعف البصيلات الأمامية مع الوقت.",
          ),
        },
        {
          title: t("Réduire chaleur, défrisages et colorations agressives", "الحد من الحرارة والمواد الكيميائية"),
          description: t(
            "Espacez lissages à haute température, défrisages chimiques et décolorations qui fragilisent la kératine et irritent le cuir chevelu.",
            "باعدوا بين جلسات التمليس الحراري والصبغات القاسية لأنها تضعف ساق الشعرة وتزيد تقصفها.",
          ),
        },
        {
          title: t("Ne pas attendre pour consulter", "عدم التأخر في الاستشارة الطبية"),
          description: t(
            "Les traitements agissent mieux tant que les follicules sont actifs ; n’attendez pas une perte de densité importante avant de demander un avis médical.",
            "تكون الاستجابة العلاجية أفضل ما دامت البصيلات نشطة؛ لذا يُنصح بعدم تأجيل الفحص عند بدء الترقق.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur la chute de cheveux", "أسئلتكم حول تساقط الشعر"),
      items: [
        {
          question: t(
            "Combien de temps faut-il pour voir repousser les cheveux ?",
            "متى تظهر نتائج علاج تساقط الشعر؟",
          ),
          answer: t(
            "En raison de la lenteur du cycle pilaire, il faut généralement compter 3 à 6 mois d’observance régulière avant d’apprécier une stabilisation de la chute et une amélioration de la densité.",
            "نظراً لبطء دورة نمو الشعر، يتطلب الأمر عادة من 3 إلى 6 أشهر من الانتظام في العلاج لتقييم تراجع التساقط وبداية التحسن.",
          ),
        },
        {
          question: t(
            "Se laver les cheveux souvent aggrave-t-il la chute ?",
            "هل يسبب غسل الشعر المتكرر زيادة التساقط؟",
          ),
          answer: t(
            "Non. Les cheveux qui tombent au lavage sont déjà en fin de cycle (phase télogène). Un shampooing doux adapté à votre cuir chevelu maintient un environnement sain sans provoquer la chute.",
            "لا، فالشعر المتساقط أثناء الغسل يكون قد أنهى دورته مسبقاً. واستخدام شامبو لطيف يحافظ على صحة فروة الرأس دون التسبب في التساقط.",
          ),
        },
        {
          question: t(
            "L’alopécie androgénétique touche-t-elle aussi les femmes ?",
            "هل يصيب الصلع الوراثي النساء أيضاً؟",
          ),
          answer: t(
            "Oui, elle est fréquente chez la femme (notamment après la trentaine ou autour de la ménopause) mais se manifeste différemment : par un éclaircissement diffus sur le sommet plutôt que par une calvitie complète.",
            "نعم، يصيب النساء أيضاً ولكن بشكل مختلف عن الرجال، إذ يظهر غالباً على هيئة خفة تدريجية في فرق الشعر العلوي دون صلع تام.",
          ),
        },
        {
          question: t(
            "Le PRP capillaire remplace-t-il le traitement médical ?",
            "هل تغني جلسات البلازما (PRP) عن العلاج الطبي؟",
          ),
          answer: t(
            "Non. Lorsqu’il est envisagé, le PRP constitue un soin adjuvant sur une alopécie débutante à modérée ; il ne remplace pas la recherche de cause ni le traitement médical de fond et reste inefficace sur une zone totalement glabre.",
            "لا، فالبلازما عند اقتراحها تُعد إجراءً مساعداً في حالات الترقق المبكر إلى المتوسط، ولا تغني عن علاج السبب أو الأدوية المرجعية، ولا تنبت شعراً في مناطق ملساء خالية تماماً من البصيلات.",
          ),
        },
        {
          question: t(
            "Que faut-il éviter avant le rendez-vous pour un bilan capillaire ?",
            "ما الذي يُفضل تجنبه قبل موعد فحص الشعر؟",
          ),
          answer: t(
            "Évitez les poudres densifiantes, laques ou huiles épaisses le jour de l’examen afin que le dermatologue puisse observer clairement le cuir chevelu, et apportez vos derniers bilans sanguins.",
            "تجنبوا وضع الزيوت الثقيلة أو بخاخات تكثيف الشعر يوم الموعد ليتسنى للطبيب فحص الفروة بوضوح، مع إحضار التحاليل المخبرية الحديثة إن وجدت.",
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
          "Société Française de Dermatologie (SFD) — Alopécies : diagnostic et prise en charge",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — تشخيص وعلاج أنواع تساقط الشعر",
        ),
        t(
          "European Academy of Dermatology and Venereology (EADV) — Evidence-based guideline for androgenetic alopecia",
          "الأكاديمية الأوروبية للأمراض الجلدية (EADV) — الدليل الإرشادي لتدبير الصلع الوراثي",
        ),
      ],
    },
    related: {
      eyebrow: t("Orientation clinique", "روابط ذات صلة"),
      title: t("Autres sujets dermatologiques", "مواضيع جلدية مرتبطة"),
      items: [
        {
          title: t("Psoriasis du cuir chevelu", "صدفية فروة الرأس"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Différencier squames psoriasiques et dermite dans les atteintes du cuir chevelu.",
            "تمييز قشور الصدفية والتهاب الفروة عن أسباب التساقط الأخرى.",
          ),
          path: "specialites/dermatologie-medicale/psoriasis",
        },
        {
          title: t("Eczéma et dermatite", "الإكزيما والتهاب الجلد"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Prendre en charge les démangeaisons et irritations allergiques du cuir chevelu.",
            "التعامل مع تهيج فروة الرأس والتحسس الجلدي.",
          ),
          path: "specialites/dermatologie-medicale/eczema-dermatite-atopique",
        },
        {
          title: t("Vitiligo", "البهاق"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Bilan des affections auto-immunes cutanées et du blanchiment localisé des poils.",
            "تقييم الحالات المناعية الجلدية وتغير لون الشعر الموضعي.",
          ),
          path: "specialites/dermatologie-medicale/vitiligo",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan capillaire", "تقييم تساقط الشعر"),
      title: t(
        "Faire un bilan capillaire au Centre Dr. Zanouni à Kénitra",
        "فحص تساقط الشعر في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Identifiez la cause de votre chute de cheveux et recevez un protocole médical adapté à votre situation.",
        "احصلوا على فحص دقيق لفروة الرأس وخطة علاجية مخصصة لإيقاف التساقط.",
      ),
    },
  },
];
