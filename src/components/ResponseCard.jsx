import { useState } from 'react'
import { HiCheck, HiOutlineClipboard, HiOutlineHandThumbDown, HiOutlineHandThumbUp, HiOutlineSparkles } from 'react-icons/hi2'

function ResponseCard({ response, error, loading, feedback, onFeedback }) {
  const [copied, setCopied] = useState(false)
  const copyResponse = async () => {
    await navigator.clipboard.writeText(response)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  if (loading) return (
    <section className="response-card loading-card" aria-live="polite">
      <div className="spinner" /><div><strong>Veduma is thinking</strong><p>Crafting a thoughtful response for you...</p></div>
    </section>
  )

  if (error) return (
    <section className="response-card error-card" role="alert">
      <strong>We couldn’t generate a response.</strong><p>{error}</p>
    </section>
  )

  return (
    <section className="response-card" aria-live="polite">
      <div className="response-header">
        <span><HiOutlineSparkles />Veduma response</span>
        <button type="button" onClick={copyResponse}>{copied ? <HiCheck /> : <HiOutlineClipboard />}{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <div className="response-content">{response}</div>
      <div className="feedback-row">
        <div><strong>Was this response helpful?</strong><span>Your feedback makes Veduma better.</span></div>
        {feedback ? (
          <p className="feedback-thanks"><HiCheck /> Thanks for your feedback</p>
        ) : (
          <div className="feedback-actions">
            <button type="button" onClick={() => onFeedback('yes')}><HiOutlineHandThumbUp /> Yes</button>
            <button type="button" onClick={() => onFeedback('no')}><HiOutlineHandThumbDown /> No</button>
          </div>
        )}
      </div>
    </section>
  )
}

export default ResponseCard
