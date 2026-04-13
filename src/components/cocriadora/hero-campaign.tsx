import { campaign } from '../../constants/campaign'

export function HeroCampaign() {
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#4D352E] via-[#6B2C3E] to-[#233548] p-8 text-white md:p-10 lg:p-12">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -left-12 top-10 h-40 w-40 rounded-full bg-[#D4A574] blur-3xl" />
        <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-[#C85A3F] blur-3xl" />
      </div>

      <div className="relative z-10">
        <span className="mb-5 inline-flex rounded-full border border-white/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90">
          {campaign.badge}
        </span>

        <h1 className="max-w-3xl text-3xl font-semibold leading-[1.08] md:text-5xl lg:text-6xl">
          {campaign.title}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
          {campaign.subtitle}
        </p>

        <div className="mt-8 h-px w-full bg-white/15" />

        <p className="mt-8 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
          {campaign.description}
        </p>

        <div className="mt-8 rounded-[24px] border border-white/10 bg-white/8 p-5 backdrop-blur-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#D4A574]">
            Destaque da campanha
          </p>
          <p className="mt-3 text-base leading-7 text-white/90">
            {campaign.highlight}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {campaign.details.map((item) => (
            <div
              key={item.label}
              className="rounded-[24px] border border-white/10 bg-white/6 p-4"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-6 text-white/90">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}