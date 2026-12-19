import { Link, useNavigate } from "react-router"
import { ArrowLeft } from "lucide-react"
import { toast } from "react-toastify"
import * as placeService from "../../services/places.service.js"
import Eyebrow from "../../components/Eyebrow.jsx"
import PlaceForm from "../../components/PlaceForm.jsx"

export default function NuevoLugar() {
    const navigate = useNavigate()

    async function guardar(datos) {
        try {
            await placeService.savePlace(datos)
            toast.success("Lugar guardado")
            navigate("/admin/lugares")
        } catch (e) {
            toast.error(e.message)
        }
    }

    return (
        <div className="max-w-2xl space-y-8">
            <Link to="/admin/lugares" className="inline-flex items-center gap-2 text-sm text-marron/70">
                <ArrowLeft size={16} aria-hidden="true" /> Lugares
            </Link>

            <div className="space-y-3">
                <Eyebrow>Nuevo lugar</Eyebrow>
                <h2 className="text-2xl font-medium">Sumá un punto en la ruta</h2>
            </div>

            <PlaceForm onSubmit={guardar} submitLabel="Guardar lugar" />
        </div>
    )
}