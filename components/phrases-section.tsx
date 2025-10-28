"use client"

import { useTTS } from "@/lib/tts"

const PHRASES = [
  "مرحبا كيف حالك؟",
  "أين تقع المكتبة؟",
  "أنا أتعلم اللغة العربية.",
  "كم الساعة الآن؟",
  "شكراً لك كثيراً.",
  "من فضلك ساعدني.",
]

export default function PhrasesSection() {
  const { speak } = useTTS()

  const handlePhraseClick = (phrase: string) => {
    speak(phrase, { lang: "ar", rate: 1 })
  }

  return (
    <section className="section" id="phrases">
      <h3 data-i18n="sections.phrases">الجمل</h3>
      <p data-i18n="phrases.subtitle">نماذج جمل قصيرة مع تشغيل الصوت.</p>

      <div className="grid phrases-grid" id="phrasesGrid">
        {PHRASES.map((phrase) => (
          <div
            key={phrase}
            className="playable phrase"
            data-text={phrase}
            onClick={() => handlePhraseClick(phrase)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handlePhraseClick(phrase)
              }
            }}
          >
            {phrase}
            <span className="play-icon">🔊</span>
          </div>
        ))}
      </div>
    </section>
  )
}
