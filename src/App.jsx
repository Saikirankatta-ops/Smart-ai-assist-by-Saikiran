import { useEffect, useMemo, useState } from 'react'
import {
  HiOutlineBookOpen,
  HiOutlineChatBubbleLeftRight,
  HiOutlineDocumentText,
  HiOutlineLightBulb,
} from 'react-icons/hi2'
import Header from './components/Header'
import PromptComposer from './components/PromptComposer'
import ResponseCard from './components/ResponseCard'
import Sidebar from './components/Sidebar'
import { generateGeminiResponse } from './services/gemini'
import './ui.css'

const tools = [
  {
    id: 'question',
    label: 'Question Answering',
    description: 'Get clear, accurate answers to any question.',
    placeholder: 'What would you like to understand?',
    prompt:
      'You are a thoughtful expert assistant. Answer clearly and accurately. Explain complex ideas in approachable language, use examples when helpful, and acknowledge uncertainty.',
    icon: HiOutlineChatBubbleLeftRight,
  },
  {
    id: 'summary',
    label: 'Text Summarization',
    description: 'Turn long text into concise, useful takeaways.',
    placeholder: 'Paste an article, chapter, or notes to summarize...',
    prompt:
      'You are an expert editor. Summarize the provided text faithfully. Begin with a concise overview, then list the most important points. Preserve key facts, names, and conclusions.',
    icon: HiOutlineDocumentText,
  },
  {
    id: 'content',
    label: 'Content Generation',
    description: 'Draft engaging, original content in seconds.',
    placeholder: 'Describe the content you want to create...',
    prompt:
      'You are a skilled creative writer and content strategist. Create polished, original content based on the user’s brief. Match the audience and tone, use a strong structure, and provide a ready-to-use result.',
    icon: HiOutlineLightBulb,
  },
  {
    id: 'study',
    label: 'Study Advice',
    description: 'Build smarter plans and learn more effectively.',
    placeholder: 'Tell me what you are studying or struggling with...',
    prompt:
      'You are an encouraging evidence-informed study coach. Give practical, personalized study advice. Include concrete next steps, a realistic plan, and effective learning techniques without being overwhelming.',
    icon: HiOutlineBookOpen,
  },
]

function initialTheme() {
  const stored = localStorage.getItem('smartai-theme')
  if (stored) return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function App() {
  const [activeId, setActiveId] = useState('question')
  const [input, setInput] = useState('')
  const [response, setResponse] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [theme, setTheme] = useState(initialTheme)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const activeTool = useMemo(
    () => tools.find((tool) => tool.id === activeId) ?? tools[0],
    [activeId],
  )
  const ActiveIcon = activeTool.icon

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('smartai-theme', theme)
  }, [theme])

  const selectTool = (id) => {
    setActiveId(id)
    setResponse('')
    setError('')
    setFeedback(null)
    setSidebarOpen(false)
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!input.trim() || loading) return
    setLoading(true)
    setResponse('')
    setError('')
    setFeedback(null)
    try {
      setResponse(await generateGeminiResponse(activeTool.prompt, input.trim()))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  const saveFeedback = (value) => {
    setFeedback(value)
    const log = JSON.parse(localStorage.getItem('smartai-feedback') || '[]')
    log.push({
      id: crypto.randomUUID(),
      tool: activeTool.id,
      helpful: value === 'yes',
      createdAt: new Date().toISOString(),
    })
    localStorage.setItem('smartai-feedback', JSON.stringify(log))
  }

  return (
    <div className="app-shell">
      <Sidebar
        tools={tools}
        activeToolId={activeId}
        onSelect={selectTool}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="main-panel">
        <Header
          theme={theme}
          onThemeToggle={() =>
            setTheme((current) => (current === 'light' ? 'dark' : 'light'))
          }
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="workspace">
          <section className="intro">
            <div className="eyebrow">
              <span className="status-dot" /> AI workspace
            </div>
            <h1>
              Think better. Create faster.
              <span> Learn anything.</span>
            </h1>
            <p>
              Your focused AI companion for questions, writing, summaries, and
              smarter study sessions.
            </p>
          </section>
          <section className="assistant-card">
            <div className="tool-heading">
              <div className="tool-icon">
                <ActiveIcon aria-hidden="true" />
              </div>
              <div>
                <p className="tool-kicker">Current mode</p>
                <h2>{activeTool.label}</h2>
                <p>{activeTool.description}</p>
              </div>
            </div>
            <PromptComposer
              value={input}
              onChange={setInput}
              onSubmit={submit}
              placeholder={activeTool.placeholder}
              loading={loading}
            />
            {(response || error || loading) && (
              <ResponseCard
                response={response}
                error={error}
                loading={loading}
                feedback={feedback}
                onFeedback={saveFeedback}
              />
            )}
          </section>
          <p className="privacy-note">
            Veduma can make mistakes. Check important information.
          </p>
        </div>
      </main>
    </div>
  )
}

export default App
