import { db } from "../db.js"
import { HttpError } from "../utils/httpError.js"
import { toObjectId } from "../utils/toObjectId.js"
import { PLACE_CATEGORIES } from "../schemas/places.js"

const lugares = db.collection("lugares")

// Los lugares son de todos, así que el filtro no lleva usuarioId como en viajes
function activeFilter(id) {
    return {
        _id: toObjectId(id),
        eliminado: { $ne: true }
    }
}

// Campos que el admin puede dejar vacíos en el formulario
const CAMPOS_OPCIONALES = ["ruta", "descripcion"]

// lista los lugares, con ?categoria= opcional
export async function getPlaces(filtros = {}) {
    if (filtros.categoria && !PLACE_CATEGORIES.includes(filtros.categoria)) {
        throw new HttpError(400, "La categoría no es válida")
    }

    const filtro = { eliminado: { $ne: true } }
    if (filtros.categoria) filtro.categoria = filtros.categoria

    return await lugares.find(filtro).sort({ nombre: 1 }).toArray()
}

// un lugar por id, si no existe o está dado de baja, 404
export async function getPlaceById(id) {
    const lugar = await lugares.findOne(activeFilter(id))
    if (!lugar) throw new HttpError(404, "Lugar no encontrado")
    return lugar
}

// crea un lugar
export async function savePlace(datos) {
    // datos ya viene filtrado por Zod, por eso puedo usar el spread
    const lugar = {
        ...datos,
        creadoEn: new Date()
    }

    const { insertedId } = await lugares.insertOne(lugar)

    return { _id: insertedId, ...lugar }
}

// edita el formulario completo (PUT)
export async function updatePlace(id, datos) {
    const quitar = {}
    for (const campo of CAMPOS_OPCIONALES) {
        if (datos[campo] === undefined) quitar[campo] = ""
    }

    const cambios = { $set: { ...datos, actualizadoEn: new Date() } }
    if (Object.keys(quitar).length > 0) cambios.$unset = quitar

    const lugar = await lugares.findOneAndUpdate(
        activeFilter(id),
        cambios,
        { returnDocument: "after" }
    )

    if (!lugar) throw new HttpError(404, "Lugar no encontrado")
    return lugar
}


export async function deletePlace(id) {
    const resultado = await lugares.updateOne(
        activeFilter(id),
        { $set: { eliminado: true, eliminadoEn: new Date() } }
    )

    if (resultado.matchedCount === 0) throw new HttpError(404, "Lugar no encontrado")
}