import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#14171F]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="heading text-lg font-semibold text-white">Semir Abdulshukur</p>
          <p className="mt-1 text-sm text-[#9299A5]">Full-Stack Web Developer · Addis Ababa</p>
        </div>
        <a
          href="#top"
          className="flex items-center gap-2 text-sm text-[#C8CDD6] transition-colors hover:text-white"
        >
          Back to top
          <span className="grid h-9 w-9 place-items-center rounded-[6px] border border-white/15">
            <ArrowUp size={15} />
          </span>
        </a>
      </div>
    </footer>
  )
}
