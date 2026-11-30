import type { LocalizedText } from "@/lib/specialty-pillars";
import type { SpecialtyTopic } from "@/lib/specialty-topics";

const t = (fr: string, ar: string): LocalizedText => ({ fr, ar });

export const aestheticLasersPart1: SpecialtyTopic[] = [
  {
    slug: "epilation-laser",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Épilation laser médicale à Kénitra | Dr. Zanouni",
      "إزالة الشعر بالليزر الطبي في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Épilation laser encadrée par dermatologue (femme et homme, peaux claires à mates) au Centre Dr. Zanouni à Kénitra. Sécurité et protocole adapté.",
      "إزالة الشعر بالليزر تحت إشراف طبيب الجلد لجميع أنواع البشرة (الفاتحة والسمراء) للنساء والرجال في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Épilation laser médicale",
      "إزالة الشعر بالليزر الطبي",
    ),
    breadcrumbLabel: t("Épilation laser", "إزالة الشعر بالليزر"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Réduction durable de la pilosité sur le visage ou le corps avec paramétrage médical selon votre phototype et votre pilosité au cabinet à Kénitra.",
      "تقليل طويل الأمد لنمو الشعر في الوجه أو الجسم مع ضبط طبي للجرعات بما يلائم لون بشرتكم وطبيعة الشعر في عيادتنا بالقنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration médicale du ciblage sélectif de la mélanine du follicule pileux par laser",
      "رسم توضيحي لاستهداف بصيلة الشعر بالليزر الطبي مع حماية البشرة",
    ),
    secondaryImage: "/images/conseil-soleil.webp",
    secondaryImageAlt: t(
      "Illustration sur la protection solaire SPF 50+ avant et après les séances d’épilation laser",
      "صورة توضيحية لأهمية تجنب الشمس ووضع الواقي الشمسي مع جلسات الليزر",
    ),
    reassurancePoints: [
      t("Adaptée aux phototypes I à VI", "ملاءمة لأنماط البشرة الفاتحة والسمراء"),
      t("Bilan hormonal si hirsutisme", "تقييم هرموني عند وجود شعر زائد مرضي"),
      t("Encadrement dermatologique strict", "إشراف طبي لتجنب الحروق والتصبغات"),
    ],
    understand: {
      eyebrow: t("Principe physique", "آلية العمل"),
      title: t("Comment fonctionne l’épilation laser médicale ?", "كيف يعمل ليزر إزالة الشعر الطبي؟"),
      definition: t(
        "L’épilation laser repose sur la photothermolyse sélective : le faisceau lumineux cible la mélanine contenue dans le poil pour chauffer et altérer le bulbe pilaire en phase de croissance active (phase anagène), tout en épargnant la peau environnante grâce à un système de refroidissement cutané. Comme tous les poils ne sont pas en phase anagène simultanément, plusieurs séances espacées sont nécessaires pour obtenir une réduction durable de la pilosité.",
        "يعتمد الليزر على امتصاص صبغة الميلانين الموجودة في الشعرة للضوء وتحويله إلى حرارة تضعف البصيلة في مرحلة النمو النشط (الأناجين)، مع تبريد سطحي يحمي الجلد. وبما أن الشعيرات لا تكون كلها في نفس مرحلة النمو في وقت واحد، يلزم إجراء عدة جلسات متباعدة لتحقيق تقليل مستدام في كثافة الشعر.",
      ),
      keyPoints: [
        {
          title: t("Choix de longueur d’onde selon la peau", "اختيار الطول الموجي حسب لون البشرة"),
          description: t(
            "Sur les phototypes mats à foncés fréquents au Maroc (III à V et plus), le choix des paramètres (comme le Nd:YAG 1064 nm ou réglages sécurisés) protège l’épiderme contre les brûlures et taches.",
            "في البشرة القمحية والسمراء الشائعة بالمغرب، يختار الطبيب الطول الموجي والإعدادات الآمنة لتفادي الحروق أو التصبغات.",
          ),
        },
        {
          title: t("Limites sur poils clairs ou blancs", "الحدود مع الشعر الأبيض أو الأشقر الفاتح"),
          description: t(
            "Le laser étant capté par le pigment foncé, il reste peu ou pas efficace sur les poils blancs, roux ou blonds très clairs.",
            "بما أن الليزر يستهدف الصبغة الداكنة، فإنه غير فعال على الشعر الأبيض أو الأشقر الفاتح الخالي من الميلانين.",
          ),
        },
        {
          title: t("Vigilance sur le duvet fin du visage", "الحذر مع الزغب الرفيع في الوجه"),
          description: t(
            "Sur certaines zones hormono-dépendantes (joues, cou) couvertes de duvet fin, le laser peut parfois provoquer une repousse paradoxale : l’avis du dermatologue est essentiel.",
            "على المناطق ذات الزغب الخفيف في الوجه والرقبة، قد يؤدي الليزر أحياناً إلى تحفيز نمو عكسي؛ لذا يحدد الطبيب ما ينبغي علاجه وما يُتجنب.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Motifs de consultation", "متى نراجع الطبيب"),
      title: t("Dans quels cas consulter pour l’épilation laser à Kénitra ?", "متى تستشير الطبيب بشأن إزالة الشعر بالليزر في القنيطرة؟"),
      intro: t(
        "Une première consultation médicale vérifie l’absence de trouble endocrinien sous-jacent et confirme l’indication :",
        "تسمح الاستشارة الأولية بفحص البشرة والشعر واستبعاد أي سبب هرموني غير مشخص:",
      ),
      signs: [
        t(
          "Pilosité gênante du corps (aisselles, jambes, maillot, dos, torse) ou poils épais du menton et de la lèvre supérieure.",
          "شعر غير مرغوب فيه في الجسم أو شعر سميك في الذقن والشارب.",
        ),
        t(
          "Poils incarnés récidivants et folliculite (boutons après rasage ou cire, notamment maillot ou barbe).",
          "التهاب بصيلات الشعر المتكرر ونمو الشعر تحت الجلد بسبب الحلاقة أو الشمع.",
        ),
        t(
          "Apparition rapide de poils épais sur des zones masculines chez la femme (hirsutisme) nécessitant d’abord un bilan hormonal.",
          "ظهور شعر خشن مفاجئ في مناطق غير معتادة لدى المرأة مما يستدعي فحصاً هرمونياً قبل الليزر.",
        ),
        t(
          "Souhait de vérifier quel laser et quel espacement de séances conviennent à votre phototype.",
          "الرغبة في معرفة نوع الليزر وعدد الجلسات التقريبي المناسب لبشرتكم.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل العلاج"),
      title: t("Déroulement des séances et suivi", "كيف تجري جلسات الليزر وماذا تتوقعون؟"),
      intro: t(
        "Le rythme suit le cycle du poil (souvent 4 à 6 semaines au visage, 6 à 8 semaines sur le corps) avec ajustement à chaque visite.",
        "تُبرمج الجلسات وفق دورة نمو الشعر في كل منطقة مع تعديل المعايير في كل زيارة.",
      ),
      axes: [
        {
          title: t("1. Évaluation du phototype et du poil", "1. تقييم لون البشرة وسماكة الشعر"),
          description: t(
            "Examen de la peau (absence de bronzage récent), de la couleur et du calibre du poil, et port obligatoire de coques ou lunettes de protection.",
            "فحص البشرة والتأكد من عدم وجود اسمرار حديث، مع ارتداء نظارات واقية خاصة للعينين أثناء الجلسة.",
          ),
        },
        {
          title: t("2. Tirs laser avec refroidissement cutané", "2. تطبيق نبضات الليزر مع التبريد"),
          description: t(
            "Passage régulier sur la zone préalablement rasée ; une sensation de chaleur ou de léger claquement d’élastique est habituelle.",
            "تمرير الجهاز على المنطقة المحلوقة مسبقاً مع إحساس عابر بلسعة خفيفة أو حرارة.",
          ),
        },
        {
          title: t("3. Suites immédiates normales", "3. التفاعل الطبيعي بعد الجلسة"),
          description: t(
            "Rougeur modérée et léger œdème autour des pores (érythème périfolliculaire) pendant quelques heures, signe normal de la réaction thermique folliculaire.",
            "احمرار خفيف وتورم طفيف حول مسام الشعر لبضع ساعات، وهو مؤشر طبيعي لامتصاص البصيلة للحرارة.",
          ),
        },
        {
          title: t("4. Séances d’entretien éventuelles", "4. الجلسات الداعمة مستقبلاً"),
          description: t(
            "Une réduction importante et durable est obtenue après le cycle complet, mais de rares poils résiduels ou de nouvelles repousses hormonales peuvent nécessiter un entretien espacé.",
            "تتحقق نتيجة طويلة الأمد في تقليل الشعر، مع احتمال الحاجة لجلسات متابعة متباعدة على المدى البعيد.",
          ),
        },
      ],
      medicalNote: t(
        "Aucune méthode d’épilation laser ne garantit la disparition définitive à 100 % de tous les poils pour toute la vie : on parle médicalement de réduction durable de la pilosité.",
        "لا توجد تقنية ليزر تضمن اختفاء الشعر بنسبة 100% مدى الحياة دون أي عودة؛ بل يُقصد طبياً تحقيق تقليل كبير وطويل الأمد في كثافة الشعر.",
      ),
    },
    precautions: {
      eyebrow: t("Avant & après", "الاحتياطات"),
      title: t("Règles essentielles avant et après une séance laser", "إرشادات ضرورية قبل وبعد جلسة الليزر"),
      intro: t(
        "Le respect strict de ces consignes conditionne l’efficacité de la séance et la sécurité de votre peau :",
        "الالتزام بهذه التوجيهات يحمي الجلد من الحروق ويضمن فعالية الجلسة:",
      ),
      items: [
        {
          title: t("Raser 24–48 h avant, jamais de cire ni pince", "الحلاقة فقط قبل الجلسة وتجنب النتف"),
          description: t(
            "N’utilisez ni cire, ni épilateur électrique, ni pince à épiler pendant les 4 semaines précédant le laser (le bulbe doit rester présent) ; rasez la zone la veille selon consigne.",
            "لا تستخدموا الشمع أو الحلاوة أو الملقاط قبل الجلسة بأربعة أسابيع لأن الليزر يحتاج لوجود جذر الشعرة، واكتفوا بالحلاقة قبل الموعد بـ 24–48 ساعة.",
          ),
        },
        {
          title: t("Pas de bronzage ni de médicaments photosensibilisants", "تجنب الاسمرار والأدوية المحسّسة للضوء"),
          description: t(
            "Évitez soleil intense, autobronzant et séances sur peau fraîchement bronzée ; signalez grossesse, herpès récidivant ou prise de médicaments photosensibilisants.",
            "تجنبوا الشمس القوية والتسمير قبل الجلسة، وأخبروا الطبيب بالحمل أو الهربس أو أي أدوية تتناولونها.",
          ),
        },
        {
          title: t("Crème apaisante et SPF 50+ après la séance", "كريم مهدئ وواقي شمس SPF 50+"),
          description: t(
            "Appliquez une crème réparatrice apaisante durant 48 h, évitez hammam et gommages pendant quelques jours et protégez les zones découvertes par SPF 50+.",
            "ضعوا كريماً مهدئاً ليومين مع تجنب الحمام الساخن والمقشرات، وحماية المناطق المكشوفة بواقي شمس SPF 50+.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur l’épilation laser", "أسئلتكم حول إزالة الشعر بالليزر"),
      items: [
        {
          question: t(
            "L’épilation laser est-elle définitive à 100 % ?",
            "هل إزالة الشعر بالليزر نهائية بنسبة 100%؟",
          ),
          answer: t(
            "Non. Elle permet une réduction durable et importante des poils (souvent durable sur de nombreuses années), mais certains facteurs hormonaux ou le vieillissement peuvent activer de nouveaux follicules nécessitant des séances d’entretien ponctuelles.",
            "لا، هي تقنية تمنح تقليلاً كبيراً ومستداماً للشعر لفترات طويلة، غير أن التغيرات الهرمونية قد تنشط بصيلات جديدة تتطلب جلسات تذكيرية متباعدة.",
          ),
        },
        {
          question: t(
            "Combien de séances faut-il en moyenne ?",
            "كم عدد الجلسات اللازم في المتوسط؟",
          ),
          answer: t(
            "Le nombre varie selon la zone, le phototype, le calibre du poil et l’équilibre hormonal (souvent 6 à 10 séances sur le corps, parfois davantage sur le visage ou chez l’homme).",
            "يختلف العدد حسب المنطقة ولون البشرة وسماكة الشعر والحالة الهرمونية، وغالباً ما يتراوح بين 6 و10 جلسات للجسم وقد يزيد في الوجه.",
          ),
        },
        {
          question: t(
            "Peut-on faire de l’épilation laser sur peau mate ou foncée ?",
            "هل يصلح الليزر للبشرة القمحية أو السمراء؟",
          ),
          answer: t(
            "Oui, à condition d’utiliser une longueur d’onde adaptée aux phototypes élevés (comme le Nd:YAG 1064 nm) et des paramètres médicaux précis en l’absence de bronzage récent.",
            "نعم، شريطة استخدام طول موجي مخصص للبشرة السمراء ومعايير طبية دقيقة في غياب الاسمرار الشمسي الحديث.",
          ),
        },
        {
          question: t(
            "Faut-il arrêter les séances pendant la grossesse ?",
            "هل يجب إيقاف جلسات الليزر أثناء الحمل؟",
          ),
          answer: t(
            "Par principe de précaution médical, l’épilation laser est reportée pendant la grossesse et reprise après l’accouchement.",
            "من باب الاحتياط الطبي، تُؤجل جلسات الليزر طوال فترة الحمل وتُستأنف بعد الولادة.",
          ),
        },
        {
          question: t(
            "Quelle est la différence entre laser médical et lumière pulsée (IPL) en institut ?",
            "ما الفرق بين الليزر الطبي في العيادة والضوء النبضي IPL؟",
          ),
          answer: t(
            "Le laser médical émet une longueur d’onde unique et puissante ciblant précisément le bulbe sous contrôle dermatologique, alors que les appareils IPL non médicaux émettent un spectre large moins sélectif et plus risqué sur peaux mates.",
            "يُصدر الليزر الطبي طولاً موجياً أحادياً دقيقاً يستهدف البصيلة بأمان أكبر، بينما يوزع الضوء النبضي طيفاً واسعاً أقل تخصصاً وأكثر عرضة لإحداث حروق على البشرة السمراء.",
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
          "Société Française de Dermatologie (SFD) — Épilation laser : principes, sécurité et phototypes",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — إزالة الشعر بالليزر وأمان أنماط البشرة",
        ),
        t(
          "American Academy of Dermatology (AAD) — Laser hair removal clinical guidance",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — الإرشادات الطبية لإزالة الشعر بالليزر",
        ),
      ],
    },
    related: {
      eyebrow: t("Actes associés", "روابط ذات صلة"),
      title: t("Autres soins laser et peau", "علاجات ليزر وبشرة مرتبطة"),
      items: [
        {
          title: t("Cutera Excel V®", "كوتيرا إكسل في (Cutera Excel V®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Plateforme laser vasculaire et pigmentaire pour rougeurs et taches.",
            "ليزر متخصص في الشعيرات الدموية والاحمرار والتصبغات.",
          ),
          path: "specialites/dermatologie-esthetique-laser/cutera-excel-v",
        },
        {
          title: t("Chute de cheveux et bilan hormonal", "تساقط الشعر والفحص الهرموني"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Évaluation endocrinienne en cas d’hirsutisme ou de déséquilibre pilaire.",
            "التقييم الطبي والهرموني عند وجود اضطراب في نمو الشعر.",
          ),
          path: "specialites/dermatologie-medicale/chute-cheveux-alopecie",
        },
        {
          title: t("Peelings chimiques médicaux", "التقشير الكيميائي الطبي"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Prise en charge des taches post-inflammatoires sur peaux sujettes aux poils incarnés.",
            "علاج التصبغات الناتجة عن التهاب البصيلات والشعر تحت الجلد.",
          ),
          path: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan épilation laser", "استشارة الليزر"),
      title: t(
        "Démarrer votre épilation laser au Centre Dr. Zanouni à Kénitra",
        "بدء جلسات إزالة الشعر بالليزر في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Prenez rendez-vous pour un bilan de votre phototype, de votre pilosité et des précautions solaires adaptées.",
        "احجزوا استشارة لتقييم نوع بشرتكم وشعركم وتحديد البروتوكول الآمن والأنسب.",
      ),
    },
  },
  {
    slug: "resurfacage-laser-co2",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Resurfaçage laser CO₂ à Kénitra | Dr. Zanouni",
      "تقشير البشرة بليزر CO₂ في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Resurfaçage cutané au laser CO₂ fractionné (cicatrices d’acné, rides, texture). Indications, éviction sociale et sécurité au Centre Dr. Zanouni à Kénitra.",
      "تجديد البشرة بليزر CO₂ الجزئي لعلاج ندبات حب الشباب والتجاعيد العميقة. الموانع وفترة النقاهة في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Resurfaçage au laser CO₂",
      "تجديد البشرة بليزر ثاني أكسيد الكربون (CO₂)",
    ),
    breadcrumbLabel: t("Laser CO₂", "ليزر CO₂"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Laser ablatif fractionné de référence pour remodeler en profondeur certaines cicatrices d’acné, rides installées et irrégularités de texture. Indication et disponibilité confirmées au cabinet à Kénitra.",
      "تقنية ليزر استئصالي جزئي تُستخدم لتجديد البشرة بعمق وتحسين ندبات حب الشباب والتجاعيد المترسخة؛ يتم تقييم ملاءمتها وتوفرها في عيادتنا بالقنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration médicale du remodelage fractionné par laser CO₂ sur les couches superficielles et dermiques",
      "رسم توضيحي لتأثير ليزر CO₂ الجزئي في تجديد البشرة وتحفيز الكولاجين",
    ),
    secondaryImage: "/images/conseil-soleil.webp",
    secondaryImageAlt: t(
      "Illustration sur la photoprotection SPF 50+ stricte indispensable après laser CO₂",
      "صورة توضيحية لأهمية الوقاية الصارمة من الشمس بعد ليزر CO₂",
    ),
    reassurancePoints: [
      t("Technologie ablative fractionnée", "تقنية استئصالية جزئية دقيقة"),
      t("Éviction sociale de 5 à 10 jours", "فترة تعافٍ تتراوح بين 5 و10 أيام"),
      t("Prudence stricte sur peaux mates", "حذر خاص مع البشرة القمحية والسمراء"),
    ],
    understand: {
      eyebrow: t("Principe ablatif", "آلية العمل"),
      title: t("Comment agit le resurfaçage au laser CO₂ fractionné ?", "كيف يعمل ليزر CO₂ الجزئي على البشرة؟"),
      definition: t(
        "Le laser CO₂ (longueur d’onde 10 600 nm) est absorbé par l’eau des tissus cutanés, provoquant une vaporisation contrôlée de micro-colonnes épidermiques et dermiques (mode fractionné). Contrairement aux lasers non ablatifs comme le Laser Genesis® ou le Frax®, le laser CO₂ crée de véritables micro-puits d’ablation entourés d’îlots de peau saine, induisant une cicatrisation rapide et un remodelage collagénique intense.",
        "يمتص الماء داخل أنسجة الجلد طاقة ليزر CO₂ (10600 نانومتر)، مما يُحدث تبخيراً دقيقاً لنقاط مجهرية على شكل أعمدة دقيقة مع ترك جسور من الجلد السليم بينها لتسريع الالتئام. وبخلاف الليزر غير الاستئصالي مثل Laser Genesis® أو Frax®، يزيل CO₂ أجزاء مجهرية من السطح لتحفيز تجدد قوي للكولاجين.",
      ),
      keyPoints: [
        {
          title: t("Cicatrices d’acné et cicatrices chirurgicales", "ندبات حب الشباب والندبات الجراحية"),
          description: t(
            "Permet d’atténuer progressivement le relief de certaines cicatrices atrophiques marquées une fois l’acné éteinte.",
            "يساعد على تسوية وتحسين عمق الندبات الضامرة الواضحة بعد استقرار حب الشباب تماماً.",
          ),
        },
        {
          title: t("Photovieillissement et rides marquées", "التجاعيد المترسخة وأضرار الشمس"),
          description: t(
            "Indiqué pour certaines ridules péribuccales, périorbitaires ou aspect froissé lié au soleil chronique.",
            "يُستخدم لبعض التجاعيد المحيطة بالفم والعينين وتأثيرات الشمس التراكمية.",
          ),
        },
        {
          title: t("Prudence sur phototypes III à V", "حذر خاص في المغرب للبشرة III-V"),
          description: t(
            "Sur les peaux mates fréquentes au Maroc, le laser CO₂ classique comporte un risque plus élevé d’hyperpigmentation post-inflammatoire : la saison hivernale et la préparation sont cruciales.",
            "نظراً لارتفاع خطر التصبغ التفاعلي في البشرة القمحية والسمراء، تُجرى الجلسات غالباً في الأشهر الباردة مع تحضير طبي دقيق.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications cliniques", "الاستطبابات"),
      title: t("Dans quels cas discuter d’un laser CO₂ à Kénitra ?", "متى يُناقش خيار ليزر CO₂ في القنيطرة؟"),
      intro: t(
        "Parce qu’il nécessite une véritable phase de cicatrisation, le laser CO₂ est réservé aux indications justifiant une action plus profonde :",
        "نظراً لحاجته إلى فترة التئام واضحة، يقتصر ليزر CO₂ على الحالات التي تستدعي عمقاً علاجياً أكبر:",
      ),
      signs: [
        t(
          "Cicatrices d’acné en creux résistantes à des approches plus douces.",
          "ندبات حب الشباب العميقة التي لم تستجب بشكل كافٍ للوسائل الأخف.",
        ),
        t(
          "Rides marquées du contour de la bouche, des joues ou paupières sur peau adaptée.",
          "تجاعيد واضحة حول الفم أو الخدين لدى البشرة الملائمة طبياً.",
        ),
        t(
          "Cicatrices post-traumatiques ou chirurgicales stabilisées en relief ou déprimées.",
          "ندبات جراحية أو قديمة مستقرة تستفيد من إعادة التشكيل الحراري.",
        ),
        t(
          "Souhait d’évaluer si un CO₂ classique, un mode plus léger (CoolPeel®) ou un laser non ablatif (Frax®) est préférable.",
          "الرغبة في مقارنة ليزر CO₂ الكلاسيكي مع خيارات أخف فترة نقاهة مثل CoolPeel® أو Frax®.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole & récupération", "مراحل العلاج والتعافي"),
      title: t("Déroulement de la séance et suites post-laser", "كيف تجري جلسة ليزر CO₂ وما هي مراحل الشفاء؟"),
      intro: t(
        "Un protocole encadré inclut préparation antivirale/dépigmentante si besoin, anesthésie locale et suivi cicatriciel.",
        "يشمل البروتوكول تحضيراً طبياً مسبقاً وتخديراً موضعياً ومتابعة دقيقة لفترة الالتئام.",
      ),
      axes: [
        {
          title: t("1. Préparation et prévention de l’herpès", "1. التحضير الطبي والوقاية من الهربس"),
          description: t(
            "Crème préparatrice éventuelle sur peau mate et traitement antiviral préventif systématique autour des lèvres en cas d’antécédent de bouton de fièvre.",
            "تحضير البشرة عند الحاجة ووصف مضاد فيروسي وقائي لمن لديهم سوابق هربس شفوي.",
          ),
        },
        {
          title: t("2. Anesthésie topique ou locale et passage fractionné", "2. التخدير وتمرير الليزر الجزئي"),
          description: t(
            "Application d’une crème anesthésiante épaisse sous occlusion avant l’acte ; le refroidissement par air froid améliore le confort pendant les tirs.",
            "وضع كريم مخدر قوي قبل الجلسة مع تبريد هوائي مستمر لتقليل الإحساس بالحرارة.",
          ),
        },
        {
          title: t("3. Suites attendues (5 à 10 jours d’éviction)", "3. فترة النقاهة المتوقعة (5 إلى 10 أيام)"),
          description: t(
            "Œdème initial, léger suintement les 24–48 h puis formation de micro-croûtelles brunâtres qui tombent en 5 à 7 jours, suivies d’un érythème rosé pouvant durer plusieurs semaines.",
            "تورم أولي وتكون قشور دقيقة تسقط خلال 5 إلى 7 أيام، يتبعه احمرار وردي تدريجي يزول خلال أسابيع.",
          ),
        },
        {
          title: t("4. Alternatives à suites plus légères", "4. البدائل الأخف فترة نقاهة"),
          description: t(
            "Si une éviction sociale d’une semaine n’est pas possible, des options comme CoolPeel®, Frax® ou le microneedling peuvent être discutées.",
            "إذا لم يكن بالإمكان التوقف الاجتماعي لأسبوع، يمكن مناقشة بدائل أخف مثل CoolPeel® أو Frax® أو الوخز الدقيق.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/coolpeel",
          relatedLabel: t("Découvrir CoolPeel®", "التعرف على CoolPeel®"),
        },
      ],
      medicalNote: t(
        "La disponibilité du laser CO₂ et son indication sur votre phototype sont évaluées impérativement en consultation ; l’éviction solaire stricte après l’acte est non négociable.",
        "يتطلب ليزر CO₂ تقييماً دقيقاً للون البشرة وتأكيد توفر الجهاز؛ كما تُعد الحماية التامة من الشمس بعد الجلسة شرطاً أساسياً.",
      ),
    },
    precautions: {
      eyebrow: t("Sécurité & risques", "الاحتياطات"),
      title: t("Contre-indications et soins post-laser CO₂", "موانع الاستعمال والعناية الصارمة بعد الجلسة"),
      intro: t(
        "Un laser ablatif exige la même rigueur de soins post-opératoires qu’une brûlure superficielle contrôlée :",
        "يتطلب الليزر الاستئصالي عناية مماثلة للالتئام الجلدي الدقيق:",
      ),
      items: [
        {
          title: t("Contre-indications médicales", "الموانع الطبية"),
          description: t(
            "Grossesse, allaitement, prise récente d’isotrétinoïne orale, bronzage récent, infection cutanée active, antécédents de chéloïdes ou phototype très foncé à haut risque pigmentaire.",
            "الحمل والرضاعة، تناول الإيزوتريتينوين مؤخراً، الاسمرار الحديث، العدوى النشطة، القابلية للجدرة، أو البشرة الداكنة جداً المعرضة للتصبغ.",
          ),
        },
        {
          title: t("Soins cicatrisants et zéro grattage", "ترطيب مرمم وعدم نزع القشور"),
          description: t(
            "Appliquez les pommades réparatrices et brumisations prescrites et ne grattez jamais les micro-croûtes au risque de laisser des cicatrices ou taches.",
            "استعملوا المراهم المرممة الموصوفة ولا تنزعوا القشور الدقيقة باليد مطلقاً تفادياً للندبات أو البقع.",
          ),
        },
        {
          title: t("Éviction solaire stricte et SPF 50+", "حماية مطلقة من الشمس SPF 50+"),
          description: t(
            "Évitez toute exposition directe pendant au moins 4 à 8 semaines et appliquez un écran solaire SPF 50+ dès la ré-épidermisation.",
            "تجنبوا الشمس المباشرة لمدة شهر إلى شهرين بعد الجلسة والتزموا بواقي شمس SPF 50+ يومياً بمجرد التئام السطح.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur le laser CO₂", "أسئلتكم حول ليزر CO₂"),
      items: [
        {
          question: t(
            "Combien de jours faut-il rester chez soi après un laser CO₂ fractionné ?",
            "كم يوماً يحتاج المريض للبقاء في المنزل بعد جلسة ليزر CO₂؟",
          ),
          answer: t(
            "Selon l’intensité des paramètres, une éviction sociale de 5 à 10 jours est habituellement à prévoir le temps que les croûtelles disparaissent et que la peau se referme.",
            "حسب قوة الإعدادات، يلزم غالباً التخطيط لفترة نقاهة بين 5 و10 أيام حتى تتساقط القشور وتلتئم الطبقة السطحية.",
          ),
        },
        {
          question: t(
            "Peut-on faire un laser CO₂ en été au Maroc ?",
            "هل يُجرى ليزر CO₂ خلال الصيف في المغرب؟",
          ),
          answer: t(
            "Non, ce type de laser ablatif est contre-indiqué en période de fort ensoleillement ou sur peau bronzée ; il est généralement planifié en automne ou en hiver.",
            "لا، يُتجنب الليزر الاستئصالي في أشهر الصيف الحارة أو على البشرة المسمرة، ويُبرمج عادة في الخريف أو الشتاء.",
          ),
        },
        {
          question: t(
            "Une seule séance suffit-elle pour des cicatrices d’acné ?",
            "هل تكفي جلسة واحدة لإزالة ندبات حب الشباب؟",
          ),
          answer: t(
            "Une seule séance peut apporter une amélioration significative, mais les cicatrices profondes nécessitent souvent 2 à 3 séances espacées de plusieurs mois, ou une combinaison avec d’autres soins.",
            "قد تحقق جلسة واحدة تحسناً ملحوظاً، لكن الندبات العميقة تتطلب غالباً جلستين إلى ثلاث جلسات متباعدة أو دمجاً مع تقنيات أخرى.",
          ),
        },
        {
          question: t(
            "Quelle différence entre laser CO₂ et Laser Genesis® ?",
            "ما الفرق بين ليزر CO₂ وليزر Genesis®؟",
          ),
          answer: t(
            "Le laser CO₂ est ablatif (il crée une croûte et demande plusieurs jours d’éviction pour un remodelage fort), tandis que Laser Genesis® est un laser Nd:YAG non ablatif très doux sans aucune éviction.",
            "ليزر CO₂ تقشيري واستئصالي يتطلب فترة تعافٍ، بينما Laser Genesis® ليزر لطيف غير استئصالي بدون قشور أو توقف عن العمل.",
          ),
        },
        {
          question: t(
            "Le laser CO₂ présente-t-il un risque de taches brunes ?",
            "هل يسبب ليزر CO₂ تصبغات داكنة؟",
          ),
          answer: t(
            "Une hyperpigmentation post-inflammatoire transitoire est un risque connu, surtout sur peau mate ou en cas d’exposition solaire précoce. La sélection rigoureuse du patient et le SPF 50+ visent à la prévenir.",
            "نعم، التصبغ التفاعلي المؤقت من المخاطر المعروفة خصوصاً لدى البشرة السمراء أو عند التعرض المبكر للشمس؛ لذا يُعد اختيار الحالة والوقاية الصارمة أمراً أساسياً.",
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
          "Société Française de Dermatologie (SFD) — Lasers ablatifs fractionnés en dermatologie",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الليزر الاستئصالي الجزئي في طب الجلد",
        ),
        t(
          "American Academy of Dermatology (AAD) — Ablative laser resurfacing clinical guidance",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — إرشادات تجديد البشرة بالليزر الاستئصالي",
        ),
      ],
    },
    related: {
      eyebrow: t("Alternatives & suites", "روابط ذات صلة"),
      title: t("Autres lasers et soins des cicatrices", "تقنيات ليزر وعلاج ندبات مرتبطة"),
      items: [
        {
          title: t("CoolPeel®", "كول بيل (CoolPeel®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Mode CO₂ très superficiel à récupération plus rapide.",
            "نمط CO₂ سطحي لطيف بفترة تعافٍ أقصر.",
          ),
          path: "specialites/dermatologie-esthetique-laser/coolpeel",
        },
        {
          title: t("Laser Frax®", "ليزر فراكس (Laser Frax®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Laser fractionné non ablatif respectant la surface cutanée.",
            "ليزر جزئي غير استئصالي يحافظ على سطح البشرة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/laser-frax",
        },
        {
          title: t("Microneedling médical", "الوخز بالإبر الدقيقة"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Option mécanique adaptée aux phototypes mats pour les cicatrices d’acné.",
            "خيار ميكانيكي ملائم للبشرة السمراء لعلاج ندبات حب الشباب.",
          ),
          path: "specialites/dermatologie-esthetique-laser/microneedling",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan laser ablatif", "تقييم الليزر"),
      title: t(
        "Évaluer le laser CO₂ au Centre de Dermatologie Dr. Zanouni à Kénitra",
        "استشارة ليزر CO₂ في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Vérifiez avec le médecin si votre peau et la saison permettent un resurfaçage CO₂ ou une alternative plus douce.",
        "تحققوا مع الطبيب من ملاءمة بشرتكم والتوقيت المناسب لهذا الإجراء أو لبدائله الأخف.",
      ),
    },
  },
  {
    slug: "coolpeel",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "CoolPeel® (laser CO₂ doux) à Kénitra | Dr. Zanouni",
      "تقنية CoolPeel® بالليزر في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations sur CoolPeel® : resurfaçage CO₂ très superficiel à suites légères (texture, pores, éclat). Disponibilité à confirmer au Centre Dr. Zanouni à Kénitra.",
      "معلومات حول تقنية CoolPeel® لتجديد سطح البشرة بليزر CO₂ الخفيف وبفترة تعافٍ قصيرة. تأكيد التوفر في مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "CoolPeel® (resurfaçage CO₂ superficiel)",
      "كول بيل CoolPeel® (تجديد البشرة اللطيف)",
    ),
    breadcrumbLabel: t("CoolPeel®", "كول بيل CoolPeel®"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Un resurfaçage superficiel par impulsions CO₂ ultra-courtes visant à lisser le grain de peau avec moins d’échauffement profond. Disponibilité et indication à confirmer à Kénitra.",
      "تقنية لتجديد الطبقة السطحية للبشرة بنبضات CO₂ فائقة القصر لتقليل الحرارة الزائدة وتقصير فترة التعافي؛ ويُؤكد توفرها وملاءمتها في القنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration d’un faisceau laser CO₂ à impulsions courtes ciblant l’épiderme superficiel",
      "رسم توضيحي لنبضات ليزر خفيفة تستهدف الطبقة السطحية للبشرة",
    ),
    secondaryImage: "/images/journal-acne-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant les soins apaisants après un resurfaçage laser léger",
      "صورة توضيحية لمستحضرات التهدئة والترطيب بعد الليزر السطحي",
    ),
    reassurancePoints: [
      t("Impulsions CO₂ ultra-courtes", "نبضات فائقة القصر تقلل الحرارة الجانبية"),
      t("Suites réduites (24 à 72 h)", "فترة تعافٍ قصيرة غالباً (24 إلى 72 ساعة)"),
      t("Disponibilité à confirmer au cabinet", "تأكيد التوفر والملاءمة مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe technologique", "آلية العمل"),
      title: t("Qu’est-ce que le CoolPeel® par rapport à un laser CO₂ classique ?", "ما هو CoolPeel® وما فرقه عن ليزر CO₂ التقليدي؟"),
      definition: t(
        "CoolPeel® désigne un mode de réglage spécifique sur certains lasers CO₂ fractionnés utilisant des impulsions très brèves et une énergie maîtrisée. Il cible uniquement les couches les plus superficielles de l’épiderme en limitant la diffusion thermique dans le derme profond, ce qui réduit l’œdème, la durée de cicatrisation et le risque pigmentaire par rapport à un resurfaçage CO₂ profond.",
        "يعتمد CoolPeel® على ضبط خاص في بعض أجهزة ليزر CO₂ الجزئية يطلق نبضات قصيرة جداً تركز على الطبقة السطحية من البشرة دون تسخين عميق مفرط للأدمة، مما يقلل التورم ومدة الاحمرار ومخاطر التصبغ مقارنة بالليزر العميق.",
      ),
      keyPoints: [
        {
          title: t("Grain de peau et pores", "ملمس البشرة والمسام"),
          description: t(
            "Vise l’amélioration de la texture cutanée, de l’éclat du teint, des pores dilatés et des ridules très superficielles.",
            "يستهدف تنعيم الملمس، تضييق المسام الظاهرة، وتقليل الخطوط الدقيقة السطحية.",
          ),
        },
        {
          title: t("Suites plus légères", "تعافٍ أسرع وأخف"),
          description: t(
            "Pas de suintement lourd : rougeur modérée et sensation de peau sèche ou légèrement rugueuse (« papier de verre fin ») pendant 2 à 3 jours.",
            "احمرار خفيف وملمس جاف دقيق يزول عادة خلال يومين إلى ثلاثة أيام دون إفرازات.",
          ),
        },
        {
          title: t("Limites sur cicatrices profondes", "الحدود مع الندبات العميقة"),
          description: t(
            "Son action restant superficielle, des cicatrices en creux marquées peuvent nécessiter un traitement plus profond ou plusieurs séances.",
            "نظراً لسطحيته، قد لا يكفي وحده للندبات الغائرة جداً التي تتطلب عمقاً أكبر أو جلسات متعددة.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Dans quels cas envisager CoolPeel® à Kénitra ?", "متى يُناقش خيار CoolPeel® في القنيطرة؟"),
      intro: t(
        "L’examen dermatologique vérifie si votre besoin relève de cette approche légère ou d’une autre technologie :",
        "يحدد الفحص السريري ما إذا كان هذا النمط الخفيف كافياً أم يلزم إجراء أعمق:",
      ),
      signs: [
        t(
          "Teint terne, irrégularités superficielles de texture et pores dilatés.",
          "بهتان البشرة، خشونة الملمس السطحي واتساع المسام.",
        ),
        t(
          "Ridules débutantes du visage sur patient souhaitant une éviction sociale très courte.",
          "خطوط دقيقة مبكرة مع الرغبة في العودة السريعة للعمل والأنشطة.",
        ),
        t(
          "Entretien léger post-acné lorsque les marques sont principalement superficielles.",
          "عناية تكميلية بعد حب الشباب إذا كانت الآثار سطحية بالأساس.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل الجلسة"),
      title: t("Déroulement d’une séance et suites normales", "كيف تجري الجلسة وما بعدها؟"),
      intro: t(
        "Réalisée au cabinet après évaluation du phototype et préparation de la peau.",
        "تُجرى الجلسة في العيادة بعد فحص نمط البشرة واستبعاد الموانع.",
      ),
      axes: [
        {
          title: t("1. Crème anesthésiante éventuelle", "1. تحضير مريح للبشرة"),
          description: t(
            "Nettoyage complet du visage et application optionnelle d’une crème anesthésiante topique pour un confort optimal.",
            "تنظيف البشرة بالكامل مع إمكانية وضع كريم مخدر موضعي قبل البدء.",
          ),
        },
        {
          title: t("2. Passage rapide par impulsions courtes", "2. تمرير سريع بنبضات قصيرة"),
          description: t(
            "Balayage homogène de la zone ciblée ; un léger picotement ou chaleur brève est ressenti.",
            "توزيع متساوٍ للنبضات على المنطقة المحددة مع إحساس خفيف وعابر بالدفء.",
          ),
        },
        {
          title: t("3. Suites de 24 à 72 heures", "3. التعافي خلال 24 إلى 72 ساعة"),
          description: t(
            "Aspect légèrement rosé façon coup de soleil modéré et fine rugosité transitoire disparaissant avec l’hydratation.",
            "احمرار خفيف كاحمرار الشمس البسيط وجفاف سطحي مؤقت يهدأ بالترطيب الطبي.",
          ),
        },
        {
          title: t("4. Choix entre CoolPeel® et CO₂ classique", "4. المقارنة مع ليزر CO₂ العميق"),
          description: t(
            "Pour un relissage profond des rides ou cicatrices marquées, un resurfaçage CO₂ standard ou un laser non ablatif Frax® est comparé en consultation.",
            "للندبات العميقة أو التجاعيد الواضحة، يُقارن مع ليزر CO₂ الكلاسيكي أو ليزر Frax® في الاستشارة.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/resurfacage-laser-co2",
          relatedLabel: t("Comparer avec le laser CO₂ classique", "مقارنة مع ليزر CO₂ الكلاسيكي"),
        },
      ],
      medicalNote: t(
        "La disponibilité de la technologie CoolPeel® au cabinet doit être confirmée au préalable ; sur peau mate ou bronzée, la protection solaire stricte reste indispensable.",
        "يُرجى تأكيد توفر تقنية CoolPeel® لدى العيادة مسبقاً؛ وتظل الحماية الصارمة من الشمس ضرورية لجميع أنماط البشرة.",
      ),
    },
    precautions: {
      eyebrow: t("Avant & après", "الاحتياطات"),
      title: t("Contre-indications et précautions", "موانع الاستعمال وإرشادات ما بعد الجلسة"),
      intro: t(
        "Même léger, ce laser agit par énergie lumineuse sur l’épiderme :",
        "رغم لطفه، يتطلب هذا الليزر الالتزام بالضوابط التالية:",
      ),
      items: [
        {
          title: t("Contre-indications à signaler", "الموانع الطبية"),
          description: t(
            "Grossesse, allaitement, bronzage récent, herpès actif, acné inflammatoire en poussée ou prise récente d’isotrétinoïne.",
            "الحمل والرضاعة، الاسمرار الحديث، الهربس أو حب الشباب الملتهب النشط، أو الإيزوتريتينوين الحديث.",
          ),
        },
        {
          title: t("Hydratation réparatrice douce", "ترطيب مرمم لطيف"),
          description: t(
            "Évitez acides exfoliants, rétinoïdes et gommages pendant au moins 7 à 10 jours ; utilisez uniquement nettoyant doux et crème apaisante.",
            "أوقفوا المقشرات والريتينويدات لمدة أسبوع إلى عشرة أيام واستعملوا مرطباً مرمماً فقط.",
          ),
        },
        {
          title: t("Photoprotection SPF 50+ quotidienne", "واقي شمس SPF 50+ يومياً"),
          description: t(
            "Indispensable dès le lendemain pour prévenir toute tache pigmentaire sous le soleil du Maroc.",
            "ضروري يومياً بدءاً من اليوم التالي لتفادي أي تصبغ تفاعلي تحت شمس المغرب.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur CoolPeel®", "أسئلتكم حول تقنية CoolPeel®"),
      items: [
        {
          question: t(
            "Peut-on se maquiller le lendemain d’un CoolPeel® ?",
            "هل يمكن وضع المكياج في اليوم التالي لجلسة CoolPeel®؟",
          ),
          answer: t(
            "Le médecin précise le délai exact selon la réaction de votre peau, souvent dès que l’épiderme est apaisé (généralement après 24 à 48 h avec des produits non irritants).",
            "يحدد الطبيب التوقيت الدقيق حسب استجابة البشرة، وغالباً ما يُسمح به بعد 24 إلى 48 ساعة باستخدام مستحضرات لطيفة.",
          ),
        },
        {
          question: t(
            "Combien de séances sont recommandées ?",
            "كم عدد الجلسات الموصى به عادة؟",
          ),
          answer: t(
            "Comme l’acte est très superficiel, un protocole de 2 à 3 séances espacées de 4 à 6 semaines est souvent discuté.",
            "نظراً للطابع السطحي للجلسة، غالباً ما يُناقش برنامج من جلستين إلى ثلاث جلسات متباعدة بنحو شهر.",
          ),
        },
        {
          question: t(
            "Est-ce douloureux ?",
            "هل الإجراء مؤلم؟",
          ),
          answer: t(
            "Avec une crème anesthésiante topique et un refroidissement adapté, la gêne reste modérée et brève.",
            "مع استخدام كريم مخدر موضعي وتبريد مناسب، يكون الإحساس محتملاً وخفيفاً جداً.",
          ),
        },
        {
          question: t(
            "Quelle différence avec Edge ONE® Polish ou LaserMD Ultra® ?",
            "ما الفرق بينه وبين Edge ONE® Polish أو LaserMD Ultra®؟",
          ),
          answer: t(
            "CoolPeel® et Edge ONE® Polish sont des modes superficiels sur lasers CO₂, tandis que LaserMD Ultra® utilise un laser thulium 1927 nm non ablatif. Le choix dépend de l’appareil présent et de votre peau.",
            "كل من CoolPeel® و Edge ONE® Polish أنماط سطحية ضمن أجهزة ليزر CO₂، بينما يعتمد LaserMD Ultra® على ليزر ثوليوم 1927 نانومتر غير استئصالي.",
          ),
        },
        {
          question: t(
            "Ce protocole est-il disponible au cabinet ?",
            "هل هذه التقنية متوفرة في العيادة؟",
          ),
          answer: t(
            "La disponibilité de CoolPeel® et des alternatives équivalentes au cabinet est à confirmer directement auprès du secrétariat à Kénitra.",
            "يُرجى تأكيد توفر تقنية CoolPeel® أو البدائل المماثلة مباشرة لدى العيادة بالقنيطرة.",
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
          "American Academy of Dermatology (AAD) — Superficial fractional CO₂ laser protocols",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — بروتوكولات ليزر CO₂ السطحي",
        ),
        t(
          "Société Française de Dermatologie (SFD) — Lasers fractionnés et gestion des suites",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الليزر الجزئي وإدارة ما بعد الجلسة",
        ),
      ],
    },
    related: {
      eyebrow: t("Technologies proches", "روابط ذات صلة"),
      title: t("Autres soins de resurfaçage et texture", "تقنيات أخرى لتجديد البشرة"),
      items: [
        {
          title: t("Resurfaçage au laser CO₂", "تجديد البشرة بليزر CO₂"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Approche ablative plus profonde pour cicatrices et rides marquées.",
            "تقنية أعمق للندبات الواضحة والتجاعيد المترسخة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/resurfacage-laser-co2",
        },
        {
          title: t("Edge ONE® Polish", "إيدج وان بوليش (Edge ONE® Polish)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Autre mode de resurfaçage doux par laser CO₂ fractionné.",
            "نمط آخر لتجديد سطح البشرة اللطيف بليزر CO₂.",
          ),
          path: "specialites/dermatologie-esthetique-laser/edge-one-polish",
        },
        {
          title: t("Peelings chimiques médicaux", "التقشير الكيميائي الطبي"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Exfoliation chimique contrôlée pour l’éclat et les taches.",
            "تقشير طبي مدروس لإشراقة البشرة وتخفيف البقع.",
          ),
          path: "specialites/dermatologie-esthetique-laser/peelings-chimiques",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Avis technologique", "استشارة الليزر"),
      title: t(
        "Vérifier la disponibilité de CoolPeel® au Centre Dr. Zanouni à Kénitra",
        "استشارة تقنية CoolPeel® في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Consultez le dermatologue pour choisir l’option la plus sûre pour la texture de votre peau.",
        "استشيروا الطبيب لاختيار التقنية الأنسب لملمس بشرتكم ولونها.",
      ),
    },
  },
  {
    slug: "edge-one-polish",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Edge ONE® Polish à Kénitra | Dr. Zanouni",
      "تقنية Edge ONE® Polish في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations sur Edge ONE® Polish : lissage doux de la texture cutanée par laser CO₂ fractionné. Disponibilité à confirmer au Centre Dr. Zanouni à Kénitra.",
      "معلومات طبية حول تقنية Edge ONE® Polish لتحسين ملمس البشرة بالليزر الجزئي اللطيف. تأكيد التوفر لدى عيادة الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Edge ONE® Polish (lissage laser doux)",
      "إيدج وان بوليش (Edge ONE® Polish)",
    ),
    breadcrumbLabel: t("Edge ONE® Polish", "Edge ONE® Polish"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Approche de resurfaçage fractionné superficiel visant à affiner le grain de peau et l’éclat avec une récupération maîtrisée. Disponibilité à confirmer auprès du cabinet à Kénitra.",
      "إجراء سطحي لطيف بليزر CO₂ الجزئي لتحسين نعومة البشرة وإشراقتها مع فترة تعافٍ محدودة؛ يُرجى تأكيد توفره وملاءمته في القنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration d’un resurfaçage cutané doux par laser fractionné superficiel",
      "رسم توضيحي لتجديد سطح البشرة بليزر جزئي لطيف",
    ),
    secondaryImage: "/images/journal-pigmentation-nature-morte.webp",
    secondaryImageAlt: t(
      "Nature morte illustrant l’hydratation et la protection solaire post-resurfaçage",
      "صورة توضيحية للعناية المرطبة والواقي الشمسي بعد الليزر",
    ),
    reassurancePoints: [
      t("Ciblage épidermique superficiel", "تركيز على الطبقة السطحية للبشرة"),
      t("Texture, pores & ridules fines", "تحسين الملمس والمسام والخطوط الدقيقة"),
      t("Disponibilité à confirmer au cabinet", "تأكيد التوفر والملاءمة مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe de l’acte", "آلية العمل"),
      title: t("Qu’est-ce que le protocole Edge ONE® Polish ?", "ما هو إجراء Edge ONE® Polish؟"),
      definition: t(
        "Edge ONE® Polish correspond à un réglage superficiel réalisé sur la plateforme laser CO₂ fractionné Edge ONE®. En délivrant des micro-impulsions rapides à faible profondeur, il stimule un renouvellement épidermique homogène sans nécessiter l’éviction sociale prolongée d’un resurfaçage ablatif profond.",
        "يشير Edge ONE® Polish إلى نمط علاجي سطحي على جهاز ليزر CO₂ الجزئي يهدف إلى تجديد الطبقة الخارجية من البشرة بنبضات دقيقة وسريعة دون التسبب في فترة نقاهة طويلة كالتي يتطلبها الليزر العميق.",
      ),
      keyPoints: [
        {
          title: t("Amélioration du grain de peau", "تنعيم ملمس البشرة"),
          description: t(
            "Vise à atténuer les irrégularités superficielles, l’aspect terne et les pores légèrement dilatés.",
            "يساعد على تقليل خشونة السطح وتحسين مظهر المسام وإشراقة الوجه.",
          ),
        },
        {
          title: t("Action superficielle mesurée", "تأثير سطحي متوازن"),
          description: t(
            "Les suites sont généralement limitées à quelques jours d’érythème léger et de fine desquamation sèche.",
            "تقتصر الآثار المتوقعة عادة على احمرار خفيف وتقشر سطحي بسيط لبضعة أيام.",
          ),
        },
        {
          title: t("Adaptation au phototype", "مراعاة لون البشرة"),
          description: t(
            "Sur les peaux mates (III à V), les paramètres doivent rester prudents et toujours couplés à une photoprotection SPF 50+.",
            "في البشرة القمحية والسمراء، تُضبط الطاقة بحذر شديد مع التزام تام بواقي الشمس SPF 50+.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications principales", "الاستطبابات"),
      title: t("Dans quels cas envisager Edge ONE® Polish à Kénitra ?", "متى يُناقش خيار Edge ONE® Polish في القنيطرة؟"),
      intro: t(
        "Le dermatologue vérifie si ce lissage léger répond à votre objectif ou s’il faut privilégier un autre appareil :",
        "يتأكد الطبيب خلال الاستشارة من ملاءمة هذا الإجراء لبشرتكم:",
      ),
      signs: [
        t(
          "Peau présentant de fines irrégularités de surface ou un manque d’éclat.",
          "بشرة تعاني من تفاوت سطحي خفيف في الملمس أو بهتان.",
        ),
        t(
          "Ridules débutantes et signes modérés d’exposition solaire.",
          "خطوط دقيقة مبكرة وتأثيرات شمسية سطحية.",
        ),
        t(
          "Besoin de comparer les options disponibles au cabinet (laser fractionné, peelings ou microneedling).",
          "الرغبة في مقارنة الخيارات المتوفرة بالعيادة كالتقشير أو الليزر الجزئي أو الوخز الدقيق.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole médical", "مراحل الجلسة"),
      title: t("Déroulement et suites du soin", "كيف تجري الجلسة وما بعد الإجراء؟"),
      intro: t(
        "Acte encadré en cabinet avec préparation cutanée et consignes post-laser précises.",
        "إجراء طبي مضبوط يتطلب تحضيراً بسيطاً والتزاماً بتعليمات التعافي.",
      ),
      axes: [
        {
          title: t("1. Examen du phototype et préparation", "1. فحص نمط البشرة والاستعداد"),
          description: t(
            "Vérification de l’absence de bronzage récent et préparation topique éventuelle selon la carnation.",
            "التأكد من خلو البشرة من الاسمرار الحديث وتحضيرها موضعياً عند اللزوم.",
          ),
        },
        {
          title: t("2. Application de la pièce à main fractionnée", "2. تمرير الليزر الجزئي اللطيف"),
          description: t(
            "Passage contrôlé après crème anesthésiante éventuelle et refroidissement par air froid.",
            "تطبيق متجانس للنبضات مع إمكانية استخدام كريم مخدر مسبق وتبريد هوائي.",
          ),
        },
        {
          title: t("3. Suites normales (2 à 4 jours)", "3. التعافي المتوقع (يومان إلى 4 أيام)"),
          description: t(
            "Sensation de chaleur pendant quelques heures, rougeur modérée et micro-desquamation discrète.",
            "دفء عابر لساعات يليه احمرار خفيف وتقشر دقيق غير مزعج.",
          ),
        },
        {
          title: t("4. Alternatives si le dispositif diffère", "4. البدائل المتاحة عند اللزوم"),
          description: t(
            "Si vous recherchez un lissage non ablatif sans aucune desquamation ou un soin d’entretien doux, d’autres options comme Laser Genesis® ou les peelings existent.",
            "إذا كنتم تفضلون إجراءً دون أي تقشر سطحي، يمكن مناقشة Laser Genesis® أو التقشير الطبي اللطيف.",
          ),
          relatedPath: "specialites/dermatologie-esthetique-laser/laser-genesis",
          relatedLabel: t("Découvrir Laser Genesis®", "التعرف على Laser Genesis®"),
        },
      ],
      medicalNote: t(
        "La présence et la disponibilité de la plateforme Edge ONE® doivent être confirmées auprès du cabinet ; le médecin vous oriente vers l’équipement le mieux adapté.",
        "يُرجى تأكيد توفر جهاز Edge ONE® لدى العيادة، وسيوجهكم الطبيب إلى التقنية الأنسب لحالتكم.",
      ),
    },
    precautions: {
      eyebrow: t("Précautions", "الاحتياطات"),
      title: t("Contre-indications et soins après la séance", "موانع الاستعمال والعناية بعد الجلسة"),
      intro: t(
        "Comme tout acte laser CO₂, la protection contre les UV et l’hydratation sont primordiales :",
        "تُعد الوقاية من الشمس والترطيب المرمم ركيزتين بعد أي ليزر جزئي:",
      ),
      items: [
        {
          title: t("Contre-indications médicales", "الموانع الطبية"),
          description: t(
            "Grossesse, allaitement, bronzage récent, herpès labial actif, infection cutanée ou traitement récent par isotrétinoïne.",
            "الحمل والرضاعة، الاسمرار الشمسي الحديث، الهربس النشط، أو تناول الإيزوتريتينوين مؤخراً.",
          ),
        },
        {
          title: t("Crème apaisante sans actifs irritants", "كريم مرمم دون مقشرات"),
          description: t(
            "Suspendez rétinol, acides de fruits et gommages pendant au moins une semaine.",
            "تجنبوا الريتينول وأحماض الفواكه والمقشرات لمدة أسبوع على الأقل.",
          ),
        },
        {
          title: t("Écran SPF 50+ systématique", "واقي شمس SPF 50+ باستمرار"),
          description: t(
            "Application quotidienne rigoureuse pour prévenir toute tache pigmentaire post-inflammatoire.",
            "الالتزام اليومي بالواقي الشمسي لتفادي التصبغات التفاعلية.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur Edge ONE® Polish", "أسئلتكم حول Edge ONE® Polish"),
      items: [
        {
          question: t(
            "Quelle est la différence avec un resurfaçage CO₂ profond ?",
            "ما الفرق بينه وبين تقشير CO₂ العميق؟",
          ),
          answer: t(
            "Le mode « Polish » reste volontairement très superficiel pour raccourcir les suites, alors que le resurfaçage CO₂ classique agit plus en profondeur sur des cicatrices ou rides marquées avec une éviction de 5 à 10 jours.",
            "يقتصر هذا النمط على السطح لتقصير فترة النقاهة، بينما يتعمق ليزر CO₂ التقليدي أكثر لعلاج الندبات والتجاعيد الواضحة مع فترة تعافٍ أطول.",
          ),
        },
        {
          question: t(
            "Faut-il plusieurs séances ?",
            "هل يتطلب الأمر عدة جلسات؟",
          ),
          answer: t(
            "Oui, souvent 2 à 3 séances espacées d’environ un mois selon l’objectif et l’évaluation du dermatologue.",
            "نعم، غالباً ما يُقترح برنامج من جلستين إلى ثلاث جلسات متباعدة بنحو شهر.",
          ),
        },
        {
          question: t(
            "Est-ce adapté aux peaux mates ?",
            "هل يناسب البشرة القمحية أو السمراء؟",
          ),
          answer: t(
            "Uniquement après évaluation médicale du phototype, hors saison très ensoleillée et avec une photoprotection SPF 50+ stricte.",
            "فقط بعد تقييم الطبيب للون البشرة، وخارج فترات الشمس القوية مع حماية صارمة.",
          ),
        },
        {
          question: t(
            "Peut-on traiter des cicatrices profondes d’acné avec ce mode ?",
            "هل يكفي هذا الإجراء لندبات حب الشباب العميقة؟",
          ),
          answer: t(
            "Les cicatrices profondes répondent généralement mieux à un laser fractionné plus intense (CO₂ classique, Frax®) ou au microneedling RF.",
            "تستجيب الندبات العميقة عادة بشكل أفضل للتقنيات الأعمق مثل CO₂ الكلاسيكي أو Frax® أو الوخز بالترددات الراديوية.",
          ),
        },
        {
          question: t(
            "Comment savoir si l’appareil est disponible au cabinet ?",
            "كيف أتحقق من توفر الجهاز في العيادة؟",
          ),
          answer: t(
            "Contactez directement le cabinet à Kénitra pour confirmer la disponibilité exacte des plateformes laser.",
            "تواصلوا مباشرة مع عيادة القنيطرة لتأكيد الأجهزة المتوفرة حالياً.",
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
          "Société Française de Dermatologie (SFD) — Lasers CO₂ fractionnés superficiels",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — ليزر CO₂ الجزئي السطحي",
        ),
        t(
          "American Academy of Dermatology (AAD) — Laser skin resurfacing safety",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — ضوابط الأمان في تجديد البشرة بالليزر",
        ),
      ],
    },
    related: {
      eyebrow: t("Technologies proches", "روابط ذات صلة"),
      title: t("Autres soins laser et texture", "تقنيات ليزر وبشرة مرتبطة"),
      items: [
        {
          title: t("CoolPeel®", "كول بيل (CoolPeel®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Autre mode CO₂ superficiel à récupération rapide.",
            "نمط CO₂ سطحي آخر بفترة تعافٍ قصيرة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/coolpeel",
        },
        {
          title: t("Resurfaçage au laser CO₂", "تجديد البشرة بليزر CO₂"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Protocole ablatif plus profond pour cicatrices marquées.",
            "بروتوكول أعمق للندبات الواضحة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/resurfacage-laser-co2",
        },
        {
          title: t("Laser Genesis®", "ليزر جينيسيس (Laser Genesis®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Laser Nd:YAG non ablatif très doux sans aucune éviction.",
            "ليزر غير استئصالي لطيف دون تقشر أو فترة نقاهة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/laser-genesis",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Renseignements laser", "استشارة الليزر"),
      title: t(
        "Confirmer la disponibilité au Centre Dr. Zanouni à Kénitra",
        "التحقق من توفر تقنيات الليزر في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Prenez rendez-vous pour choisir la technique de lissage la mieux adaptée à votre peau.",
        "احجزوا موعداً لتقييم بشرتكم واختيار الإجراء الأنسب والأكثر أماناً.",
      ),
    },
  },
  {
    slug: "cutera-excel-v",
    pillarSlug: "dermatologie-esthetique-laser",
    kind: "procedure",
    metaTitle: t(
      "Laser Cutera Excel V® à Kénitra | Dr. Zanouni",
      "ليزر Cutera Excel V® في القنيطرة | د. الزنوني",
    ),
    metaDescription: t(
      "Informations sur le laser vasculaire et pigmentaire Cutera Excel V® (rougeurs, couperose, taches). Disponibilité à confirmer au Centre Dr. Zanouni à Kénitra.",
      "معلومات طبية حول ليزر Cutera Excel V® لعلاج الشعيرات الدموية والاحمرار والتصبغات. تأكيد التوفر لدى مركز الدكتور الزنوني بالقنيطرة.",
    ),
    title: t(
      "Laser Cutera Excel V® (vasculaire & pigmentaire)",
      "ليزر كوتيرا إكسل في (Cutera Excel V®)",
    ),
    breadcrumbLabel: t("Cutera Excel V®", "Cutera Excel V®"),
    eyebrow: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
    heroIntro: t(
      "Plateforme laser à double longueur d’onde (532 nm et 1064 nm) ciblant certains vaisseaux dilatés, rougeurs de couperose et taches pigmentaires. Disponibilité à confirmer à Kénitra.",
      "جهاز ليزر مزدوج الطول الموجي (532 و1064 نانومتر) يستهدف الشعيرات الدموية الظاهرة واحمرار الوردية وبعض التصبغات؛ ويُؤكد توفره وملاءمته في القنيطرة.",
    ),
    heroImage: "/images/illustration-laser.webp",
    heroImageAlt: t(
      "Illustration du ciblage sélectif de l’hémoglobine et de la mélanine par laser vasculaire",
      "رسم توضيحي لاستهداف الأوعية الدموية الدقيقة والتصبغات بالليزر الطبي",
    ),
    secondaryImage: "/images/affection-inflammation-3d.webp",
    secondaryImageAlt: t(
      "Illustration médicale des capillaires dilatés et rougeurs cutanées superficielles",
      "رسم طبي يوضح الشعيرات السطحية المتوسعة في حالات الاحمرار والوردية",
    ),
    reassurancePoints: [
      t("Double longueur d’onde 532 / 1064 nm", "طولان موجيان 532 و1064 نانومتر"),
      t("Ciblage vasculaire & pigmentaire", "علاج الأوعية الدقيقة وبعض التصبغات"),
      t("Disponibilité à confirmer au cabinet", "تأكيد التوفر والملاءمة مع الطبيب"),
    ],
    understand: {
      eyebrow: t("Principe physique", "آلية العمل"),
      title: t("Comment fonctionne le laser Cutera Excel V® ?", "كيف يعمل ليزر Cutera Excel V®؟"),
      definition: t(
        "Le système Cutera Excel V® associe deux longueurs d’onde complémentaires : le KTP 532 nm (absorbé fortement par l’oxyhémoglobine et la mélanine superficielle pour les fins vaisseaux rouges et lentigos) et le Nd:YAG 1064 nm (pénétrant plus profondément pour les vaisseaux bleutés ou plus épais et mieux toléré sur les phototypes plus foncés). Un refroidissement par contact en saphir protège l’épiderme pendant les tirs.",
        "يجمع نظام Cutera Excel V® بين طولين موجيين: 532 نانومتر المناسب للشعيرات الحمراء السطحية وبعض البقع الشمسية، و1064 نانومتر الذي يصل لعمق أكبر للأوعية الزرقاء والأكثر سماكة مع أمان أفضل على البشرة القمحية، وذلك مع تبريد سطحي لحماية البشرة.",
      ),
      keyPoints: [
        {
          title: t("Lésions vasculaires ciblées", "الآفات الوعائية المستهدفة"),
          description: t(
            "Télangiectasies du visage (couperose des ailes du nez et des joues), érythrose de la rosacée, petits angiomes rubis ou certaines varicosités superficielles.",
            "شعيرات الوجه المتوسعة، احمرار الوردية، والوحمات الكرزية الصغيرة.",
          ),
        },
        {
          title: t("Lésions pigmentaires bénignes", "البقع الصبغية الحميدة"),
          description: t(
            "Lentigos solaires bien délimités après vérification dermatoscopique qu’il ne s’agit pas d’une lésion atypique.",
            "بعض البقع الشمسية المحددة بعد التأكد بمنظار الجلد من سلامتها التامة.",
          ),
        },
        {
          title: t("Vigilance sur phototypes III à V", "الحذر مع البشرة القمحية والسمراء"),
          description: t(
            "Le 532 nm étant absorbé par la mélanine, son usage impose une peau strictement non bronzée et un choix très précis des paramètres.",
            "نظراً لامتصاص الميلانين لطول 532 نانومتر، يجب عدم وجود أي اسمرار حديث وضبط الإعدادات بدقة.",
          ),
        },
      ],
    },
    whenToConsult: {
      eyebrow: t("Indications cliniques", "الاستطبابات"),
      title: t("Dans quels cas envisager Cutera Excel V® à Kénitra ?", "متى يُناقش ليزر Cutera Excel V® في القنيطرة؟"),
      intro: t(
        "Un diagnostic médical préalable écarte toute lésion pigmentée suspecte ou insuffisance veineuse profonde :",
        "يسبق الجلسة فحص طبي للتأكد من تشخيص الشعيرات أو التصبغات:",
      ),
      signs: [
        t(
          "Petits vaisseaux rouges visibles sur les joues ou les ailes du nez (couperose, rosacée stabilisée).",
          "شعيرات دموية حمراء واضحة على الخدين أو جانبي الأنف.",
        ),
        t(
          "Rougeurs diffuses résistantes aux soins topiques de la rosacée.",
          "احمرار مستمر في الوجه لم يزل بالكريمات وحدها.",
        ),
        t(
          "Petits angiomes stellaires ou taches solaires bénignes vérifiées au dermatoscope.",
          "بقع شمسية حميدة أو نقاط وعائية صغيرة مفحوصة بالمنظار الجلدي.",
        ),
      ],
    },
    careAndTreatments: {
      eyebrow: t("Protocole & suites", "مراحل الجلسة"),
      title: t("Déroulement d’une séance et suites normales", "كيف تجري الجلسة وما المتوقع بعدها؟"),
      intro: t(
        "L’acte se réalise sans anesthésie grâce au refroidissement intégré, sur une peau parfaitement démaquillée et non bronzée.",
        "تُجرى الجلسة غالباً دون تخدير بفضل التبريد المدمج، على بشرة نظيفة وغير مسمرة.",
      ),
      axes: [
        {
          title: t("1. Examen dermatoscopique et paramétrage", "1. الفحص بالمنظار وضبط الجهاز"),
          description: t(
            "Choix de la longueur d’onde (532 vs 1064 nm) et de la taille de spot selon le calibre du vaisseau ou la tache, avec lunettes de protection.",
            "اختيار الطول الموجي المناسب لحجم الوعاء أو البقعة مع ارتداء النظارات الواقية.",
          ),
        },
        {
          title: t("2. Impulsions ciblées avec refroidissement", "2. النبضات الموجهة مع التبريد"),
          description: t(
            "Sensation brève de pincement chaud lors du tir ; les vaisseaux traités peuvent soit disparaître aussitôt, soit devenir temporairement plus foncés avant de se résorber.",
            "إحساس سريع بلسعة دافئة، وقد يتلاشى الوعاء فوراً أو يغمق مؤقتاً قبل أن يمتصه الجسم.",
          ),
        },
        {
          title: t("3. Suites normales (2 à 7 jours)", "3. التعافي المتوقع"),
          description: t(
            "Rougeur et léger œdème localisé possibles pendant 24 à 72 h ; sur les taches pigmentées, un assombrissement transitoire précède une fine desquamation.",
            "احمرار وتورم خفيف ليوم إلى ثلاثة أيام؛ وفي التصبغات تغمق البقعة مؤقتاً ثم تتقشر بلطف.",
          ),
        },
        {
          title: t("4. Complémentarité avec la rosacée médicale", "4. التكامل مع علاج الوردية"),
          description: t(
            "Dans la rosacée, le laser traite les vaisseaux déjà dilatés mais ne remplace pas le traitement médical et la photoprotection qui préviennent les poussées.",
            "في الوردية، يعالج الليزر الشعيرات المتوسعة لكنه يكمل العلاج الطبي والوقاية من الشمس ولا يغني عنهما.",
          ),
          relatedPath: "specialites/dermatologie-medicale/rosacee",
          relatedLabel: t("Voir la prise en charge de la rosacée", "الاطلاع على علاج الوردية"),
        },
      ],
      medicalNote: t(
        "La disponibilité de l’appareil Cutera Excel V® est à confirmer auprès du cabinet ; un entretien périodique peut être nécessaire dans la couperose évolutive.",
        "يُرجى تأكيد توفر جهاز Cutera Excel V® لدى العيادة؛ وقد تتطلب بعض حالات الاحمرار جلسات صيانة متباعدة.",
      ),
    },
    precautions: {
      eyebrow: t("Avant & après", "الاحتياطات"),
      title: t("Contre-indications et consignes", "موانع الاستعمال وإرشادات السلامة"),
      intro: t(
        "Une peau bronzée constitue la principale contre-indication temporaire aux lasers vasculaires et pigmentaires :",
        "يمثل الاسمرار الشمسي الحديث أبرز مانع مؤقت لهذا النوع من الليزر:",
      ),
      items: [
        {
          title: t("Pas de bronzage ni d’autobronzant", "تجنب الشمس والتسمير قبل وبعد الجلسة"),
          description: t(
            "Évitez toute exposition solaire sans protection et tout autobronzant 3 à 4 semaines avant et après la séance.",
            "تجنبوا التعرض للشمس أو مستحضرات التسمير لمدة 3 إلى 4 أسابيع قبل الجلسة وبعدها.",
          ),
        },
        {
          title: t("Contre-indications médicales", "الموانع الطبية"),
          description: t(
            "Grossesse (principe de précaution), prise de médicaments photosensibilisants, herpès ou infection active, lésion pigmentée non vérifiée.",
            "الحمل احتياطياً، الأدوية المحسّسة للضوء، العدوى النشطة، أو أي بقعة صبغية غير مفحوصة طبياً.",
          ),
        },
        {
          title: t("Éviter la chaleur et protéger par SPF 50+", "تجنب الحرارة وحماية SPF 50+"),
          description: t(
            "Pas de hammam, sauna ni sport intense pendant 48 h (qui vasodilatent les capillaires) et port quotidien d’un SPF 50+.",
            "تجنبوا الحمام الساخن والساونا والرياضة العنيفة ليومين، مع الالتزام بواقي شمس SPF 50+.",
          ),
        },
      ],
    },
    faq: {
      eyebrow: t("Questions fréquentes", "الأسئلة الشائعة"),
      title: t("Vos questions sur Cutera Excel V®", "أسئلتكم حول ليزر Cutera Excel V®"),
      items: [
        {
          question: t(
            "Combien de séances faut-il pour la couperose ?",
            "كم جلسة تلزم عادة للشعيرات الدموية أو الكوبيروز؟",
          ),
          answer: t(
            "Souvent 2 à 4 séances espacées de 4 à 6 semaines sont nécessaires selon l’étendue et le calibre des vaisseaux.",
            "غالباً ما يلزم ما بين جلستين إلى 4 جلسات متباعدة كل 4 إلى 6 أسابيع بحسب كثافة الشعيرات.",
          ),
        },
        {
          question: t(
            "Les vaisseaux traités peuvent-ils réapparaître ?",
            "هل يمكن أن تعود الشعيرات الدموية بعد الليزر؟",
          ),
          answer: t(
            "Les vaisseaux fermés par le laser disparaissent, mais le terrain vasculaire (rosacée, soleil, chaleur) peut en faire apparaître de nouveaux avec les années.",
            "تزول الشعيرات المغلقة بالليزر، لكن قابلية البشرة وتأثير الشمس والحرارة قد تؤدي لظهور شعيرات جديدة مع الوقت.",
          ),
        },
        {
          question: t(
            "Peut-on traiter des taches pigmentaires sans examen préalable ?",
            "هل يمكن علاج البقع الداكنة بالليزر دون فحص مسبق؟",
          ),
          answer: t(
            "Jamais. Le dermatologue doit d’abord examiner chaque tache au dermatoscope pour confirmer qu’elle est bénigne avant tout tir laser.",
            "أبداً، يجب أن يفحص طبيب الجلد كل بقعة بالمنظار للتأكد من أنها حميدة تماماً قبل تعريضها لليزر.",
          ),
        },
        {
          question: t(
            "Est-ce différent du Laser Genesis® ?",
            "ما الفرق بينه وبين Laser Genesis®؟",
          ),
          answer: t(
            "Excel V® utilise des impulsions ciblées de plus forte énergie sur des vaisseaux ou taches bien visibles, tandis que Laser Genesis® utilise des micro-impulsions très douces pour les rougeurs diffuses et le grain de peau sans suites visibles.",
            "يستهدف Excel V® شعيرات وبقعاً محددة وواضحة بطاقة مركزة، بينما يعتمد Laser Genesis® على نبضات لطيفة جداً للاحمرار المنتشر والملمس دون آثار ظاهرة.",
          ),
        },
        {
          question: t(
            "Comment savoir si ce laser est disponible à Kénitra ?",
            "كيف أتأكد من توفر هذا الجهاز في القنيطرة؟",
          ),
          answer: t(
            "Contactez le secrétariat du Centre Dr. Zanouni pour confirmer la disponibilité de l’équipement lors de votre prise de rendez-vous.",
            "تواصلوا مع عيادة الدكتور الزنوني لتأكيد توفر الجهاز وملاءمته لحالتكم.",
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
          "Société Française de Dermatologie (SFD) — Lasers vasculaires (532 nm, 1064 nm)",
          "الجمعية الفرنسية للأمراض الجلدية (SFD) — الليزر الوعائي في طب الجلد",
        ),
        t(
          "American Academy of Dermatology (AAD) — Laser treatment for vascular and pigmented lesions",
          "الأكاديمية الأمريكية للأمراض الجلدية (AAD) — علاج الآفات الوعائية والصبغية بالليزر",
        ),
      ],
    },
    related: {
      eyebrow: t("Indications & alternatives", "روابط ذات صلة"),
      title: t("Sujets vasculaires et pigmentaires liés", "مواضيع وتقنيات مرتبطة"),
      items: [
        {
          title: t("Rosacée et rougeurs", "الوردية واحمرار الوجه"),
          pillarTitle: t("Dermatologie médicale", "الأمراض الجلدية الطبية"),
          description: t(
            "Traitement médical de fond des rougeurs et bouffées vasomotrices.",
            "العلاج الطبي الأساسي للوردية والاحمرار المتكرر.",
          ),
          path: "specialites/dermatologie-medicale/rosacee",
        },
        {
          title: t("Laser Genesis®", "ليزر جينيسيس (Laser Genesis®)"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Micro-impulsions douces Nd:YAG 1064 nm pour rougeurs diffuses et pores.",
            "نبضات لطيفة للاحمرار المنتشر وتنعيم الملمس دون نقاهة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/laser-genesis",
        },
        {
          title: t("Photofacial IPL", "التجديد الضوئي IPL"),
          pillarTitle: t("Dermatologie esthétique & laser", "الجلدية التجميلية والليزر"),
          description: t(
            "Lumière intense pulsée pour taches solaires et rougeurs diffuses sur peaux non bronzées.",
            "ضوء نبضي مكثف للبقع الشمسية والاحمرار على البشرة الفاتحة غير المسمرة.",
          ),
          path: "specialites/dermatologie-esthetique-laser/photofacial-ipl",
        },
      ],
    },
    finalCta: {
      eyebrow: t("Bilan vasculaire & pigmentaire", "استشارة الليزر الوعائي"),
      title: t(
        "Consulter pour vos rougeurs ou taches au Centre Dr. Zanouni à Kénitra",
        "استشارة ليزر الشعيرات والتصبغات في مركز الدكتور الزنوني بالقنيطرة",
      ),
      description: t(
        "Faites examiner vos vaisseaux ou taches au dermatoscope et confirmez l’option laser disponible.",
        "افحصوا الشعيرات أو البقع بالمنظار وتأكدوا من الخيار العلاجي المتاح لبشرتكم.",
      ),
    },
  },
];
