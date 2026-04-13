import { useMemo, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { cocriadoraSchema, type CocriadoraSchema } from '../lib/validators'
import { getUtmParams } from '../lib/utm'

const stepFields = [
  ['nomeCompleto', 'whatsapp', 'instagram', 'endereco'],
  ['sugestaoNome', 'significadoNome', 'porqueRepresenta'],
  ['autorizaContato', 'declaraAutoria'],
] as const

export function useCocriadoraForm() {
  const [step, setStep] = useState(0)

  const utms = useMemo(() => getUtmParams(), [])

  const form = useForm<CocriadoraSchema>({
    resolver: zodResolver(cocriadoraSchema),
    mode: 'onTouched',
    defaultValues: {
      nomeCompleto: '',
      whatsapp: '',
      instagram: '',
      endereco: '',
      sugestaoNome: '',
      significadoNome: '',
      porqueRepresenta: '',
      autorizaContato: false,
      declaraAutoria: false,
      ...utms,
    },
  })

  async function nextStep() {
    const fields = stepFields[step]
    const isValid = await form.trigger(fields)

    if (!isValid) return

    setStep((current) => Math.min(current + 1, 2))
  }

  function prevStep() {
    setStep((current) => Math.max(current - 1, 0))
  }

  return {
    form,
    step,
    isFirstStep: step === 0,
    isLastStep: step === 2,
    nextStep,
    prevStep,
    setStep,
  }
}