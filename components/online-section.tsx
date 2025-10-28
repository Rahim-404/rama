export default function OnlineSection() {
  return (
    <section className="section" id="online">
      <h3 data-i18n="sections.online">أونلاين</h3>
      <p>جلسات مباشرة — تواصل مع مدرس (الميّزة قيد التطوير).</p>
      <div className="cards">
        <div className="card">
          <h4>حجز جلسة</h4>
          <p>نموذج سريع لحجز جلسة مباشرة.</p>
          <a className="btn small" href="#" data-i18n="online.book">
            احجز الآن
          </a>
        </div>
        <div className="card">
          <h4>محادثات مباشرة</h4>
          <p>محادثات تفاعلية مع نماذج حوار.</p>
          <a className="btn small" href="#">
            ابدأ المحادثة
          </a>
        </div>
      </div>
    </section>
  )
}
