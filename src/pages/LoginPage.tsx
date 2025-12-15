import { useState } from 'react'
import { Link } from 'react-router-dom'
import FloatingChatbot from '../components/Chatbot'

const LoginPage = () => {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 sm:py-12">
      <div className="mx-auto flex max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-200 md:flex-row">
        <div className="hidden flex-1 flex-col justify-between bg-gradient-to-b from-white via-blue-50 to-blue-100 p-8 md:flex lg:p-10">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-blue-600">Secure access</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">XBTO Private Banking</h2>
            <p className="mt-2 text-sm text-slate-600">
              Single sign-on across onboarding, treasury, and compliance workspaces with hardware-key enforcement.
            </p>
          </div>
          <div className="space-y-3 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">Your session benefits</p>
            <ul className="space-y-2">
              <li>• Track open onboarding packets in real time</li>
              <li>• Upload evidentiary files with audit-grade encryption</li>
              <li>• Collaborate with legal & compliance from a single workspace</li>
            </ul>
          </div>
        </div>
        <div className="flex-1 bg-white p-8 sm:p-10">
          <Link to="/" className="text-sm text-slate-500 transition hover:text-slate-900">
            ← Back to experience
          </Link>
          <h1 className="mt-6 text-3xl font-semibold text-slate-900">Welcome back</h1>
          <p className="text-sm text-slate-600">Enter your credentials to continue where you left off.</p>
          <form className="mt-8 space-y-5">
            <div>
              <label htmlFor="login-email" className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                Corporate email
              </label>
              <input
                id="login-email"
                type="email"
                placeholder="you@company.com"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
              />
            </div>
            <div>
              <label htmlFor="login-password" className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 bg-white text-blue-500" />
                Remember device
              </label>
              <button type="button" className="font-semibold text-blue-600 hover:text-blue-800">
                Forgot password?
              </button>
            </div>
            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200"
            >
              Continue to workspace
            </button>
          </form>
          <p className="mt-6 text-sm text-slate-600">
            Need onboarding?{' '}
            <Link to="/signup" className="font-semibold text-blue-600 hover:text-blue-800">
              Start sign-up
            </Link>
          </p>
        </div>
      </div>
      <FloatingChatbot isOpen={isChatOpen} onToggle={() => setIsChatOpen((prev) => !prev)} />
    </div>
  )
}

export default LoginPage