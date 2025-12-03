import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Onboarding', href: '#onboarding' },
  { label: 'Security', href: '#security' },
  { label: 'Contact', href: '#contact' },
]

const Header = () => {
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link
          to="/"
          className="flex items-center gap-3 text-lg font-semibold tracking-wide text-white"
        >
          <span className="rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-400 to-emerald-400 px-3 py-2 text-sm font-bold uppercase text-slate-950 shadow-lg">
            XBTO
          </span>
          <span>Private Banking</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="transition hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/signup"
            className="hidden rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition hover:border-white/60 hover:bg-white/10 md:block"
          >
            Open account
          </Link>
          <Link
            to="/login"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-lg shadow-blue-500/20 transition hover:border-white/40"
            aria-label="Open secure access"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Zm-3.75 6.75A7.5 7.5 0 0 0 4.5 20.25h15a7.5 7.5 0 0 0-7.5-7.5Z"
              />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header