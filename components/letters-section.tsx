"use client"

import { useRef } from "react"
import { useTTS } from "@/lib/tts"

const LETTERS = [
  "ا",
  "ب",
  "ت",
  "ث",
  "ج",
  "ح",
  "خ",
  "د",
  "ذ",
  "ر",
  "ز",
  "س",
  "ش",
  "ص",
  "ض",
  "ط",
  "ظ",
  "ع",
  "غ",
  "ف",
  "ق",
  "ك",
  "ل",
  "م",
  "ن",
  "ه",
  "و",
  "ي",
]

export default function LettersSection() {
  const { speak } = useTTS()
  const rateRef = useRef<HTMLInputElement>(null)

  const handleLetterClick = (letter: string) => {
    const rate = Number.parseFloat(rateRef.current?.value || "1")
    speak(letter, { lang: "ar", rate })
  }

  const handlePlayAll = async () => {
    const rate = Number.parseFloat(rateRef.current?.value || "1")
    for (const letter of LETTERS) {
      await new Promise((resolve) => {
        speak(letter, { lang: "ar", rate })
        setTimeout(resolve, 1200)
      })
    }
  }

  const handleStop = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel()
    }
  }

  return (
    <section className="section" id="letters">
      <h3 data-i18n="sections.letters">الحروف</h3>
      <p data-i18n="letters.subtitle">انقر على أي حرف لسماعه أو اضغط زر 🔊.</p>

      <div className="controls-tts">
        <label>
          سرعة:
          <input ref={rateRef} id="rateLetters" type="range" min="0.6" max="1.6" step="0.1" defaultValue="1" />
        </label>
        <button className="btn small" onClick={handlePlayAll}>
          تشغيل الكل
        </button>
        <button className="btn small danger" onClick={handleStop}>
          إيقاف
        </button>
      </div>

      <div className="grid letters-grid" id="lettersGrid">
        {LETTERS.map((letter) => (
          <button key={letter} className="playable letter" data-text={letter} onClick={() => handleLetterClick(letter)}>
            {letter}
            <span className="play-icon">🔊</span>
          </button>
        ))}
      </div>
    </section>
  )
}
