export default function LessonsSection() {
  return (
    <section className="section" id="lessons">
      <h3 data-i18n="sections.lessons">الدروس</h3>
      <div className="cards">
        <article className="card">
          <h4>مقدمة في الأبجدية</h4>
          <p>درس مبسط لتعلّم النطق الصحيح لكل حرف.</p>
          <a className="btn small" href="#letters" data-i18n="lessons.open">
            افتح الدرس
          </a>
        </article>

        <article className="card">
          <h4>قواعد أساسية</h4>
          <p>نظرة عامة على قواعد الجملة البسيطة.</p>
          <a className="btn small" href="#" data-i18n="lessons.open">
            افتح الدرس
          </a>
        </article>

        <article className="card">
          <h4>المحادثات اليومية</h4>
          <p>تعلم الجمل الشائعة في الحياة اليومية.</p>
          <a className="btn small" href="#phrases" data-i18n="lessons.open">
            افتح الدرس
          </a>
        </article>
      </div>
    </section>
  )
}
