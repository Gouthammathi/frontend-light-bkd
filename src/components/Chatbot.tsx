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
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {isOpen && (
        <div className="pointer-events-auto mb-4 w-full max-w-xs rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl shadow-slate-300 sm:max-w-sm md:w-[22rem]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-blue-500">Live assistant</p>
              <h4 className="text-lg font-semibold text-slate-900">KYC Concierge</h4>
              <p className="text-xs text-slate-500">Docs, compliance & onboarding support</p>
            </div>
            <button
              type="button"
              onClick={onToggle}
              className="rounded-full border border-slate-200 p-1.5 text-slate-500 transition hover:border-slate-400 hover:text-slate-900"
              aria-label="Minimize chatbot"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mt-4 h-64 space-y-3 overflow-y-auto rounded-2xl bg-slate-50 p-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                  msg.sender === 'user'
                    ? 'ml-auto bg-blue-500 text-white'
                    : 'bg-white text-slate-700 shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            ))}

            {validationResult && (
              <div
                className={`rounded-2xl border px-3 py-2 text-xs ${
                  validationResult.error
                    ? 'border-red-200 bg-red-50 text-red-700'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-700'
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
                      <div key={key} className="rounded-lg bg-white px-2 py-1 shadow-sm">
                        <p className="text-[10px] uppercase text-slate-500">{key.replace(/_/g, ' ')}</p>
                        <p className="font-semibold text-slate-900">{value || 'N/A'}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {loading && (
              <div className="text-center text-xs text-slate-500">Assistant is typing…</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="mt-3 space-y-3">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={2}
                placeholder="Ask about onboarding steps or enter an ID number…"
                className="w-full resize-none bg-transparent text-sm text-slate-900 outline-none"
              />
              <button
                type="button"
                onClick={handleSend}
                className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-300 transition hover:scale-[1.02]"
              >
                Send
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-500">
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
        className="pointer-events-auto flex w-full max-w-[11rem] items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-xl shadow-slate-300 sm:max-w-none sm:px-5"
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