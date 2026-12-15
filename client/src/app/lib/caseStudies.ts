import type { Locale } from "./i18n";

// Extra detail for the case study pages, taken from the CV. Projects not
// listed here still get a page (overview, screenshots and links).
type CaseStudy = {
  stack: string[];
  highlights: Record<Locale, string[]>;
};

export const caseStudies: Record<string, CaseStudy> = {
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
