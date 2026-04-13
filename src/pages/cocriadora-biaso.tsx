import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HeroCampaign } from '../components/cocriadora/hero-campaign'
import { CampaignRules } from '../components/cocriadora/campaign-rules'
import { ProgressSteps } from '../components/cocriadora/progress-steps'
import { FormStepDados } from '../components/cocriadora/form-step-dados'
import { FormStepSugestao } from '../components/cocriadora/form-step-sugestao'
import { FormStepConfirmacao } from '../components/cocriadora/form-step-confirmacao'
import { useCocriadoraForm } from '../hooks/use-cocriadora-form'
import { submitCocriadoraForm } from '../services/cocriadora-api'
import type { CocriadoraSchema } from '../lib/validators'
import { buildCocriadoraPayload } from '../lib/payload'

export default function CocriadoraBiasoPage() {
  const navigate = useNavigate()
  const { form, step, isFirstStep, isLastStep, nextStep, prevStep } = useCocriadoraForm()
  const [submitError, setSubmitError] = useState('')

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = form

  async function onSubmit(data: CocriadoraSchema) {
    try {
      setSubmitError('')
      const payload = buildCocriadoraPayload(data)
      await submitCocriadoraForm(payload)
      navigate('/obrigado-cocriadora')
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Ocorreu um erro ao enviar sua participação.',
      )
    }
  }

  return (
    <main className="min-h-screen bg-[#F5EFE7] px-4 py-6 text-[#5D4037] md:px-6 md:py-10">
      <div className="mx-auto max-w-6xl space-y-6 md:space-y-8">
        <HeroCampaign />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <CampaignRules />

          <section className="rounded-[32px] bg-white p-5 shadow-sm md:p-8">
            <div className="mb-6">
              <span className="inline-flex rounded-full bg-[#F8F1E9] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B6F47]">
                Envie sua participação
              </span>

              <h2 className="mt-4 text-2xl font-semibold leading-tight md:text-3xl">
                Preencha o formulário
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#5D4037]/80 md:text-base">
                Compartilhe sua sugestão de nome e o significado por trás dela.
              </p>
            </div>

            <ProgressSteps currentStep={step} />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {step === 0 && <FormStepDados form={form} />}
              {step === 1 && <FormStepSugestao form={form} />}
              {step === 2 && <FormStepConfirmacao form={form} />}

              {submitError && (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {submitError}
                </div>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                {!isFirstStep ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="rounded-full border border-[#5D4037]/20 px-6 py-3 font-medium transition hover:bg-[#F5EFE7]"
                  >
                    Voltar
                  </button>
                ) : (
                  <div />
                )}

                {!isLastStep ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="rounded-full bg-[#D4A574] px-6 py-3 font-medium text-white transition hover:opacity-90"
                  >
                    Continuar
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-full bg-[#5D4037] px-6 py-3 font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? 'Enviando...' : 'Enviar participação'}
                  </button>
                )}
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  )
}