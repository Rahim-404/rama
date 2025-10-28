"use client"

import { useEffect, useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import LettersSection from "@/components/letters-section"
import PhrasesSection from "@/components/phrases-section"
import LessonsSection from "@/components/lessons-section"
import OnlineSection from "@/components/online-section"
import RegisterModal from "@/components/register-modal"
import Footer from "@/components/footer"
import { useI18n } from "@/lib/i18n"

export default function Home() {
  const [language, setLanguage] = useState("ar")
  const [showRegister, setShowRegister] = useState(false)
  const { applyTranslations } = useI18n()

  useEffect(() => {
    applyTranslations(language)
    document.documentElement.lang = language
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr"
    document.body.className = `lang-${language}`
  }, [language, applyTranslations])

  return (
    <>
      <Header language={language} onLanguageChange={setLanguage} onRegisterClick={() => setShowRegister(true)} />
      <main className="container">
        <Hero />
        <LettersSection />
        <PhrasesSection />
        <LessonsSection />
      </main>
      <RegisterModal isOpen={showRegister} onClose={() => setShowRegister(false)} language={language} />
      <Footer language={language} />
    </>
  )
}
