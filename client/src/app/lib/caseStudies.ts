import type { Locale } from "./i18n";

// Extra detail for the case study pages, taken from the CV. Projects not
// listed here still get a page (overview, screenshots and links).
type CaseStudy = {
  stack: string[];
  highlights: Record<Locale, string[]>;
};

export const caseStudies: Record<string, CaseStudy> = {
  athar: {
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "GSAP", "Lenis", "next-intl", "Zod", "SQLite"],
    highlights: {
      en: [
        "Twelve perfumes in six painted rooms, with bottles and ingredients that move with the scroll, built with GSAP ScrollTrigger and Lenis.",
        "A finder written as one sentence with three choices: for whom, when and what kind of scent. Each answer brings two perfumes.",
        "A gift scene after ordering: a box opens, takes the bottles in and closes.",
        "Order tracking by number, on a road that moves with the real time since the order.",
        "Names, phone numbers and addresses are checked and then dropped. Only the order number, time, governorate, payment choice and items are saved.",
        "The server checks every order again with Zod and accepts only known perfumes and quantities, so a price is never taken from the browser.",
        "Content Security Policy with a new nonce for each page, a CSRF token, rate limits and parameterized SQLite queries.",
        "Arabic first with a full right-to-left layout, English, and a still version for people who turn motion off.",
      ],
      ar: [
        "اثنا عشر عطرًا في ست غرف ملوّنة، تتحرك فيها الزجاجات والمكوّنات مع التمرير، باستخدام GSAP ScrollTrigger وLenis.",
        "أداة لاختيار العطر على شكل جملة فيها ثلاثة اختيارات: لمن، ومتى، وأي نوع من الروائح. وكل إجابة تعرض عطرين.",
        "مشهد هدية بعد الطلب: علبة تنفتح، وتنزل فيها العطور، ثم تُغلق.",
        "تتبّع الطلب برقمه، على مسار يتحرك حسب الوقت الفعلي منذ الطلب.",
        "الاسم ورقم الهاتف والعنوان تُفحص ثم لا تُحفظ. يُحفظ فقط رقم الطلب ووقته والمحافظة وطريقة الدفع والعطور.",
        "الخادم يفحص كل طلب من جديد بـ Zod، ولا يقبل إلا العطور والكميات المعروفة، فلا يُؤخذ أي سعر من المتصفح.",
        "سياسة CSP برمز جديد لكل صفحة، ورمز CSRF، وحدود لعدد الطلبات، واستعلامات SQLite آمنة بمعاملات منفصلة.",
        "العربية أولًا بتصميم كامل من اليمين لليسار، والإنجليزية، ونسخة ثابتة لمن يوقف الحركة.",
      ],
    },
  },
  "nar-al-qira": {
    stack: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "GSAP", "Lenis", "Node.js", "Express.js", "MongoDB", "Zod", "Resend"],
    highlights: {
      en: [
        "The server works out every price again from the database. If the total differs from the one the guest saw, the order stops instead of charging a different price.",
        "An order and its stock are saved in one transaction, and stock is taken only if enough is left, so two guests cannot buy the same last piece.",
        "Sending the same order twice returns the first one instead of creating a second, using an idempotency key.",
        "Hospitality box builder with 4, 6 or 9 slots, and delivery fees for each governorate.",
        "Scroll scenes with GSAP and Lenis, such as a cup that roasts from blonde to dark, with still versions for reduced motion.",
        "Admin for the owner: orders that wait, sales, best sellers and low stock, plus product editing with photos resized in the browser.",
        "bcrypt admin password, session tokens stored only as hashes, a strict Content Security Policy, rate limits, and Zod checks in the browser and on the server.",
        "Arabic (right to left) and English on every shop page.",
      ],
      ar: [
        "الخادم يعيد حساب كل سعر من قاعدة البيانات. إذا اختلف المجموع عمّا رآه الضيف، يتوقف الطلب بدل أن يُحسب عليه سعر آخر.",
        "الطلب ومخزونه يُحفظان في عملية واحدة، ولا يُخصم المخزون إلا إذا كانت الكمية كافية، فلا يشتري ضيفان القطعة الأخيرة نفسها.",
        "إرسال الطلب نفسه مرتين يعيد الطلب الأول ولا ينشئ طلبًا ثانيًا، باستخدام مفتاح خاص بكل طلب.",
        "علبة ضيافة يعبّئها الضيف من 4 أو 6 أو 9 خانات، ورسوم توصيل لكل محافظة.",
        "مشاهد تتحرك مع التمرير بـ GSAP وLenis، مثل فنجان يتحمّص من الأشقر إلى الغامق، ونسخ ثابتة لمن يفضّل تقليل الحركة.",
        "لوحة تحكم لصاحب المتجر: الطلبات المنتظرة والمبيعات والأكثر مبيعًا والمخزون القليل، وتعديل المنتجات مع تصغير الصور في المتصفح.",
        "كلمة مرور الإدارة بـ bcrypt، ورموز الجلسات تُخزَّن كـ hash فقط، وسياسة CSP صارمة، وحدود لعدد الطلبات، وفحص بـ Zod في المتصفح والخادم.",
        "العربية (من اليمين لليسار) والإنجليزية في كل صفحات المتجر.",
      ],
    },
  },
  kafalati: {
    stack: ["Flutter", "Dart", "Riverpod", "Drift", "Node.js", "Express.js", "TypeScript", "MongoDB", "Zod", "Cloudinary", "Next.js", "Docker"],
    highlights: {
      en: [
        "Reads the store, date and price from a receipt photo in Arabic or English. Nothing is saved until the user confirms it, and unclear fields are flagged instead of guessed.",
        "Offline first: screens read only from a local Drift database, and every change is saved and queued in one transaction, then synced.",
        "Sync that is safe to repeat: resending a request changes nothing, edits to different fields are merged, and real conflicts are shown to the user to decide.",
        "Reminders 30 days and 7 days before a warranty ends, a timeline of upcoming ends, and the total value still under warranty.",
        "Receipt photos upload straight to private storage through links signed by the API, with location and other hidden data removed.",
        "Argon2id passwords, 15-minute access tokens, rotating refresh tokens stored only as hashes, and an optional fingerprint or face lock.",
        "OpenAPI document generated from the Zod schemas and checked in CI, with separate pipelines for the API, the app and the site.",
        "Bilingual landing page built with Next.js and GSAP, with a direct Android download.",
      ],
      ar: [
        "يقرأ المتجر والتاريخ والسعر من صورة الفاتورة بالعربي أو الإنجليزي. لا يُحفظ شيء قبل تأكيد المستخدم، والحقول غير الواضحة يُنبَّه إليها بدل تخمينها.",
        "يعمل بدون إنترنت أولًا: الشاشات تقرأ من قاعدة بيانات Drift على الهاتف فقط، وكل تعديل يُحفظ ويدخل قائمة الانتظار في عملية واحدة ثم تتم مزامنته.",
        "مزامنة آمنة عند التكرار: إعادة إرسال الطلب لا تغيّر شيئًا، والتعديلات على حقول مختلفة تُدمج، والتعارض الحقيقي يُعرض على المستخدم ليقرر.",
        "تذكير قبل 30 يومًا وقبل 7 أيام من نهاية الكفالة، وخط زمني للكفالات القادمة، وإجمالي قيمة الأجهزة المكفولة.",
        "صور الفواتير تُرفع مباشرة إلى تخزين خاص بروابط يوقّعها الخادم، مع إزالة الموقع والبيانات المخفية منها.",
        "كلمات مرور بـ Argon2id، ورموز دخول مدتها 15 دقيقة، ورموز تجديد متغيّرة تُخزَّن كـ hash فقط، وقفل اختياري بالبصمة أو الوجه.",
        "توثيق OpenAPI يُولَّد من مخططات Zod ويُفحص في CI، مع مسار فحص منفصل لكل من الخادم والتطبيق والموقع.",
        "صفحة تعريف بلغتين مبنية بـ Next.js وGSAP، مع تحميل مباشر لأندرويد.",
      ],
    },
  },
  nutrimate: {
    stack: ["Flutter", "Dart", "Riverpod", "NestJS", "TypeScript", "MongoDB", "Mongoose", "Supabase", "Claude API", "Vitest"],
    highlights: {
      en: [
        "Reads a dietitian's plan or InBody report from a photo or PDF with AI, and saves nothing until the user reviews and confirms every value.",
        "One-tap meal logging against the day's plan, with alternatives, food search, saved meals and meal-photo estimates.",
        "Water goal from body weight, weekly adherence and streaks, a fasting timer, and weight, muscle and fat trends.",
        "AI weekly plan in the style of the last plan, at the same calorie level and avoiding allergies, exported as a branded PDF.",
        "Offline mode that shows cached data and queues meal and water logs until the phone is back online.",
        "NestJS API with Supabase JWT auth, rate limits and daily AI quotas, strict validation, Helmet headers and private storage behind signed URLs. The AI key never leaves the server.",
        "318 tests across the backend (unit and e2e) and the Flutter app.",
        "Arabic (RTL) and English, light and dark themes, reminders and a home-screen widget.",
      ],
      ar: [
        "يقرأ خطة الأخصائي أو تقرير InBody من صورة أو PDF بالذكاء الاصطناعي، ولا يحفظ شيئًا قبل أن يراجع المستخدم كل رقم ويؤكده.",
        "تسجيل الوجبات بضغطة حسب خطة اليوم، مع البدائل، والبحث عن الأكل، والوجبات المحفوظة، وتقدير السعرات من صورة الوجبة.",
        "هدف ماء محسوب من الوزن، ونسبة الالتزام الأسبوعية والأيام المتتالية، ومؤقت صيام، ومتابعة الوزن والعضل والدهون.",
        "جدول أسبوعي بالذكاء الاصطناعي بأسلوب آخر خطة وبنفس السعرات ومن غير مسببات الحساسية، وتنزيله PDF.",
        "وضع بدون إنترنت يعرض البيانات المحفوظة ويؤجّل تسجيل الوجبات والماء حتى يرجع الاتصال.",
        "خادم NestJS بتوثيق Supabase JWT، وتحديد معدّل الطلبات وحصة يومية للذكاء الاصطناعي، وتحقق صارم من المدخلات، وترويسات Helmet، وتخزين خاص بروابط موقّعة. مفتاح الذكاء الاصطناعي لا يخرج من الخادم.",
        "‏318 اختبارًا بين الخادم (وحدات وe2e) وتطبيق Flutter.",
        "عربي (من اليمين لليسار) وإنجليزي، ووضع فاتح وليلي، وتذكيرات، وويدجت للشاشة الرئيسية.",
      ],
    },
  },
  avern: {
    stack: ["Next.js", "React", "TypeScript", "Three.js", "React Three Fiber", "MongoDB", "Mongoose", "Tailwind CSS", "GSAP", "Zod", "Blender"],
    highlights: {
      en: [
        "Step-by-step configurator for colour, wheels, calipers and interior, with a live price and day and night studio lighting.",
        "Interactive 3D view built with Three.js and React Three Fiber: drag to turn the car, tap hotspots to fly the camera, and save the view as an image. The car repaints with the chosen colour, wheels and calipers.",
        "3D model prepared with Blender Python scripts and glTF-Transform, cut to about 2.4 MB with quantization and WebP textures so it needs no decoder, and loaded only when the 3D view opens.",
        "Showroom with live stock, model comparison, a finance calculator, a garage of saved builds with share links and QR codes, and printable spec sheets.",
        "Test drive and reservation booking with real time slots, confirmation emails and a reference code for each booking.",
        "Accounts with bcrypt passwords, hashed session tokens, single-use reset links and account lockout, plus an admin panel for bookings, stock and offers with an audit log and CSV export.",
        "Per-request nonce CSP, CSRF tokens, rate limiting, Zod validation on every API route and NoSQL injection protection.",
        "Fully bilingual in Arabic (RTL) and English.",
      ],
      ar: [
        "مُعدّ سيارات خطوة بخطوة للون والجنوط والكاليبرات والمقصورة، مع سعر يتحدّث مباشرة وإضاءة استوديو ليلية ونهارية.",
        "عرض 3D تفاعلي مبني بـ Three.js وReact Three Fiber: تسحب لتلف السيارة، وتضغط على نقاط فتنتقل الكاميرا إليها، وتحفظ اللقطة كصورة. السيارة يتغيّر لونها وجنوطها وكاليبراتها حسب الاختيار.",
        "نموذج 3D مجهّز بسكربتات Blender بلغة Python وglTF-Transform، حجمه نحو 2.4MB بضغط الإحداثيات وخامات WebP فلا يحتاج مفكّك ضغط، ولا يُحمّل إلا عند فتح عرض 3D.",
        "معرض بمخزون مباشر، ومقارنة بين الموديلات، وحاسبة تمويل، وكراج للتصاميم المحفوظة مع رابط مشاركة وQR، وورقة مواصفات قابلة للطباعة.",
        "حجز تجربة قيادة وحجز سيارة بمواعيد حقيقية، مع إيميل تأكيد ورقم مرجعي لكل حجز.",
        "حسابات بكلمات مرور مشفّرة بـ bcrypt، وجلسات مخزّنة كـ hash، وروابط استعادة تُستخدم مرة واحدة، وقفل للحساب بعد محاولات خاطئة، مع لوحة إدارة للحجوزات والمخزون والعروض فيها سجل تدقيق وتصدير CSV.",
        "‏CSP بـ nonce لكل طلب، وحماية CSRF، وتحديد معدّل الطلبات، والتحقق بـ Zod في كل API، وحماية من حقن NoSQL.",
        "الموقع كامل بالعربي (من اليمين لليسار) والإنجليزي.",
      ],
    },
  },
  damanah: {
    stack: ["Flutter", "Dart", "Node.js", "Express.js", "MongoDB", "OpenAI Vision", "Tesseract.js", "React.js"],
    highlights: {
      en: [
        "Cross-platform construction management app built with Flutter and a Node.js, Express and MongoDB backend.",
        "OpenAI Vision (GPT-4o) reads floor plans and extracts dimensions, rooms, wall perimeters and openings.",
        "Arabic and English OCR with Tesseract.js pulls details from Jordanian national ID documents.",
        "A rule-based Bill of Quantities estimates material quantities and costs.",
        "Project management, contractor offers, contracts and a React.js admin panel.",
      ],
      ar: [
        "تطبيق متعدد المنصات لإدارة مشاريع البناء، مبني بـ Flutter مع خادم Node.js وExpress وMongoDB.",
        "‏OpenAI Vision ‏(GPT-4o) يقرأ المخططات ويستخرج الأبعاد والغرف ومحيط الجدران والفتحات.",
        "قراءة النصوص بالعربي والإنجليزي عبر Tesseract.js لاستخراج بيانات الهوية الأردنية.",
        "نظام جداول كميات (BOQ) مبني على قواعد يقدّر كميات المواد وتكاليفها.",
        "إدارة المشاريع وعروض المقاولين والعقود، مع لوحة إدارة مبنية بـ React.js.",
      ],
    },
  },
  raqmu: {
    stack: ["Next.js", "Tailwind CSS"],
    highlights: {
      en: [
        "Bilingual Arabic and English tourism site showcasing Jordan's destinations, culture and travel experiences.",
        "Responsive destination pages, local food experiences and trip booking interfaces.",
      ],
      ar: [
        "موقع سياحي ثنائي اللغة، عربي وإنجليزي، يعرض وجهات الأردن وثقافته وتجارب السفر فيه.",
        "صفحات وجهات متجاوبة، وتجارب أكل محلية، وواجهات لحجز الرحلات.",
      ],
    },
  },
  qandeel: {
    stack: ["React.js", "Material UI", "Node.js", "Express.js", "MongoDB"],
    highlights: {
      en: [
        "Responsive full-stack e-commerce site for desktop and mobile.",
        "Product categories, search and sorting.",
        "Product cards that show ratings and stock availability.",
      ],
      ar: [
        "متجر إلكتروني متكامل ومتجاوب على الكمبيوتر والموبايل.",
        "تصنيفات للمنتجات، وبحث، وترتيب.",
        "كروت منتجات تعرض التقييم وتوفّر المخزون.",
      ],
    },
  },
};
