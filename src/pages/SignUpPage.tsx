import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FloatingChatbot from '../components/Chatbot'

const SignUpPage = () => {
  const navigate = useNavigate()
  const [isChatOpen, setIsChatOpen] = useState(false)

  const handleSendOtp = () => {
    navigate('/verify')
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200 sm:p-10">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-500">Begin onboarding</p>
            <h1 className="mt-2 text-3xl font-semibold">Request secure access</h1>
            <p className="text-sm text-slate-600">
              Provide your institution details and we&apos;ll guide you through verification.
            </p>
          </div>
          <Link to="/" className="text-sm text-slate-500 transition hover:text-slate-900">
            ← Back to experience
          </Link>
        </div>
        <form className="mt-8 space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="signup-first" className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                First name
              </label>
              <input
                id="signup-first"
                type="text"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40"
              />
            </div>
            <div>
              <label htmlFor="signup-last" className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                Last name
              </label>
              <input
                id="signup-last"
                type="text"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40"
              />
            </div>
          </div>
          <div>
            <label htmlFor="signup-email" className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
              Business email
            </label>
            <input
              id="signup-email"
              type="email"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40"
            />
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-500">Secure verification</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">Step 1 · Submit details</h2>
            <p className="text-sm text-slate-600">
              We&apos;ll validate the information provided and send a 6-digit OTP to your business email and phone.
            </p>
            <button
              type="button"
              onClick={handleSendOtp}
              className="mt-6 w-full rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-200"
            >
              Send one-time passcode
            </button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          Already have secure access?{' '}
          <Link to="/login" className="font-semibold text-emerald-600 hover:text-emerald-800">
            Log in here
          </Link>
        </p>
      </div>
      <FloatingChatbot isOpen={isChatOpen} onToggle={() => setIsChatOpen((prev) => !prev)} />
    </div>
  )
}

export default SignUpPage
