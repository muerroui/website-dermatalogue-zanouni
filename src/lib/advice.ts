import type { Locale } from "@/lib/site";

type Translated = Record<Locale, string>;

type AdviceSection = {
  id: string;
  title: Translated;
  paragraphs: Translated[];
};

export type AdviceArticle = {
  slug: string;
  title: Translated;
  category: Translated;
  excerpt: Translated;
  introduction: Translated;
  image: string;
  sections: AdviceSection[];
  source: { title: string; url: string };
};

export const adviceArticles: AdviceArticle[] = [
  {
    slug: "acne-et-soins-de-la-peau",
    title: { fr: "Acné et soins de la peau", ar: "حب الشباب والعناية بالبشرة" },
    category: { fr: "Peau", ar: "البشرة" },
    excerpt: { fr: "Comprendre sa peau et adopter des gestes doux au quotidien.", ar: "فهم البشرة واعتماد عادات لطيفة للعناية اليومية." },
    introduction: {
      fr: "L’acné ne se résume pas à quelques imperfections. Elle peut évoluer avec le temps et toucher différentes zones du visage ou du corps. Une routine douce et un avis adapté peuvent aider à mieux vivre avec sa peau.",
      ar: "لا يقتصر حب الشباب على بعض البثور؛ فقد يتغير مع الوقت ويظهر في مناطق مختلفة من الوجه أو الجسم. تساعد العناية اللطيفة والاستشارة المناسبة على التعامل معه.",
    },
    image: "/images/journal-acne-nature-morte.webp",
    sections: [
      {
        id: "comprendre",
        title: { fr: "Comprendre l’acné", ar: "فهم حب الشباب" },
        paragraphs: [
          { fr: "Points noirs, boutons ou lésions plus profondes peuvent prendre des formes différentes d’une personne à l’autre. Leur aspect seul ne permet pas de choisir un traitement adapté.", ar: "قد يظهر حب الشباب على شكل رؤوس سوداء أو بثور أو آفات أعمق، وتختلف أشكاله من شخص لآخر. ولا يكفي مظهره وحده لاختيار العلاج المناسب." },
          { fr: "Lorsque les lésions persistent, sont douloureuses ou laissent des marques, un dermatologue peut évaluer la situation et discuter des options adaptées.", ar: "إذا استمرت الآفات أو كانت مؤلمة أو تركت آثاراً، يمكن لطبيب الجلد تقييم الحالة ومناقشة الخيارات المناسبة." },
        ],
      },
      {
        id: "quotidien",
        title: { fr: "Miser sur la douceur", ar: "اختيار العناية اللطيفة" },
        paragraphs: [
          { fr: "Nettoyez délicatement la peau avec un produit non abrasif, sans frotter. Des lavages trop fréquents et les gommages agressifs peuvent irriter la peau.", ar: "نظّفوا البشرة بلطف بمنتج غير كاشط ودون فرك. فقد يؤدي الإفراط في الغسل والمقشرات القاسية إلى تهيج البشرة." },
          { fr: "Évitez de percer ou de manipuler les boutons. Choisissez des produits indiqués comme non comédogènes et protégez votre peau du soleil lorsque vous sortez.", ar: "تجنبوا عصر البثور أو العبث بها. واختاروا منتجات لا تسد المسام واحموا البشرة من الشمس عند الخروج." },
        ],
      },
      {
        id: "consulter",
        title: { fr: "Quand demander conseil ?", ar: "متى تطلبون المشورة؟" },
        paragraphs: [
          { fr: "Si l’acné vous gêne, s’aggrave ou laisse des cicatrices, une consultation permet de faire le point. Signalez les produits ou traitements déjà utilisés afin d’en discuter avec le professionnel de santé.", ar: "إذا كان حب الشباب يزعجكم أو يزداد أو يترك ندبات، تساعد الاستشارة على تقييم الوضع. أخبروا المختص بالمنتجات أو العلاجات التي استعملتموها." },
        ],
      },
    ],
    source: { title: "American Academy of Dermatology — Acne: Tips for managing", url: "https://www.aad.org/diseases/acne/acne-self-care" },
  },
  {
    slug: "cheveux-et-cuir-chevelu",
    title: { fr: "Cheveux et cuir chevelu", ar: "الشعر وفروة الرأس" },
    category: { fr: "Cheveux", ar: "الشعر" },
    excerpt: { fr: "Les bons réflexes pour prendre soin de ses cheveux et de son cuir chevelu.", ar: "عادات مفيدة للعناية بالشعر وفروة الرأس." },
    introduction: {
      fr: "Une chute inhabituelle, des cheveux fragilisés ou un cuir chevelu inconfortable peuvent soulever des questions. Observer les changements et prendre soin de ses cheveux avec douceur est un bon point de départ.",
      ar: "قد يثير تساقط الشعر غير المعتاد أو ضعفه أو انزعاج فروة الرأس تساؤلات. وتعد ملاحظة التغيرات والعناية اللطيفة بالشعر نقطة بداية مفيدة.",
    },
    image: "/images/journal-cheveux-nature-morte.webp",
    sections: [
      {
        id: "observer",
        title: { fr: "Observer les changements", ar: "ملاحظة التغيرات" },
        paragraphs: [
          { fr: "Une chute de cheveux peut avoir plusieurs causes. Sa durée, son évolution et les éventuels signes associés sont des informations utiles à partager lors d’une consultation.", ar: "قد يكون لتساقط الشعر أسباب متعددة. ومن المفيد مشاركة مدة التساقط وتطوره وأي علامات مصاحبة أثناء الاستشارة." },
          { fr: "Les soins du cuir chevelu et des cheveux ne remplacent pas une évaluation lorsque la chute est persistante ou inhabituelle.", ar: "لا تغني العناية بالشعر وفروة الرأس عن التقييم الطبي عندما يكون التساقط مستمراً أو غير معتاد." },
        ],
      },
      {
        id: "gestes",
        title: { fr: "Des gestes qui respectent le cheveu", ar: "عادات لطيفة للشعر" },
        paragraphs: [
          { fr: "Limitez la chaleur excessive et les coiffures qui tirent continuellement sur les cheveux. Démêlez avec précaution, en adaptant les gestes à votre type de cheveux.", ar: "قللوا التعرض للحرارة الشديدة وتجنبوا التسريحات التي تشد الشعر باستمرار. وفكوا التشابك بحذر وفق طبيعة شعركم." },
          { fr: "Choisissez une routine confortable pour votre cuir chevelu. Si un produit provoque une irritation, cessez son utilisation et demandez conseil.", ar: "اختاروا روتيناً يناسب فروة رأسكم. وإذا تسبب منتج في تهيج، أوقفوا استخدامه واطلبوا المشورة." },
        ],
      },
      {
        id: "consulter",
        title: { fr: "Préparer sa consultation", ar: "الاستعداد للاستشارة" },
        paragraphs: [
          { fr: "Notez depuis quand vous observez le changement, les zones concernées et les produits utilisés. Ces éléments aideront le professionnel à comprendre votre situation et à vous orienter.", ar: "دوّنوا تاريخ بدء التغير والمناطق المعنية والمنتجات المستخدمة. تساعد هذه المعلومات المختص على فهم وضعكم وتوجيهكم." },
        ],
      },
    ],
    source: { title: "American Academy of Dermatology — Hair styling without damage", url: "https://www.aad.org/public/diseases/hair-loss/hair-care/styling" },
  },
  {
    slug: "taches-et-pigmentation",
    title: { fr: "Taches et pigmentation", ar: "البقع والتصبغات" },
    category: { fr: "Pigmentation", ar: "التصبغات" },
    excerpt: { fr: "Mieux comprendre les taches et l’importance de la protection solaire.", ar: "فهم البقع وأهمية الحماية من الشمس." },
    introduction: {
      fr: "Les taches pigmentaires peuvent avoir des origines et des aspects variés. Avant d’envisager un soin, il est utile de comprendre sa peau et de protéger les zones exposées au soleil.",
      ar: "تختلف أسباب البقع التصبغية وأشكالها. وقبل التفكير في أي عناية، من المفيد فهم طبيعة البشرة وحماية المناطق المعرضة للشمس.",
    },
    image: "/images/journal-pigmentation-nature-morte.webp",
    sections: [
      {
        id: "comprendre",
        title: { fr: "Toutes les taches ne se ressemblent pas", ar: "ليست كل البقع متشابهة" },
        paragraphs: [
          { fr: "Les changements de pigmentation peuvent apparaître dans différentes circonstances. Une évaluation médicale permet de distinguer leur nature et de déterminer si une prise en charge est nécessaire.", ar: "قد تظهر تغيرات التصبغ في ظروف مختلفة. ويساعد التقييم الطبي على تمييز طبيعتها وتحديد الحاجة إلى عناية مناسبة." },
          { fr: "Une tache qui change d’aspect, saigne ou vous inquiète mérite un avis médical plutôt qu’une tentative de diagnostic à partir d’une image.", ar: "إذا تغير مظهر بقعة أو نزفت أو أثارت قلقكم، فاطلبوا رأياً طبياً بدلاً من محاولة تشخيصها من صورة." },
        ],
      },
      {
        id: "soleil",
        title: { fr: "Faire une place à la protection solaire", ar: "أهمية الحماية من الشمس" },
        paragraphs: [
          { fr: "Pour certaines pigmentations, notamment le mélasma, le soleil peut accentuer les taches. À l’extérieur, recherchez l’ombre et privilégiez des vêtements couvrants et un chapeau.", ar: "قد تزيد الشمس بعض التصبغات، ومنها الكلف. عند الخروج، ابحثوا عن الظل وارتدوا ملابس واقية وقبعة." },
          { fr: "Sur les zones non couvertes, utilisez une protection solaire à large spectre adaptée, et renouvelez-la selon les indications du produit.", ar: "استخدموا واقياً شمسياً واسع الطيف مناسباً على المناطق غير المغطاة، وأعيدوا وضعه حسب إرشادات المنتج." },
        ],
      },
      {
        id: "conseil",
        title: { fr: "Choisir un soin avec conseil", ar: "اختيار العناية بمشورة مختص" },
        paragraphs: [
          { fr: "Évitez de multiplier les produits irritants ou d’appliquer des préparations dont vous ne connaissez pas la composition. Un dermatologue pourra vous orienter selon votre peau et la nature des taches.", ar: "تجنبوا استخدام منتجات مهيجة متعددة أو مستحضرات مجهولة التركيب. يمكن لطبيب الجلد توجيهكم وفق طبيعة بشرتكم ونوع البقع." },
        ],
      },
    ],
    source: { title: "American Academy of Dermatology — Melasma: Self-care", url: "https://www.aad.org/dermatology-a-to-z/diseases-and-treatments/m---p/melasma/tips" },
  },
];

export function getAdviceBySlug(slug: string) {
  return adviceArticles.find((article) => article.slug === slug);
}
