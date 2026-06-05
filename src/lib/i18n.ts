import type { Locale, Localized } from "./types";

export const DEFAULT_LOCALE: Locale = "en";

/** Pick the right language string from a {en, ar} pair. */
export function t(value: Localized | undefined, locale: Locale): string {
  if (!value) return "";
  return value[locale] ?? value.en ?? "";
}

/** UI strings (chrome / labels) that are not part of the CV data. */
export const ui = {
  nav: {
    home: { en: "Home", ar: "الرئيسية" },
    about: { en: "About", ar: "نبذة" },
    skills: { en: "Skills", ar: "المهارات" },
    projects: { en: "Projects", ar: "المشاريع" },
    experience: { en: "Experience", ar: "الخبرات" },
    education: { en: "Education", ar: "التعليم" },
    contact: { en: "Contact", ar: "تواصل" },
  },
  hero: {
    greeting: { en: "Hi, I'm", ar: "مرحبًا، أنا" },
    cta: { en: "View Projects", ar: "استعرض المشاريع" },
    contactCta: { en: "Get in touch", ar: "تواصل معي" },
    available: { en: "Available for work", ar: "متاح للعمل" },
  },
  sections: {
    aboutTitle: { en: "About me", ar: "نبذة عني" },
    skillsTitle: { en: "Skills & Tech", ar: "المهارات والتقنيات" },
    skillsSubtitle: { en: "The tools I build with", ar: "الأدوات التي أبني بها" },
    projectsTitle: { en: "Featured Projects", ar: "مشاريع مختارة" },
    projectsSubtitle: {
      en: "A selection of products I've designed and shipped. Each one is live below.",
      ar: "مجموعة من المنتجات التي صمّمتها وأطلقتها. كلٌّ منها معروض حيًّا بالأسفل.",
    },
    moreProjectsTitle: { en: "More Projects", ar: "مشاريع أخرى" },
    experienceTitle: { en: "Experience", ar: "الخبرات المهنية" },
    educationTitle: { en: "Education", ar: "التعليم" },
    languagesTitle: { en: "Languages", ar: "اللغات" },
    contactTitle: { en: "Let's work together", ar: "لنعمل معًا" },
    contactSubtitle: {
      en: "Have a project in mind or a role to fill? I'd love to hear from you.",
      ar: "لديك مشروع في ذهنك أو وظيفة شاغرة؟ يسعدني أن أسمع منك.",
    },
  },
  project: {
    visit: { en: "Visit site", ar: "زيارة الموقع" },
    openNewTab: { en: "Open in new tab", ar: "فتح في تبويب جديد" },
    livePreview: { en: "Live preview", ar: "معاينة مباشرة" },
    noPreview: { en: "Live preview not available for this project", ar: "المعاينة المباشرة غير متاحة لهذا المشروع" },
    loadingPreview: { en: "Loading live preview…", ar: "جارٍ تحميل المعاينة…" },
    featured: { en: "Featured", ar: "مميّز" },
  },
  footer: {
    built: { en: "Built with Next.js, TypeScript & Tailwind CSS", ar: "بُني بـ Next.js و TypeScript و Tailwind CSS" },
    rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  },
  a11y: {
    toggleTheme: { en: "Toggle theme", ar: "تبديل المظهر" },
    toggleLang: { en: "Switch language", ar: "تبديل اللغة" },
    menu: { en: "Menu", ar: "القائمة" },
  },
} as const;
