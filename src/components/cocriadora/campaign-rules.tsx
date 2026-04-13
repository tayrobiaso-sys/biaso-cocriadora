import { campaign } from '../../constants/campaign'

export function CampaignRules() {
  return (
    <section className="rounded-[32px] bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6">
        <span className="inline-flex rounded-full bg-[#F8F1E9] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B6F47]">
          Como funciona
        </span>

        <h2 className="mt-4 text-2xl font-semibold leading-tight md:text-3xl">
          Entenda a proposta da campanha
        </h2>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#5D4037]/80 md:text-base">
          Sua participação vai além de uma simples sugestão. Este é um convite para
          cocriar um capítulo importante da marca, traduzindo em palavras a força,
          a sofisticação e a identidade da nova coleção.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {campaign.rules.map((rule, index) => (
          <div
            key={rule}
            className="flex gap-4 rounded-[24px] border border-[#E9DED1] bg-[#FCF8F4] p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5D4037] text-sm font-semibold text-white">
              {index + 1}
            </div>

            <p className="text-sm leading-7 text-[#5D4037]/85">{rule}</p>
          </div>
        ))}
      </div>
    </section>
  )
}