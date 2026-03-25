import { deleteModelo, getAllModelos, type Modelo130Row } from '@/lib/db'
import {
    calcC05FromPriorRows,
    calcular,
    getTipoDeclaracion,
    labelTipoDeclaracion,
    type TipoDeclaracion
} from '@/features/form-130/calculations'
import { useCallback, useEffect, useState } from 'react'

export interface ModeloListItem {
    id: number
    year: number
    trimestre: 1 | 2 | 3 | 4
    resultado: number
    tipo: TipoDeclaracion
    tipoLabel: string
    updated_at: string
}

function rowToListItem(
    row: Modelo130Row,
    allRowsOfYear: Modelo130Row[]
): ModeloListItem {
    const priorRows = allRowsOfYear.filter((r) => r.trimestre < row.trimestre)
    const c05 = calcC05FromPriorRows(priorRows, row.trimestre)
    const calculos = calcular(
        {
            c01: row.c01,
            c02: row.c02,
            c06: row.c06,
            c08: row.c08,
            c10: row.c10,
            c13: row.c13,
            c15: row.c15,
            c16: row.c16,
            c18: row.c18,
            ceuta_melilla: row.ceuta_melilla === 1,
            complementaria: row.complementaria === 1
        },
        c05
    )
    const tipo = getTipoDeclaracion(
        calculos.c19,
        row.trimestre,
        row.complementaria === 1
    )
    return {
        id: row.id,
        year: row.year,
        trimestre: row.trimestre as 1 | 2 | 3 | 4,
        resultado: calculos.c19,
        tipo,
        tipoLabel: labelTipoDeclaracion(tipo),
        updated_at: row.updated_at
    }
}

export function useModelos() {
    const [modelos, setModelos] = useState<ModeloListItem[]>([])
    const [loading, setLoading] = useState(true)

    const load = useCallback(async () => {
        setLoading(true)
        try {
            const rows = await getAllModelos()
            // Group by year to allow c05 calculation
            const byYear = new Map<number, Modelo130Row[]>()
            for (const r of rows) {
                const arr = byYear.get(r.year) ?? []
                arr.push(r)
                byYear.set(r.year, arr)
            }
            const items: ModeloListItem[] = rows.map((r) =>
                rowToListItem(r, byYear.get(r.year) ?? [])
            )
            setModelos(items)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        load()
    }, [load])

    const remove = useCallback(
        async (id: number) => {
            await deleteModelo(id)
            await load()
        },
        [load]
    )

    return { modelos, loading, reload: load, remove }
}
