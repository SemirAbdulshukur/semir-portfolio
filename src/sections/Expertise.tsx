import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { stackGroups } from '../data/portfolio'

export default function Expertise() {
  return (
    <section id="expertise" className="bg-[#14171F] px-5 py-24 text-white sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Technical expertise"
            title="A practical stack for complete digital experiences."
            description="Tools selected for performance, maintainability and a strong end-to-end development workflow."
            inverse
          />
        </Reveal>

        <div className="mt-16 grid border-t border-white/10 md:grid-cols-2 lg:grid-cols-4">
          {stackGroups.map((group, index) => (
            <Reveal key={group.label} delay={index * 0.05}>
              <article className="h-full border-b border-white/10 py-8 md:border-r md:px-6 md:last:border-r-0 lg:min-h-72 lg:px-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C9BFF]">
                  0{index + 1}
                </p>
                <h3 className="heading mt-5 text-2xl font-semibold">{group.label}</h3>
                <ul className="mt-7 space-y-3">
                  {group.items.map((item) => (
                    <li className="flex items-center gap-3 text-sm text-[#C8CDD6]" key={item}>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#6678ED]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
