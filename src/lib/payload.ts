import type { CocriadoraSchema } from './validators'
import { normalizeBoolean, nowIsoString, sanitizeText } from './utils'

export function buildCocriadoraPayload(data: CocriadoraSchema) {
  return {
    timestamp: nowIsoString(),
    nomeCompleto: sanitizeText(data.nomeCompleto),
    whatsapp: sanitizeText(data.whatsapp),
    instagram: sanitizeText(data.instagram),
    endereco: sanitizeText(data.endereco),
    sugestaoNome: sanitizeText(data.sugestaoNome),
    significadoNome: sanitizeText(data.significadoNome),
    porqueRepresenta: sanitizeText(data.porqueRepresenta),
    autorizaContato: normalizeBoolean(data.autorizaContato),
    declaraAutoria: normalizeBoolean(data.declaraAutoria),
    utm_source: data.utm_source || '',
    utm_medium: data.utm_medium || '',
    utm_campaign: data.utm_campaign || '',
    status: 'Nova participação',
    origemPagina: 'cocriadora-biaso',
  }
}