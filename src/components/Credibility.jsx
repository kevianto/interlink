const A = '/assets/'

const logos = [
  { image: 'Amazon_Web_Services_Logo.svg', alt: 'AWS' },
  { image: 'Google_2015_logo.svg', alt: 'Google' },
  { word: 'NEW TO', second: 'THE STREET' },
  { word: 'NYSE', second: 'LISTED' },
  { word: 'NIST', second: 'FRVT' },
]

function Metric({ value, label }) {
  return (
    <div className="metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

export default function Credibility() {
  return (
    <section className="cred-section section-pad">
      <div className="page-width credibility-layout">
        <div className="cred-side">
          <div className="cred-heading">
            <div>
              <h2>
                Institutional
                <br />
                <span>credibility.</span>
              </h2>
            </div>
            <p>
              Trusted by the world's best.
              <br />
              Independently verified by the institutions that define global standards.
            </p>
          </div>
          <div className="trust-row">
            <span className="trust-label">TRUSTED BY</span>
            {logos.map((l, i) => (
              <div className={`trust-mark mark-${i}`} key={i}>
                {l.image ? (
                  <img src={`${A}${l.image}`} alt={l.alt} />
                ) : (
                  <>
                    <b>{l.word}</b>
                    <small>{l.second}</small>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="cred-grid">
          <article className="cred-card google-card">
            <h3>Led by investment from Google for Startups</h3>
            <p>The program Google trusts to fund tomorrow's infrastructure.</p>
            <div className="award-art">
              <img src={`${A}google-award.png`} alt="Google for Startups award" />
            </div>
          </article>
          <article className="cred-card metrics-card">
            <h3>Listed on NYSE — New York Stock Exchange</h3>
            <p>Making blockchain accessible through traditional financial markets.</p>
            <div className="metrics-grid">
              <Metric value="150+" label="Countries" />
              <Metric value="5M+" label="Users" />
              <Metric value="$2B+" label="Volume" />
              <Metric value="99.9%" label="Uptime" />
            </div>
          </article>
          <article className="cred-card cards-card">
            <h3>Powered by Visa &amp; Mastercard</h3>
            <p>Global payment cards accepted in more than 150 countries.</p>
            <img className="payment-art" src={`${A}visa-mastercard.png`} alt="Visa and Mastercard virtual cards" />
          </article>
          <article className="cred-card nist-card">
            <h3>Top 113 Human-AI models worldwide by NIST</h3>
            <p>Recognized by the U.S. National Institute of Standards and Technology.</p>
            <div className="nist-stats">
              <div><strong>#1</strong><span>Human-Centric AI</span></div>
              <div><strong>113</strong><span>AI Models Ranked</span></div>
              <div><strong>FRVT</strong><span>Benchmark</span></div>
              <div><strong>2024</strong><span>Year</span></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
