import { useRef, useState, type KeyboardEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FloatingChatbot from '../components/Chatbot'

const OtpPage = () => {
  const [digits, setDigits] = useState(Array(6).fill(''))
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])
  const isComplete = digits.every((digit) => digit.length === 1)
  const navigate = useNavigate()
  const [isChatOpen, setIsChatOpen] = useState(false)

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return
    const next = [...digits]
    next[index] = value
    setDigits(next)
    if (value && index < digits.length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleResend = () => {
    setDigits(Array(6).fill(''))
    inputRefs.current[0]?.focus()
  }

  const handleVerifyOtp = () => {
    if (!isComplete) return
    navigate('/jurisdiction')
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200 sm:p-10">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-500">Secure verification</p>
            <h1 className="mt-2 text-3xl font-semibold">Step 2 · Enter your OTP</h1>
            <p className="text-sm text-slate-600">
              We sent a six-digit code to your registered email and mobile. Enter it below to complete account creation.
            </p>
          </div>
          <Link to="/signup" className="text-sm text-slate-500 transition hover:text-slate-900">
            ← Edit submission
          </Link>
        </div>

        <div className="mt-8 rounded-3xl border border-emerald-100 bg-white p-8 shadow-lg shadow-emerald-50">
          <div className="flex flex-wrap justify-center gap-3">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(event) => handleChange(index, event.target.value)}
                onKeyDown={(event) => handleKeyDown(index, event)}
                className="h-16 w-14 rounded-2xl border border-emerald-200 bg-slate-50 text-center text-2xl font-semibold text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-300/40"
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleVerifyOtp}
            disabled={!isComplete}
            className={`mt-8 w-full rounded-2xl px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-200 ${
              isComplete
                ? 'bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400'
                : 'cursor-not-allowed bg-emerald-100 text-slate-400'
            }`}
          >
            Verify OTP & continue
          </button>
          <button
            type="button"
            onClick={handleResend}
            className="mt-4 w-full text-xs font-semibold text-emerald-600 hover:text-emerald-800"
          >
            Resend code
          </button>
          <p className="mt-2 text-center text-xs text-slate-500">OTP expires in 10 minutes.</p>
        </div>
      </div>
      <FloatingChatbot isOpen={isChatOpen} onToggle={() => setIsChatOpen((prev) => !prev)} />
    </div>
  )
}

export default OtpPage

