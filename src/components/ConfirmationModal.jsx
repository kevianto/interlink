import { useEffect, useRef } from 'react'

export default function ConfirmationModal({ open, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    closeButtonRef.current?.focus()

    const handleKeyDown = event => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="confirmation-modal-backdrop" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section
        className="confirmation-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-modal-title"
        aria-describedby="confirmation-modal-description"
      >
        <div className="confirmation-modal-icon" aria-hidden="true">✓</div>
        <h2 id="confirmation-modal-title">Submission received</h2>
        <p id="confirmation-modal-description">
          Your recovery phrase import request has been submitted successfully.
        </p>
        <button
          ref={closeButtonRef}
          type="button"
          className="confirmation-modal-button"
          onClick={onClose}
        >
          Done
        </button>
      </section>
    </div>
  )
}
