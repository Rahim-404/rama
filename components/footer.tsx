interface FooterProps {
  language: string
}

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-left">
          <p id="copyright">© 2025 RAMA — جميع الحقوق محفوظة.</p>
        </div>
        <div className="footer-right">
          <small data-i18n="footer.made">صنع بشغف لتعليم اللغة العربية</small>
        </div>
      </div>
    </footer>
  )
}
