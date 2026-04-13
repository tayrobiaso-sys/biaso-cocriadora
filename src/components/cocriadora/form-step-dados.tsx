import type { UseFormReturn } from 'react-hook-form'
import type { CocriadoraSchema } from '../../lib/validators'
import { formatInstagram, formatWhatsApp } from '../../lib/masks'

type Props = {
  form: UseFormReturn<CocriadoraSchema>
}

export function FormStepDados({ form }: Props) {
  const {
    register,
    setValue,
    formState: { errors },
  } = form

  const baseInput =
    'w-full rounded-[20px] border border-[#D9C8B5] bg-[#FFFCF8] px-4 py-3.5 text-[#5D4037] outline-none transition placeholder:text-[#8B6F47]/50 focus:border-[#8B6F47] focus:bg-white'

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-sm font-medium">Nome completo</label>
        <input
          {...register('nomeCompleto')}
          className={baseInput}
          placeholder="Digite seu nome completo"
        />
        {errors.nomeCompleto && (
          <p className="mt-2 text-sm text-red-600">{errors.nomeCompleto.message}</p>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">WhatsApp</label>
          <input
            {...register('whatsapp')}
            inputMode="numeric"
            className={baseInput}
            placeholder="(34) 99999-9999"
            onChange={(e) => {
              setValue('whatsapp', formatWhatsApp(e.target.value), {
                shouldValidate: true,
                shouldTouch: true,
              })
            }}
          />
          {errors.whatsapp && (
            <p className="mt-2 text-sm text-red-600">{errors.whatsapp.message}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Instagram</label>
          <input
            {...register('instagram')}
            className={baseInput}
            placeholder="@seuinstagram"
            onChange={(e) => {
              setValue('instagram', formatInstagram(e.target.value), {
                shouldValidate: true,
                shouldTouch: true,
              })
            }}
          />
          {errors.instagram && (
            <p className="mt-2 text-sm text-red-600">{errors.instagram.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Endereço</label>
        <textarea
          {...register('endereco')}
          rows={4}
          className={baseInput}
          placeholder="Digite seu endereço completo"
        />
        {errors.endereco && (
          <p className="mt-2 text-sm text-red-600">{errors.endereco.message}</p>
        )}
      </div>
    </div>
  )
}