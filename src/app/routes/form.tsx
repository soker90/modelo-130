import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ApartadoI } from '@/features/form-130/components/ApartadoI'
import { ApartadoII } from '@/features/form-130/components/ApartadoII'
import { ApartadoIII } from '@/features/form-130/components/ApartadoIII'
import { CabeceraForm } from '@/features/form-130/components/CabeceraForm'
import { ComplementariaPanel } from '@/features/form-130/components/ComplementariaPanel'
import { ResultadoPanel } from '@/features/form-130/components/ResultadoPanel'
import { useCalculos } from '@/features/form-130/hooks/useCalculos'
import { useForm130 } from '@/features/form-130/hooks/useForm130'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { ArrowLeft, Printer, Save } from 'lucide-react'
import { useNavigate, useParams } from 'react-router'

export function FormPage() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    const isNew = id === 'new'
    const numericId = isNew ? undefined : Number(id)

    const { settings } = useSettings()
    const { form, loading, saving, priorRows, save } = useForm130({
        id: numericId
    })

    const {
        register,
        control,
        handleSubmit,
        formState: { errors }
    } = form

    const calculos = useCalculos({ control, priorRows })

    const onSubmit = handleSubmit(async (data) => {
        await save(data)
        navigate('/')
    })

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <span className="text-muted-foreground text-sm">
                    Cargando modelo…
                </span>
            </div>
        )
    }

    return (
        <div className="bg-background">
            {/* Header */}
            <header className="border-b px-6 py-4 print:hidden">
                <div className="mx-auto flex max-w-4xl items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => navigate('/')}
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <div>
                            <h1 className="text-xl font-semibold tracking-tight">
                                {isNew
                                    ? 'Nuevo Modelo 130'
                                    : 'Editar Modelo 130'}
                            </h1>
                            <p className="text-muted-foreground text-xs">
                                Pago fraccionado IRPF — Estimación Directa
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.print()}
                        >
                            <Printer className="mr-1.5 h-4 w-4" />
                            Imprimir / PDF
                        </Button>
                        <Button size="sm" onClick={onSubmit} disabled={saving}>
                            <Save className="mr-1.5 h-4 w-4" />
                            {saving ? 'Guardando…' : 'Guardar'}
                        </Button>
                    </div>
                </div>
            </header>

            {/* Form */}
            <main className="mx-auto max-w-4xl space-y-6 px-6 py-8">
                {/* Cabecera */}
                <CabeceraForm
                    control={control}
                    declarante={settings}
                    isEdit={!isNew}
                />

                <Separator />

                {/* Apartado I */}
                <ApartadoI
                    register={register}
                    calculos={calculos}
                    errors={errors as any}
                />

                <Separator />

                {/* Apartado II */}
                <ApartadoII
                    register={register}
                    calculos={calculos}
                    errors={errors as any}
                />

                <Separator />

                {/* Apartado III */}
                <ApartadoIII
                    register={register}
                    control={control}
                    calculos={calculos}
                    errors={errors as any}
                />

                {/* Complementaria + C18 + C19 */}
                <ComplementariaPanel
                    register={register}
                    control={control}
                    calculos={calculos}
                    errors={errors as any}
                />

                {/* Resultado final */}
                <ResultadoPanel control={control} calculos={calculos} />

                {/* Save button (bottom) */}
                <div className="flex justify-end gap-2 pb-8 print:hidden">
                    <Button variant="outline" onClick={() => navigate('/')}>
                        Cancelar
                    </Button>
                    <Button onClick={onSubmit} disabled={saving}>
                        <Save className="mr-1.5 h-4 w-4" />
                        {saving ? 'Guardando…' : 'Guardar modelo'}
                    </Button>
                </div>
            </main>
        </div>
    )
}

export const Component = FormPage
