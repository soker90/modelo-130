import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Info } from 'lucide-react'
import {
    type Control,
    Controller,
    type UseFormRegister,
    useWatch
} from 'react-hook-form'
import type { Calculos } from '../calculations'
import type { Modelo130FormValues } from '../schema'
import { CasillaCalculada } from './CasillaCalculada'

interface ComplementariaPanelProps {
    register: UseFormRegister<Modelo130FormValues>
    control: Control<Modelo130FormValues>
    calculos: Calculos
    errors: Partial<Record<keyof Modelo130FormValues, { message?: string }>>
}

export function ComplementariaPanel({
    register,
    control,
    calculos,
    errors
}: ComplementariaPanelProps) {
    const complementaria = useWatch({ control, name: 'complementaria' })

    return (
        <section className="space-y-3">
            <Separator />

            {/* Complementaria toggle */}
            <div className="flex items-start gap-3 rounded-md border p-3">
                <Controller
                    name="complementaria"
                    control={control}
                    render={({ field }) => (
                        <input
                            type="checkbox"
                            id="complementaria"
                            checked={field.value}
                            onChange={field.onChange}
                            className="mt-0.5 h-4 w-4 cursor-pointer"
                        />
                    )}
                />
                <div>
                    <Label
                        htmlFor="complementaria"
                        className="cursor-pointer text-sm font-medium"
                    >
                        Declaración complementaria
                    </Label>
                    <p className="text-muted-foreground text-xs">
                        Marcar si esta autoliquidación completa o amplía otra
                        presentada anteriormente para el mismo ejercicio y
                        período.
                    </p>
                </div>
            </div>

            {/* C18 + num_justificante — solo si complementaria */}
            {complementaria && (
                <div className="rounded-md border bg-amber-50 p-3 space-y-3">
                    <div className="flex items-center gap-1 text-xs text-amber-700">
                        <Info className="h-3.5 w-3.5" />
                        Solo disponible en declaraciones complementarias
                    </div>

                    <div className="grid grid-cols-[2rem_1fr_10rem] items-center gap-2">
                        <span className="bg-primary/10 text-primary rounded px-1.5 py-0.5 text-center text-xs font-bold tabular-nums">
                            18
                        </span>
                        <Label htmlFor="c18" className="text-sm leading-tight">
                            Resultado de autoliquidaciones anteriores por el
                            mismo ejercicio y período
                        </Label>
                        <Input
                            id="c18"
                            type="number"
                            step="0.01"
                            min="0"
                            className="text-right tabular-nums font-mono text-sm"
                            {...register('c18')}
                        />
                    </div>

                    <div className="space-y-1">
                        <Label
                            htmlFor="num_justificante_anterior"
                            className="text-sm"
                        >
                            Número de justificante de la autoliquidación
                            anterior
                        </Label>
                        <Input
                            id="num_justificante_anterior"
                            placeholder="0000000000000 (13 dígitos)"
                            maxLength={13}
                            className="font-mono"
                            {...register('num_justificante_anterior')}
                        />
                        {errors.num_justificante_anterior && (
                            <p className="text-destructive text-xs">
                                {errors.num_justificante_anterior.message}
                            </p>
                        )}
                    </div>
                </div>
            )}

            {/* C19 — resultado final */}
            <CasillaCalculada
                num="19"
                label="Resultado final (17 − 18)"
                value={calculos.c19}
                highlight={
                    calculos.c19 > 0
                        ? 'primary'
                        : calculos.c19 < 0
                          ? 'negative'
                          : undefined
                }
            />
        </section>
    )
}
