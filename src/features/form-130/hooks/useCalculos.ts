import {
    calcC05FromPriorRows,
    calcular,
    type Calculos
} from '@/features/form-130/calculations'
import type { Modelo130Row } from '@/lib/db'
import { useMemo } from 'react'
import { useWatch, type Control } from 'react-hook-form'
import type { Modelo130FormValues } from '../schema'

interface UseCalculosOptions {
    control: Control<Modelo130FormValues>
    priorRows: Modelo130Row[]
}

export function useCalculos({
    control,
    priorRows
}: UseCalculosOptions): Calculos {
    const values = useWatch({ control })

    return useMemo(() => {
        const trimestre = Number(values.trimestre ?? 1)
        const c05 = calcC05FromPriorRows(priorRows, trimestre)

        return calcular(
            {
                c01: Number(values.c01 ?? 0),
                c02: Number(values.c02 ?? 0),
                c06: Number(values.c06 ?? 0),
                c08: Number(values.c08 ?? 0),
                c10: Number(values.c10 ?? 0),
                c13: Number(values.c13 ?? 0),
                c15: Number(values.c15 ?? 0),
                c16: Number(values.c16 ?? 0),
                c18: Number(values.c18 ?? 0),
                ceuta_melilla: Boolean(values.ceuta_melilla),
                complementaria: Boolean(values.complementaria)
            },
            c05
        )
    }, [values, priorRows])
}
