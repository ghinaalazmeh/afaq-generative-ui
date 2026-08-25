export type Lang = 'ar' | 'en'

/** A string that exists in both platform languages. */
export type Bilingual = { en: string; ar: string }

export const pick = (value: Bilingual, lang: Lang) => value[lang]

export type Option = {
  id: string
  label: Bilingual
  meta?: Bilingual
}

export const cities: Option[] = [
  { id: 'all', label: { en: 'All Syria', ar: 'كل سوريا' } },
  { id: 'damascus', label: { en: 'Damascus', ar: 'دمشق' }, meta: { en: '1,240 open', ar: '١٢٤٠ فرصة' } },
  { id: 'aleppo', label: { en: 'Aleppo', ar: 'حلب' }, meta: { en: '870 open', ar: '٨٧٠ فرصة' } },
  { id: 'homs', label: { en: 'Homs', ar: 'حمص' }, meta: { en: '410 open', ar: '٤١٠ فرص' } },
  { id: 'latakia', label: { en: 'Latakia', ar: 'اللاذقية' }, meta: { en: '365 open', ar: '٣٦٥ فرصة' } },
  { id: 'tartus', label: { en: 'Tartus', ar: 'طرطوس' }, meta: { en: '190 open', ar: '١٩٠ فرصة' } },
  { id: 'hama', label: { en: 'Hama', ar: 'حماة' }, meta: { en: '155 open', ar: '١٥٥ فرصة' } },
  { id: 'deir-ezzor', label: { en: 'Deir ez-Zor', ar: 'دير الزور' }, meta: { en: '72 open', ar: '٧٢ فرصة' } },
  { id: 'remote', label: { en: 'Remote / Diaspora', ar: 'عن بعد / المغتربون' }, meta: { en: '2,100 open', ar: '٢١٠٠ فرصة' } },
]

export const categories: Option[] = [
  { id: 'all', label: { en: 'All categories', ar: 'كل التصنيفات' } },
  { id: 'dev', label: { en: 'Development', ar: 'برمجة وتطوير' } },
  { id: 'design', label: { en: 'Design & Creative', ar: 'تصميم وإبداع' } },
  { id: 'content', label: { en: 'Writing & Translation', ar: 'كتابة وترجمة' } },
  { id: 'marketing', label: { en: 'Marketing & Social', ar: 'تسويق ومحتوى' } },
  { id: 'engineering', label: { en: 'Engineering & CAD', ar: 'هندسة ومخططات' } },
  { id: 'support', label: { en: 'Admin & Support', ar: 'إدارة ودعم' } },
]

export const paymentMethods: Option[] = [
  { id: 'all', label: { en: 'Any method', ar: 'أي وسيلة' } },
  { id: 'escrow', label: { en: 'Afaq Escrow', ar: 'ضمان أفق' } },
  { id: 'sham-cash', label: { en: 'Sham Cash', ar: 'شام كاش' } },
  { id: 'syriatel-cash', label: { en: 'Syriatel Cash', ar: 'سيرياتيل كاش' } },
  { id: 'bank', label: { en: 'Bank transfer', ar: 'حوالة بنكية' } },
  { id: 'usdt', label: { en: 'USDT', ar: 'USDT' } },
  { id: 'cash', label: { en: 'Cash on delivery', ar: 'نقداً عند التسليم' } },
]

export const experienceLevels: Option[] = [
  { id: 'entry', label: { en: 'Entry', ar: 'مبتدئ' } },
  { id: 'mid', label: { en: 'Intermediate', ar: 'متوسط' } },
  { id: 'expert', label: { en: 'Expert', ar: 'خبير' } },
]

export type Job = {
  id: string
  title: Bilingual
  client: Bilingual
  verified: boolean
  cityId: string
  categoryId: string
  level: string
  budgetMin: number
  budgetMax: number
  currency: 'USD' | 'SYP'
  duration: Bilingual
  paymentIds: string[]
  skills: Bilingual[]
  summary: Bilingual
  proposals: number
  postedHours: number
  urgent?: boolean
}

export const jobs: Job[] = [
  {
    id: 'j1',
    title: {
      en: 'Build a delivery web app for a Damascus grocery chain',
      ar: 'تطوير تطبيق توصيل لسلسلة بقالة في دمشق',
    },
    client: { en: 'Barada Market', ar: 'سوق بردى' },
    verified: true,
    cityId: 'damascus',
    categoryId: 'dev',
    level: 'expert',
    budgetMin: 1800,
    budgetMax: 2600,
    currency: 'USD',
    duration: { en: '6–8 weeks', ar: '٦–٨ أسابيع' },
    paymentIds: ['escrow', 'usdt'],
    skills: [
      { en: 'Next.js', ar: 'Next.js' },
      { en: 'PostgreSQL', ar: 'PostgreSQL' },
      { en: 'RTL layout', ar: 'تنسيق عربي' },
      { en: 'Maps API', ar: 'واجهة خرائط' },
    ],
    summary: {
      en: 'Storefront, driver dispatch view and Arabic-first admin panel. Existing brand kit provided.',
      ar: 'واجهة متجر، لوحة توزيع للسائقين، ولوحة تحكم عربية. الهوية البصرية جاهزة.',
    },
    proposals: 14,
    postedHours: 3,
    urgent: true,
  },
  {
    id: 'j2',
    title: {
      en: 'Brand identity for an Aleppo soap exporter',
      ar: 'هوية بصرية لمصدّر صابون حلبي',
    },
    client: { en: 'Ghar Aleppo Co.', ar: 'شركة غار حلب' },
    verified: true,
    cityId: 'aleppo',
    categoryId: 'design',
    level: 'mid',
    budgetMin: 600,
    budgetMax: 900,
    currency: 'USD',
    duration: { en: '3 weeks', ar: '٣ أسابيع' },
    paymentIds: ['escrow', 'sham-cash'],
    skills: [
      { en: 'Logo design', ar: 'تصميم شعار' },
      { en: 'Arabic typography', ar: 'خطوط عربية' },
      { en: 'Packaging', ar: 'تغليف' },
    ],
    summary: {
      en: 'Bilingual wordmark, packaging labels and an export-ready brand sheet for European buyers.',
      ar: 'شعار ثنائي اللغة، ملصقات تغليف، ودليل هوية جاهز للتصدير إلى أوروبا.',
    },
    proposals: 31,
    postedHours: 9,
  },
  {
    id: 'j3',
    title: {
      en: 'Arabic ⇄ English translation of 120 legal pages',
      ar: 'ترجمة ١٢٠ صفحة قانونية عربي ⇄ إنجليزي',
    },
    client: { en: 'Homs Chamber of Commerce', ar: 'غرفة تجارة حمص' },
    verified: false,
    cityId: 'homs',
    categoryId: 'content',
    level: 'expert',
    budgetMin: 450,
    budgetMax: 700,
    currency: 'USD',
    duration: { en: '4 weeks', ar: '٤ أسابيع' },
    paymentIds: ['bank', 'escrow'],
    skills: [
      { en: 'Legal translation', ar: 'ترجمة قانونية' },
      { en: 'Proofreading', ar: 'تدقيق لغوي' },
    ],
    summary: {
      en: 'Contracts and customs paperwork. Sworn translator credentials required for submission.',
      ar: 'عقود ووثائق جمركية. يشترط أن يكون المترجم محلّفاً لتقديم الأوراق.',
    },
    proposals: 8,
    postedHours: 21,
  },
  {
    id: 'j4',
    title: {
      en: 'Social media management for a Latakia seaside café',
      ar: 'إدارة حسابات مقهى ساحلي في اللاذقية',
    },
    client: { en: 'Rasif Café', ar: 'مقهى الرصيف' },
    verified: true,
    cityId: 'latakia',
    categoryId: 'marketing',
    level: 'entry',
    budgetMin: 1200000,
    budgetMax: 1800000,
    currency: 'SYP',
    duration: { en: 'Monthly retainer', ar: 'عقد شهري' },
    paymentIds: ['syriatel-cash', 'cash'],
    skills: [
      { en: 'Instagram', ar: 'إنستغرام' },
      { en: 'Reels editing', ar: 'مونتاج ريلز' },
      { en: 'Copywriting', ar: 'كتابة إعلانية' },
    ],
    summary: {
      en: '12 posts and 8 reels a month, shot on-site. Photographer available two days a week.',
      ar: '١٢ منشوراً و٨ ريلز شهرياً بتصوير في الموقع. مصوّر متاح يومين أسبوعياً.',
    },
    proposals: 46,
    postedHours: 30,
  },
  {
    id: 'j5',
    title: {
      en: 'Structural drawings for a 5-floor residential building',
      ar: 'مخططات إنشائية لمبنى سكني بخمس طوابق',
    },
    client: { en: 'Sanad Contracting', ar: 'سند للمقاولات' },
    verified: true,
    cityId: 'hama',
    categoryId: 'engineering',
    level: 'expert',
    budgetMin: 1500,
    budgetMax: 2200,
    currency: 'USD',
    duration: { en: '5 weeks', ar: '٥ أسابيع' },
    paymentIds: ['escrow', 'bank'],
    skills: [
      { en: 'AutoCAD', ar: 'أوتوكاد' },
      { en: 'ETABS', ar: 'ETABS' },
      { en: 'Syrian code', ar: 'الكود السوري' },
    ],
    summary: {
      en: 'Full structural package stamped for municipal approval, including seismic load review.',
      ar: 'حزمة إنشائية كاملة مصدّقة للترخيص البلدي، مع مراجعة الأحمال الزلزالية.',
    },
    proposals: 6,
    postedHours: 47,
  },
  {
    id: 'j6',
    title: {
      en: 'Remote bookkeeping for a diaspora-run consultancy',
      ar: 'محاسبة عن بعد لمكتب استشارات في المغترب',
    },
    client: { en: 'Levant Advisory', ar: 'ليفانت للاستشارات' },
    verified: false,
    cityId: 'remote',
    categoryId: 'support',
    level: 'mid',
    budgetMin: 300,
    budgetMax: 480,
    currency: 'USD',
    duration: { en: 'Ongoing', ar: 'مستمر' },
    paymentIds: ['usdt', 'escrow'],
    skills: [
      { en: 'QuickBooks', ar: 'كويك بوكس' },
      { en: 'Invoicing', ar: 'فواتير' },
      { en: 'Excel', ar: 'إكسل' },
    ],
    summary: {
      en: 'Monthly reconciliation across three currencies with a short English report each cycle.',
      ar: 'تسوية شهرية بثلاث عملات مع تقرير إنجليزي مختصر كل دورة.',
    },
    proposals: 19,
    postedHours: 62,
  },
]

export type Freelancer = {
  id: string
  name: Bilingual
  title: Bilingual
  initials: string
  cityId: string
  categoryId: string
  level: string
  rating: number
  reviews: number
  rate: number
  currency: 'USD'
  completed: number
  successRate: number
  responseHours: number
  available: boolean
  topRated?: boolean
  paymentIds: string[]
  skills: Bilingual[]
  portfolio: { src: string; alt: Bilingual }[]
}

export const freelancers: Freelancer[] = [
  {
    id: 'f1',
    name: { en: 'Lama Haddad', ar: 'لمى حداد' },
    title: { en: 'Product designer · mobile & fintech', ar: 'مصممة منتجات · تطبيقات ومالية' },
    initials: 'LH',
    cityId: 'damascus',
    categoryId: 'design',
    level: 'expert',
    rating: 4.9,
    reviews: 132,
    rate: 28,
    currency: 'USD',
    completed: 148,
    successRate: 99,
    responseHours: 2,
    available: true,
    topRated: true,
    paymentIds: ['escrow', 'sham-cash', 'usdt'],
    skills: [
      { en: 'Figma', ar: 'فيغما' },
      { en: 'Design systems', ar: 'أنظمة تصميم' },
      { en: 'RTL UX', ar: 'تجربة عربية' },
      { en: 'Prototyping', ar: 'نماذج تفاعلية' },
    ],
    portfolio: [
      { src: '/portfolio/mobile-banking.png', alt: { en: 'Arabic mobile wallet app screens', ar: 'شاشات تطبيق محفظة عربية' } },
      { src: '/portfolio/analytics.png', alt: { en: 'Analytics dashboard design', ar: 'تصميم لوحة تحليلات' } },
    ],
  },
  {
    id: 'f2',
    name: { en: 'Omar Kanjo', ar: 'عمر كنجو' },
    title: { en: 'Full-stack engineer · Next.js & Node', ar: 'مهندس full-stack · Next.js و Node' },
    initials: 'OK',
    cityId: 'aleppo',
    categoryId: 'dev',
    level: 'expert',
    rating: 4.8,
    reviews: 87,
    rate: 32,
    currency: 'USD',
    completed: 94,
    successRate: 97,
    responseHours: 1,
    available: true,
    topRated: true,
    paymentIds: ['escrow', 'usdt', 'bank'],
    skills: [
      { en: 'Next.js', ar: 'Next.js' },
      { en: 'PostgreSQL', ar: 'PostgreSQL' },
      { en: 'Payments', ar: 'أنظمة دفع' },
      { en: 'DevOps', ar: 'DevOps' },
    ],
    portfolio: [
      { src: '/portfolio/storefront.png', alt: { en: 'Arabic ecommerce storefront', ar: 'واجهة متجر إلكتروني عربي' } },
      { src: '/portfolio/analytics.png', alt: { en: 'Operations dashboard', ar: 'لوحة عمليات' } },
    ],
  },
  {
    id: 'f3',
    name: { en: 'Rand Sabbagh', ar: 'رند صباغ' },
    title: { en: 'Brand designer · packaging & identity', ar: 'مصممة هوية · تغليف وعلامات' },
    initials: 'RS',
    cityId: 'aleppo',
    categoryId: 'design',
    level: 'mid',
    rating: 4.7,
    reviews: 64,
    rate: 18,
    currency: 'USD',
    completed: 71,
    successRate: 96,
    responseHours: 4,
    available: true,
    paymentIds: ['sham-cash', 'escrow', 'cash'],
    skills: [
      { en: 'Illustrator', ar: 'إليستريتور' },
      { en: 'Arabic lettering', ar: 'حروفية عربية' },
      { en: 'Packaging', ar: 'تغليف' },
    ],
    portfolio: [
      { src: '/portfolio/brand-identity.png', alt: { en: 'Arabic wordmark and stationery', ar: 'شعار عربي ومطبوعات' } },
      { src: '/portfolio/motion.png', alt: { en: 'Motion graphics frame', ar: 'إطار موشن غرافيك' } },
    ],
  },
  {
    id: 'f4',
    name: { en: 'Yaman Dib', ar: 'يمان ديب' },
    title: { en: 'Civil engineer · structural CAD', ar: 'مهندس مدني · مخططات إنشائية' },
    initials: 'YD',
    cityId: 'homs',
    categoryId: 'engineering',
    level: 'expert',
    rating: 5.0,
    reviews: 41,
    rate: 25,
    currency: 'USD',
    completed: 52,
    successRate: 100,
    responseHours: 6,
    available: false,
    paymentIds: ['bank', 'escrow'],
    skills: [
      { en: 'AutoCAD', ar: 'أوتوكاد' },
      { en: 'ETABS', ar: 'ETABS' },
      { en: 'Site supervision', ar: 'إشراف موقع' },
    ],
    portfolio: [
      { src: '/portfolio/architecture.png', alt: { en: 'Floor plan and massing model', ar: 'مخطط طابقي ومجسم' } },
    ],
  },
  {
    id: 'f5',
    name: { en: 'Nour Ajaj', ar: 'نور عجاج' },
    title: { en: 'Content strategist · AR/EN copy', ar: 'استراتيجية محتوى · عربي/إنجليزي' },
    initials: 'NA',
    cityId: 'latakia',
    categoryId: 'content',
    level: 'mid',
    rating: 4.6,
    reviews: 58,
    rate: 15,
    currency: 'USD',
    completed: 83,
    successRate: 95,
    responseHours: 3,
    available: true,
    paymentIds: ['syriatel-cash', 'escrow'],
    skills: [
      { en: 'Copywriting', ar: 'كتابة إعلانية' },
      { en: 'SEO', ar: 'سيو' },
      { en: 'Localization', ar: 'توطين' },
    ],
    portfolio: [
      { src: '/portfolio/storefront.png', alt: { en: 'Localized storefront copy', ar: 'نصوص متجر مترجمة' } },
      { src: '/portfolio/brand-identity.png', alt: { en: 'Brand voice guidelines', ar: 'دليل نبرة العلامة' } },
    ],
  },
  {
    id: 'f6',
    name: { en: 'Firas Halabi', ar: 'فراس حلبي' },
    title: { en: 'Motion designer · reels & explainers', ar: 'مصمم موشن · ريلز وفيديوهات' },
    initials: 'FH',
    cityId: 'remote',
    categoryId: 'marketing',
    level: 'mid',
    rating: 4.8,
    reviews: 97,
    rate: 22,
    currency: 'USD',
    completed: 129,
    successRate: 98,
    responseHours: 2,
    available: true,
    paymentIds: ['usdt', 'escrow'],
    skills: [
      { en: 'After Effects', ar: 'أفتر إفكتس' },
      { en: 'Premiere', ar: 'بريمير' },
      { en: 'Sound design', ar: 'هندسة صوت' },
    ],
    portfolio: [
      { src: '/portfolio/motion.png', alt: { en: 'Motion graphics keyframes', ar: 'إطارات موشن غرافيك' } },
      { src: '/portfolio/mobile-banking.png', alt: { en: 'App promo frames', ar: 'إطارات ترويج تطبيق' } },
    ],
  },
]

/**
 * Rules the "smart filter" uses to turn a plain-language brief into structured
 * filters. Matching is deliberately transparent: every applied filter is shown
 * back to the user as a removable chip.
 */
export const intentRules: {
  match: string[]
  patch: { cityId?: string; categoryId?: string; level?: string; paymentId?: string; max?: number }
  reason: Bilingual
}[] = [
  {
    match: ['damascus', 'دمشق', 'شام'],
    patch: { cityId: 'damascus' },
    reason: { en: 'City set to Damascus', ar: 'المدينة: دمشق' },
  },
  {
    match: ['aleppo', 'حلب'],
    patch: { cityId: 'aleppo' },
    reason: { en: 'City set to Aleppo', ar: 'المدينة: حلب' },
  },
  {
    match: ['homs', 'حمص'],
    patch: { cityId: 'homs' },
    reason: { en: 'City set to Homs', ar: 'المدينة: حمص' },
  },
  {
    match: ['latakia', 'اللاذقية', 'لاذقية'],
    patch: { cityId: 'latakia' },
    reason: { en: 'City set to Latakia', ar: 'المدينة: اللاذقية' },
  },
  {
    match: ['remote', 'عن بعد', 'اونلاين', 'أونلاين'],
    patch: { cityId: 'remote' },
    reason: { en: 'Scope set to remote work', ar: 'النطاق: عمل عن بعد' },
  },
  {
    match: ['app', 'website', 'web', 'developer', 'react', 'next', 'تطبيق', 'موقع', 'برمجة', 'مطور'],
    patch: { categoryId: 'dev' },
    reason: { en: 'Category set to Development', ar: 'التصنيف: برمجة وتطوير' },
  },
  {
    match: ['logo', 'brand', 'design', 'ui', 'ux', 'شعار', 'هوية', 'تصميم'],
    patch: { categoryId: 'design' },
    reason: { en: 'Category set to Design & Creative', ar: 'التصنيف: تصميم وإبداع' },
  },
  {
    match: ['translation', 'translate', 'copy', 'writing', 'ترجمة', 'كتابة', 'محتوى'],
    patch: { categoryId: 'content' },
    reason: { en: 'Category set to Writing & Translation', ar: 'التصنيف: كتابة وترجمة' },
  },
  {
    match: ['instagram', 'social', 'marketing', 'reels', 'تسويق', 'سوشال', 'ريلز'],
    patch: { categoryId: 'marketing' },
    reason: { en: 'Category set to Marketing & Social', ar: 'التصنيف: تسويق ومحتوى' },
  },
  {
    match: ['autocad', 'structural', 'engineer', 'مخططات', 'هندسة', 'إنشائي'],
    patch: { categoryId: 'engineering' },
    reason: { en: 'Category set to Engineering & CAD', ar: 'التصنيف: هندسة ومخططات' },
  },
  {
    match: ['senior', 'expert', 'experienced', 'خبير', 'محترف'],
    patch: { level: 'expert' },
    reason: { en: 'Experience raised to Expert', ar: 'الخبرة: خبير' },
  },
  {
    match: ['junior', 'entry', 'cheap', 'مبتدئ', 'رخيص'],
    patch: { level: 'entry', max: 800 },
    reason: { en: 'Entry level, budget capped', ar: 'مستوى مبتدئ مع سقف للميزانية' },
  },
  {
    match: ['sham cash', 'شام كاش'],
    patch: { paymentId: 'sham-cash' },
    reason: { en: 'Payment method: Sham Cash', ar: 'وسيلة الدفع: شام كاش' },
  },
  {
    match: ['usdt', 'crypto', 'كريبتو'],
    patch: { paymentId: 'usdt' },
    reason: { en: 'Payment method: USDT', ar: 'وسيلة الدفع: USDT' },
  },
  {
    match: ['syriatel', 'سيرياتيل'],
    patch: { paymentId: 'syriatel-cash' },
    reason: { en: 'Payment method: Syriatel Cash', ar: 'وسيلة الدفع: سيرياتيل كاش' },
  },
  {
    match: ['escrow', 'ضمان'],
    patch: { paymentId: 'escrow' },
    reason: { en: 'Payment method: Afaq Escrow', ar: 'وسيلة الدفع: ضمان أفق' },
  },
]

export const searchExamples: Bilingual[] = [
  {
    en: 'I need a senior Next.js developer in Damascus, paid through escrow',
    ar: 'أحتاج مطور Next.js خبير في دمشق مع الدفع عبر الضمان',
  },
  {
    en: 'Logo and packaging designer in Aleppo, Sham Cash',
    ar: 'مصمم شعار وتغليف في حلب، شام كاش',
  },
  {
    en: 'Remote Arabic to English translation, entry level',
    ar: 'ترجمة عربي إلى إنجليزي عن بعد، مستوى مبتدئ',
  },
]
