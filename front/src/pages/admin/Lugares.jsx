import { useEffect, useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { toast } from "react-toastify"
import * as placeService from "../../services/places.service.js"
import { PLACE_INFO } from "../../utils/placeCategories.js"
import { plural } from "../../utils/format.js"
import Button from "../../components/Button.jsx"
import ConfirmDialog from "../../components/ConfirmDialog.jsx"
import Eyebrow from "../../components/Eyebrow.jsx"
import Loading from "../../components/Loading.jsx"
import ErrorMessage from "../../components/ErrorMessage.jsx"

export default function Lugares() {
    const [lugares, setLugares] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)
    const [intento, setIntento] = useState(0)
    const [aEliminar, setAEliminar] = useState(null)
    const [procesando, setProcesando] = useState(false)

    useEffect(() => {
        let cancelado = false

        placeService.getPlaces()
            .then(lista => {
                if (!cancelado) {
                    setLugares(lista)
                    setError(null)
                }
            })
            .catch(e => {
                if (!cancelado) setError(e.message)
            })
            .finally(() => {
                if (!cancelado) setCargando(false)
            })
        return () => { cancelado = true }
    }, [intento])

    function reintentar() {
        setCargando(true)
        setIntento(n => n + 1)
    }

    async function confirmarEliminar() {
        setProcesando(true)
        try {
            await placeService.deletePlace(aEliminar._id)
            setLugares(lista => lista.filter(l => l._id !== aEliminar._id))
            toast.success("Lugar eliminado")
            setAEliminar(null)
        } catch (e) {
            toast.error(e.message)
        } finally {
            setProcesando(false)
        }
    }

    let contenido

    if (cargando) {
        contenido = <Loading />
    } else if (error) {
        contenido = <ErrorMessage message={error} onRetry={reintentar} />
    } else if (lugares.length === 0) {
        contenido = <p className="py-10 text-marron/70">Todavía no cargaste ningún lugar.</p>
    } else {
        contenido = (
            <ul className="divide-y divide-marron/15 rounded-xl border border-marron/15 bg-white/60">
                {lugares.map(lugar => (
                    <li key={lugar._id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                        <div className="space-y-1">
                            <Eyebrow>{PLACE_INFO[lugar.categoria]?.label}</Eyebrow>
                            <p className="text-lg font-medium">{lugar.nombre}</p>
                            <p className="text-sm text-marron/70">
                                {[lugar.localidad, lugar.ruta].filter(Boolean).join(" · ")}
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <Button variant="secondary" to={`/admin/lugares/${lugar._id}/editar`} className="whitespace-nowrap">
                                <Pencil size={18} className="mr-2" aria-hidden="true" /> Editar
                            </Button>
                            <Button variant="secondary" onClick={() => setAEliminar(lugar)} className="whitespace-nowrap">
                                <Trash2 size={18} className="mr-2" aria-hidden="true" /> Eliminar
                            </Button>
                        </div>
                    </li>
                ))}
            </ul>
        )
    }

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-marron/70">
                    {!cargando && !error && plural(lugares.length, "lugar", "lugares")}
                </p>
                <Button to="/admin/lugares/nuevo">
                    <Plus size={18} className="mr-2" aria-hidden="true" /> Nuevo lugar
                </Button>
            </div>

            {contenido}

            <ConfirmDialog
                abierto={aEliminar !== null}
                eyebrow="Eliminar lugar"
                titulo={`¿Querés eliminar ${aEliminar?.nombre}?`}
                textoConfirmar="Eliminar"
                procesando={procesando}
                onConfirmar={confirmarEliminar}
                onCancelar={() => setAEliminar(null)}
            >
                Deja de aparecer en el panel y en la página pública de lugares.
            </ConfirmDialog>
        </div>
    )
}