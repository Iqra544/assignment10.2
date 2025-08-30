const dictionaries = {
    eng: {
      langCode: "en",
      dir: "ltr",
      title: "Welcome",
      tagline: "A simple URL-based multi-language Next.js app",
      description:
        "Change the URL to /eng or /ar to view content in different languages.",
      cta: "Upload a file or explore more",
      home: "Home",
      upload: "Upload",
      switchToEnglish: "English",
      switchToArabic: "العربية",
    },
    ar: {
      langCode: "ar",
      dir: "rtl",
      title: "مرحبًا",
      tagline: "تطبيق Next.js بسيط يدعم لغتين باستخدام المسار",
      description:
        "غيّر الرابط إلى ‎/eng‎ أو ‎/ar‎ لعرض المحتوى باللغة المناسبة.",
      cta: "قم برفع ملف أو استكشف المزيد",
      home: "الرئيسية",
      upload: "رفع",
      switchToEnglish: "English",
      switchToArabic: "العربية",
    },
  };
  
  export function getDictionary(locale) {
    if (locale === "ar") return dictionaries.ar;
    return dictionaries.eng; // default
  }
  