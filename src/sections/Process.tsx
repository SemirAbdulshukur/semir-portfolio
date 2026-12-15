import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { processSteps } from '../data/portfolio'

export default function Process() {
  return (
    <section id="process" className="bg-white px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Process"
            title="A clear path from idea to implementation."
            description="A structured workflow keeps decisions visible, risks manageable and the final result aligned with the original goal."
          />
        </Reveal>

        <div className="mt-16 grid border-l border-t border-[#DDE0E4] sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.04}>
              <article className="relative min-h-52 border-b border-r border-[#DDE0E4] p-7">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#3346D3]">
                  {step.number}
                </p>
                <div className="absolute bottom-7 left-7">
                  <h3 className="heading text-2xl font-semibold text-[#14171F]">{step.title}</h3>
                  <p className="mt-2 text-sm text-[#555D6B]">{step.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
