import { useEffect, useState } from "react"
import * as placeService from "../../services/places.service.js"
import { PLACE_CATEGORIES } from "../../schemas/places.js"
import { PLACE_INFO } from "../../utils/placeCategories.js"
import { plural } from "../../utils/format.js"
import Eyebrow from "../../components/Eyebrow.jsx"
import PlaceCard from "../../components/PlaceCard.jsx"
import Loading from "../../components/Loading.jsx"
import ErrorMessage from "../../components/ErrorMessage.jsx"

// "Todas" va primero con valor vacío, que es pedir los lugares sin filtrar
const FILTROS = [
    { value: "", label: "Todas" },
    ...PLACE_CATEGORIES.map(c => ({ value: c, label: PLACE_INFO[c].label })),
]

export default function Lugares() {
    const [categoria, setCategoria] = useState("")
    const [intento, setIntento] = useState(0)
    const [resultado, setResultado] = useState({ clave: null, lugares: [], error: null })

    // la clave cambia con el filtro o al reintentar; si no coincide con la del resultado, está cargando
    const clave = `${categoria}-${intento}`
    const cargando = resultado.clave !== clave

    useEffect(() => {
        let cancelado = false

        placeService.getPlaces(categoria)
            .then(lugares => {
                if (!cancelado) setResultado({ clave, lugares, error: null })
            })
            .catch(error => {
                if (!cancelado) setResultado({ clave, lugares: [], error: error.message })
            })

        return () => { cancelado = true }
    }, [categoria, clave])

    let contenido
    if (cargando) {
        contenido = <Loading />
    } else if (resultado.error) {
        contenido = <ErrorMessage message={resultado.error} onRetry={() => setIntento(n => n + 1)} />
    } else if (resultado.lugares.length === 0) {
        contenido = (
            <p className="py-10 text-marron/70">
                {categoria ? "Todavía no hay lugares de esa categoría." : "Todavía no hay lugares cargados."}
            </p>
        )
    } else {
        contenido = (
            <div className="space-y-4">
                <p className="text-sm text-marron/70">
                    {plural(resultado.lugares.length, "lugar", "lugares")}
                </p>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {resultado.lugares.map(lugar => <PlaceCard key={lugar._id} lugar={lugar} />)}
                </div>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-5xl space-y-8 px-5 pt-12 pb-5">
            <div className="space-y-3">
                <Eyebrow>Lugares en la ruta</Eyebrow>
                <h1 className="text-3xl font-medium">Dónde parar en el camino</h1>
                <p className="max-w-lg text-marron/75">
                    Estaciones, paradores y más, elegidos por el equipo de Galopé para que sepas dónde frenar.
                </p>
            </div>

            {/* con pocas categorías las muestro todas a la vista: filtrar es un solo clic */}
            <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
                {FILTROS.map(f => {
                    const activo = categoria === f.value
                    return (
                        <button
                            key={f.value}
                            type="button"
                            aria-pressed={activo}
                            onClick={() => setCategoria(f.value)}
                            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                                activo ? "bg-azul text-celeste-claro" : "border border-marron/25 hover:border-marron/50"
                            }`}
                        >
                            {f.label}
                        </button>
                    )
                })}
            </div>

            {contenido}
        </div>
    )
}