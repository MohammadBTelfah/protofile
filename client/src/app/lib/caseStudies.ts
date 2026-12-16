import type { Locale } from "./i18n";

// Extra detail for the case study pages, taken from the CV. Projects not
// listed here still get a page (overview, screenshots and links).
type CaseStudy = {
  stack: string[];
  highlights: Record<Locale, string[]>;
};

export const caseStudies: Record<string, CaseStudy> = {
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
        "OpenAI Vision (GPT-4o-mini) reads floor plans and extracts dimensions, rooms, wall perimeters and openings.",
        "Arabic and English OCR with Tesseract.js pulls details from Jordanian national ID documents.",
        "A rule-based Bill of Quantities estimates material quantities and costs.",
        "Project management, contractor offers, contracts and a React.js admin panel.",
      ],
      ar: [
        "تطبيق متعدد المنصات لإدارة مشاريع البناء، مبني بـ Flutter مع خادم Node.js وExpress وMongoDB.",
        "‏OpenAI Vision ‏(GPT-4o-mini) يقرأ المخططات ويستخرج الأبعاد والغرف ومحيط الجدران والفتحات.",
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
    stack: ["React.js", "Node.js", "Tailwind CSS"],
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
