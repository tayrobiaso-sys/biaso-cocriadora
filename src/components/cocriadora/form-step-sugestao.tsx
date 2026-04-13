import type { UseFormReturn } from 'react-hook-form'
import type { CocriadoraSchema } from '../../lib/validators'

type Props = {
  form: UseFormReturn<CocriadoraSchema>
}

export function FormStepSugestao({ form }: Props) {
  const {
    register,
    formState: { errors },
  } = form

  const baseInput =
    'w-full rounded-[20px] border border-[#D9C8B5] bg-[#FFFCF8] px-4 py-3.5 text-[#5D4037] outline-none transition placeholder:text-[#8B6F47]/50 focus:border-[#8B6F47] focus:bg-white'

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-sm font-medium">Sugestão de nome para a coleção</label>
        <input
          {...register('sugestaoNome')}
          className={baseInput}
          placeholder="Ex.: Essenza"
        />
        {errors.sugestaoNome && (
          <p className="mt-2 text-sm text-red-600">{errors.sugestaoNome.message}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">O que esse nome significa?</label>
        <textarea
          {...register('significadoNome')}
          rows={5}
          className={baseInput}
          placeholder="Explique o significado do nome sugerido"
        />
        {errors.significadoNome && (
          <p className="mt-2 text-sm text-red-600">{errors.significadoNome.message}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Por que esse nome representa a nova coleção Biaso?
        </label>
        <textarea
          {...register('porqueRepresenta')}
          rows={5}
          className={baseInput}
          placeholder="Conte por que esse nome traduz a essência da coleção"
        />
        {errors.porqueRepresenta && (
          <p className="mt-2 text-sm text-red-600">{errors.porqueRepresenta.message}</p>
        )}
      </div>
    </div>
  )
}