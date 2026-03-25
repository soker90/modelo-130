import { Button } from '@/components/ui/button'
import { ModelosTable } from '@/features/modelos/components/ModelosTable'
import { useModelos } from '@/features/modelos/hooks/useModelos'
import { FilePlus, Settings } from 'lucide-react'
import { useNavigate } from 'react-router'

export function HomePage() {
    const navigate = useNavigate()
    const { modelos, loading, remove } = useModelos()

    return (
        <div className="bg-background">
            {/* Header */}
            <header className="border-b px-6 py-4">
                <div className="mx-auto flex max-w-4xl items-center justify-between">
                    <div>
                        <h1 className="text-xl font-semibold tracking-tight">
                            Modelo 130
                        </h1>
                        <p className="text-muted-foreground text-xs">
                            Pago fraccionado IRPF — Estimación Directa
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate('/settings')}
                        >
                            <Settings className="mr-1.5 h-4 w-4" />
                            Configuración
                        </Button>
                        <Button size="sm" onClick={() => navigate('/form/new')}>
                            <FilePlus className="mr-1.5 h-4 w-4" />
                            Nuevo modelo
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main */}
            <main className="mx-auto max-w-4xl px-6 py-8">
                {loading ? (
                    <div className="flex items-center justify-center py-16">
                        <span className="text-muted-foreground text-sm">
                            Cargando…
                        </span>
                    </div>
                ) : (
                    <ModelosTable modelos={modelos} onDelete={remove} />
                )}
            </main>
        </div>
    )
}

export const Component = HomePage
