import { getAllSettings, setSetting } from '@/lib/db'
import { useCallback, useEffect, useState } from 'react'

export interface DeclaranteSettings {
    nif: string
    apellidos_nombre: string
    domicilio: string
    municipio: string
    provincia: string
    cp: string
    telefono: string
}

const DEFAULT: DeclaranteSettings = {
    nif: '',
    apellidos_nombre: '',
    domicilio: '',
    municipio: '',
    provincia: '',
    cp: '',
    telefono: ''
}

const KEYS = Object.keys(DEFAULT) as (keyof DeclaranteSettings)[]

export function useSettings() {
    const [settings, setSettings] = useState<DeclaranteSettings>(DEFAULT)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        getAllSettings()
            .then((all) => {
                const partial: Partial<DeclaranteSettings> = {}
                for (const k of KEYS) {
                    if (all[k] !== undefined) {
                        partial[k] = all[k]
                    }
                }
                setSettings({ ...DEFAULT, ...partial })
            })
            .finally(() => setLoading(false))
    }, [])

    const save = useCallback(async (data: DeclaranteSettings) => {
        setSaving(true)
        try {
            await Promise.all(KEYS.map((k) => setSetting(k, data[k])))
            setSettings(data)
        } finally {
            setSaving(false)
        }
    }, [])

    return { settings, loading, saving, save }
}
