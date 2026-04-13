export function sanitizeText(value: string) {
  return value.trim()
}

export function normalizeBoolean(value: boolean) {
  return value ? 'Sim' : 'Não'
}

export function nowIsoString() {
  return new Date().toISOString()
}