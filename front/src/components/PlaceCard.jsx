import { ExternalLink, MapPin, Milestone } from "lucide-react"
import Eyebrow from "./Eyebrow.jsx"
import { PLACE_INFO } from "../utils/placeCategories.js"

export default function PlaceCard({ lugar }) {
    const { lat, lng } = lugar.ubicacion
    // armo el link con las coordenadas, así sirve aunque todavía no esté el mapa de la app
    const urlMapa = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`

    // localidad y ruta en renglones separados para que no se corten a la mitad
    const datos = [
        { Icon: MapPin, texto: lugar.localidad },
        { Icon: Milestone, texto: lugar.ruta },
    ].filter(d => d.texto)

    return (
        <article className="flex h-full flex-col justify-between gap-6 rounded-xl border border-marron/15 bg-white/60 p-5">
            <div className="space-y-4">
                <Eyebrow>{PLACE_INFO[lugar.categoria]?.label}</Eyebrow>

                <h2 className="text-2xl font-medium">{lugar.nombre}</h2>

                <ul className="space-y-2 text-sm">
                    {datos.map(({ Icon, texto }) => (
                        <li key={texto} className="flex items-center gap-3">
                            <Icon size={16} className="shrink-0 text-azul" aria-hidden="true" />
                            {texto}
                        </li>
                    ))}
                </ul>

                {lugar.descripcion && <p className="text-sm text-marron/75">{lugar.descripcion}</p>}
            </div>

            <a
                href={urlMapa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border-t border-marron/15 pt-4 text-sm font-medium text-azul"
            >
                Ver en Google Maps
                <ExternalLink size={14} aria-hidden="true" />
                <span className="sr-only">(se abre en otra pestaña)</span>
            </a>
        </article>
    )
}