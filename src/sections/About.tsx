import { MapPin } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

export default function About() {
  return (
    <section id="about" className="bg-[#F7F8F6] px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <SectionHeading
            eyebrow="01 / About"
            title="Building across the stack, from the first interaction to the data behind it."
          />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal>
            <div className="border-l border-[#DDE0E4] pl-5">
              <p className="text-sm font-semibold text-[#14171F]">Based in</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#555D6B]">
                <MapPin size={16} className="text-[#3346D3]" />
                Addis Ababa, Ethiopia
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid gap-8 md:grid-cols-2">
              <p className="text-lg leading-8 text-[#303640]">
                I’m Semir Abdulshukur, a full-stack web developer focused on creating clear,
                dependable digital experiences.
              </p>
              <p className="text-base leading-7 text-[#555D6B]">
                I work across interfaces, application logic and databases, with attention to
                responsive behavior, maintainable code and the details that make a product feel
                intentional.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
