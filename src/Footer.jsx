function Footer({page, setPage}) {
  const navLinks = ['Home', 'Simulate', 'About']
  const researchLinks = [
    { label: 'ResearchGate', href: '#' },
    { label: 'GitHub', href: '#' },
    { label: 'Documentation', href: '#' },
  ]

  return (
    <footer className="bg-[#07191E] px-8 pt-10 pb-5 font-sans">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">

        <div>
          <h2 className="text-lg font-medium text-lime-400 mb-1">Tee-Jey Labs</h2>
          <p className="text-xs text-[#4a7c5e] leading-relaxed max-w-[200px]">
            An interactive frequency response simulator for low-inertia microgrids.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-medium tracking-widest uppercase text-[#4a7c5e] mb-3">Navigation</h3>
          <ul className="flex flex-col gap-1">
            {navLinks.map(link => (
              <li key={link}>
                <a href="#" onClick={() => setPage(link)} className="text-sm text-[#2d6047] hover:text-lime-400 transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-medium tracking-widest uppercase text-[#4a7c5e] mb-3">Research</h3>
          <ul className="flex flex-col gap-1">
            {researchLinks.map(link => (
              <li key={link.label}>
                <a href={link.href} className="text-sm text-[#2d6047] hover:text-lime-400 transition-colors">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-medium tracking-widest uppercase text-[#4a7c5e] mb-3">Connect</h3>
          <div className="flex gap-3 mt-1">
            {/* Twitter */}
            <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-lg border border-[#1a3d2e] flex items-center justify-center hover:border-lime-400 hover:bg-[#0d2d1e] group transition-all">
              <svg className="w-4 h-4 stroke-[#2d6047] group-hover:stroke-[#1DA1F2] transition-all" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" strokeLinecap="round"><path d="M4 4l16 16M4 20L20 4"/></svg>
            </a>
            {/* WhatsApp */}
            <a href="#" aria-label="WhatsApp" className="w-9 h-9 rounded-lg border border-[#1a3d2e] flex items-center justify-center hover:border-lime-400 hover:bg-[#0d2d1e] group transition-all">
              <svg className="w-4 h-4 stroke-[#2d6047] group-hover:stroke-[#25D366] transition-all" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" strokeLinecap="round"><path d="M3 21l1.65-3.8A9 9 0 1 1 7.9 19.4L3 21z"/><path d="M9 10c0 5 6 5 6 0"/></svg>
            </a>
            {/* Instagram */}
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-lg border border-[#1a3d2e] flex items-center justify-center hover:border-lime-400 hover:bg-[#0d2d1e] group transition-all">
              <svg className="w-4 h-4 stroke-[#2d6047] group-hover:stroke-[#E1306C] transition-all" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/></svg>
            </a>
            {/* TikTok */}
            <a href="#" aria-label="TikTok" className="w-9 h-9 rounded-lg border border-[#1a3d2e] flex items-center justify-center hover:border-lime-400 hover:bg-[#0d2d1e] group transition-all">
              <svg className="w-4 h-4 stroke-[#2d6047] group-hover:stroke-white transition-all" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" strokeLinecap="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </a>
            {/* YouTube */}
            <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-lg border border-[#1a3d2e] flex items-center justify-center hover:border-lime-400 hover:bg-[#0d2d1e] group transition-all">
              <svg className="w-4 h-4 stroke-[#2d6047] group-hover:stroke-[#FF0000] transition-all" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" strokeLinecap="round"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10,9 15,12 10,15"/></svg>
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-[#1a3d2e] pt-4 flex justify-between items-center flex-wrap gap-2">
        <p className="text-xs text-[#2d6047]">© 2026 Tee-Jey Labs. All rights reserved.</p>
        <span className="text-xs text-[#1a3d2e]">Built with React · Tailwind · Recharts</span>
      </div>
    </footer>
  )
}

export default Footer;