import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { fullStackLayers } from '../data/portfolio'
import Header from '../components/Header'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#14171F] text-white">
      <Header />
      <div className="hero-grid absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="mx-auto grid min-h-[760px] max-w-[1280px] items-center gap-14 px-5 pb-16 pt-28 sm:px-8 md:min-h-[820px] lg:grid-cols-[1.12fr_0.88fr] lg:pt-24">
        <div className="relative z-10 max-w-[760px]">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#8C9BFF]" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BFC6FF]">
              Full-Stack Web Developer
            </p>
          </div>
          <h1 className="heading text-[clamp(3.5rem,7.2vw,7.4rem)] leading-[0.86] tracking-[-0.055em]">
            Building Digital
            <br />
            Products That
            <br />
            Move Businesses
            <br />
            <span className="text-[#8C9BFF]">Forward.</span>
          </h1>
          <p className="mt-8 max-w-[620px] text-base leading-7 text-[#C8CDD6] sm:text-lg">
            I build modern, responsive and scalable web applications that help businesses improve
            their digital presence and solve real-world problems.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="flex items-center gap-2 rounded-[6px] bg-[#3346D3] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#4558E8]"
            >
              View selected work
              <ArrowDownRight size={17} />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-[6px] border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50"
            >
              Start a conversation
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto" aria-label="Full-stack architecture illustration">
          <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#3346D3]/20 blur-3xl" aria-hidden="true" />
          <div className="relative flex flex-col gap-3">
            {fullStackLayers.map((layer, index) => {
              const Icon = layer.icon
              return (
                <div
                  key={layer.label}
                  className={`stack-card flex min-h-32 items-center justify-between rounded-[20px] border p-5 sm:min-h-36 sm:p-6 ${
                    index === 0
                      ? 'ml-0 border-[#AAB4FF]/30 bg-[#E9ECFF] text-[#14171F]'
                      : index === 1
                        ? 'ml-6 border-white/10 bg-[#252A35] text-white sm:ml-12'
                        : 'ml-12 border-[#3346D3]/40 bg-[#1D2250] text-white sm:ml-24'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-[6px] ${
                        index === 0 ? 'bg-[#3346D3] text-white' : 'border border-white/15'
                      }`}
                    >
                      <Icon size={20} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-60">
                        {layer.number}
                      </p>
                      <p className="heading mt-1 text-xl font-semibold">{layer.label}</p>
                    </div>
                  </div>
                  <span className="rounded-[6px] border border-current/15 px-3 py-2 text-xs font-semibold opacity-70">
                    {layer.detail}
                  </span>
                </div>
              )
            })}
          </div>
          <p className="mt-5 text-right text-xs uppercase tracking-[0.18em] text-[#9299A5]">
            Interface → Logic → Data
          </p>
        </div>
      </div>
    </section>
  )
}
