import type { CocriadoraFormData } from '../types/cocriadora'

const WEBHOOK_URL = import.meta.env.VITE_COCREADORA_WEBHOOK_URL

type SubmitResponse = {
  success?: boolean
  message?: string
}

export async function submitCocriadoraForm(
  data: CocriadoraFormData,
): Promise<SubmitResponse> {
  if (!WEBHOOK_URL) {
    throw new Error('Webhook não configurado.')
  }

  const response = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  let result: SubmitResponse | null = null

  try {
    result = await response.json()
  } catch {
    result = null
  }

  if (!response.ok) {
    throw new Error(
      result?.message || 'Não foi possível enviar sua participação.',
    )
  }

  return result || { success: true }
}