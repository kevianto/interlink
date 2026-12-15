import Icon from './Icon.jsx'

const A = '/assets/'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <video className="hero-video desktop-video" autoPlay muted loop playsInline aria-hidden="true">
        <source src={`${A}hero-desktop.webm`} type="video/webm" />
      </video>
      <video className="hero-video mobile-video" autoPlay muted loop playsInline aria-hidden="true">
        <source src={`${A}hero-mobile.webm`} type="video/webm" />
      </video>
      <div className="hero-shade" />
      <div className="hero-content page-width">
        <div className="hero-copy">
          <h1>
            <span>#1 Free Digital </span>
            <br />
            Asset
            <br />
            Mining Platform
          </h1>
          <a className="button-primary hero-cta" href="/activate">
            Activate Marketplace <Icon name="arrow" />
          </a>
        </div>
        <div className="hero-code" aria-hidden="true">
          <span>top_51_NIST_AI_model</span>
          <span>mobile_mining</span>
          <span>no_technical; ●○</span>
          <span>9 million active users</span>
          <span>● &#123; layer_1</span>
          <span>blockchain</span>
          <span>utility</span>
          <span>thousands_DApp</span>
        </div>
      </div>
    </section>
  )
}
