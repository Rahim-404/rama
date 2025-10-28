let voices: SpeechSynthesisVoice[] = []
let arabicVoice: SpeechSynthesisVoice | null = null
let voicesLoaded = false

function loadVoices() {
  if (!("speechSynthesis" in window)) return

  voices = window.speechSynthesis.getVoices() || []
  if (voices.length > 0) voicesLoaded = true
  chooseArabicVoice()
}

function chooseArabicVoice() {
  if (!voices || voices.length === 0) {
    arabicVoice = null
    return
  }

  const preferLangs = ["ar-SA", "ar-EG", "ar-AE", "ar-QA", "ar-KW", "ar"]
  for (const code of preferLangs) {
    const v = voices.find((x) => x.lang && x.lang.toLowerCase().startsWith(code.toLowerCase()))
    if (v) {
      arabicVoice = v
      return
    }
  }

  let v = voices.find((x) => x.lang && x.lang.toLowerCase().startsWith("ar"))
  if (v) {
    arabicVoice = v
    return
  }

  v = voices.find((x) => x.name && /arabic|arab|arabe|hoda|tarik|mohammed|sara/i.test(x.name))
  if (v) {
    arabicVoice = v
    return
  }

  arabicVoice = null
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  loadVoices()
  window.speechSynthesis.onvoiceschanged = loadVoices
  setTimeout(loadVoices, 20)
}

export function useTTS() {
  const speak = (text: string, opts: { lang?: string; rate?: number; pitch?: number } = {}) => {
    return new Promise<void>((resolve) => {
      if (!("speechSynthesis" in window)) {
        resolve()
        return
      }

      window.speechSynthesis.cancel()

      const u = new SpeechSynthesisUtterance(String(text))
      const lang = opts.lang || "ar"
      u.lang = lang === "ar" ? "ar-SA" : lang === "fr" ? "fr-FR" : "en-US"

      if (lang === "ar" && arabicVoice) u.voice = arabicVoice
      else if (opts.lang === "fr") {
        const frVoice = voices.find((v) => v.lang && v.lang.startsWith("fr"))
        if (frVoice) u.voice = frVoice
      } else if (opts.lang === "en") {
        const enVoice = voices.find((v) => v.lang && v.lang.startsWith("en"))
        if (enVoice) u.voice = enVoice
      }

      u.rate = typeof opts.rate === "number" ? opts.rate : 1
      u.pitch = typeof opts.pitch === "number" ? opts.pitch : 1

      u.onend = () => resolve()
      u.onerror = () => resolve()

      try {
        window.speechSynthesis.speak(u)
      } catch (err) {
        resolve()
      }
    })
  }

  return { speak }
}
