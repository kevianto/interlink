const A = '/assets/'

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="page-width footer-main">
        <div className="footer-brand">
          <a href="#home">
            <img src={`${A}logo.png`} alt="InterLink" />
          </a>
          <p>Human Network in the Age of AI</p>
          <div className="social-links">
            <a href="#footer" aria-label="X">𝕏</a>
            <a href="#footer" aria-label="Discord">◉</a>
            <a href="#footer" aria-label="Telegram">➤</a>
            <a href="#footer" aria-label="Medium">●</a>
            <a href="#footer" aria-label="GitHub">◉</a>
            <a href="#footer" aria-label="Facebook">f</a>
          </div>
        </div>
        <div className="footer-col">
          <span>About us</span>
          <a href="#footer">InterLink Foundation</a>
          <a href="#footer">Whitepaper</a>
          <a href="#footer">Ambassador</a>
          <a href="#releases">Blog</a>
        </div>
        <div className="footer-col">
          <span>Resource</span>
          <a href="#footer">Privacy Policy</a>
          <a href="#footer">Terms and Conditions</a>
          <a href="#footer">Cookie Policy</a>
        </div>
        <div className="footer-address">
          <span>Address</span>
          <p>
            895 Dove Street, Suite 300, Newport
            <br />
            Beach, CA 92660, USA
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 Copyright InterLink. All rights reserved.</span>
        <a href="#home" aria-label="Back to top">⌃</a>
      </div>
    </footer>
  )
}
