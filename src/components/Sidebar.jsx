import { HiOutlineArrowRightOnRectangle, HiOutlineSparkles, HiXMark } from 'react-icons/hi2'

function Sidebar({ tools, activeToolId, onSelect, isOpen, onClose }) {
  return (
    <>
      <button className={`sidebar-backdrop ${isOpen ? 'visible' : ''}`} type="button" onClick={onClose} aria-label="Close navigation" />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <a className="brand" href="/" aria-label="Veduma Assistant home">
            <span className="brand-mark"><HiOutlineSparkles /></span>
            <span className="brand-copy">
              <span className="brand-name">Veduma <span className="creator-tag">by Saikiran</span></span>
              <small>Assistant</small>
            </span>
          </a>
          <button className="icon-button close-button" type="button" onClick={onClose} aria-label="Close navigation"><HiXMark /></button>
        </div>
        <nav aria-label="AI tools">
          <p className="nav-label">AI Tools</p>
          <div className="nav-list">
            {tools.map((tool) => {
              const Icon = tool.icon
              const active = activeToolId === tool.id
              return (
                <button className={`nav-item ${active ? 'active' : ''}`} type="button" key={tool.id} onClick={() => onSelect(tool.id)} aria-current={active ? 'page' : undefined}>
                  <span className="nav-icon"><Icon /></span><span>{tool.label}</span>
                </button>
              )
            })}
          </div>
        </nav>
        <div className="sidebar-footer">
          <div className="pro-card">
            <span className="pro-icon"><HiOutlineSparkles /></span>
            <div><strong>Powered by Gemini</strong><p>Fast, helpful, and ready when you are.</p></div>
          </div>
          <div className="profile">
            <span className="avatar">SA</span>
            <span><strong>Veduma User</strong><small>Your private workspace</small></span>
            <HiOutlineArrowRightOnRectangle className="logout-icon" />
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
