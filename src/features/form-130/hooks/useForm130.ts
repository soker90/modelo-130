import {
    createModelo,
    getModelo,
    getPriorTrimestresDelAnio,
    type Modelo130Input,
    type Modelo130Row,
    updateModelo
} from '@/lib/db'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCallback, useEffect, useState } from 'react'
import { useForm, type UseFormReturn } from 'react-hook-form'
import {
    defaultFormValues,
    modelo130Schema,
    type Modelo130FormValues
} from '../schema'

interface UseForm130Options {
    /** Existing modelo id to edit, or undefined for a new one */
    id?: number
}

export function useForm130({ id }: UseForm130Options) {
    const [loading, setLoading] = useState(!!id)
    const [saving, setSaving] = useState(false)
    const [priorRows, setPriorRows] = useState<Modelo130Row[]>([])

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const form = useForm<Modelo130FormValues, any, Modelo130FormValues>({
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        resolver: zodResolver(modelo130Schema) as any,
        defaultValues: defaultFormValues
    })

    const { reset, watch } = form
    const year = watch('year')
    const trimestre = watch('trimestre')

    // Load existing model when editing
    useEffect(() => {
        if (!id) return
        setLoading(true)
        getModelo(id)
            .then((row) => {
                if (row) {
                    reset({
                        year: row.year,
                        trimestre: row.trimestre as 1 | 2 | 3 | 4,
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
                        complementaria: row.complementaria === 1,
                        num_justificante_anterior:
                            row.num_justificante_anterior ?? ''
                    })
                }
            })
            .finally(() => setLoading(false))
    }, [id, reset])

    // Load prior trimesters whenever year/trimestre changes
    useEffect(() => {
        if (!year || !trimestre) return
        getPriorTrimestresDelAnio(Number(year), Number(trimestre)).then(
            setPriorRows
        )
    }, [year, trimestre])

    const save = useCallback(
        async (data: Modelo130FormValues): Promise<number> => {
            setSaving(true)
            try {
                const payload: Modelo130Input = {
                    year: data.year,
                    trimestre: data.trimestre as 1 | 2 | 3 | 4,
                    c01: Number(data.c01),
                    c02: Number(data.c02),
                    c06: Number(data.c06),
                    c08: Number(data.c08),
                    c10: Number(data.c10),
                    c13: Number(data.c13),
                    c15: Number(data.c15),
                    c16: Number(data.c16),
                    c18: Number(data.c18),
                    ceuta_melilla: data.ceuta_melilla ? 1 : 0,
                    complementaria: data.complementaria ? 1 : 0,
                    num_justificante_anterior:
                        data.num_justificante_anterior || null
                }
                if (id) {
                    await updateModelo(id, payload)
                    return id
                } else {
                    return await createModelo(payload)
                }
            } finally {
                setSaving(false)
            }
        },
        [id]
    )

    return {
        form: form as unknown as UseFormReturn<Modelo130FormValues>,
        loading,
        saving,
        priorRows,
        save
    }
}
