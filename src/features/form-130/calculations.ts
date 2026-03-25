import type { Modelo130Row } from '@/lib/db'

// ─── Input values (what the user fills in) ───────────────────────────────────

export interface ManualInputs {
    // Apartado I
    c01: number // Ingresos íntegros fiscalmente computables (acumulados)
    c02: number // Gastos deducibles + amortizaciones + provisiones (acumulados)
    c06: number // Retenciones e ingresos a cuenta acumulados
    // Apartado II
    c08: number // Ingresos agrícolas del trimestre
    c10: number // Retenciones agrícolas del trimestre
    // Apartado III
    c13: number // Minoración por RN año anterior
    c15: number // Resultados negativos trimestres anteriores mismo año
    c16: number // Deducción vivienda habitual
    c18: number // Resultado declaraciones previas (solo complementaria)
    // Opciones
    ceuta_melilla: boolean
    complementaria: boolean
}

// ─── Derived (calculated) values ─────────────────────────────────────────────

export interface Calculos {
    c03: number // Rendimiento neto = c01 - c02
    c04: number // 20% (u 8%) de c03 si positivo, si no 0
    c05: number // Auto-calculado de trimestres anteriores
    c07: number // c04 - c05 - c06
    c09: number // 2% (o 0.8%) de c08
    c11: number // c09 - c10
    c12: number // max(c07 + c11, 0)
    c14: number // c12 - c13
    c17: number // c14 - c15 - c16
    c19: number // c17 - c18
}

export type TipoDeclaracion =
    | 'a_ingresar'
    | 'a_deducir'
    | 'negativa'
    | 'complementaria'

/**
 * Calculates c05 from prior trimesters of the same year.
 * c05 = Σ max(c07_i, 0) for prior trimesters  -  Σ c16_i for those trimesters
 *
 * But c07 is a derived value, so we need to compute it from stored manual inputs.
 * c07_i = c04_i - c05_i - c06_i  (recursive, but prior trimesters are already solved)
 *
 * We compute progressively: T1 has c05=0 by definition.
 */
export function calcC05FromPriorRows(
    priorRows: Modelo130Row[],
    currentTrimestre: number
): number {
    // Sort ascending
    const sorted = [...priorRows].sort((a, b) => a.trimestre - b.trimestre)

    let accC05 = 0 // running c05 that feeds each trimestre's c07

    for (const row of sorted) {
        if (row.trimestre >= currentTrimestre) continue

        const ceutaMelilla = row.ceuta_melilla === 1
        const c03 = row.c01 - row.c02
        const c04 = c03 > 0 ? c03 * (ceutaMelilla ? 0.08 : 0.2) : 0
        const c07 = c04 - accC05 - row.c06

        // Accumulate for next trimestre's c05
        accC05 += Math.max(c07, 0) - row.c16
    }

    return accC05
}

/**
 * Pure calculation of all derived casillas given manual inputs and c05.
 */
export function calcular(inputs: ManualInputs, c05: number): Calculos {
    const factor = inputs.ceuta_melilla ? 0.08 : 0.2
    const factorAgr = inputs.ceuta_melilla ? 0.008 : 0.02

    const c03 = inputs.c01 - inputs.c02
    const c04 = c03 > 0 ? c03 * factor : 0
    const c07 = c04 - c05 - inputs.c06
    const c09 = inputs.c08 * factorAgr
    const c11 = c09 - inputs.c10
    const c12 = Math.max(c07 + c11, 0)
    const c14 = c12 - inputs.c13

    // c15 and c16 only apply when c14 > 0
    const c15Applied = c14 > 0 ? Math.min(inputs.c15, c14) : 0
    const c14AfterC15 = c14 - c15Applied
    const c16Applied =
        c14 > 0 ? Math.min(inputs.c16, Math.max(c14AfterC15, 0), 660.14) : 0

    const c17 = c14 - c15Applied - c16Applied
    const c18Applied = inputs.complementaria ? inputs.c18 : 0
    const c19 = c17 - c18Applied

    return {
        c03,
        c04,
        c05,
        c07,
        c09,
        c11,
        c12,
        c14,
        c17,
        c19
    }
}

export function getTipoDeclaracion(
    c19: number,
    trimestre: number,
    complementaria: boolean
): TipoDeclaracion {
    if (complementaria) return 'complementaria'
    if (c19 > 0) return 'a_ingresar'
    if (c19 < 0 && trimestre < 4) return 'a_deducir'
    return 'negativa'
}

/** Human-readable label for tipo de declaración */
export function labelTipoDeclaracion(tipo: TipoDeclaracion): string {
    switch (tipo) {
        case 'a_ingresar':
            return 'A ingresar'
        case 'a_deducir':
            return 'A deducir'
        case 'negativa':
            return 'Negativa'
        case 'complementaria':
            return 'Complementaria'
    }
}

/** Label for trimestre */
export function labelTrimestre(t: number): string {
    return `${t}T`
}

/** Helper for c13 minoración table */
export function sugerirC13(rendimientoNetoAnterior: number): number {
    if (rendimientoNetoAnterior <= 9000) return 100
    if (rendimientoNetoAnterior <= 10000) return 75
    if (rendimientoNetoAnterior <= 11000) return 50
    if (rendimientoNetoAnterior <= 12000) return 25
    return 0
}

/** Format a number as currency (EUR) */
export function formatEur(n: number): string {
    return new Intl.NumberFormat('es-ES', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(n)
}
