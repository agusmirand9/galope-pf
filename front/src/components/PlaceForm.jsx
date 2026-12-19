import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { placeSchema, PLACE_CATEGORIES } from "../schemas/places.js"
import { PLACE_INFO } from "../utils/placeCategories.js"
import Button from "./Button.jsx"
import FormField from "./FormField.jsx"
import SelectField from "./SelectField.jsx"

const CATEGORIAS = PLACE_CATEGORIES.map(c => ({ value: c, label: PLACE_INFO[c].label }))

// si el campo opcional queda vacío lo mando como undefined, así el back no guarda un texto vacío
const vacioAUndefined = valor => valor?.trim() || undefined

export default function PlaceForm({ defaultValues, onSubmit, submitLabel }) {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(placeSchema),
        defaultValues
    })

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
                <FormField id="nombre" label="Nombre"
                    error={errors.nombre?.message} {...register("nombre")} />
                <SelectField id="categoria" label="Categoría" placeholder="Elegí una categoría" options={CATEGORIAS}
                    error={errors.categoria?.message} {...register("categoria")} />

                <FormField id="localidad" label="Localidad"
                    error={errors.localidad?.message} {...register("localidad")} />
                <FormField id="ruta" label="Ruta (opcional)" placeholder="Ej: Ruta 2 km 113"
                    error={errors.ruta?.message} {...register("ruta", { setValueAs: vacioAUndefined })} />

                <div className="space-y-2 sm:col-span-2">
                    <label htmlFor="descripcion" className="text-sm font-medium">Descripción (opcional)</label>
                    <textarea
                        id="descripcion"
                        rows={3}
                        maxLength={200}
                        aria-invalid={!!errors.descripcion}
                        className="w-full rounded-xl border border-marron/25 bg-transparent px-4 py-3 outline-azul focus:outline-2"
                        {...register("descripcion", { setValueAs: vacioAUndefined })}
                    />
                    {errors.descripcion && (
                        <p className="flex items-center gap-2 text-sm">
                            <i className="size-2 rounded-full bg-estado-rojo" />
                            {errors.descripcion.message}
                        </p>
                    )}
                </div>

                <FormField id="lat" label="Latitud" type="number" step="any" placeholder="Ej: -36.3137"
                    error={errors.ubicacion?.lat?.message}
                    {...register("ubicacion.lat", { valueAsNumber: true })} />
                <FormField id="lng" label="Longitud" type="number" step="any" placeholder="Ej: -57.6792"
                    error={errors.ubicacion?.lng?.message}
                    {...register("ubicacion.lng", { valueAsNumber: true })} />

                <p className="text-sm text-marron/70 sm:col-span-2">
                    Las coordenadas las copiás de Google Maps: clic derecho sobre el lugar y tocás los números.
                </p>
            </div>

            <div className="flex flex-wrap gap-3">
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Guardando..." : submitLabel}
                </Button>
                <Button variant="secondary" to="/admin/lugares">Cancelar</Button>
            </div>
        </form>
    )
}