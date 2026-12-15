import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation } from '../data/portfolio'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="heading flex items-center gap-3 text-lg font-semibold tracking-tight text-white"
          aria-label="Semir Abdulshukur, back to top"
        >
          <span className="grid h-9 w-9 place-items-center rounded-[6px] border border-white/20 text-sm">
            SA
          </span>
          <span>Semir.</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[#C8CDD6] transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-[6px] bg-white px-5 py-3 text-sm font-semibold text-[#14171F] transition-colors hover:bg-[#DDE0FF] lg:flex"
        >
          Let&apos;s talk
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-[6px] border border-white/15 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          className="mx-5 rounded-[12px] border border-white/10 bg-[#1B1F29] p-3 shadow-2xl lg:hidden"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-[6px] px-4 py-3 text-sm text-[#E8EAEE] hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 flex items-center justify-center gap-2 rounded-[6px] bg-[#3346D3] px-4 py-3 text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            Let&apos;s talk
            <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  )
}
