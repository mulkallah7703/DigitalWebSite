// Projects shown in the portfolio's Projects section. Source of truth for the
// code defaults (static fallback, fresh database, and the one-off import script
// in prisma/one-off). Order matters: innovation projects with a link first, then
// innovation projects without one, then professional projects.

export type ProjectCategory = 'innovation' | 'professional'

export interface PortfolioProjectSeed {
  slug: string
  category: ProjectCategory
  nameAr: string
  nameEn: string
  descAr: string
  descEn: string
  /** Comma separated, same format as the admin editor. */
  tags: string
  /** Primary link (empty when the project has none). */
  demoUrl: string
  /** Extra links, one per line: `Label | https://…` (label optional). */
  links: string
  imageUrl: string
  /** Names of existing database rows this entry replaces (dedupe on import). */
  aliases?: string[]
}

export interface ProjectLink {
  label: string
  url: string
}

/** Parses the `links` text field: one `Label | https://…` (or bare URL) per line. */
export function parseProjectLinks(raw: string | null | undefined): ProjectLink[] {
  if (!raw) return []
  const links: ProjectLink[] = []
  for (const line of raw.split(/\r?\n/)) {
    const text = line.trim()
    if (!text) continue
    const bar = text.indexOf('|')
    const label = bar >= 0 ? text.slice(0, bar).trim() : ''
    const url = (bar >= 0 ? text.slice(bar + 1) : text).trim()
    if (/^https?:\/\//i.test(url)) links.push({ label, url })
  }
  return links
}

const img = (slug: string) => `/projects/${slug}.webp`

export const innovationProjectSeeds: PortfolioProjectSeed[] = [
  {
    slug: 'wiqaya',
    category: 'innovation',
    nameAr: 'Wiqaya',
    nameEn: 'Wiqaya',
    descEn:
      "A smart-watch companion app and specialist dashboard for people recovering from addiction. AI learns each person's own heart-rate, HRV, sleep and movement baseline and turns deviations into early alerts with a coping plan. Urgent cases are escalated to a supervising specialist in real time.",
    descAr:
      'تطبيق مرافق للساعة الذكية ولوحة متابعة للمختصين، موجّه للأشخاص في مرحلة التعافي من الإدمان. يتعلّم الذكاء الاصطناعي خط الأساس الخاص بكل شخص في نبض القلب وتقلّب معدل النبض (HRV) والنوم والحركة، ويحوّل أي انحراف عنه إلى تنبيهات مبكرة مع خطة للتعامل مع الحالة. وتُصعَّد الحالات العاجلة فوراً إلى المختص المشرف.',
    tags: '',
    demoUrl: 'https://wiqaya-mu.vercel.app',
    links: '',
    imageUrl: img('wiqaya'),
  },
  {
    slug: 'smart-insulin-pump-guardian',
    category: 'innovation',
    nameAr: 'Smart Insulin Pump Guardian',
    nameEn: 'Smart Insulin Pump Guardian',
    descEn:
      'A tubeless, on-skin insulin pump concept for Type 1 diabetes. It verifies the cannula with dual micro-impedance sensors, keeps insulin cool with Peltier cooling and predicts exercise lows from motion, insulin-on-board and CGM data. An interactive 3D site lets anyone explore the pod in 360°.',
    descAr:
      'فكرة مضخة إنسولين تُلصق على الجلد بلا أنابيب لمرضى السكري من النوع الأول. تتحقق من وضع القنية بحساسَي معاوقة دقيقين، وتحافظ على برودة الإنسولين بالتبريد الحراري (Peltier)، وتتنبأ بانخفاض السكر أثناء الرياضة اعتماداً على الحركة والإنسولين النشط وبيانات جهاز قياس السكر المستمر (CGM). ويتيح موقع ثلاثي الأبعاد تفاعلي استكشاف الجهاز من كل الزوايا بزاوية 360°.',
    tags: '',
    demoUrl: 'https://guardian-insulin-pump-3d.vercel.app',
    links: '',
    imageUrl: img('smart-insulin-pump-guardian'),
  },
  {
    slug: 'mirsah',
    category: 'innovation',
    nameAr: 'Mirsah',
    nameEn: 'Mirsah',
    descEn:
      "A wearable and AI app that learns each user's heart-rate, HRV, oxygen and sleep patterns to predict panic attacks before they peak. It responds instantly with breathing and CBT exercises, an AI assistant and a trusted-contact call, then analyses triggers to personalise support.",
    descAr:
      'جهاز قابل للارتداء مع تطبيق ذكي يتعلّم أنماط نبض القلب وتقلّب معدل النبض (HRV) والأكسجين والنوم لدى كل مستخدم، ليتنبأ بنوبات الهلع قبل أن تبلغ ذروتها. يستجيب فوراً بتمارين التنفس والعلاج المعرفي السلوكي (CBT) ومساعد ذكي واتصال بشخص موثوق، ثم يحلّل المحفّزات لتخصيص الدعم.',
    tags: '',
    demoUrl: 'https://mirsah-prototype.vercel.app',
    links: '',
    imageUrl: img('mirsah'),
  },
  {
    slug: 'turmeric-scope',
    category: 'innovation',
    nameAr: 'Turmeric-Scope',
    nameEn: 'Turmeric-Scope',
    descEn:
      'Treat. Measure. Adjust. An integrated system for ocular rosacea that pairs a sustained-release curcumin nano-gel eye drop with an AI penlight. The penlight scores eye inflammation before and after treatment, giving doctors objective data to fine-tune therapy while the final decision stays with them.',
    descAr:
      'عالج. قِس. عدّل. منظومة متكاملة لوردية العين تجمع بين قطرة نانوية هلامية من الكركمين بإطلاق ممتد، وقلم إضاءة بالذكاء الاصطناعي. يقيّم القلم التهاب العين قبل العلاج وبعده، فيمنح الأطباء بيانات موضوعية لضبط العلاج، ويبقى القرار النهائي بيدهم.',
    tags: '',
    demoUrl: 'https://turmeric-scope-3d.vercel.app',
    links: '',
    imageUrl: img('turmeric-scope'),
  },
  {
    slug: 'sidra-energy',
    category: 'innovation',
    nameAr: 'SIDRA ENERGY',
    nameEn: 'SIDRA ENERGY',
    descEn:
      'A full-stack platform for managing a solar-leaf energy system, covering generation, battery storage, EV charging, leaf angle, wind safety and self-cleaning. It is built as a Next.js and NestJS monorepo with real-time updates, demo and 24-hour simulation modes and a 50-day validation view.',
    descAr:
      'منصة متكاملة لإدارة نظام طاقة الأوراق الشمسية، تغطي التوليد وتخزين البطارية وشحن السيارات الكهربائية وزاوية الورقة والسلامة من الرياح والتنظيف الذاتي. بُنيت كمستودع واحد (monorepo) بـ Next.js وNestJS، مع تحديثات فورية ووضعَي عرض ومحاكاة لمدة 24 ساعة وعرض للتحقق لمدة 50 يوماً.',
    tags: '',
    demoUrl: 'https://github.com/mulkallah7703/SidraProject',
    links: '',
    imageUrl: img('sidra-energy'),
  },
  {
    slug: 'basmat-hayah-lifeprint',
    category: 'innovation',
    nameAr: 'بصمة حياة (LifePrint)',
    nameEn: 'Basmat Hayah (LifePrint)',
    descEn:
      "A smart digital fingerprint that gives responders a patient's critical medical data in the golden minutes of an emergency. A fingerprint or face scan unlocks the health profile, vitals and response protocol. The live Arabic prototype is built with Next.js and deployed on Vercel.",
    descAr:
      'بصمة رقمية ذكية تمنح المسعفين البيانات الطبية الحرجة للمريض في الدقائق الذهبية من الطوارئ. تفتح بصمة الإصبع أو مسح الوجه الملف الصحي والمؤشرات الحيوية وبروتوكول الاستجابة. النموذج الأولي العربي الحيّ مبني بـ Next.js ومنشور على Vercel.',
    tags: '',
    demoUrl: 'https://lifeprint-platform.vercel.app',
    links: 'https://github.com/mulkallah7703/LifePrintPlatform',
    imageUrl: img('basmat-hayah-lifeprint'),
  },
  {
    slug: 'vocascan',
    category: 'innovation',
    nameAr: 'VocaScan',
    nameEn: 'VocaScan',
    descEn:
      "A handheld, non-invasive assistive device that helps detect signs of wound infection early by reading the chemical fingerprint (VOCs) microbes leave around a wound. It compares the air above the wound with the same patient's healthy skin, so every patient becomes their own baseline.",
    descAr:
      'جهاز محمول غير جراحي يكشف مؤشرات عدوى الجروح مبكرًا عبر قراءة البصمة الكيميائية (VOCs) التي تطلقها الميكروبات، بمقارنة هواء الجرح بجلد المريض السليم كمرجع شخصي، ليدعم الفريق الطبي باكتشاف أسرع دون لمس أو ألم. ويتيح موقعه التفاعلي تجربة المحاكي ومشاهدة البصمتين ومؤشر الاختلاف الكيميائي.',
    tags: '',
    demoUrl: 'https://vocascan.vercel.app',
    links: '',
    imageUrl: img('vocascan'),
  },
  // Without a link: kept at the end of the innovation row.
  {
    slug: 'nabeeh',
    category: 'innovation',
    nameAr: 'NABEEH',
    nameEn: 'NABEEH',
    descEn:
      'A discreet seizure-monitoring band hidden inside an everyday cap or a Saudi taqiyah. It fuses dry EEG, pulse and motion signals and filters out motion artefacts to cut false alarms. A patient-specific model then sends calm early alerts to patients and caregivers.',
    descAr:
      'سوار خفي لمراقبة نوبات الصرع مخبّأ داخل قبعة عادية أو طاقية سعودية. يدمج إشارات تخطيط الدماغ الجاف (EEG) والنبض والحركة، ويستبعد تشويش الحركة لتقليل الإنذارات الكاذبة. ثم يرسل نموذج مخصّص لكل مريض تنبيهات مبكرة هادئة للمريض ومقدّمي الرعاية.',
    tags: '',
    demoUrl: '',
    links: '',
    imageUrl: img('nabeeh'),
  },
  {
    slug: 'musaned',
    category: 'innovation',
    nameAr: 'Musaned',
    nameEn: 'Musaned',
    descEn:
      'An AI companion for people with Type 2 diabetes, connected to continuous glucose data. A photo of a meal returns its nutrition and predicted glucose response, while a personal digital twin tests what-if choices before eating. Every meal becomes a safer, better-informed decision.',
    descAr:
      'رفيق ذكي لمرضى السكري من النوع الثاني، مرتبط ببيانات قياس السكر المستمر. تعطيك صورة الوجبة قيمتها الغذائية واستجابة السكر المتوقعة لها، بينما يختبر توأم رقمي شخصي خيارات «ماذا لو» قبل الأكل. فتصبح كل وجبة قراراً أكثر أماناً ووعياً.',
    tags: '',
    demoUrl: '',
    links: '',
    imageUrl: img('musaned'),
  },
  {
    slug: 'mama-guard',
    category: 'innovation',
    nameAr: 'MAMA-GUARD',
    nameEn: 'MAMA-GUARD',
    descEn:
      'A home monitoring system for late pregnancy that combines a belly belt, a smart watch and an app. AI fuses interval readings of fetal heart rate, contractions and skin temperature with reported symptoms to answer “Is my baby okay?” calmly, and prompts medical contact when needed.',
    descAr:
      'نظام مراقبة منزلي لمراحل الحمل المتأخرة يجمع بين حزام للبطن وساعة ذكية وتطبيق. يدمج الذكاء الاصطناعي قراءات دورية لنبض الجنين والانقباضات ودرجة حرارة الجلد مع الأعراض المُبلَّغ عنها، ليجيب بهدوء عن سؤال «هل طفلي بخير؟»، وينبّه إلى التواصل الطبي عند الحاجة.',
    tags: '',
    demoUrl: '',
    links: '',
    imageUrl: img('mama-guard'),
  },
  {
    slug: 'wathiq',
    category: 'innovation',
    nameAr: 'Wathiq',
    nameEn: 'Wathiq',
    descEn:
      "A screenless band that works as a digital health twin for older adults. Over 30 days it learns each person's gait, balance, tremor, sleep, pulse and temperature baselines. It then alerts family or the clinic when several signals drift together, aiming to catch risk before a fall happens.",
    descAr:
      'سوار بلا شاشة يعمل كتوأم صحي رقمي لكبار السن. يتعلّم خلال 30 يوماً خط الأساس لدى كل شخص في المشية والاتزان والرعشة والنوم والنبض ودرجة الحرارة. ثم ينبّه الأسرة أو العيادة عندما تنحرف عدة إشارات معاً، بهدف رصد الخطر قبل وقوع السقوط.',
    tags: '',
    demoUrl: '',
    links: '',
    imageUrl: img('wathiq'),
  },
  {
    slug: 'vital',
    category: 'innovation',
    nameAr: 'VITAL',
    nameEn: 'VITAL',
    descEn:
      'A smart pill organiser that helps older adults take the right dose at the right time. Lights, sound and a display guide each dose, while sensors catch double doses and unsafe heat or humidity. Family members are notified over Wi-Fi when a dose is running late.',
    descAr:
      'منظّم أدوية ذكي يساعد كبار السن على أخذ الجرعة الصحيحة في وقتها. ترشد الأضواء والصوت والشاشة كل جرعة، وترصد الحساسات الجرعات المزدوجة والحرارة أو الرطوبة غير الآمنة. ويُبلَّغ أفراد الأسرة عبر الواي فاي عند تأخّر أي جرعة.',
    tags: '',
    demoUrl: '',
    links: '',
    imageUrl: img('vital'),
  },
]

export const professionalProjectSeeds: PortfolioProjectSeed[] = [
  {
    slug: 'alsadi-digital',
    category: 'professional',
    nameAr: 'السعدي ديجيتال',
    nameEn: 'Alsadi Digital',
    descEn:
      "A bilingual personal portfolio that brings Mulk Allah Al-Sadi's skills, experience, innovations, projects, research and certificates together in one place. With a blog, a digital store and a downloadable CV, it works as a complete professional brand hub backed by a large social following.",
    descAr:
      'بورتفوليو شخصي ثنائي اللغة يجمع مهارات ملك الله السعدي وخبراته وابتكاراته ومشاريعه وأبحاثه وشهاداته في مكان واحد. وبما فيه من مدونة ومتجر رقمي وسيرة ذاتية قابلة للتحميل، يعمل كمركز متكامل للعلامة المهنية مدعوماً بمتابعة واسعة على وسائل التواصل.',
    tags: 'Next.js, Prisma, Bilingual',
    demoUrl: 'https://www.alsadidigital.com',
    links: '',
    imageUrl: img('alsadi-digital'),
  },
  {
    slug: 'aviationsminute-platform',
    category: 'professional',
    nameAr: 'منصة دقيقة طيران',
    nameEn: 'Aviationsminute Platform',
    descEn:
      'The aviation intelligence platform of Aviationsminute (Daqiqat Tayaran), a Saudi aviation media company. It presents three solution lines (business content, technology and artistic production) with live impact metrics, flagship programs and an academy, all framed around Saudi Vision 2030.',
    descAr:
      'منصة المعرفة الطيرانية لشركة دقيقة طيران، شركة إعلام طيران سعودية. تعرض ثلاثة مسارات من الحلول (المحتوى التجاري والتقنية والإنتاج الفني) مع مؤشرات أثر حيّة وبرامج رئيسية وأكاديمية، وكل ذلك في إطار رؤية السعودية 2030.',
    tags: 'React, Node.js, MongoDB, LMS',
    demoUrl: 'https://aviationsminute.com',
    links: '',
    imageUrl: img('aviationsminute-platform'),
    aliases: ['Aviation Minutes Platform'],
  },
  {
    slug: 'aviationsminute-company-portfolio',
    category: 'professional',
    nameAr: 'موقع شركة دقيقة طيران',
    nameEn: 'Aviationsminute Company Portfolio',
    descEn:
      'An Arabic company website for Aviationsminute built around its promise of “aviation stories in one minute.” It showcases the flagship short-form program, the Mamar Al-Saada aviation podcast and the digital training academy, alongside audience reach, services, work, team and contact sections.',
    descAr:
      'موقع عربي لشركة دقيقة طيران مبني حول وعدها «قصص الطيران في دقيقة واحدة». يستعرض البرنامج القصير الرئيسي وبودكاست «ممر السعادة» للطيران وأكاديمية التدريب الرقمي، إلى جانب الوصول إلى الجمهور والخدمات والأعمال والفريق وأقسام التواصل.',
    tags: '',
    demoUrl: 'https://aviationsminute-portofolio.vercel.app',
    links: '',
    imageUrl: img('aviationsminute-company-portfolio'),
  },
  {
    slug: 'aviationsminute-new-course',
    category: 'professional',
    nameAr: 'دورة دقيقة طيران الجديدة',
    nameEn: 'Aviationsminute New Course',
    descEn:
      "A secure training-course portal. Employees sign in with their employee number and password to reach the course dashboard and protected learning content, and new learners can register on their own. It keeps the organisation's digital training behind controlled access.",
    descAr:
      'بوابة آمنة للدورات التدريبية. يسجّل الموظفون الدخول برقمهم الوظيفي وكلمة المرور للوصول إلى لوحة الدورة والمحتوى التعليمي المحمي، ويمكن للمتعلمين الجدد التسجيل بأنفسهم. وهي تُبقي التدريب الرقمي للمؤسسة خلف وصول مضبوط.',
    tags: 'AI, LLM, LMS',
    demoUrl: 'https://medai2030.com/login',
    links: 'https://share.google/5ck1UzbkO5rA8Vlu8',
    imageUrl: img('aviationsminute-new-course'),
    aliases: ['LLMs Platform'],
  },
  {
    slug: 'iprs-smart-judicial-system',
    category: 'professional',
    nameAr: 'IPRS: المنظومة القضائية الذكية',
    nameEn: 'IPRS: Smart Judicial System',
    descEn:
      'A web platform presented as a smart judicial system, with a clean Arabic, right-to-left interface. Its public entry point is a secure sign-in with email and password plus self-service account creation, and everything else stays protected behind authentication.',
    descAr:
      'منصة ويب مقدَّمة كمنظومة قضائية ذكية بواجهة عربية نظيفة من اليمين إلى اليسار. نقطة دخولها العامة تسجيل دخول آمن بالبريد الإلكتروني وكلمة المرور مع إنشاء حساب ذاتي، وكل ما عدا ذلك محمي خلف المصادقة.',
    tags: '',
    demoUrl: 'https://ksa-iprs.com/login',
    links: '',
    imageUrl: img('iprs-smart-judicial-system'),
  },
  {
    slug: 'future-makers-incubator',
    category: 'professional',
    nameAr: 'منصة حاضنة صنّاع المستقبل',
    nameEn: 'Future Makers Incubator Platform',
    descEn:
      'A UI/UX prototype for the Future Makers business incubator at the University of Hafr Al-Batin. Its 13 screens cover a student portal, a central project database with unified project IDs and an admin dashboard. Together they guide teams through a six-stage, 24-week journey with an AI mentor and mentor booking.',
    descAr:
      'نموذج أولي لتجربة وواجهة المستخدم (UI/UX) لحاضنة أعمال «صنّاع المستقبل» في جامعة حفر الباطن. تغطي شاشاته الثلاث عشرة بوابة الطلاب وقاعدة بيانات مركزية للمشاريع بمعرّفات موحّدة ولوحة تحكم للإدارة. وتقود الفرق معاً عبر رحلة من ست مراحل على مدى 24 أسبوعاً مع مرشد بالذكاء الاصطناعي وحجز مواعيد مع المرشدين.',
    tags: 'UI/UX, Prototype',
    demoUrl: 'https://future-makers-uhb.vercel.app',
    links: '',
    imageUrl: img('future-makers-incubator'),
  },
]

export const portfolioProjectSeeds: PortfolioProjectSeed[] = [
  ...innovationProjectSeeds,
  ...professionalProjectSeeds,
]
