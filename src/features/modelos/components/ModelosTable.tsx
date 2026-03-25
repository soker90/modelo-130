import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from '@/components/ui/dialog'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table'
import { formatEur } from '@/features/form-130/calculations'
import { cn } from '@/lib/utils'
import { Edit2, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import type { ModeloListItem } from '../hooks/useModelos'
import type { TipoDeclaracion } from '@/features/form-130/calculations'

function tipoBadgeVariant(
    tipo: TipoDeclaracion
): 'default' | 'secondary' | 'outline' | 'destructive' {
    switch (tipo) {
        case 'a_ingresar':
            return 'default'
        case 'a_deducir':
            return 'secondary'
        case 'complementaria':
            return 'secondary'
        case 'negativa':
            return 'outline'
    }
}

interface ModelosTableProps {
    modelos: ModeloListItem[]
    onDelete: (id: number) => Promise<void>
}

export function ModelosTable({ modelos, onDelete }: ModelosTableProps) {
    const navigate = useNavigate()
    const [confirmId, setConfirmId] = useState<number | null>(null)
    const [deleting, setDeleting] = useState(false)

    const handleDelete = async () => {
        if (confirmId == null) return
        setDeleting(true)
        try {
            await onDelete(confirmId)
        } finally {
            setDeleting(false)
            setConfirmId(null)
        }
    }

    if (modelos.length === 0) {
        return (
            <div className="rounded-lg border border-dashed py-16 text-center">
                <p className="text-muted-foreground text-sm">
                    No hay modelos guardados. Crea el primero pulsando «Nuevo
                    modelo».
                </p>
            </div>
        )
    }

    return (
        <>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-20">Ejercicio</TableHead>
                            <TableHead className="w-20">Período</TableHead>
                            <TableHead className="text-right">
                                Resultado (c19)
                            </TableHead>
                            <TableHead>Estado</TableHead>
                            <TableHead className="text-muted-foreground w-36 text-right text-xs">
                                Última modificación
                            </TableHead>
                            <TableHead className="w-24" />
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {modelos.map((m) => (
                            <TableRow key={m.id}>
                                <TableCell className="font-mono font-medium">
                                    {m.year}
                                </TableCell>
                                <TableCell className="font-mono">
                                    {m.trimestre}T
                                </TableCell>
                                <TableCell
                                    className={cn(
                                        'text-right font-mono tabular-nums',
                                        m.resultado > 0 &&
                                            'font-semibold text-primary',
                                        m.resultado < 0 && 'text-destructive'
                                    )}
                                >
                                    {formatEur(m.resultado)} €
                                </TableCell>
                                <TableCell>
                                    <Badge variant={tipoBadgeVariant(m.tipo)}>
                                        {m.tipoLabel}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-muted-foreground text-right text-xs">
                                    {new Date(m.updated_at).toLocaleDateString(
                                        'es-ES'
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-1">
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            onClick={() =>
                                                navigate(`/form/${m.id}`)
                                            }
                                            title="Editar"
                                        >
                                            <Edit2 className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className="text-destructive hover:text-destructive"
                                            onClick={() => setConfirmId(m.id)}
                                            title="Eliminar"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* Confirm delete dialog */}
            <Dialog
                open={confirmId != null}
                onOpenChange={(open) => !open && setConfirmId(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>¿Eliminar modelo?</DialogTitle>
                        <DialogDescription>
                            Esta acción no se puede deshacer. El modelo 130 será
                            eliminado permanentemente.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setConfirmId(null)}
                        >
                            Cancelar
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleDelete}
                            disabled={deleting}
                        >
                            {deleting ? 'Eliminando…' : 'Eliminar'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}
