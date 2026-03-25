import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { type UseFormRegister } from 'react-hook-form'
import type { Modelo130FormValues } from '../schema'
import { CasillaCalculada } from './CasillaCalculada'
import type { Calculos } from '../calculations'

interface ApartadoIProps {
    register: UseFormRegister<Modelo130FormValues>
    calculos: Calculos
    errors: Partial<Record<keyof Modelo130FormValues, { message?: string }>>
}

export function ApartadoI({ register, calculos, errors }: ApartadoIProps) {
    return (
        <section className="space-y-3">
            <h2 className="border-b pb-1 text-sm font-semibold uppercase tracking-wide text-gray-600">
                Apartado I — Actividades económicas en estimación directa
                (excluidas las agrícolas, ganaderas, forestales y pesqueras)
            </h2>
            <p className="text-muted-foreground text-xs">
                Importes acumulados desde el 1 de enero hasta el fin del
                trimestre.
            </p>

            <div className="space-y-2">
                {/* C01 */}
                <CasillaInput
                    num="01"
                    label="Ingresos íntegros fiscalmente computables"
                    id="c01"
                    {...register('c01')}
                    error={errors.c01?.message}
                />

                {/* C02 */}
                <CasillaInput
                    num="02"
                    label="Gastos fiscalmente deducibles, incluidas amortizaciones y provisiones"
                    id="c02"
                    {...register('c02')}
                    error={errors.c02?.message}
                />

                {/* C03 — calculated */}
                <CasillaCalculada
                    num="03"
                    label="Rendimiento neto (01 − 02)"
                    value={calculos.c03}
                    highlight={calculos.c03 < 0 ? 'negative' : undefined}
                />

                {/* C04 — calculated */}
                <CasillaCalculada
                    num="04"
                    label="Cuota (20% de 03 si positivo; 8% en Ceuta/Melilla)"
                    value={calculos.c04}
                />

                {/* C05 — calculated from DB */}
                <CasillaCalculada
                    num="05"
                    label="Pagos fraccionados e ingresos a cuenta de trimestres anteriores del mismo ejercicio"
                    value={calculos.c05}
                    tooltip="Calculado automáticamente a partir de los trimestres anteriores guardados en la aplicación"
                />

                {/* C06 */}
                <CasillaInput
                    num="06"
                    label="Retenciones e ingresos a cuenta (acumulados)"
                    id="c06"
                    {...register('c06')}
                    error={errors.c06?.message}
                />

                {/* C07 — calculated */}
                <CasillaCalculada
                    num="07"
                    label="Resultado (04 − 05 − 06)"
                    value={calculos.c07}
                    highlight={calculos.c07 < 0 ? 'negative' : 'primary'}
                />
            </div>
        </section>
    )
}

// ─── Local helper component ───────────────────────────────────────────────────

interface CasillaInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    num: string
    label: string
    error?: string
}

const CasillaInput = ({
    num,
    label,
    error,
    id,
    ...props
}: CasillaInputProps) => (
    <div className="grid grid-cols-[2rem_1fr_10rem] items-center gap-2">
        <span className="bg-primary/10 text-primary rounded px-1.5 py-0.5 text-center text-xs font-bold tabular-nums">
            {num}
        </span>
        <Label htmlFor={id} className="text-sm leading-tight">
            {label}
            {error && (
                <span className="text-destructive ml-2 text-xs">{error}</span>
            )}
        </Label>
        <Input
            id={id}
            type="number"
            step="0.01"
            min="0"
            className={cn(
                'text-right tabular-nums font-mono text-sm',
                error && 'border-destructive'
            )}
            {...props}
        />
    </div>
)
