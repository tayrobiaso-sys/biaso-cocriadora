import { Link } from 'react-router-dom'

export default function ObrigadoCocriadoraPage() {
  return (
    <main className="min-h-screen bg-[#F5EFE7] px-6 py-16 text-[#5D4037]">
      <div className="mx-auto max-w-3xl rounded-[32px] bg-white p-8 shadow-sm md:p-12">
        <span className="mb-4 inline-block rounded-full bg-[#D4A574]/10 px-4 py-2 text-sm font-medium text-[#C85A3F]">
          Participação recebida
        </span>

        <h1 className="mb-4 text-3xl font-semibold leading-tight md:text-5xl">
          Obrigada por fazer parte desse novo capítulo da Biaso.
        </h1>

        <p className="mb-6 text-base leading-8 md:text-lg">
          Sua sugestão foi enviada com sucesso e será analisada pela nossa equipe com todo o cuidado.
        </p>

        <p className="mb-8 text-base leading-8 text-[#5D4037]/80">
          Caso sua sugestão seja selecionada, entraremos em contato com você pelos dados informados no formulário.
        </p>

        <div className="mb-10 rounded-[24px] bg-[#F8F1E9] p-6">
          <p className="text-sm leading-7">
            Continue acompanhando a Biaso para viver de perto os próximos momentos da campanha
            <strong> Cocriadora e Embaixadora da Nova Coleção Biaso</strong>.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/cocriadora-biaso"
            className="rounded-full bg-[#5D4037] px-6 py-3 font-medium text-white transition hover:opacity-90"
          >
            Enviar nova sugestão
          </Link>

          <a
            href="https://instagram.com/biaso.brand"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#5D4037]/20 px-6 py-3 font-medium transition hover:bg-[#F5EFE7]"
          >
            Acompanhar no Instagram
          </a>
        </div>
      </div>
    </main>
  )
}