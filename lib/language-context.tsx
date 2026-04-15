"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "ar" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isRTL: boolean
}

const translations = {
  ar: {
    // Header
    "app.title": "مختصر الروابط",
    "app.subtitle": "اختصر روابطك بسهولة وسرعة",
    
    // Main UI
    "input.placeholder": "أدخل الرابط الطويل هنا...",
    "button.shorten": "اختصر الرابط",
    "button.copy": "نسخ",
    "button.copied": "تم النسخ!",
    "button.loading": "جاري الاختصار...",
    "button.share": "مشاركة",
    "button.downloadQR": "تحميل QR",
    
    // Services
    "services.title": "اختر خدمة الاختصار",
    "services.tinyurl": "TinyURL",
    "services.isgd": "is.gd",
    "services.vgd": "v.gd",
    "services.clckru": "clck.ru",
    "services.dagd": "da.gd",
    "services.qrco": "qr.co",
    
    // Results
    "result.title": "الرابط المختصر",
    "result.original": "الرابط الأصلي",
    "result.shortened": "الرابط المختصر",
    
    // Features
    "features.title": "المميزات",
    "features.fast": "سريع وموثوق",
    "features.fast.desc": "اختصر روابطك في ثوانٍ معدودة",
    "features.secure": "آمن ومحمي",
    "features.secure.desc": "روابطك في أمان تام",
    "features.multiple": "خدمات متعددة",
    "features.multiple.desc": "اختر من بين أفضل خدمات الاختصار",
    "features.free": "مجاني بالكامل",
    "features.free.desc": "استخدم الخدمة بدون أي رسوم",
    
    // Footer
    "footer.made": "صُنع بـ ❤️",
    
    // Errors
    "error.empty": "الرجاء إدخال رابط",
    "error.invalid": "الرابط غير صحيح. مثال: example.com أو https://example.com",
    "error.failed": "فشل في اختصار الرابط. حاول مرة أخرى",
    "error.service": "الخدمة غير متوفرة حالياً",
    
    // Theme
    "theme.light": "فاتح",
    "theme.dark": "داكن",
    
    // Language
    "lang.ar": "العربية",
    "lang.en": "English",
    
    // History
    "history.title": "السجل",
    "history.empty": "لا توجد روابط مختصرة بعد",
    "history.clear": "مسح السجل",
  },
  en: {
    // Header
    "app.title": "URL Shortener",
    "app.subtitle": "Shorten your links quickly and easily",
    
    // Main UI
    "input.placeholder": "Enter your long URL here...",
    "button.shorten": "Shorten URL",
    "button.copy": "Copy",
    "button.copied": "Copied!",
    "button.loading": "Shortening...",
    "button.share": "Share",
    "button.downloadQR": "Download QR",
    
    // Services
    "services.title": "Choose a Shortening Service",
    "services.tinyurl": "TinyURL",
    "services.isgd": "is.gd",
    "services.vgd": "v.gd",
    "services.clckru": "clck.ru",
    "services.dagd": "da.gd",
    "services.qrco": "qr.co",
    
    // Results
    "result.title": "Shortened URL",
    "result.original": "Original URL",
    "result.shortened": "Shortened URL",
    
    // Features
    "features.title": "Features",
    "features.fast": "Fast & Reliable",
    "features.fast.desc": "Shorten your links in seconds",
    "features.secure": "Safe & Secure",
    "features.secure.desc": "Your links are completely safe",
    "features.multiple": "Multiple Services",
    "features.multiple.desc": "Choose from the best shortening services",
    "features.free": "Completely Free",
    "features.free.desc": "Use the service without any fees",
    
    // Footer
    "footer.made": "Made with ❤️",
    
    // Errors
    "error.empty": "Please enter a URL",
    "error.invalid": "Invalid URL format. Example: example.com or https://example.com",
    "error.failed": "Failed to shorten URL. Try again",
    "error.service": "Service unavailable at the moment",
    
    // Theme
    "theme.light": "Light",
    "theme.dark": "Dark",
    
    // Language
    "lang.ar": "العربية",
    "lang.en": "English",
    
    // History
    "history.title": "History",
    "history.empty": "No shortened links yet",
    "history.clear": "Clear History",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ar")

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language
    if (saved && (saved === "ar" || saved === "en")) {
      setLanguageState(saved)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.ar] || key
  }

  const isRTL = language === "ar"

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
