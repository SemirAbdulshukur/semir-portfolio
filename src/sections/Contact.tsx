import { ArrowUpRight, Mail } from 'lucide-react'
import Reveal from '../components/Reveal'

export default function Contact() {
  return (
    <section id="contact" className="bg-[#3346D3] px-5 py-24 text-white sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DDE1FF]">
                06 / Contact
              </p>
              <h2 className="heading mt-7 max-w-4xl text-[clamp(3rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.045em]">
                Have a project in mind?
              </h2>
            </div>
            <div className="lg:pb-2">
              <p className="max-w-md text-base leading-7 text-[#E7EAFF]">
                Share the problem, the goals and what a successful result looks like.
              </p>
              <a
                href="mailto:semirabdulshukur77@gmail.com"
                className="mt-7 inline-flex items-center gap-3 rounded-[6px] bg-white px-6 py-4 text-sm font-semibold text-[#14171F] transition-transform hover:-translate-y-0.5"
              >
                <Mail size={17} />
                Start a conversation
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
