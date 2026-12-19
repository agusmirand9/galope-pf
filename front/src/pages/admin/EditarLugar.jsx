import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { ArrowLeft } from "lucide-react"
import { toast } from "react-toastify"
import * as placeService from "../../services/places.service.js"
import Eyebrow from "../../components/Eyebrow.jsx"
import Loading from "../../components/Loading.jsx"
import ErrorMessage from "../../components/ErrorMessage.jsx"
import PlaceForm from "../../components/PlaceForm.jsx"

export default function EditarLugar() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [lugar, setLugar] = useState(null)
    const [error, setError] = useState(null)
    const [intento, setIntento] = useState(0)

    useEffect(() => {
        let cancelado = false

        placeService.getPlaceById(id)
            .then(datos => {
                if (!cancelado) {
                    setLugar(datos)
                    setError(null)
                }
            })
            .catch(e => {
                if (!cancelado) setError(e.message)
            })
        return () => { cancelado = true }
    }, [id, intento])

    function reintentar() {
        setError(null)
        setIntento(n => n + 1)
    }

    async function guardar(datos) {
        try {
            await placeService.updatePlace(id, datos)
            toast.success("Cambios guardados")
            navigate("/admin/lugares")
        } catch (e) {
            toast.error(e.message)
        }
    }

    const volver = (
        <Link to="/admin/lugares" className="inline-flex items-center gap-2 text-sm text-marron/70">
            <ArrowLeft size={16} aria-hidden="true" /> Lugares
        </Link>
    )

    if (error) {
        return (
            <div className="space-y-4">
                {volver}
                <ErrorMessage message={error} onRetry={reintentar} />
            </div>
        )
    }

    // el formulario recién se arma cuando llegó el lugar, así arranca con sus datos cargados
    if (!lugar) return <Loading />

    return (
        <div className="max-w-2xl space-y-8">
            {volver}

            <div className="space-y-3">
                <Eyebrow>Editar lugar</Eyebrow>
                <h2 className="text-2xl font-medium">{lugar.nombre}</h2>
            </div>

            <PlaceForm defaultValues={lugar} onSubmit={guardar} submitLabel="Guardar cambios" />
        </div>
    )
}