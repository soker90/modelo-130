import { Alert, AlertDescription } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { AlertTriangle } from 'lucide-react'
import { type Control, type UseFormRegister, useWatch } from 'react-hook-form'
import type { Modelo130FormValues } from '../schema'
import { CasillaCalculada } from './CasillaCalculada'
import type { Calculos } from '../calculations'
import { formatEur } from '../calculations'

interface ApartadoIIIProps {
    register: UseFormRegister<Modelo130FormValues>
    control: Control<Modelo130FormValues>
    calculos: Calculos
    errors: Partial<Record<keyof Modelo130FormValues, { message?: string }>>
}

export function ApartadoIII({
    register,
    control,
    calculos,
    errors
}: ApartadoIIIProps) {
    const c14 = calculos.c14
    const c08 = Number(useWatch({ control, name: 'c08' }) ?? 0)
    const c03 = calculos.c03

    // Warnings for c16
    const warnings16: string[] = []
    if (c08 > 0) {
        warnings16.push(
            'Tiene ingresos agrícolas/ganaderos declarados. La deducción por vivienda habitual es incompatible con actividades agrícolas en estimación directa.'
        )
    }
    if (c03 > 33007.2) {
        warnings16.push(
            `El rendimiento neto acumulado (${formatEur(c03)} €) supera 33.007,20 €. Esta deducción queda excluida.`
        )
    }

    return (
        <section className="space-y-3">
            <h2 className="border-b pb-1 text-sm font-semibold uppercase tracking-wide text-gray-600">
                Apartado III — Total liquidación
            </h2>

            <div className="space-y-2">
                {/* C12 */}
                <CasillaCalculada
                    num="12"
                    label="Suma de resultados (07 + 11), mínimo 0"
                    value={calculos.c12}
                />

                {/* C13 */}
                <div className="grid grid-cols-[2rem_1fr_10rem] items-center gap-2">
                    <span className="bg-primary/10 text-primary rounded px-1.5 py-0.5 text-center text-xs font-bold tabular-nums">
                        13
                    </span>
                    <div>
                        <Label htmlFor="c13" className="text-sm leading-tight">
                            Minoración por tributación conjunta o por
                            rendimiento neto del año anterior
                        </Label>
                        <p className="text-muted-foreground mt-0.5 text-xs">
                            RN anterior ≤ 9.000 € → 100 € · hasta 10.000 € → 75
                            € · hasta 11.000 € → 50 € · hasta 12.000 € → 25 €
                        </p>
                        {errors.c13 && (
                            <p className="text-destructive text-xs">
                                {errors.c13.message}
                            </p>
                        )}
                    </div>
                    <Input
                        id="c13"
                        type="number"
                        step="0.01"
                        min="0"
                        className="text-right tabular-nums font-mono text-sm"
                        {...register('c13')}
                    />
                </div>

                {/* C14 */}
                <CasillaCalculada
                    num="14"
                    label="Resultado (12 − 13)"
                    value={c14}
                    highlight={c14 < 0 ? 'negative' : undefined}
                />

                {/* C15 — only editable if c14 > 0 */}
                <div className="grid grid-cols-[2rem_1fr_10rem] items-center gap-2">
                    <span
                        className={cn(
                            'rounded px-1.5 py-0.5 text-center text-xs font-bold tabular-nums',
                            c14 > 0
                                ? 'bg-primary/10 text-primary'
                                : 'bg-muted text-muted-foreground'
                        )}
                    >
                        15
                    </span>
                    <Label
                        htmlFor="c15"
                        className={cn(
                            'text-sm leading-tight',
                            c14 <= 0 && 'text-muted-foreground'
                        )}
                    >
                        Resultados negativos de trimestres anteriores del mismo
                        ejercicio
                    </Label>
                    <Input
                        id="c15"
                        type="number"
                        step="0.01"
                        min="0"
                        disabled={c14 <= 0}
                        className="text-right tabular-nums font-mono text-sm"
                        {...register('c15')}
                    />
                </div>

                {/* C16 — only editable if c14 > 0 */}
                <div className="space-y-1">
                    <div className="grid grid-cols-[2rem_1fr_10rem] items-center gap-2">
                        <span
                            className={cn(
                                'rounded px-1.5 py-0.5 text-center text-xs font-bold tabular-nums',
                                c14 > 0
                                    ? 'bg-primary/10 text-primary'
                                    : 'bg-muted text-muted-foreground'
                            )}
                        >
                            16
                        </span>
                        <div>
                            <Label
                                htmlFor="c16"
                                className={cn(
                                    'text-sm leading-tight',
                                    c14 <= 0 && 'text-muted-foreground'
                                )}
                            >
                                Deducción por inversión en vivienda habitual
                            </Label>
                            <p className="text-muted-foreground mt-0.5 text-xs">
                                Solo para vivienda adquirida antes del
                                01/01/2013. Límite: 660,14 €/trimestre.
                            </p>
                        </div>
                        <Input
                            id="c16"
                            type="number"
                            step="0.01"
                            min="0"
                            max="660.14"
                            disabled={c14 <= 0}
                            className="text-right tabular-nums font-mono text-sm"
                            {...register('c16')}
                        />
                    </div>
                    {c14 > 0 && warnings16.length > 0 && (
                        <div className="col-span-3 ml-10 space-y-1">
                            {warnings16.map((w, i) => (
                                <Alert
                                    key={i}
                                    variant="destructive"
                                    className="py-2"
                                >
                                    <AlertTriangle className="h-4 w-4" />
                                    <AlertDescription className="text-xs">
                                        {w}
                                    </AlertDescription>
                                </Alert>
                            ))}
                        </div>
                    )}
                </div>

                {/* C17 */}
                <CasillaCalculada
                    num="17"
                    label="Resultado (14 − 15 − 16)"
                    value={calculos.c17}
                    highlight={calculos.c17 < 0 ? 'negative' : undefined}
                />
            </div>
        </section>
    )
}
