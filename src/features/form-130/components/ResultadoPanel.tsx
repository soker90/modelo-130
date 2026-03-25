import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { useWatch, type Control } from 'react-hook-form'
import type { Modelo130FormValues } from '../schema'
import type { Calculos } from '../calculations'
import {
    formatEur,
    getTipoDeclaracion,
    labelTipoDeclaracion
} from '../calculations'

interface ResultadoPanelProps {
    control: Control<Modelo130FormValues>
    calculos: Calculos
}

export function ResultadoPanel({ control, calculos }: ResultadoPanelProps) {
    const trimestre = Number(useWatch({ control, name: 'trimestre' }) ?? 1)
    const complementaria = useWatch({ control, name: 'complementaria' })

    const tipo = getTipoDeclaracion(calculos.c19, trimestre, complementaria)
    const label = labelTipoDeclaracion(tipo)

    const badgeVariant =
        tipo === 'a_ingresar'
            ? 'default'
            : tipo === 'complementaria'
              ? 'secondary'
              : 'outline'

    return (
        <div
            className={cn(
                'rounded-lg border-2 p-4',
                tipo === 'a_ingresar' && 'border-primary bg-primary/5',
                tipo === 'a_deducir' && 'border-blue-400 bg-blue-50',
                tipo === 'negativa' && 'border-muted bg-muted/30',
                tipo === 'complementaria' && 'border-amber-400 bg-amber-50'
            )}
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider">
                        Resultado casilla 19
                    </p>
                    <p
                        className={cn(
                            'mt-1 text-3xl font-bold tabular-nums',
                            tipo === 'a_ingresar' && 'text-primary',
                            tipo === 'a_deducir' && 'text-blue-600',
                            tipo === 'negativa' && 'text-muted-foreground',
                            tipo === 'complementaria' && 'text-amber-700'
                        )}
                    >
                        {formatEur(calculos.c19)} €
                    </p>
                </div>
                <Badge variant={badgeVariant} className="text-sm px-3 py-1">
                    {label}
                </Badge>
            </div>

            {tipo === 'a_deducir' && (
                <p className="text-muted-foreground mt-2 text-xs">
                    Este importe se deducirá en el siguiente trimestre del mismo
                    ejercicio.
                </p>
            )}
            {tipo === 'negativa' && (
                <p className="text-muted-foreground mt-2 text-xs">
                    La declaración es negativa: no hay ingreso ni deducción.
                </p>
            )}
        </div>
    )
}
