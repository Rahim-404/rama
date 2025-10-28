const i18n = {
  ar: {
    "nav.letters": "الحروف",
    "nav.phrases": "الجمل",
    "nav.lessons": "الدروس",
    "nav.online": "أونلاين",
    "cta.start": "ابدأ الآن",
    "cta.lessons": "عرض الدروس",
    "sections.letters": "الحروف",
    "letters.subtitle": "انقر على أي حرف لسماعه أو اضغط زر 🔊",
    "sections.phrases": "الجمل",
    "phrases.subtitle": "نماذج جمل قصيرة مع تشغيل الصوت.",
    "sections.lessons": "الدروس",
    "sections.online": "أونلاين",
    "lessons.open": "افتح الدرس",
    "register.name": "الاسم",
    "register.email": "البريد الإلكتروني",
    "register.password": "كلمة المرور",
    "footer.made": "صنع بشغف لتعليم اللغة العربية",
    "online.book": "احجز الآن",
  },
  en: {
    "nav.letters": "Letters",
    "nav.phrases": "Phrases",
    "nav.lessons": "Lessons",
    "nav.online": "Online",
    "cta.start": "Start Now",
    "cta.lessons": "View Lessons",
    "sections.letters": "Letters",
    "letters.subtitle": "Click any letter to hear it or press 🔊",
    "sections.phrases": "Phrases",
    "phrases.subtitle": "Short phrase examples with playback.",
    "sections.lessons": "Lessons",
    "sections.online": "Online",
    "lessons.open": "Open lesson",
    "register.name": "Name",
    "register.email": "Email",
    "register.password": "Password",
    "footer.made": "Made with care to teach Arabic",
    "online.book": "Book Now",
  },
  fr: {
    "nav.letters": "Lettres",
    "nav.phrases": "Phrases",
    "nav.lessons": "Leçons",
    "nav.online": "En ligne",
    "cta.start": "Commencer",
    "cta.lessons": "Voir les leçons",
    "sections.letters": "Lettres",
    "letters.subtitle": "Cliquez sur une lettre pour l'entendre ou appuyez sur 🔊",
    "sections.phrases": "Phrases",
    "phrases.subtitle": "Exemples de courtes phrases avec lecture.",
    "sections.lessons": "Leçons",
    "sections.online": "En ligne",
    "lessons.open": "Ouvrir la leçon",
    "register.name": "Nom",
    "register.email": "E-mail",
    "register.password": "Mot de passe",
    "footer.made": "Fait avec passion pour enseigner l'arabe",
    "online.book": "Réserver maintenant",
  },
}

export function useI18n() {
  const applyTranslations = (lang: string) => {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n")
      if (key && i18n[lang as keyof typeof i18n] && i18n[lang as keyof typeof i18n][key as keyof typeof i18n.ar]) {
        el.textContent = i18n[lang as keyof typeof i18n][key as keyof typeof i18n.ar]
      }
    })

    // Update static texts
    if (lang === "ar") {
      const el = document.getElementById("siteTitle")
      if (el) el.textContent = "RAMMA"
      const tag = document.getElementById("siteTag")
      if (tag) tag.textContent = "منصة راما لتعليم اللغة العربية لغير الناطقين بها"
      const hero = document.getElementById("heroTitle")
      if (hero) hero.textContent = "تعلم العربية بسهولة وتفاعل"
      const subtitle = document.getElementById("heroSubtitle")
      if (subtitle) subtitle.textContent = "منصة تفاعلية لتعليم الحروف، الجمل، والدروس — مع نطق فوري."
      const copyright = document.getElementById("copyright")
      if (copyright) copyright.textContent = "© 2026 RAMMA — جميع الحقوق محفوظة."
    } else if (lang === "en") {
      const el = document.getElementById("siteTitle")
      if (el) el.textContent = "RAMMA"
      const tag = document.getElementById("siteTag")
      if (tag) tag.textContent = "RAMMA — Modern Arabic learning for non-native speakers"
      const hero = document.getElementById("heroTitle")
      if (hero) hero.textContent = "Learn Arabic easily & interactively"
      const subtitle = document.getElementById("heroSubtitle")
      if (subtitle) subtitle.textContent = "Interactive platform for letters, phrases and lessons — with instant TTS."
      const copyright = document.getElementById("copyright")
      if (copyright) copyright.textContent = "© 2026 RAMMA — All rights reserved."
    } else if (lang === "fr") {
      const el = document.getElementById("siteTitle")
      if (el) el.textContent = "RAMMA"
      const tag = document.getElementById("siteTag")
      if (tag) tag.textContent = "RAMMA — Apprentissage moderne de l'arabe pour non-natifs"
      const hero = document.getElementById("heroTitle")
      if (hero) hero.textContent = "Apprenez l'arabe facilement et de façon interactive"
      const subtitle = document.getElementById("heroSubtitle")
      if (subtitle)
        subtitle.textContent = "Plateforme interactive pour lettres, phrases et leçons — avec TTS instantané."
      const copyright = document.getElementById("copyright")
      if (copyright) copyright.textContent = "© 2026 RAMMA — Tous droits réservés."
    }
  }

  return { applyTranslations }
}
