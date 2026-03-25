import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import type { DeclaranteSettings } from '@/features/settings/hooks/useSettings'
import { Controller, type Control } from 'react-hook-form'
import type { Modelo130FormValues } from '../schema'

const TRIMESTRES = [1, 2, 3, 4] as const
const CURRENT_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: 10 }, (_, i) => CURRENT_YEAR - i)

interface CabeceraFormProps {
    control: Control<Modelo130FormValues>
    declarante: DeclaranteSettings
    isEdit: boolean
}

export function CabeceraForm({
    control,
    declarante,
    isEdit
}: CabeceraFormProps) {
    return (
        <div className="bg-muted/40 rounded-lg border p-4">
            <h2 className="mb-3 text-xs font-semibold tracking-widest text-gray-500 uppercase">
                Cabecera
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {/* NIF — read-only, from settings */}
                <div className="space-y-1">
                    <Label className="text-xs">NIF</Label>
                    <Input
                        value={declarante.nif}
                        readOnly
                        className="bg-background text-sm font-mono"
                        placeholder="—"
                    />
                </div>

                {/* Apellidos y nombre — read-only */}
                <div className="col-span-1 space-y-1 md:col-span-2">
                    <Label className="text-xs">
                        Apellidos y nombre / Razón social
                    </Label>
                    <Input
                        value={declarante.apellidos_nombre}
                        readOnly
                        className="bg-background text-sm"
                        placeholder="—"
                    />
                </div>

                {/* Ejercicio */}
                <div className="space-y-1">
                    <Label className="text-xs">Ejercicio</Label>
                    <Controller
                        name="year"
                        control={control}
                        render={({ field }) => (
                            <Select
                                value={String(field.value)}
                                onValueChange={(v) => field.onChange(Number(v))}
                                disabled={isEdit}
                            >
                                <SelectTrigger className="text-sm">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {YEARS.map((y) => (
                                        <SelectItem key={y} value={String(y)}>
                                            {y}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                </div>

                {/* Período */}
                <div className="space-y-1">
                    <Label className="text-xs">Período</Label>
                    <Controller
                        name="trimestre"
                        control={control}
                        render={({ field }) => (
                            <Select
                                value={String(field.value)}
                                onValueChange={(v) => field.onChange(Number(v))}
                                disabled={isEdit}
                            >
                                <SelectTrigger className="text-sm">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {TRIMESTRES.map((t) => (
                                        <SelectItem key={t} value={String(t)}>
                                            {t}T
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                </div>

                {/* Domicilio fiscal */}
                {declarante.domicilio && (
                    <div className="col-span-2 space-y-1 md:col-span-4">
                        <Label className="text-xs">Domicilio fiscal</Label>
                        <Input
                            value={`${declarante.domicilio}${declarante.cp ? ', ' + declarante.cp : ''}${declarante.municipio ? ' ' + declarante.municipio : ''}${declarante.provincia ? ' (' + declarante.provincia + ')' : ''}`}
                            readOnly
                            className="bg-background text-sm"
                        />
                    </div>
                )}
            </div>
        </div>
    )
}
