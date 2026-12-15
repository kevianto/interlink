import { useState } from 'react'
import Icon from './Icon.jsx'

const A = '/assets/'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  return (
    <section className="newsletter-section">
      <div className="page-width newsletter-inner">
        <div>
          <h2>Stay Updated</h2>
          <p>
            Join our newsletter to get the latest insights on
            <br />
            AI and human networking.
          </p>
          <form
            className="newsletter-form"
            onSubmit={e => {
              e.preventDefault()
              if (email.includes('@')) setSubscribed(true)
            }}
          >
            <div className="newsletter-field">
              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={e => {
                  setEmail(e.target.value)
                  setSubscribed(false)
                }}
                required
              />
              <button type="submit">
                {subscribed ? 'Subscribed' : 'Subscribe'} <Icon name="arrow" size={17} />
              </button>
            </div>
          </form>
        </div>
        <img className="newsletter-art" src={`${A}blockchain-3d.png`} alt="" />
      </div>
    </section>
  )
}
