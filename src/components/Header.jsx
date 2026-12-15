import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

const A = '/assets/'

const navGroups = [
  { title: 'Ecosystem', links: ['InterLink App', 'ITLX Wallet', 'InterLink Chain', 'Virtual Card', 'Gift Cards'] },
  { title: 'Community', links: ['Discord', 'Telegram', 'Ambassador', 'LinkersMap'] },
  { title: 'Resources', links: ['Whitepaper', 'Documentation', 'GitHub'] },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <div className="nav-wrap">
        <a className="brand" href="#home" aria-label="InterLink home">
          <img src={`${A}logo.png`} alt="InterLink" />
        </a>
        <button
          className="mobile-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
        <nav className={`main-nav ${open ? 'is-open' : ''}`}>
          <a className="nav-link home-link" href="#home" onClick={() => setOpen(false)}>Home</a>
          {navGroups
            .filter(group => group.title === 'Ecosystem')
            .map(group => (
              <div
                className={`nav-group ${active === group.title ? 'expanded' : ''}`}
                key={group.title}
                onMouseEnter={() => setActive(group.title)}
                onMouseLeave={() => setActive('')}
              >
                <button
                  className="nav-trigger"
                  onClick={() => setActive(active === group.title ? '' : group.title)}
                >
                  {group.title}
                  <Icon name="down" size={14} />
                </button>
                <div className="nav-dropdown">
                  {group.links.map((link, i) => (
                    <a
                      href={i < 3 ? ['#app', '#wallet', '#chain'][i] : '#footer'}
                      key={link}
                      onClick={() => setOpen(false)}
                    >
                      {link}
                      <Icon name="arrow" size={14} />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          <a className="nav-link" href="#releases">Blog</a>
          {navGroups
            .filter(group => group.title !== 'Ecosystem')
            .map(group => (
              <div
                className={`nav-group ${active === group.title ? 'expanded' : ''}`}
                key={group.title}
                onMouseEnter={() => setActive(group.title)}
                onMouseLeave={() => setActive('')}
              >
                <button
                  className="nav-trigger"
                  onClick={() => setActive(active === group.title ? '' : group.title)}
                >
                  {group.title === 'Resources' ? 'Resource' : group.title}
                  <Icon name="down" size={14} />
                </button>
                <div className="nav-dropdown">
                  {group.links.map(link => (
                    <a href="#footer" key={link} onClick={() => setOpen(false)}>
                      {link}
                      <Icon name="arrow" size={14} />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          <a className="nav-cta" href="/activate">
            Activate Marketplace <Icon name="arrow" size={15} />
          </a>
        </nav>
      </div>
    </header>
  )
}
