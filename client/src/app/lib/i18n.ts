// All interface text in English and Arabic. Each page passes its locale down,
// and components read their strings from dictionaries[locale].

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

// Arabic pages keep Latin digits so numbers match across the site.
export const dateLocale: Record<Locale, string> = {
  en: "en-US",
  ar: "ar-JO-u-nu-latn",
};

export const homePath: Record<Locale, string> = { en: "/", ar: "/ar" };

const en = {
  meta: {
    title: "Mohammad Telfah | Portfolio",
    description: "Personal Portfolio of Mohammad Telfah - Full-Stack Developer.",
    ogDescription: "Explore Mohammad Telfah's portfolio, projects, and development skills.",
    siteName: "Mohammad Telfah Portfolio",
  },
  header: {
    name: "Mohammad Telfah",
    role: "Full-stack developer",
    switchLabel: "العربية",
    switchAria: "اقرأ الموقع بالعربية",
  },
  about: {
    intro: "Hey, I'm Mohammad Telfah, building web and mobile experiences and always learning more...",
    title: "Full-Stack Developer focused on building modern digital experiences,",
    description:
      "specializing in creating responsive, user-friendly web and mobile applications that prioritize clean code, performance, and great user experiences.",
    facts: {
      projects: "Projects on this site",
      live: "Live in production",
      repos: "Public repositories",
      since: "On GitHub since",
    },
  },
  projects: {
    heading: "Projects",
    more: "More on GitHub",
  },
  modal: {
    position: (current: string, total: string) => `Project ${current} of ${total}`,
    previousProject: "Previous project",
    nextProject: "Next project",
    close: "Close project details",
    previousShot: "Previous screenshot",
    nextShot: "Next screenshot",
    shots: "Screenshots",
    shotLabel: (index: number, total: number) => `Screenshot ${index} of ${total}`,
    noShots: "No screenshots yet",
    liveSite: "Live site",
    repository: "Repository",
    visitLive: "Visit live site",
    source: "Source code",
  },
  principles: {
    title: "Principles",
    items: {
      tech: ["Latest Tech", "Current frameworks and libraries, kept up to date in every project."],
      responsive: ["Responsiveness", "Layouts that work on phones, tablets and desktops alike."],
      ux: ["Beautiful UX", "Interfaces that balance a distinct look with ease of use."],
      performance: ["Performance", "Fast page loads and smooth interactions, even on slower devices."],
      ui: ["Beautiful UI", "Clear, consistent visuals that make every screen easy to read."],
    },
  },
  experience: {
    heading: "Experience",
    previous: "Previous experience",
    next: "Next experience",
    goTo: (index: number) => `Go to experience ${index}`,
    logoAlt: (company: string) => `${company} logo`,
    items: [
      {
        title: "MERN Full-Stack Course",
        description:
          "A comprehensive 212-hour program covering the MERN stack and full-stack web development.",
        date: "16 Oct 2024 – 14 Jul 2025",
        detail: "212 Hours",
        type: "Certified",
      },
      {
        title: "Flutter Development Course",
        description:
          "A complete course focused on building cross-platform mobile applications using Flutter.",
        date: "Completed in 2023",
        detail: "Mobile Development (Flutter)",
        type: "Completed",
      },
    ],
  },
  support: {
    label: "Support",
    heading: "Buy me a coffee",
    body: "Consider supporting my work with a coffee. Your support helps me continue building, learning, and creating better projects.",
    button: "Support Me on Ko-fi",
    buttonAria: "Support me on Ko-fi",
  },
  github: {
    live: "Live from GitHub",
    repos: "Public repos",
    languages: "Languages used",
    since: "On GitHub since",
    lastPush: "Last push",
    recent: "Recently active",
    profile: "View full profile on GitHub",
    languageShare: "Language share",
  },
  footer: {
    findMe: "Find me on",
    credit: "Designed and built by Mohammad Telfah",
  },
  nav: {
    sections: "Sections",
    home: "Go to home",
    links: {
      projects: "Projects",
      experience: "Experience",
      principles: "Principles",
      support: "Buy Coffee",
    },
    talk: "Let's talk",
    navigatingTo: "Navigating to",
    homeLabel: "Home",
  },
  talk: {
    title: "Let's talk",
    description: "For work, freelance projects or job offers. For anything else, my social links are in the header.",
    preferEmail: "Prefer email?",
    copy: "Copy my email",
    copied: "Email copied",
    close: "Close dialog",
    copyPrompt: "Copy this email:",
  },
  form: {
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    success: "Thanks, your message is on its way. I usually reply within a couple of days.",
    errors: {
      nameShort: "Please enter your name",
      nameLong: "Name is too long",
      email: "Please enter a valid email",
      messageShort: "Message is too short",
      messageLong: "Message is too long (2000 characters max)",
      rateLimited: "Too many messages. Please try again in a few minutes.",
      unavailable: "The form isn't available right now. Please use the email below.",
      failed: "Something went wrong while sending. Please try again or use the email below.",
    },
  },
  terminal: {
    title: "Terminal",
    loading: "Loading...",
    login: (time: string) => `Last login: ${time} on website`,
    quote: "Perfection may not be attainable, but if we chase perfection, we can catch excellence.",
  },
  spotify: {
    open: "Open Spotify player",
    nowPlaying: "Now playing",
    change: "Change Track",
    close: "Close Spotify",
    top: "Top on Spotify",
    listen: "Listen on Spotify ↗",
    trackTitle: (title: string, artist: string) => `${title} by ${artist} on Spotify`,
  },
};

export type Dictionary = typeof en;

const ar: Dictionary = {
  meta: {
    title: "محمد طلفاح | معرض الأعمال",
    description: "معرض أعمال محمد طلفاح، مطوّر Full-Stack.",
    ogDescription: "تعرّف على مشاريع محمد طلفاح ومهاراته في تطوير الويب والموبايل.",
    siteName: "معرض أعمال محمد طلفاح",
  },
  header: {
    name: "محمد طلفاح",
    role: "مطوّر Full-Stack",
    switchLabel: "English",
    switchAria: "Read the site in English",
  },
  about: {
    intro: "أهلاً، أنا محمد طلفاح، أبني تجارب ويب وموبايل وما بوقف عن التعلّم...",
    title: "مطوّر Full-Stack، شغلي بناء تجارب رقمية حديثة،",
    description:
      "متخصص في تطبيقات ويب وموبايل متجاوبة وسهلة الاستخدام، بكود نظيف وأداء سريع وتجربة مستخدم مريحة.",
    facts: {
      projects: "مشاريع على هذا الموقع",
      live: "منشورة على الإنترنت",
      repos: "مستودعات عامة",
      since: "على GitHub منذ",
    },
  },
  projects: {
    heading: "المشاريع",
    more: "المزيد على GitHub",
  },
  modal: {
    position: (current, total) => `المشروع ${current} من ${total}`,
    previousProject: "المشروع السابق",
    nextProject: "المشروع التالي",
    close: "إغلاق تفاصيل المشروع",
    previousShot: "الصورة السابقة",
    nextShot: "الصورة التالية",
    shots: "الصور",
    shotLabel: (index, total) => `الصورة ${index} من ${total}`,
    noShots: "لا توجد صور بعد",
    liveSite: "الموقع",
    repository: "المستودع",
    visitLive: "زيارة الموقع",
    source: "الكود المصدري",
  },
  principles: {
    title: "مبادئي",
    items: {
      tech: ["أحدث التقنيات", "أطر عمل ومكتبات حديثة ومحدّثة في كل مشروع."],
      responsive: ["التجاوب", "تصميم يشتغل على الجوال والتابلت والكمبيوتر بنفس الجودة."],
      ux: ["تجربة استخدام مريحة", "واجهات بشكل مميز وسهلة بالاستخدام."],
      performance: ["الأداء", "تحميل سريع وتفاعل سلس حتى على الأجهزة الأبطأ."],
      ui: ["واجهة واضحة", "تصميم متناسق وواضح يخلّي كل شاشة سهلة القراءة."],
    },
  },
  experience: {
    heading: "الخبرات",
    previous: "الخبرة السابقة",
    next: "الخبرة التالية",
    goTo: (index) => `الانتقال للخبرة ${index}`,
    logoAlt: (company) => `شعار ${company}`,
    items: [
      {
        title: "دورة MERN Full-Stack",
        description: "برنامج شامل مدته 212 ساعة يغطي MERN stack وتطوير الويب الكامل.",
        date: "16 أكتوبر 2024 – 14 يوليو 2025",
        detail: "212 ساعة",
        type: "شهادة معتمدة",
      },
      {
        title: "دورة تطوير Flutter",
        description: "دورة كاملة لبناء تطبيقات موبايل تعمل على أكثر من نظام باستخدام Flutter.",
        date: "أُنجزت عام 2023",
        detail: "تطوير الموبايل (Flutter)",
        type: "مكتملة",
      },
    ],
  },
  support: {
    label: "الدعم",
    heading: "اشترِ لي قهوة",
    body: "إذا عجبك شغلي، بتقدر تدعمني بفنجان قهوة. دعمك بساعدني أكمّل بناء وتعلّم وأعمل مشاريع أفضل.",
    button: "ادعمني على Ko-fi",
    buttonAria: "ادعمني على Ko-fi",
  },
  github: {
    live: "مباشرة من GitHub",
    repos: "مستودعات عامة",
    languages: "لغات مستخدمة",
    since: "على GitHub منذ",
    lastPush: "آخر تحديث",
    recent: "آخر نشاط",
    profile: "عرض الحساب كاملاً على GitHub",
    languageShare: "توزيع اللغات",
  },
  footer: {
    findMe: "تجدني على",
    credit: "تصميم وتطوير محمد طلفاح",
  },
  nav: {
    sections: "الأقسام",
    home: "الرئيسية",
    links: {
      projects: "المشاريع",
      experience: "الخبرات",
      principles: "المبادئ",
      support: "اشترِ قهوة",
    },
    talk: "تواصل معي",
    navigatingTo: "الانتقال إلى",
    homeLabel: "الرئيسية",
  },
  talk: {
    title: "تواصل معي",
    description: "للعمل أو المشاريع الحرة أو عروض التوظيف. لأي شي ثاني، حساباتي موجودة بالأعلى.",
    preferEmail: "تفضّل الإيميل؟",
    copy: "انسخ إيميلي",
    copied: "تم نسخ الإيميل",
    close: "إغلاق",
    copyPrompt: "انسخ هذا الإيميل:",
  },
  form: {
    name: "الاسم",
    email: "الإيميل",
    message: "الرسالة",
    send: "إرسال الرسالة",
    sending: "جارٍ الإرسال…",
    success: "شكراً، وصلت رسالتك. عادةً برد خلال يومين.",
    errors: {
      nameShort: "اكتب اسمك",
      nameLong: "الاسم طويل جداً",
      email: "اكتب إيميل صحيح",
      messageShort: "الرسالة قصيرة جداً",
      messageLong: "الرسالة طويلة جداً (2000 حرف كحد أقصى)",
      rateLimited: "أرسلت رسائل كثيرة. جرّب بعد كم دقيقة.",
      unavailable: "النموذج مش متاح هلأ. استخدم الإيميل بالأسفل.",
      failed: "صار خطأ أثناء الإرسال. جرّب مرة ثانية أو استخدم الإيميل بالأسفل.",
    },
  },
  terminal: {
    title: "الطرفية",
    loading: "جارٍ التحميل...",
    login: (time) => `آخر دخول: ${time} من الموقع`,
    quote: "قد لا يكون الكمال ممكناً، لكن إذا سعينا وراء الكمال، فسنصل إلى التميّز.",
  },
  spotify: {
    open: "فتح مشغّل Spotify",
    nowPlaying: "يُعزف الآن",
    change: "غيّر الأغنية",
    close: "إغلاق Spotify",
    top: "الأكثر استماعاً على Spotify",
    listen: "استمع على Spotify ↗",
    trackTitle: (title, artist) => `${title} لـ ${artist} على Spotify`,
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, ar };

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (locales as readonly string[]).includes(value);
