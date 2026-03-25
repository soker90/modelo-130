import { z } from 'zod'

const euroField = () =>
    z.preprocess(
        (v) => {
            if (typeof v === 'string') {
                return parseFloat(v.replace(',', '.'))
            }
            return v
        },
        z
            .number({ error: 'Introduce un número válido' })
            .min(0, 'Debe ser mayor o igual a 0')
    )

export const modelo130Schema = z.object({
    // Cabecera
    year: z.preprocess((v) => Number(v), z.number().int().min(2000).max(2099)),
    trimestre: z.preprocess(
        (v) => Number(v),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
    ),

    // Apartado I
    c01: euroField(),
    c02: euroField(),
    c06: euroField(),

    // Apartado II
    c08: euroField(),
    c10: euroField(),

    // Apartado III
    c13: euroField(),
    c15: euroField(),
    c16: euroField(),
    c18: euroField(),

    // Opciones
    ceuta_melilla: z.boolean().default(false),
    complementaria: z.boolean().default(false),
    num_justificante_anterior: z
        .string()
        .regex(/^\d{13}$/, 'Debe tener exactamente 13 dígitos')
        .or(z.literal(''))
        .optional()
        .nullable()
})

export type Modelo130FormValues = z.infer<typeof modelo130Schema>

export const defaultFormValues: Modelo130FormValues = {
    year: new Date().getFullYear(),
    trimestre: 1,
    c01: 0,
    c02: 0,
    c06: 0,
    c08: 0,
    c10: 0,
    c13: 0,
    c15: 0,
    c16: 0,
    c18: 0,
    ceuta_melilla: false,
    complementaria: false,
    num_justificante_anterior: ''
}
