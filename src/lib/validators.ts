import { z } from 'zod'

export const cocriadoraSchema = z.object({
  nomeCompleto: z
    .string()
    .min(3, 'Informe seu nome completo.'),

  whatsapp: z
    .string()
    .min(14, 'Informe um WhatsApp válido.'),

  instagram: z
    .string()
    .min(2, 'Informe seu Instagram.')
    .refine((value) => value.startsWith('@'), {
      message: 'O Instagram deve começar com @',
    }),

  endereco: z
    .string()
    .min(8, 'Informe seu endereço completo.'),

  sugestaoNome: z
    .string()
    .min(3, 'Informe sua sugestão de nome.'),

  significadoNome: z
    .string()
    .min(10, 'Explique o significado do nome.'),

  porqueRepresenta: z
    .string()
    .min(10, 'Explique por que esse nome representa a coleção.'),

  autorizaContato: z
    .boolean()
    .refine((value) => value === true, {
      message: 'Você precisa autorizar o contato.',
    }),

  declaraAutoria: z
    .boolean()
    .refine((value) => value === true, {
      message: 'Você precisa declarar a autoria.',
    }),

  utm_source: z.string().optional(),
  utm_medium: z.string().optional(),
  utm_campaign: z.string().optional(),
})

export type CocriadoraSchema = z.infer<typeof cocriadoraSchema>