import type { Project } from "../components/ui/ProjectModal";
import type { Locale } from "./i18n";

export const projects: Project[] = [
  {
    id: 1,
    icon: "/images/d-logo.png",
    title: "Damanah",
    ar: {
      shortDescription: "منصة لتحليل مشاريع البناء بالذكاء الاصطناعي",
      description:
        "مشروع تخرجي. ضمانة بتخلّي المستخدم يرفع مخطط البيت، والذكاء الاصطناعي بحلّل الملف وبقدّر كميات وتكاليف البناء. كمان بتساعده يتواصل مع المقاولين ويقارن العروض ويدير المشاريع والعقود وسير العمل بمكان واحد.",
    },
    shortDescription: "AI-powered construction analysis platform",
    description:
      "My graduation project. Damanah allows users to upload a house plan, then uses AI to analyze the file and estimate construction quantities and costs. It also helps users connect with contractors, compare offers, and manage projects, contracts, and construction progress in one place.",
    link: "https://github.com/MohammadBTelfah/damanh-app",
    liveLink: "https://damanah.vercel.app/",
    images: [
      {
        src: "/images/hero.png",
        width: 4800,
        height: 3000,
        alt: "Damanah AI-powered construction analysis platform",
      },
      {
        src: "/images/screen-1.png",
        width: 2160,
        height: 3840,
        alt: "Damanah construction analysis results",
      },
      {
        src: "/images/screen-3.png",
        width: 2160,
        height: 3840,
        alt: "Damanah project management interface",
      },
      {
        src: "/images/screen-4.png",
        width: 2160,
        height: 3840,
        alt: "Damanah construction progress tracking",
      },
      {
        src: "/images/screen-5.png",
        width: 2160,
        height: 3840,
        alt: "Damanah contractor matching interface",
      },
      {
        src: "/images/screen-6.png",
        width: 2160,
        height: 3840,
        alt: "Damanah user profile and settings",
      },
    ],
  },
  {
    id: 2,
    icon: "/images/char-stack-logo.png",
    title: "Char & Stack",
    ar: {
      shortDescription: "موقع مطعم حديث بلغتين مع طلب أونلاين",
      description:
        "موقع مطعم حديث بيعرض هوية Char & Stack والمنيو وتجربة الأكل. فيه صفحة رئيسية تفاعلية، وتصفّح للمنيو، ومعلومات الفروع، وقسم الامتياز، وبيانات التواصل، ودعم للعربي، وطلب أونلاين، بتصميم متجاوب للكمبيوتر والجوال.",
    },
    shortDescription:
      "Modern bilingual restaurant website with an online ordering experience",
    description:
      "A modern restaurant website designed to showcase Char & Stack's brand, menu, and dining experience. Features an interactive homepage, menu browsing, branch information, franchise section, contact details, Arabic language support, and online ordering. Built with a premium visual identity and responsive layouts for desktop and mobile devices.",
    link: "https://github.com/MohammadBTelfah/char_and_stack",
    liveLink: "https://char-and-stack.vercel.app/",
    images: [
      {
        src: "/images/01-home-screen-01.webp",
        width: 1440,
        height: 860,
        alt: "Char & Stack homepage featuring the signature burger",
      },
      {
        src: "/images/01-home-screen-06.webp",
        width: 1440,
        height: 860,
        alt: "Char & Stack restaurant menu and burger selection",
      },
      {
        src: "/images/01-home-screen-12.webp",
        width: 1440,
        height: 860,
        alt: "Char & Stack website footer and restaurant information",
      },
    ],
  },
  {
    id: 3,
    icon: "/images/qandeel-logo.png",
    title: "Qandeel",
    ar: {
      shortDescription: "متجر إلكتروني حديث للتقنية والأغراض اليومية",
      description:
        "قنديل متجر إلكتروني حديث هدفه تجربة تسوّق سلسة وممتعة. فيه هوية بصرية دافئة، وتصميم متجاوب، وتصنيفات للمنتجات، وبحث وترتيب، وكروت منتجات فيها التقييم والمخزون، وتصفّح مرتّب للمنتجات.",
    },
    shortDescription:
      "A modern e-commerce store for technology and everyday essentials",
    description:
      "Qandeel is a modern e-commerce website designed to provide a smooth and enjoyable online shopping experience. The project features a warm, elegant visual identity, responsive layouts for desktop and mobile, product categories, search and sorting functionality, product cards with ratings and stock information, and a clean product browsing experience. The design combines a cozy aesthetic with a practical shopping interface.",
    link: "https://github.com/MohammadBTelfah/TalafhaStore",
    liveLink: "https://qandeel-virid.vercel.app/",
    images: [
      {
        src: "/images/qandeel-home.png",
        width: 2880,
        height: 1800,
        alt: "Qandeel homepage with warm colors and featured products",
      },
      {
        src: "/images/qandeel-products.png",
        width: 2880,
        height: 1800,
        alt: "Qandeel products page with categories and product filters",
      },
      {
        src: "/images/qandeel-mobile-home.png",
        width: 1170,
        height: 2532,
        alt: "Qandeel responsive mobile homepage",
      },
      {
        src: "/images/qandeel-mobile-products.png",
        width: 1170,
        height: 2532,
        alt: "Qandeel mobile shopping and product listing page",
      },
    ],
  },
  {
    id: 4,
    icon: "/images/raqmu-logo.png",
    title: "RAQMU",
    ar: {
      shortDescription: "موقع سياحي بلغتين بيعرض جمال الأردن",
      description:
        "رقمو موقع سياحي لاستكشاف وجهات الأردن وثقافته وتجاربه. فيه تصميم بصري غامر، وصفحات للوجهات، وتجارب الأكل المحلي، وواجهة لحجز الرحلات، وبدعم العربي والإنجليزي.",
    },
    shortDescription:
      "A bilingual tourism website showcasing the beauty of Jordan",
    description:
      "RAQMU is a tourism website dedicated to exploring Jordan's destinations, culture, and experiences. The project features an immersive visual design, destination pages, local food experiences, and a trip booking interface. It supports both Arabic and English, providing visitors with an engaging way to discover Jordan and plan their journey.",
    link: "https://github.com/MohammadBTelfah/raqmu",
    liveLink: "https://raqmu.vercel.app/en",
    images: [
      {
        src: "/images/raqmu-home.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU homepage showcasing Jordan",
      },
      {
        src: "/images/raqmu-mobile.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU responsive mobile design",
      },
      {
        src: "/images/raqmu-booking.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU trip booking interface",
      },
      {
        src: "/images/raqmu-food.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU Jordanian food experiences",
      },
      {
        src: "/images/raqmu-destination.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU destination page",
      },
      {
        src: "/images/raqmu-petra.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU Petra destination",
      },
    ],
  },
  {
    id: 5,
    icon: "/images/auriq-logo.png",
    title: "Auriq",
    ar: {
      shortDescription: "منصة تجارة إلكترونية للأزياء والتقنية",
      description:
        "Auriq منصة تجارة إلكترونية حديثة بتقدّم تجربة تسوّق راقية. فيها واجهة نظيفة، وتصفّح وفلترة للمنتجات، وصفحات تفاصيل، وتسجيل دخول، وتصميم متجاوب، وبتجمع بين الأزياء والتقنية بمتجر جذّاب.",
    },
    shortDescription:
      "A modern e-commerce platform for fashion and technology products",
    description:
      "Auriq is a modern e-commerce platform designed to provide a premium online shopping experience. The website features a clean and elegant interface, product browsing and filtering, detailed product pages, user authentication, and a responsive design. It combines fashion and technology products in a visually engaging storefront.",
    link: "https://github.com/MohammadBTelfah/auriq",
    liveLink: "https://auriq-zeta.vercel.app/",
    images: [
      {
        src: "/images/auriq-home.png",
        width: 2880,
        height: 1800,
        alt: "Auriq homepage with a modern e-commerce design",
      },
      {
        src: "/images/auriq-products.png",
        width: 2880,
        height: 1800,
        alt: "Auriq products page with product filters and grid",
      },
      {
        src: "/images/auriq-item.png",
        width: 2880,
        height: 1800,
        alt: "Auriq product details page",
      },
      {
        src: "/images/auriq-login.png",
        width: 2880,
        height: 1800,
        alt: "Auriq login and authentication page",
      },
    ],
  },
  {
    id: 6,
    icon: "/images/avern-logo.png",
    title: "Avern",
    ar: {
      shortDescription: "معرض سيارات ومُعدّ سيارات تفاعلي بالـ 3D",
      description:
        "Avern معرض ومُعدّ سيارات لماركة سيارات أداء خيالية. الزائر ببني سيارته خطوة بخطوة: اللون والجنوط والكاليبرات والمقصورة، والسعر بتحدّث مباشرة. فيه عرض 3D بتلف فيه السيارة وبتكبس على نقاط لتقرّب الكاميرا، ومقارنة بين الموديلات، وحاسبة تمويل، وحجز تجربة قيادة بمواعيد حقيقية، وحسابات للمستخدمين، ولوحة إدارة. الموقع كامل بالعربي والإنجليزي.",
    },
    shortDescription: "A showroom and 3D car configurator for a fictional performance brand",
    description:
      "Avern is a showroom and car configurator for a fictional performance car brand. Visitors build their car step by step, choosing colour, wheels, brake calipers and interior while the price updates live. An interactive 3D view lets them turn the car and tap hotspots to fly the camera to the engine, brakes, wheels or aero. The site also has model comparison, a finance calculator, test drive booking with real time slots, user accounts and an admin panel, all in Arabic and English.",
    link: "https://github.com/MohammadBTelfah/Avern",
    liveLink: "https://avern-pi.vercel.app/",
    images: [
      {
        src: "/images/avern-home.webp",
        width: 2000,
        height: 1250,
        alt: "Avern homepage with the VANTA R in crimson",
      },
      {
        src: "/images/avern-colours.webp",
        width: 2000,
        height: 1250,
        alt: "Avern configurator colour step",
      },
      {
        src: "/images/avern-wheels.webp",
        width: 2000,
        height: 1250,
        alt: "Avern configurator wheels step with caliper colours",
      },
      {
        src: "/images/avern-interior.webp",
        width: 2000,
        height: 1250,
        alt: "Avern configurator interior step with seat options",
      },
      {
        src: "/images/avern-finish.webp",
        width: 2000,
        height: 1250,
        alt: "Avern build summary with price and reservation actions",
      },
      {
        src: "/images/avern-3d.webp",
        width: 2000,
        height: 1250,
        alt: "Avern interactive 3D view of the car",
      },
      {
        src: "/images/avern-3d-detail.webp",
        width: 2000,
        height: 1250,
        alt: "Avern 3D view zoomed on a wheel hotspot",
      },
      {
        src: "/images/avern-compare.webp",
        width: 2000,
        height: 1250,
        alt: "Avern model comparison page",
      },
    ],
  },
  {
    id: 7,
    icon: "/images/nutrimate-logo.png",
    title: "NutriMate",
    ar: {
      shortDescription: "تطبيق تغذية بيقرأ خطة أخصائيك ويتابع وجباتك يوم بيوم",
      description:
        "NutriMate تطبيق موبايل بالعربي والإنجليزي بيحطّ خطة أخصائي التغذية بجيبك. بترفع صورة أو PDF للخطة أو لتقرير InBody، والذكاء الاصطناعي بيقرأه وإنت بتراجع كل رقم قبل ما ينحفظ. بعدها بتسجّل وجباتك وكاسات المي بكبسة، وبتشوف سعراتك وعناصرك الغذائية مقابل الخطة، وبتتابع وزنك وتقدّمك. ولما ما تقدر تروح عالأخصائي، بيعملك جدول أسبوع كامل بنفس أسلوب خطتك الأخيرة وبتنزّله PDF.",
    },
    shortDescription: "A nutrition app that reads your dietitian's plan and tracks every meal against it",
    description:
      "NutriMate is a bilingual Arabic and English mobile app that puts your dietitian's plan in your pocket. Upload a photo or PDF of your plan or InBody report, AI reads it, and you review every value before it is saved. Then log meals and water in one tap, see calories and macros against the plan, and follow your weight and progress. For a week you can't see your dietitian, it writes 7 days in the style of your last plan and exports them as a PDF.",
    link: "https://github.com/MohammadBTelfah/nutrimate",
    liveLink: "https://nutrimate-azure-alpha.vercel.app/",
    images: [
      {
        src: "/images/nutrimate-hero.webp",
        width: 2000,
        height: 1125,
        alt: "NutriMate app screens with the meal plan view",
      },
      {
        src: "/images/nutrimate-themes.webp",
        width: 2000,
        height: 1125,
        alt: "NutriMate home screen in light and dark themes",
      },
      {
        src: "/images/nutrimate-home.webp",
        width: 924,
        height: 2000,
        alt: "NutriMate home with daily calories and macros",
      },
      {
        src: "/images/nutrimate-meals.webp",
        width: 924,
        height: 2000,
        alt: "NutriMate meals from the dietitian plan",
      },
      {
        src: "/images/nutrimate-plans.webp",
        width: 924,
        height: 2000,
        alt: "NutriMate plans list with the AI weekly plan",
      },
      {
        src: "/images/nutrimate-dark.webp",
        width: 924,
        height: 2000,
        alt: "NutriMate home screen in dark theme",
      },
    ],
  },
  {
    id: 8,
    icon: "/images/kafalati-logo.png",
    title: "Kafalati",
    ar: {
      shortDescription: "تطبيق بيحفظ فواتير أجهزتك وبيذكّرك قبل ما تنتهي الكفالة",
      description:
        "كفالتي تطبيق موبايل بيحفظ فواتير أجهزتك وبيعرف متى بتنتهي كفالة كل جهاز. بتصوّر الفاتورة مرة وحدة، والتطبيق بيقرأ المتجر والتاريخ والسعر، وإنت بتراجعهم قبل الحفظ. بعدها بيعدّلك الأيام الباقية وبيذكّرك قبل 30 يوم وقبل 7 أيام من نهاية الكفالة. بيشتغل بدون إنترنت وبيعمل مزامنة لما يرجع الاتصال، بالعربي والإنجليزي وبوضع فاتح وليلي.",
      images: [
        {
          src: "/images/kafalati-hero-ar.webp",
          width: 2000,
          height: 1250,
          alt: "الشاشة الرئيسية وتفاصيل المنتج في تطبيق كفالتي",
        },
        {
          src: "/images/kafalati-screens-ar.webp",
          width: 2000,
          height: 1250,
          alt: "شاشات الترحيب والرئيسية وقائمة المنتجات في كفالتي",
        },
        {
          src: "/images/kafalati-themes-ar.webp",
          width: 2000,
          height: 1250,
          alt: "كفالتي بالوضع الليلي والوضع الفاتح",
        },
      ],
    },
    shortDescription: "A mobile app that keeps your receipts and reminds you before a warranty ends",
    description:
      "Kafalati is a mobile app that keeps the receipts for your devices and knows when each warranty ends. Photograph a receipt once, and the app reads the store, date and price for you to review before saving. It then counts down each warranty and reminds you 30 days and 7 days before the end. It works offline and syncs when there is a connection, in Arabic and English, with light and dark themes.",
    link: "https://github.com/MohammadBTelfah/Kafalati",
    liveLink: "https://kafalati.vercel.app/",
    images: [
      {
        src: "/images/kafalati-hero-en.webp",
        width: 2000,
        height: 1250,
        alt: "Kafalati home screen and product details",
      },
      {
        src: "/images/kafalati-screens-en.webp",
        width: 2000,
        height: 1250,
        alt: "Kafalati welcome, home and product list screens",
      },
      {
        src: "/images/kafalati-themes-en.webp",
        width: 2000,
        height: 1250,
        alt: "Kafalati in light and dark themes",
      },
    ],
  },
  {
    id: 9,
    icon: "/images/nar-alqira-logo.png",
    title: "Nar Al-Qira",
    ar: {
      shortDescription: "متجر قهوة عربية وتمور وحلويات، مع لوحة تحكم لصاحبه",
      description:
        "نار القِرى متجر إلكتروني للقهوة العربية والتمور والحلويات، بالعربي والإنجليزي. الضيف بيتسوّق وبيختار لون قهوته، وبيعبّي علبة ضيافة من 4 أو 6 أو 9 خانات، وبيطلب بدون حساب والدفع عند الاستلام، وبعدها بيتتبّع طلبه برقم الطلب ورقم الهاتف. وصاحب المتجر عنده لوحة تحكم للطلبات والمنتجات والمخزون والمبيعات. المنتجات والأسعار بالمتجر محتوى تجريبي.",
      images: [
        {
          src: "/images/nar-alqira-hero.webp",
          width: 2000,
          height: 1500,
          alt: "الصفحة الرئيسية لنار القِرى على الكمبيوتر والهاتف",
        },
        {
          src: "/images/nar-alqira-pages.webp",
          width: 2000,
          height: 1250,
          alt: "صفحات القهوة واختيار التحميص وعلبة الضيافة والتواصل في نار القِرى",
        },
        {
          src: "/images/nar-alqira-mobile.webp",
          width: 2000,
          height: 1500,
          alt: "شاشات المتجر والتحميص والمنتج وعلبة الضيافة على الهاتف",
        },
        {
          src: "/images/nar-alqira-admin.webp",
          width: 2000,
          height: 1500,
          alt: "ملخص لوحة تحكم نار القِرى مع الطلبات ومبيعات 14 يومًا",
        },
      ],
    },
    shortDescription: "An online shop for Arabic coffee, dates and sweets, with its own admin",
    description:
      "Nar Al-Qira is an online shop for Arabic coffee, dates and sweets, in Arabic and English. Guests pick their roast, fill a hospitality box of 4, 6 or 9 pieces, and order without an account, paying cash on delivery. They can then track the order with its number and their phone number. The owner has an admin for orders, products, stock and sales. The products and prices are demo content.",
    link: "https://github.com/MohammadBTelfah/nar-alqira",
    liveLink: "https://nar-alqira-api.onrender.com/ar",
    images: [
      {
        src: "/images/nar-alqira-hero.webp",
        width: 2000,
        height: 1500,
        alt: "Nar Al-Qira home page on a desktop and a phone",
      },
      {
        src: "/images/nar-alqira-pages.webp",
        width: 2000,
        height: 1250,
        alt: "Nar Al-Qira coffee, roast picker, hospitality box and contact pages",
      },
      {
        src: "/images/nar-alqira-mobile.webp",
        width: 2000,
        height: 1500,
        alt: "Nar Al-Qira shop, roast, product and box screens on phones",
      },
      {
        src: "/images/nar-alqira-admin.webp",
        width: 2000,
        height: 1500,
        alt: "Nar Al-Qira admin summary with orders and 14 days of sales",
      },
    ],
  },
  {
    id: 10,
    icon: "/images/athar-logo.png",
    title: "Athar",
    ar: {
      shortDescription: "معرض عطور بمشاهد بتتحرك مع التمرير، مع سلة وتتبّع للطلب",
      description:
        "أثر موقع استعراضي لاثني عشر عطر، بالعربي والإنجليزي. كل عطر بيطلع على منصة خشبية بغرفة لونها بيشبهه، وحواليه مكوّناته، والمشهد بيتحرك مع التمرير. بتقدر تلاقي عطرك من جملة بتكمّلها، وتضيفه للسلة، وتطلب، وتشوف العلبة وهي بتتسكّر على عطورك، وبعدها تتتبّع الطلب برقمه. الطلب والدفع تجريبيين، يعني ما بينخصم إشي وما بيوصل طلب.",
      images: [
        {
          src: "/images/athar-home-ar.webp",
          width: 2000,
          height: 1250,
          alt: "الصفحة الرئيسية لموقع أثر بالعربية",
        },
        {
          src: "/images/athar-black-opium.webp",
          width: 2000,
          height: 1250,
          alt: "مشهد عطر بلاك أوبيوم في غرفة وردية",
        },
        {
          src: "/images/athar-good-girl.webp",
          width: 2000,
          height: 1250,
          alt: "مشهد عطر جود جيرل في غرفة حجرية",
        },
        {
          src: "/images/athar-oud.webp",
          width: 2000,
          height: 1250,
          alt: "مشهد عطر عود فور جريتنس في غرفة خضراء",
        },
        {
          src: "/images/athar-khamrah.webp",
          width: 2000,
          height: 1250,
          alt: "كيف تتغيّر رائحة عطر خمرة خلال اليوم",
        },
        {
          src: "/images/athar-finder.webp",
          width: 2000,
          height: 1250,
          alt: "أداة اختيار العطر مع اقتراحين",
        },
        {
          src: "/images/athar-men.webp",
          width: 2000,
          height: 1250,
          alt: "العطور الرجالية على منصة خشبية",
        },
        {
          src: "/images/athar-perfumes.webp",
          width: 2000,
          height: 1250,
          alt: "قائمة العطور مع تصفية رجالي ونسائي",
        },
        {
          src: "/images/athar-product.webp",
          width: 2000,
          height: 1250,
          alt: "صفحة عطر سوفاج إليكسير",
        },
        {
          src: "/images/athar-notes.webp",
          width: 2000,
          height: 1250,
          alt: "نوتات الافتتاحية والقلب والقاعدة لعطر سوفاج إليكسير",
        },
        {
          src: "/images/athar-checkout.webp",
          width: 2000,
          height: 1250,
          alt: "صفحة إتمام الطلب مع بيانات التوصيل وطريقة الدفع",
        },
        {
          src: "/images/athar-gift.webp",
          width: 2000,
          height: 1250,
          alt: "عطران ينزلان في علبة هدية مفتوحة",
        },
        {
          src: "/images/athar-received.webp",
          width: 2000,
          height: 1250,
          alt: "تأكيد استلام الطلب مع رقمه ومجموعه",
        },
        {
          src: "/images/athar-tracking.webp",
          width: 2000,
          height: 1250,
          alt: "تتبّع الطلب بأربع مراحل",
        },
        {
          src: "/images/athar-menu.webp",
          width: 2000,
          height: 1250,
          alt: "القائمة بملء الشاشة",
        },
        {
          src: "/images/athar-footer.webp",
          width: 2000,
          height: 1250,
          alt: "العطور الاثنا عشر على رف أسفل الصفحة",
        },
        {
          src: "/images/athar-home-en.webp",
          width: 2000,
          height: 1250,
          alt: "الصفحة الرئيسية لموقع أثر بالإنجليزية",
        },
      ],
    },
    shortDescription: "A perfume showcase with scroll-driven scenes, a cart and order tracking",
    description:
      "Athar is a showcase of twelve perfumes, in Arabic and English. Each bottle stands on a wooden plinth in a room painted to suit it, with its notes floating around it, and the scene moves as you scroll. Visitors can find a perfume by completing a sentence, add it to the cart, order, watch a gift box close over the bottles, and track the order by its number. The checkout is a demo: nobody is charged and nothing is delivered.",
    link: "https://github.com/MohammadBTelfah/Athar",
    liveLink: "https://athar-0d9o.onrender.com/ar",
    images: [
      {
        src: "/images/athar-home-en.webp",
        width: 2000,
        height: 1250,
        alt: "Athar home page in English",
      },
      {
        src: "/images/athar-black-opium.webp",
        width: 2000,
        height: 1250,
        alt: "Black Opium scene in a pink room",
      },
      {
        src: "/images/athar-good-girl.webp",
        width: 2000,
        height: 1250,
        alt: "Good Girl scene in a stone room",
      },
      {
        src: "/images/athar-oud.webp",
        width: 2000,
        height: 1250,
        alt: "Oud for Greatness scene in a green room",
      },
      {
        src: "/images/athar-khamrah.webp",
        width: 2000,
        height: 1250,
        alt: "How the scent of Khamrah changes through the day",
      },
      {
        src: "/images/athar-finder.webp",
        width: 2000,
        height: 1250,
        alt: "Perfume finder with two suggestions",
      },
      {
        src: "/images/athar-men.webp",
        width: 2000,
        height: 1250,
        alt: "Perfumes for men on a wooden plinth",
      },
      {
        src: "/images/athar-perfumes.webp",
        width: 2000,
        height: 1250,
        alt: "Perfume list with a filter for men and women",
      },
      {
        src: "/images/athar-product.webp",
        width: 2000,
        height: 1250,
        alt: "Sauvage Elixir product page",
      },
      {
        src: "/images/athar-notes.webp",
        width: 2000,
        height: 1250,
        alt: "Top, heart and base notes of Sauvage Elixir",
      },
      {
        src: "/images/athar-checkout.webp",
        width: 2000,
        height: 1250,
        alt: "Checkout with delivery details and payment choice",
      },
      {
        src: "/images/athar-gift.webp",
        width: 2000,
        height: 1250,
        alt: "Two bottles going into an open gift box",
      },
      {
        src: "/images/athar-received.webp",
        width: 2000,
        height: 1250,
        alt: "Order received, with its number and total",
      },
      {
        src: "/images/athar-tracking.webp",
        width: 2000,
        height: 1250,
        alt: "Order tracking with four steps",
      },
      {
        src: "/images/athar-menu.webp",
        width: 2000,
        height: 1250,
        alt: "Full-screen menu",
      },
      {
        src: "/images/athar-footer.webp",
        width: 2000,
        height: 1250,
        alt: "All twelve perfumes on the footer shelf",
      },
      {
        src: "/images/athar-home-ar.webp",
        width: 2000,
        height: 1250,
        alt: "Athar home page in Arabic",
      },
    ],
  },
];

/** The project with its text in the page's language. */
export const localizeProject = (project: Project, locale: Locale): Project =>
  locale === "ar" && project.ar ? { ...project, ...project.ar } : project;
