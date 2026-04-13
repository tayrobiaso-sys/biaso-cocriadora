import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5EFE7] px-6 text-[#5D4037]">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-semibold">Página não encontrada</h1>
        <p className="mb-6 text-lg">O conteúdo que você tentou acessar não existe.</p>
        <Link
          to="/cocriadora-biaso"
          className="rounded-full bg-[#D4A574] px-6 py-3 font-medium text-white"
        >
          Voltar para a campanha
        </Link>
      </div>
    </main>
  )
}