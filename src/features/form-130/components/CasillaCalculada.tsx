import { cn } from '@/lib/utils'
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger
} from '@/components/ui/tooltip'
import { Info } from 'lucide-react'
import { formatEur } from '../calculations'

interface CasillaCalculadaProps {
    num: string
    label: string
    value: number
    highlight?: 'primary' | 'negative'
    tooltip?: string
}

export function CasillaCalculada({
    num,
    label,
    value,
    highlight,
    tooltip
}: CasillaCalculadaProps) {
    return (
        <div className="grid grid-cols-[2rem_1fr_10rem] items-center gap-2">
            <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 text-center text-xs font-bold tabular-nums">
                {num}
            </span>
            <span className="flex items-center gap-1 text-sm text-gray-700 leading-tight">
                {label}
                {tooltip && (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Info className="text-muted-foreground h-3.5 w-3.5 cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs text-xs">
                            {tooltip}
                        </TooltipContent>
                    </Tooltip>
                )}
            </span>
            <div
                className={cn(
                    'bg-muted/50 rounded border px-3 py-1.5 text-right font-mono text-sm tabular-nums',
                    highlight === 'negative' &&
                        'bg-destructive/10 text-destructive border-destructive/20',
                    highlight === 'primary' &&
                        'bg-primary/5 text-primary border-primary/20 font-semibold'
                )}
            >
                {formatEur(value)}
            </div>
        </div>
    )
}
