import { useState } from 'react'
import Icon from './Icon.jsx'

export default function TransferCard() {
  const [amount, setAmount] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <div className="transfer-card" id="marketplace">
      <div className="transfer-top">
        <span className="live-dot" /> <span>INTERLINK MARKETPLACE</span>
        <span className="secure-label">
          <Icon name="lock" size={13} /> Secure
        </span>
      </div>
      <h3>Send digital assets</h3>
      <p className="transfer-sub">Fast, simple transfers across your network.</p>
      <label className="field-label" htmlFor="token">Select token &amp; network</label>
      <div className="select-row">
        <div className="token-icon">₮</div>
        <select id="token" aria-label="Select token">
          <option>USDT</option>
          <option>ITLX</option>
          <option>USDC</option>
        </select>
        <span className="network-pill">
          BNB Chain <Icon name="down" size={13} />
        </span>
      </div>
      <label className="field-label" htmlFor="recipient">To</label>
      <div className="input-box">
        <input
          id="recipient"
          defaultValue="0x1234567890abcdef1234567890abc..."
          aria-label="Recipient address"
        />
        <button className="copy-btn" aria-label="Copy address">Copy</button>
      </div>
      <div className="amount-heading">
        <label className="field-label" htmlFor="amount">Amount</label>
        <span>
          Balance: <b>500 USDT</b>
          <button className="plus-btn" onClick={() => setAmount('500')} aria-label="Use balance">+</button>
        </span>
      </div>
      <div className="input-box amount-box">
        <input
          id="amount"
          inputMode="decimal"
          placeholder="0.00"
          value={amount}
          onChange={e => {
            setAmount(e.target.value)
            setSent(false)
          }}
        />
        <span>USDT</span>
        <button
          className="max-btn"
          onClick={() => {
            setAmount('500')
            setSent(false)
          }}
        >
          Max
        </button>
      </div>
      <button className="transfer-btn" onClick={() => setSent(true)}>
        {sent ? 'Demo transfer ready' : 'Transfer'}
        <Icon name="arrow" size={17} />
      </button>
      <p className="demo-note">Preview only · no real transaction is made</p>
    </div>
  )
}
