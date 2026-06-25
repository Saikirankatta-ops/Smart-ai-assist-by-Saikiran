import { HiBars3, HiMoon, HiOutlineSparkles, HiSun } from 'react-icons/hi2'

function Header({ theme, onThemeToggle, onMenuClick }) {
  return (
    <header className="topbar">
      <button className="icon-button menu-button" type="button" onClick={onMenuClick} aria-label="Open navigation">
        <HiBars3 />
      </button>
      <div className="mobile-brand">
        <span className="brand-mark small"><HiOutlineSparkles /></span>
        Veduma
      </div>
      <div className="topbar-actions">
        <span className="model-pill"><span className="status-dot" />Gemini 2.5 Flash</span>
        <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <HiMoon /> : <HiSun />}
        </button>
      </div>
    </header>
  )
}

export default Header
