import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { type UseFormRegister } from 'react-hook-form'
import type { Modelo130FormValues } from '../schema'
import { CasillaCalculada } from './CasillaCalculada'
import type { Calculos } from '../calculations'

interface ApartadoIIProps {
    register: UseFormRegister<Modelo130FormValues>
    calculos: Calculos
    errors: Partial<Record<keyof Modelo130FormValues, { message?: string }>>
}

export function ApartadoII({ register, calculos, errors }: ApartadoIIProps) {
    return (
        <section className="space-y-3">
            <h2 className="border-b pb-1 text-sm font-semibold uppercase tracking-wide text-gray-600">
                Apartado II — Actividades agrícolas, ganaderas, forestales y
                pesqueras en estimación directa
            </h2>
            <p className="text-muted-foreground text-xs">
                Importes correspondientes únicamente al trimestre que se
                declara.
            </p>

            <div className="space-y-2">
                {/* C08 */}
                <CasillaInput
                    num="08"
                    label="Ingresos del trimestre (excluidas subvenciones de capital e indemnizaciones)"
                    id="c08"
                    {...register('c08')}
                    error={errors.c08?.message}
                />

                {/* C09 — calculated */}
                <CasillaCalculada
                    num="09"
                    label="Cuota (2% de 08; 0,8% en Ceuta/Melilla)"
                    value={calculos.c09}
                />

                {/* C10 */}
                <CasillaInput
                    num="10"
                    label="Retenciones e ingresos a cuenta del trimestre"
                    id="c10"
                    {...register('c10')}
                    error={errors.c10?.message}
                />

                {/* C11 — calculated */}
                <CasillaCalculada
                    num="11"
                    label="Resultado (09 − 10)"
                    value={calculos.c11}
                    highlight={calculos.c11 < 0 ? 'negative' : 'primary'}
                />
            </div>
        </section>
    )
}

// ─── Local helper ─────────────────────────────────────────────────────────────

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
