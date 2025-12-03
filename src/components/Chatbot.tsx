import { useEffect, useRef, useState } from 'react'

type Message = {
  id: string
  sender: 'user' | 'bot'
  text: string
}

type ValidationResult = {
  success?: string
  error?: string
  details?: string[]
  data?: Record<string, string | null>
}

type FloatingChatbotProps = {
  isOpen: boolean
  onToggle: () => void
}

const createId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`

const FloatingChatbot = ({ isOpen, onToggle }: FloatingChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: createId(),
      sender: 'bot',
      text: 'Hi! I am the XBTO onboarding assistant. Ask about documentation, compliance expectations, or upload an ID for instant verification.',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle')
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, validationResult, isOpen])

  const handleSend = async () => {
    const trimmed = input.trim()
    if (!trimmed) return

    const outgoing: Message = { id: createId(), sender: 'user', text: trimmed }
    setMessages((prev) => [...prev, outgoing])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      })
      const data = await response.json()
      const reply: Message = {
        id: createId(),
        sender: 'bot',
        text: data.response || data.error || 'I could not process that just now. Please try again.',
      }
      setMessages((prev) => [...prev, reply])
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { id: createId(), sender: 'bot', text: 'Connection lost. Please try again in a moment.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void handleSend()
    }
  }

  const uploadFile = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    setUploadState('uploading')

    try {
      const response = await fetch('/upload', {
        method: 'POST',
        body: formData,
      })

      const result: ValidationResult = await response.json()
      setValidationResult(result)
      setUploadState(response.ok ? 'success' : 'error')

      if (response.ok && result.success) {
        setMessages((prev) => [
          ...prev,
          {
            id: createId(),
            sender: 'bot',
            text: 'Document processed. Ask follow-up questions or continue onboarding.',
          },
        ])
      }
    } catch (error) {
      setUploadState('error')
      setValidationResult({
        error: 'Upload failed. Please verify your connection and try again.',
      })
    }
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      void uploadFile(file)
    }
    event.target.value = ''
  }

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-40">
      {isOpen && (
        <div className="pointer-events-auto mb-4 w-[22rem] rounded-3xl border border-white/10 bg-slate-900/95 p-4 text-white shadow-2xl shadow-blue-800/30 backdrop-blur">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-blue-300">Live assistant</p>
              <h4 className="text-lg font-semibold text-white">KYC Concierge</h4>
              <p className="text-xs text-slate-400">Docs, compliance & onboarding support</p>
            </div>
            <button
              type="button"
              onClick={onToggle}
              className="rounded-full border border-white/10 p-1.5 text-slate-400 transition hover:border-white/40 hover:text-white"
              aria-label="Minimize chatbot"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mt-4 h-64 space-y-3 overflow-y-auto rounded-2xl bg-slate-950/40 p-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                  msg.sender === 'user'
                    ? 'ml-auto bg-blue-500/80 text-white'
                    : 'bg-white/10 text-slate-100'
                }`}
              >
                {msg.text}
              </div>
            ))}

            {validationResult && (
              <div
                className={`rounded-2xl border px-3 py-2 text-xs ${
                  validationResult.error
                    ? 'border-red-400/40 bg-red-400/5 text-red-200'
                    : 'border-emerald-400/40 bg-emerald-400/5 text-emerald-200'
                }`}
              >
                <p className="font-semibold">
                  {validationResult.error ? '✗ Document issues' : '✓ Document verified'}
                </p>
                <p>{validationResult.error ? validationResult.error : validationResult.success}</p>
                {validationResult.details && (
                  <ul className="mt-2 space-y-1 text-[11px]">
                    {validationResult.details.map((detail) => (
                      <li key={detail} className="list-disc pl-3">
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}
                {validationResult.data && (
                  <div className="mt-2 grid grid-cols-2 gap-1 text-[11px]">
                    {Object.entries(validationResult.data).map(([key, value]) => (
                      <div key={key} className="rounded-lg bg-black/20 px-2 py-1">
                        <p className="text-[10px] uppercase text-white/50">{key.replace(/_/g, ' ')}</p>
                        <p className="font-semibold text-white">{value || 'N/A'}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {loading && (
              <div className="text-center text-xs text-slate-400">Assistant is typing…</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="mt-3 space-y-3">
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/40 px-3 py-2">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={2}
                placeholder="Ask about onboarding steps or enter an ID number…"
                className="w-full resize-none bg-transparent text-sm text-white outline-none"
              />
              <button
                type="button"
                onClick={handleSend}
                className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-800/50 transition hover:scale-[1.02]"
              >
                Send
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-white/20 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-white/50">
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.txt,.md"
                  className="hidden"
                  onChange={handleFileChange}
                />
                Upload document
              </label>
              <span>
                {uploadState === 'uploading' && 'Uploading…'}
                {uploadState === 'success' && 'Document synced'}
                {uploadState === 'error' && 'Upload failed'}
              </span>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onToggle}
        className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/15 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-indigo-800/40"
        aria-expanded={isOpen}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 9h8m-8 4h5m-4.5 7a9 9 0 1 0-6.363-2.637L2 22z"
          />
        </svg>
        {isOpen ? 'Hide assistant' : 'Chat with us'}
      </button>
    </div>
  )
}

export default FloatingChatbot