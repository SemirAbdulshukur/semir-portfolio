import { FolderPlus } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

export default function Projects() {
  return (
    <section id="work" className="bg-[#EEF0F3] px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <SectionHeading
            eyebrow="05 / Selected work"
            title="A portfolio in progress."
            description="This is where verified, completed projects will be presented. No placeholder clients or fabricated outcomes."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-16 grid min-h-[360px] place-items-center rounded-[20px] border border-dashed border-[#C9CDD4] bg-[#F7F8F6] px-6 text-center">
            <div className="max-w-md">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-[12px] border border-[#DDE0E4] bg-white text-[#3346D3] shadow-sm">
                <FolderPlus size={24} />
              </span>
              <h3 className="heading mt-6 text-2xl font-semibold text-[#14171F]">
                Projects will appear here
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#555D6B]">
                Completed work is not listed until there is a real project, a verified link and
                accurate details about the work delivered.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
