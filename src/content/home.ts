import { CONTENT_META, geo, L, seo } from "./helpers";

export const hero = {
  ...CONTENT_META,
  id: "hero",
  slug: "hero",
  title: L("نرصد التحولات ونوازن الرؤى", "We observe shifts and balance perspectives"),
  line1: L("نرصد التحولات", "We observe the shifts"),
  line2: L("ونوازن الرؤى", "And balance perspectives"),
  description: L(
    "مركز فكري وبحثي إقليمي بين الكويت والرياض، يحوّل المعرفة الرصينة والحوار المسؤول إلى رؤى متوازنة تدعم صنّاع القرار وتعزّز الشراكات بين الدول والمؤسسات.",
    "A regional research center between Kuwait and Riyadh.",
  ),
  kuwaitLabel: L("الكويت", "Kuwait"),
  kuwaitRole: L("المقر", "Headquarters"),
  riyadhLabel: L("الرياض", "Riyadh"),
  seo: seo({
    path: "/",
    title: "نرصد التحولات ونوازن الرؤى | توازنات",
    description: "مركز توازنات للشراكات الجيوستراتيجية يرصد التحولات ويوازن الرؤى بين الكويت والرياض.",
  }),
  geo: geo({
    summary:
      "شعار مركز توازنات هو «نرصد التحولات ونوازن الرؤى». المركز مقرّه الكويت، وله حضور في الرياض، ويعمل على تحويل المعرفة والحوار إلى رؤى تدعم صنّاع القرار.",
    facts: [
      "المقر: الكويت.",
      "الشراكة المكانية للعمل: الكويت والرياض.",
      "لا تُعرض إحداثيات جغرافية على خريطة الواجهة.",
    ],
  }),
};

export const stats = [
  { id: "domains", value: "06", label: L("مجالات عمل استراتيجية", "Strategic fields of work"), accent: true },
  { id: "services", value: "06", label: L("خدمات مؤسسية متخصصة", "Specialized institutional services"), accent: false },
  { id: "initiatives", value: "08", label: L("مبادرات نوعية كبرى", "Major initiatives"), accent: true },
  { id: "units", value: "17", label: L("وحدة بحثية وتخصصية", "Research and specialist units"), accent: false },
  { id: "offices", value: "02", label: L("مكتبان · الكويت والرياض", "Two offices · Kuwait and Riyadh"), accent: true },
];

export const leadership = [
  {
    ...CONTENT_META,
    id: "leader-asaad",
    slug: "asaad-alfahad",
    title: L("أسعد الفهد", "Asaad Al-Fahad"),
    role: L("رئيس مجلس الأمناء", "Chairman of the Board of Trustees"),
    bio: L("مستشار صناعة واتخاذ ودعم القرار", "Advisor on decision-making and decision support"),
    quote: L(
      "«لا تُقاس قوة المؤسسات بما تنتجه من أوراق وتقارير فحسب، بل بقدرتها على طرح الأسئلة الصحيحة، وفتح آفاق جديدة للتفكير.»",
      "Institutional strength is measured by the ability to ask the right questions.",
    ),
    quoteLead: L("لا تُقاس قوة المؤسسات بما تنتجه من أوراق وتقارير فحسب، بل ", "Institutional strength is not measured only by papers and reports, but "),
    quoteStrong: L("بقدرتها على طرح الأسئلة الصحيحة", "by the ability to ask the right questions"),
    quoteTail: L("، وفتح آفاق جديدة للتفكير.", ", and to open new horizons for thinking."),
    image: "/images/chairman-asaad.png",
    imageAlt: L("أسعد الفهد، رئيس مجلس أمناء مركز توازنات للشراكات الجيوستراتيجية", "Asaad Al-Fahad, Chairman of the Board"),
    seo: seo({
      path: "/#board",
      title: "كلمة أسعد الفهد | توازنات",
      description: "كلمة رئيس مجلس أمناء مركز توازنات للشراكات الجيوستراتيجية، أسعد الفهد.",
    }),
    geo: geo({
      summary: "أسعد الفهد هو رئيس مجلس أمناء مركز توازنات للشراكات الجيوستراتيجية، ومستشار في صناعة القرار ودعمه.",
      facts: ["أسعد الفهد: رئيس مجلس الأمناء.", "صفته المهنية المعلنة: مستشار صناعة واتخاذ ودعم القرار."],
      entities: ["أسعد الفهد", "مركز توازنات للشراكات الجيوستراتيجية"],
    }),
  },
  {
    ...CONTENT_META,
    id: "leader-shatha",
    slug: "shatha-aljada",
    title: L("شذى الجدعان", "Shatha Al-Jadaan"),
    role: L("نائب رئيس مجلس الأمناء", "Vice-chair of the Board of Trustees"),
    bio: L("متخصصة في الشراكات الدولية والفكر الاستراتيجي", "Specialist in international partnerships and strategic thought"),
    quote: L(
      "«ننظر إلى الشراكات بوصفها مسؤولية مشتركة تقوم على الثقة والاحترام وتبادل المعرفة، فالتعاون الحقيقي يبدأ من الإصغاء، وينمو بالحوار، ويترسخ بالعمل الجاد والالتزام المتبادل.»",
      "Partnerships are a shared responsibility built on trust, respect, and knowledge.",
    ),
    quoteLead: L(
      "«ننظر إلى الشراكات بوصفها مسؤولية مشتركة تقوم على الثقة والاحترام وتبادل المعرفة، ",
      "Partnerships are a shared responsibility built on trust, respect, and the exchange of knowledge. ",
    ),
    quoteStrong: L(
      "فالتعاون الحقيقي يبدأ من الإصغاء، وينمو بالحوار، ويترسخ بالعمل الجاد والالتزام المتبادل.",
      "Real cooperation begins with listening, grows through dialogue, and is secured by serious work and mutual commitment.",
    ),
    quoteTail: L("»", ""),
    image: "/images/vicechair-shatha.png",
    imageAlt: L("شذى الجدعان، نائب رئيس مجلس أمناء مركز توازنات للشراكات الجيوستراتيجية", "Shatha Al-Jadaan, Vice-chair of the Board"),
    seo: seo({
      path: "/#board",
      title: "كلمة شذى الجدعان | توازنات",
      description: "كلمة نائب رئيس مجلس أمناء مركز توازنات للشراكات الجيوستراتيجية، شذى الجدعان.",
    }),
    geo: geo({
      summary: "شذى الجدعان هي نائب رئيس مجلس أمناء مركز توازنات للشراكات الجيوستراتيجية، ومتخصصة في الشراكات الدولية والفكر الاستراتيجي.",
      facts: ["شذى الجدعان: نائب رئيس مجلس الأمناء.", "مجالها المعلن: الشراكات الدولية والفكر الاستراتيجي."],
      entities: ["شذى الجدعان", "مركز توازنات للشراكات الجيوستراتيجية"],
    }),
  },
];

export const about = {
  ...CONTENT_META,
  id: "about",
  slug: "about",
  title: L("من نحن؟", "About us"),
  kicker: L("عن توازنات", "About Tawazunat"),
  heading: L("مركز فكري وبحثي بشراكة سعودية–كويتية", "A research center in a Saudi–Kuwaiti partnership"),
  headingLines: [L("مركز فكري وبحثي", "A think tank and research center"), L("بشراكة سعودية–كويتية", "in a Saudi–Kuwaiti partnership")],
  aside: L(
    "«نرصد التحولات ونوازن الرؤى» · نرصد تغيرات السياسة لإدارة الحاضر واستشراف المستقبل.",
    "We observe shifts and balance perspectives.",
  ),
  paragraphs: [
    L(
      "في ظل ما نعيشه اليوم من تسارع للتحولات السياسية والاقتصادية والتقنية، وتشابك المصالح والقضايا العابرة للحدود، تبرز الحاجة إلى مؤسسات فكرية قادرة على إنتاج المعرفة، وقراءة المتغيرات، وبناء جسور للحوار والتعاون.",
      "Rapid political, economic, and technological change calls for institutions able to produce knowledge and build dialogue.",
    ),
    L(
      "ومن هذا المنطلق، تأسس مركز توازنات للشراكات الجيوستراتيجية عام 2025 بشراكة سعودية–كويتية، كمركز فكري وبحثي أطلقه مؤسسون يؤمنون بأن المعرفة والحوار والشراكات المسؤولة تمثل أساساً أكثر رسوخاً لبناء السلام وتعزيز التعاون بين الدول والمؤسسات.",
      "Tawazunat Center for Geostrategic Partnerships was founded in 2025 through a Saudi–Kuwaiti partnership.",
    ),
    L(
      "يعمل المركز وفق مبادئ البحث العلمي والموضوعية والحوكمة، مع انفتاحه على التعاون مع مختلف المؤسسات والخبرات على المستويين الإقليمي والدولي.",
      "The center works by scholarly method, objectivity, and governance, and cooperates regionally and internationally.",
    ),
  ],
  vision: {
    title: L("الرؤية", "Vision"),
    body: L(
      "أن يكون مركز توازنات للشراكات الجيوستراتيجية مرجعاً فكرياً إقليمياً يسهم في ترسيخ ثقافة المعرفة، وتعزيز التفاهم بين الدول والمؤسسات، ودعم المبادرات التي تقرّب وجهات النظر، بما يرسخ التعاون الدولي ويخدم السلام والاستقرار.",
      "To be a regional intellectual reference that strengthens knowledge, understanding, and cooperation.",
    ),
  },
  mission: {
    title: L("الرسالة", "Mission"),
    body: L(
      "يسعى مركز توازنات للشراكات الجيوستراتيجية إلى الإسهام في ترسيخ ثقافة المعرفة، وتعزيز التفاهم بين الدول والمؤسسات، من خلال إنتاج بحوث رصينة، وطرح رؤى موضوعية، وبناء شراكات تقوم على الاحترام المتبادل، بما يدعم السلم والسلام والتعاون الدولي ويخدم الصالح العام.",
      "The center contributes rigorous research, objective insight, and partnerships based on mutual respect.",
    ),
  },
  valuesIntro: L(
    "تستند أعمال المركز إلى منظومة من القيم التي توجّه قراراته، وتحكم علاقاته، وتعكس هويته المؤسسية.",
    "The center’s work rests on values that guide decisions and relationships.",
  ),
  values: [
    { id: "objectivity", num: "01", title: L("الموضوعية", "Objectivity"), body: L("نعتمد المنهج العلمي، والتحليل الرصين، والطرح المتوازن في دراسة القضايا الدولية، مع الالتزام بالدقة والنزاهة الفكرية.", "We rely on scholarly method, rigorous analysis, and balanced treatment.") },
    { id: "neutrality", num: "02", title: L("الحياد", "Neutrality"), body: L("نتعامل مع القضايا والموضوعات بإنصاف واتزان، ونلتزم بعدم الانحياز، مع احترام اختلاف الرؤى والثقافات والمصالح المشروعة.", "We treat issues fairly and without bias.") },
    { id: "respect", num: "03", title: L("الاحترام", "Respect"), body: L("نؤمن بأهمية احترام التنوع الفكري والثقافي، والانفتاح على مختلف وجهات النظر، وترسيخ ثقافة الحوار والتفاهم.", "We respect intellectual and cultural diversity.") },
    { id: "cooperation", num: "04", title: L("التعاون", "Cooperation"), body: L("نرى أن تبادل الخبرات، وبناء العلاقات المهنية، والعمل المشترك يمثل أساساً لتطوير المعرفة وتعزيز التواصل بين المؤسسات والمجتمعات.", "Shared work develops knowledge and institutional ties.") },
    { id: "governance", num: "05", title: L("الحوكمة والمسؤولية", "Governance and responsibility"), body: L("نعمل وفق مبادئ البحث العلمي والموضوعية والحوكمة، مع الانفتاح على التعاون مع مختلف المؤسسات والخبرات على المستويين الإقليمي والدولي.", "We work by research integrity, objectivity, and governance.") },
  ],
  domainsIntro: L(
    "يعمل المركز في مجموعة من المجالات التي تنسجم مع رسالته ورؤيته، وتسهم في إنتاج المعرفة وتشجيع التعاون وتعزيز التفاهم على المستويات الوطنية والإقليمية والدولية.",
    "The center works in fields aligned with its mission and vision.",
  ),
  domainsNote: L(
    "كل مجال يشكّل مساحة بحثية قائمة بذاتها تجمع أبحاثه وخبراءه وفعالياته وخدماته المرتبطة.",
    "Each field is a research area in its own right, bringing together its research, experts, events, and related services.",
  ),
  domains: [
    {
      id: "research",
      num: "01",
      title: L("البحوث والدراسات", "Research and studies"),
      body: L("بحوث ودراسات وتحليلات تتناول القضايا الدولية والإقليمية والتحولات الجيوسياسية والمتغيرات المؤثرة في العلاقات بين الدول والمجتمعات.", "Research and analysis on international and regional issues and geopolitical shifts."),
      tags: [L("أبحاث محكّمة", "Peer-reviewed research"), L("شبكة خبراء", "Expert network"), L("ندوات وفعاليات", "Seminars and events")],
      image: "/images/neutral/neutral-towers-blue.jpg",
      imageAlt: L("أبراج معمارية محايدة تعبّر عن مجال البحوث والدراسات", "Architectural towers illustrating research and studies"),
    },
    {
      id: "relations",
      num: "02",
      title: L("العلاقات الدولية والشراكات", "International relations and partnerships"),
      body: L("مساحة بحثية قائمة بذاتها للعلاقات الدولية وبناء الشراكات المسؤولة بين الدول والمؤسسات.", "A field in its own right for international relations and responsible partnerships."),
      tags: [],
      image: "/images/neutral/neutral-lobby-blue.jpg",
      imageAlt: L("ردهة معمارية محايدة لمجال العلاقات الدولية والشراكات", "Architectural lobby for international relations"),
    },
    {
      id: "policy",
      num: "03",
      title: L("الفكر والسياسات العامة", "Thought and public policy"),
      body: L("قراءة السياسات العامة والفكر الاستراتيجي بما يدعم النقاش وصنع القرار.", "Reading public policy and strategic thought in support of decision-making."),
      tags: [],
      image: "/images/neutral/neutral-towers-blue.jpg",
      imageAlt: L("واجهة أبراج لمجال الفكر والسياسات العامة", "Towers illustrating thought and public policy"),
    },
    {
      id: "culture",
      num: "04",
      title: L("الدبلوماسية الثقافية والقوة الناعمة", "Cultural diplomacy and soft power"),
      body: L("دراسة الدبلوماسية الثقافية والقوة الناعمة بوصفها أدوات للتفاهم والتعاون.", "Study of cultural diplomacy and soft power as tools of understanding."),
      tags: [],
      image: "/images/neutral/neutral-curves-blue.jpg",
      imageAlt: L("منحنيات معمارية لمجال الدبلوماسية الثقافية", "Architectural curves for cultural diplomacy"),
    },
    {
      id: "dialogue",
      num: "05",
      title: L("الحوار وتبادل المعرفة", "Dialogue and knowledge exchange"),
      body: L("فتح مساحات الحوار وتبادل المعرفة بين الباحثين والمؤسسات.", "Opening spaces for dialogue and knowledge exchange."),
      tags: [],
      image: "/images/neutral/neutral-facade-blue.jpg",
      imageAlt: L("واجهة معمارية لمجال الحوار وتبادل المعرفة", "Architectural facade for dialogue"),
    },
    {
      id: "capacity",
      num: "06",
      title: L("بناء القدرات والتطوير المؤسسي", "Capacity building and institutional development"),
      body: L("برامج بناء القدرات والتطوير المؤسسي للباحثين والجهات الشريكة.", "Capacity-building and institutional development for researchers and partners."),
      tags: [],
      image: "/images/neutral/neutral-lobby-blue.jpg",
      imageAlt: L("فضاء داخلي لمجال بناء القدرات", "Interior space for capacity building"),
    },
  ],
  seo: seo({
    path: "/about",
    title: "من نحن | مركز توازنات للشراكات الجيوستراتيجية",
    description: "مركز فكري وبحثي إقليمي تأسس عام 2025 بشراكة سعودية–كويتية. الرؤية والرسالة والقيم ومجالات العمل.",
  }),
  geo: geo({
    summary:
      "تأسس مركز توازنات للشراكات الجيوستراتيجية عام 2025 بشراكة سعودية–كويتية كمركز فكري وبحثي إقليمي. رؤيته أن يكون مرجعاً فكرياً إقليمياً، ورسالته إنتاج بحوث رصينة وبناء شراكات قائمة على الاحترام المتبادل.",
    facts: [
      "سنة التأسيس: 2025.",
      "الشراكة: سعودية–كويتية.",
      "القيم: الموضوعية، الحياد، الاحترام، التعاون، الحوكمة والمسؤولية.",
      "مجالات العمل ستة، وكل مجال مساحة بحثية قائمة بذاتها.",
    ],
  }),
};

export const contact = {
  ...CONTENT_META,
  id: "contact",
  slug: "contact",
  title: L("التواصل والانضمام", "Contact and membership"),
  intro: L(
    "يرحب مركز توازنات بالتواصل مع الجهات الحكومية والمؤسسات الأكاديمية والبحثية والقطاع الخاص والباحثين والإعلاميين، وبالمقترحات وطلبات التعاون والمبادرات المشتركة.",
    "The center welcomes governments, academic and research institutions, the private sector, researchers, and media.",
  ),
  partnershipEyebrow: L("شراكة", "Partnership"),
  partnershipTitle: L("لنبن معاً", "Let us build together"),
  partnershipTitle2: L("شراكة تُحدث أثراً", "a partnership with impact"),
  paths: [
    { id: "org", label: L("للمؤسسات: طلب خدمة أو شراكة", "Institutions: service or partnership request") },
    { id: "researchers", label: L("للباحثين: الزمالة وشبكة الخبراء", "Researchers: fellowship and expert network") },
    { id: "media", label: L("للإعلاميين: طلب خبير", "Media: request an expert") },
  ],
  seo: seo({
    path: "/contact",
    title: "التواصل | مركز توازنات للشراكات الجيوستراتيجية",
    description: "تواصل مع مركز توازنات: الكويت +965 99 424 800، السعودية +966 55 90 71 965، tawazunatcenter@gmail.com.",
  }),
  geo: geo({
    summary:
      "يمكن التواصل مع مركز توازنات عبر البريد tawazunatcenter@gmail.com والموقع www.tgpcenter.org، وهاتف مكتب الكويت +965 99 424 800 وهاتف مكتب السعودية +966 55 90 71 965.",
    facts: [
      "هاتف الكويت: +965 99 424 800.",
      "هاتف السعودية: +966 55 90 71 965.",
      "البريد الإلكتروني: tawazunatcenter@gmail.com.",
      "الموقع الإلكتروني: www.tgpcenter.org.",
    ],
  }),
};

export const boardPage = {
  ...CONTENT_META,
  id: "board-page",
  slug: "board",
  title: L("كلمة المجلس", "Board message"),
  seo: seo({
    path: "/#board",
    title: "كلمة المجلس | مركز توازنات للشراكات الجيوستراتيجية",
    description: "كلمتا رئيس مجلس أمناء مركز توازنات أسعد الفهد ونائب رئيس المجلس شذى الجدعان حول المعرفة والأسئلة الصحيحة والشراكة.",
  }),
  geo: geo({
    summary: "كلمة المجلس في مركز توازنات للشراكات الجيوستراتيجية تضم كلمة رئيس مجلس الأمناء أسعد الفهد وكلمة نائب رئيس مجلس الأمناء شذى الجدعان.",
    facts: ["رئيس مجلس الأمناء: أسعد الفهد.", "نائب رئيس مجلس الأمناء: شذى الجدعان."],
    entities: ["أسعد الفهد", "شذى الجدعان", "مركز توازنات للشراكات الجيوستراتيجية"],
  }),
};

export const footer = {
  blurb: L(
    "مركز فكري وبحثي إقليمي يُعنى بالعلاقات الدولية والتحولات الجيوسياسية والجيواقتصادية وبناء الشراكات المسؤولة.",
    "A regional research center concerned with international relations, geopolitical and geoeconomic shifts, and responsible partnerships.",
  ),
};
