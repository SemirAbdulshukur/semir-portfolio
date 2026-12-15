import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/portfolio'

export default function Services() {
  return (
    <section id="services" className="bg-[#F7F8F6] px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <SectionHeading
            eyebrow="03 / Services"
            title="From interface to infrastructure."
            description="Development support across the web application lifecycle."
          />
        </Reveal>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06}>
              <a
                href={`mailto:semirabdulshukur77@gmail.com?subject=${encodeURIComponent(
                  `Service inquiry: ${service.title}`,
                )}`}
                aria-label={`Email about ${service.title}`}
                className="group flex min-h-[320px] flex-col justify-between rounded-[20px] border border-[#DDE0E4] bg-white p-7 text-[#14171F] transition-colors hover:border-[#B9C0FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3346D3]"
              >
                <div className="flex items-start justify-between">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#3346D3]">
                    {service.number}
                  </p>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-[#DDE0E4] text-[#555D6B] transition-colors group-hover:border-[#3346D3] group-hover:bg-[#3346D3] group-hover:text-white">
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <h3 className="heading max-w-xs text-3xl leading-tight font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-5 text-sm leading-7 text-[#555D6B]">{service.description}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
