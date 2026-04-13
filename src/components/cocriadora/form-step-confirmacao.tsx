import type { UseFormReturn } from 'react-hook-form'
import type { CocriadoraSchema } from '../../lib/validators'

type Props = {
  form: UseFormReturn<CocriadoraSchema>
}

export function FormStepConfirmacao({ form }: Props) {
  const {
    register,
    watch,
    formState: { errors },
  } = form

  const values = watch()

  return (
    <div className="space-y-8">
      <div className="rounded-[24px] border border-[#E9DED1] bg-[#FCF8F4] p-5">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B6F47]">
          Resumo da participação
        </p>

        <div className="grid gap-3 text-sm leading-7 text-[#5D4037]/85 md:grid-cols-2">
          <p><strong>Nome:</strong> {values.nomeCompleto || '-'}</p>
          <p><strong>WhatsApp:</strong> {values.whatsapp || '-'}</p>
          <p><strong>Instagram:</strong> {values.instagram || '-'}</p>
          <p><strong>Sugestão:</strong> {values.sugestaoNome || '-'}</p>
        </div>
      </div>

      <div className="space-y-5">
        <label className="flex items-start gap-3 rounded-[20px] border border-[#E9DED1] bg-[#FFFCF8] p-4">
          <input
            type="checkbox"
            {...register('autorizaContato')}
            className="mt-1 h-4 w-4 rounded border-[#8B6F47]"
          />
          <span className="text-sm leading-6 text-[#5D4037]/85">
            Você autoriza a Biaso a entrar em contato com você caso sua sugestão seja selecionada?
          </span>
        </label>
        {errors.autorizaContato && (
          <p className="-mt-2 text-sm text-red-600">{errors.autorizaContato.message}</p>
        )}

        <label className="flex items-start gap-3 rounded-[20px] border border-[#E9DED1] bg-[#FFFCF8] p-4">
          <input
            type="checkbox"
            {...register('declaraAutoria')}
            className="mt-1 h-4 w-4 rounded border-[#8B6F47]"
          />
          <span className="text-sm leading-6 text-[#5D4037]/85">
            Você declara que a sugestão enviada é de sua autoria e autoriza sua análise e eventual uso pela marca?
          </span>
        </label>
        {errors.declaraAutoria && (
          <p className="-mt-2 text-sm text-red-600">{errors.declaraAutoria.message}</p>
        )}
      </div>
    </div>
  )
}