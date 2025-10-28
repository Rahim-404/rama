"use client"

import { useState } from "react"

interface HeaderProps {
  language: string
  onLanguageChange: (lang: string) => void
  onRegisterClick: () => void
}

export default function Header({ language, onLanguageChange, onRegisterClick }: HeaderProps) {
  const [bgColorIndex, setBgColorIndex] = useState(0)
  const colors = ["#f7fbff", "#fff6f6", "#f6fff9", "#fef9ff", "#f8faff", "#fdfdf5"]

  const handleChangeBg = () => {
    const newIndex = (bgColorIndex + 1) % colors.length
    setBgColorIndex(newIndex)
    document.body.style.backgroundColor = colors[newIndex]
  }

  return (
    <header className="site-header">
      <nav className="main-nav">
        <ul>
          <li>
            <a href="#letters" data-i18n="nav.letters">
              الحروف
            </a>
          </li>
          <li>
            <a href="#phrases" data-i18n="nav.phrases">
              الجمل
            </a>
          </li>
          <li>
            <a href="#lessons" data-i18n="nav.lessons">
              الدروس
            </a>
          </li>
        </ul>
      </nav>

      <button id="changeBg" className="btn small" onClick={handleChangeBg}>
        🎨 {language === "ar" ? "تغيير الخلفية" : language === "fr" ? "Changer le fond" : "Change Background"}
      </button>
    </header>
  )
}
