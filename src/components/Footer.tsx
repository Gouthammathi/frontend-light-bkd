const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-slate-900">XBTO Private Banking</p>
          <p className="text-slate-500">Global onboarding & treasury automation</p>
        </div>
        <div className="flex flex-col gap-1">
          <a href="mailto:relationships@xbto.com" className="transition hover:text-slate-900">
            relationships@xbto.com
          </a>
          <span>1 (305) 555-0195 · 1111 Brickell Ave, Miami FL</span>
        </div>
        <p className="text-slate-500">&copy; {new Date().getFullYear()} XBTO. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer