export default function Hero() {
  return (
    <section className="hero" id="home">
      <h2 id="heroTitle">تعلم العربية بسهولة وتفاعل</h2>
      <p id="heroSubtitle">منصة تفاعلية لتعليم الحروف، الجمل، والدروس — مع نطق فوري.</p>
      <div className="hero-actions">
        <a href="#letters" className="btn outline" data-i18n="cta.start">
          ابدأ الآن
        </a>
        <a href="#lessons" className="btn" data-i18n="cta.lessons">
          عرض الدروس
        </a>
      </div>
    </section>
  )
}
