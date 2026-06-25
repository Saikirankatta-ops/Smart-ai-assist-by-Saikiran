import { HiArrowUp, HiOutlineSparkles } from 'react-icons/hi2'

function PromptComposer({ value, onChange, onSubmit, placeholder, loading }) {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      onSubmit(event)
    }
  }

  return (
    <form className="composer" onSubmit={onSubmit}>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} onKeyDown={handleKeyDown} placeholder={placeholder} maxLength={12000} rows={7} aria-label="Message for Veduma" />
      <div className="composer-footer">
        <span className="input-hint"><HiOutlineSparkles />Be specific for the best result</span>
        <div className="submit-group">
          <span className="character-count">{value.length.toLocaleString()}</span>
          <button className="submit-button" type="submit" disabled={!value.trim() || loading}>
            {loading ? 'Thinking' : 'Generate'}{!loading && <HiArrowUp />}
          </button>
        </div>
      </div>
    </form>
  )
}

export default PromptComposer
