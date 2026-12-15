import Icon from './Icon.jsx'

const A = '/assets/'

const articles = [
  {
    image: 'blog-nyse.png',
    tag: 'ECOSYSTEM',
    date: 'SEP 02, 2025',
    title: 'Why InterLink is targeting the NYSE - Not just Crypto hype',
    read: '6 MIN READ',
  },
  {
    image: 'blog-google.png',
    tag: 'OUR STORY',
    date: 'SEP 03, 2025',
    title: 'Why Did Google Bet on the InterLink Future of Human Network. Is It Really a...',
    read: '5 MIN READ',
  },
  {
    image: 'blog-nist.png',
    tag: 'RESEARCH',
    date: 'SEP 02, 2025',
    title: 'Top 113 Human-AI models worldwide by NIST - U.S. National Institute of Standard...',
    read: '4 MIN READ',
  },
]

export default function Releases() {
  return (
    <section className="releases-section section-pad" id="releases">
      <div className="page-width">
        <div className="release-heading">
          <h2>Latest releases.</h2>
          <div className="release-controls">
            <button aria-label="Previous releases">‹</button>
            <button aria-label="Next releases">›</button>
          </div>
        </div>
        <div className="article-grid">
          {articles.map(a => (
            <a href="#footer" className="article-card" key={a.title}>
              <div className="article-image">
                <img src={`${A}${a.image}`} alt="" />
              </div>
              <h3>{a.title}</h3>
              <div className="article-meta">
                <span>{a.date.replace('SEP', 'Sep')}</span>
              </div>
            </a>
          ))}
        </div>
        <a href="#footer" className="button-primary see-more">
          See more <Icon name="arrow" size={16} />
        </a>
      </div>
    </section>
  )
}
