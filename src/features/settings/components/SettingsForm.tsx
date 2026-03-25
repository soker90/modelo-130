import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { type DeclaranteSettings, useSettings } from '../hooks/useSettings'

export function SettingsForm() {
    const { settings, loading, saving, save } = useSettings()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isDirty }
    } = useForm<DeclaranteSettings>({ defaultValues: settings })

    useEffect(() => {
        reset(settings)
    }, [settings, reset])

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12">
                <span className="text-muted-foreground text-sm">
                    Cargando configuración…
                </span>
            </div>
        )
    }

    return (
        <Card className="mx-auto max-w-2xl">
            <CardHeader>
                <CardTitle>Datos del declarante</CardTitle>
                <p className="text-muted-foreground text-sm">
                    Estos datos aparecerán en la cabecera de todos los modelos
                    130.
                </p>
            </CardHeader>
            <CardContent>
                <form
                    onSubmit={handleSubmit(save)}
                    className="grid grid-cols-2 gap-4"
                >
                    {/* NIF */}
                    <div className="space-y-1">
                        <Label htmlFor="nif">NIF</Label>
                        <Input
                            id="nif"
                            placeholder="12345678A"
                            {...register('nif', {
                                required: 'El NIF es obligatorio',
                                pattern: {
                                    value: /^[0-9XYZxyz][0-9]{7}[A-Za-z]$/,
                                    message: 'Formato de NIF no válido'
                                }
                            })}
                        />
                        {errors.nif && (
                            <p className="text-destructive text-xs">
                                {errors.nif.message}
                            </p>
                        )}
                    </div>

                    {/* Apellidos y nombre */}
                    <div className="space-y-1">
                        <Label htmlFor="apellidos_nombre">
                            Apellidos y nombre
                        </Label>
                        <Input
                            id="apellidos_nombre"
                            placeholder="García López, Juan"
                            {...register('apellidos_nombre', {
                                required:
                                    'Los apellidos y nombre son obligatorios'
                            })}
                        />
                        {errors.apellidos_nombre && (
                            <p className="text-destructive text-xs">
                                {errors.apellidos_nombre.message}
                            </p>
                        )}
                    </div>

                    {/* Domicilio */}
                    <div className="col-span-2 space-y-1">
                        <Label htmlFor="domicilio">Domicilio fiscal</Label>
                        <Input
                            id="domicilio"
                            placeholder="Calle Mayor, 1, 2º A"
                            {...register('domicilio')}
                        />
                    </div>

                    {/* Municipio */}
                    <div className="space-y-1">
                        <Label htmlFor="municipio">Municipio</Label>
                        <Input
                            id="municipio"
                            placeholder="Madrid"
                            {...register('municipio')}
                        />
                    </div>

                    {/* Provincia */}
                    <div className="space-y-1">
                        <Label htmlFor="provincia">Provincia</Label>
                        <Input
                            id="provincia"
                            placeholder="Madrid"
                            {...register('provincia')}
                        />
                    </div>

                    {/* CP */}
                    <div className="space-y-1">
                        <Label htmlFor="cp">Código postal</Label>
                        <Input
                            id="cp"
                            placeholder="28001"
                            {...register('cp', {
                                pattern: {
                                    value: /^[0-9]{5}$/,
                                    message: 'Debe tener 5 dígitos'
                                }
                            })}
                        />
                        {errors.cp && (
                            <p className="text-destructive text-xs">
                                {errors.cp.message}
                            </p>
                        )}
                    </div>

                    {/* Teléfono */}
                    <div className="space-y-1">
                        <Label htmlFor="telefono">Teléfono</Label>
                        <Input
                            id="telefono"
                            placeholder="600000000"
                            {...register('telefono')}
                        />
                    </div>

                    {/* Actions */}
                    <div className="col-span-2 flex justify-end pt-2">
                        <Button type="submit" disabled={saving || !isDirty}>
                            {saving ? 'Guardando…' : 'Guardar cambios'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}
