type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  inverse?: boolean
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.22em] ${
          inverse ? 'text-[#8C9BFF]' : 'text-[#3346D3]'
        }`}
      >
        {eyebrow}
      </p>
      <div>
        <h2
          className={`heading text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98] ${
            inverse ? 'text-white' : 'text-[#14171F]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-5 max-w-2xl text-base leading-7 ${
              inverse ? 'text-[#BEC3CC]' : 'text-[#555D6B]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
