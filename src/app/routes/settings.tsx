import { Button } from '@/components/ui/button'
import { SettingsForm } from '@/features/settings/components/SettingsForm'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router'

export function SettingsPage() {
    const navigate = useNavigate()

    return (
        <div className="bg-background">
            <header className="border-b px-6 py-4">
                <div className="mx-auto flex max-w-4xl items-center gap-3">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => navigate(-1)}
                    >
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                        <h1 className="text-xl font-semibold tracking-tight">
                            Configuración
                        </h1>
                        <p className="text-muted-foreground text-xs">
                            Datos del declarante
                        </p>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-4xl px-6 py-8">
                <SettingsForm />
            </main>
        </div>
    )
}

export const Component = SettingsPage
