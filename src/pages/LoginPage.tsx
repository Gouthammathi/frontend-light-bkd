import { useState } from 'react'
import { Link } from 'react-router-dom'
import FloatingChatbot from '../components/Chatbot'

const LoginPage = () => {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto flex max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-blue-900/30 md:flex-row">
        <div className="hidden flex-1 flex-col justify-between bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950 p-10 md:flex">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-blue-200">Secure access</p>
            <h2 className="mt-4 text-3xl font-semibold">XBTO Private Banking</h2>
            <p className="mt-2 text-sm text-slate-300">
              Single sign-on across onboarding, treasury, and compliance workspaces with hardware-key enforcement.
            </p>
          </div>
          <div className="space-y-3 text-sm text-slate-300">
            <p className="font-semibold text-white">Your session benefits</p>
            <ul className="space-y-2">
              <li>• Track open onboarding packets in real time</li>
              <li>• Upload evidentiary files with audit-grade encryption</li>
              <li>• Collaborate with legal & compliance from a single workspace</li>
            </ul>
          </div>
        </div>
        <div className="flex-1 bg-slate-950/90 p-10">
          <Link to="/" className="text-sm text-slate-400 transition hover:text-white">
            ← Back to experience
          </Link>
          <h1 className="mt-6 text-3xl font-semibold text-white">Welcome back</h1>
          <p className="text-sm text-slate-400">Enter your credentials to continue where you left off.</p>
          <form className="mt-8 space-y-5">
            <div>
              <label htmlFor="login-email" className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                Corporate email
              </label>
              <input
                id="login-email"
                type="email"
                placeholder="you@company.com"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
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
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-white/30 bg-slate-950 text-blue-500" />
                Remember device
              </label>
              <button type="button" className="font-semibold text-blue-300 hover:text-white">
                Forgot password?
              </button>
            </div>
            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/40"
            >
              Continue to workspace
            </button>
          </form>
          <p className="mt-6 text-sm text-slate-400">
            Need onboarding?{' '}
            <Link to="/signup" className="font-semibold text-blue-300 hover:text-white">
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