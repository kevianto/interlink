import Icon from './Icon.jsx'

const A = '/assets/'

const products = [
  {
    id: 'app',
    index: '01',
    eyebrow: 'INTERLINK APP',
    title: <>Mine digital assets<br /><em>for free.</em></>,
    body: 'Join millions of users mining digital assets directly from your phone. No expensive hardware, no technical expertise needed.',
    points: [['bolt', 'Free mining'], ['users', 'Instant rewards'], ['shield', 'Secure & private'], ['users', 'Community driven']],
    image: 'mining-app.png',
    imageAlt: 'InterLink mining app',
    link: 'Learn more',
    tint: 'mint',
    label: 'MINE TOGETHER',
  },
  {
    id: 'wallet',
    index: '02',
    eyebrow: 'ITLX WALLET',
    title: <>Your gateway to<br /><em>Web3 &amp; DeFi.</em></>,
    body: 'A multi-chain wallet with built-in DApp browser, token swaps, and seamless integration with the InterLink ecosystem.',
    points: [['card', 'Virtual cards'], ['globe', 'Multi-chain'], ['nodes', 'DApp browser'], ['card', 'Gift cards']],
    image: 'wallet-app.png',
    imageAlt: 'ITLX multi-chain wallet',
    link: 'Explore wallet',
    tint: 'blue',
    label: 'OWN YOUR ASSETS',
  },
  {
    id: 'chain',
    index: '03',
    eyebrow: 'INTERLINK CHAIN',
    title: <>Built for the next<br /><em>billion users.</em></>,
    body: 'An EVM Layer 1 designed for real-world payments, tokenized assets, and scalable digital commerce, connecting blockchain technology with the global economy.',
    points: [['nodes', 'EVM compatible'], ['bolt', 'Instant settlement'], ['globe', 'Plug into RWA'], ['shield', 'Quantum resistant']],
    image: 'blockchain-3d.png',
    imageAlt: 'InterLink blockchain illustration',
    link: 'Learn more',
    tint: 'violet',
    label: 'POWER THE FUTURE',
  },
]

export default function ProductSection() {
  return (
    <section className="products-section section-pad" id="ecosystem">
      <div className="page-width">
        <div className="product-intro">
          <div className="section-kicker">ONE NETWORK. MANY POSSIBILITIES <span /></div>
          <h2>
            Digital assets
            <br />
            <span>for everyone.</span>
          </h2>
          <p>Everything you need to take part in the new digital economy, all in one human-powered ecosystem.</p>
        </div>
        {products.map((p, i) => (
          <article className={`product-row ${i % 2 ? 'reverse' : ''}`} id={p.id} key={p.id}>
            <div className={`product-visual ${p.tint}`}>
              <div className="visual-grid" />
              <span className="visual-index">{p.index} <i /> 03</span>
              <span className="visual-label">{p.label}</span>
              <img src={`${A}${p.image}`} alt={p.imageAlt} />
              <div className="visual-orb" />
            </div>
            <div className="product-copy">
              <div className="section-kicker">{p.eyebrow} <span /></div>
              <h3>{p.title}</h3>
              <p className="product-description">{p.body}</p>
              <ul>
                {p.points.map(([icon, text]) => (
                  <li key={text}>
                    <span className="point-icon"><Icon name={icon} size={16} /></span>
                    {text}
                  </li>
                ))}
              </ul>
              <div className="product-links">
                <a href="#footer" className="button-primary">
                  {p.link}
                  <Icon name="arrow" size={16} />
                </a>
                {i > 0 && (
                  <a href="#releases" className="demo-link">
                    <span className="play-small">▶</span> Watch the demo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
