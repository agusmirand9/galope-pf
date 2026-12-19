import * as placeService from "../services/places.service.js"
import { handleError } from "../utils/handleError.js"

// lista los lugares, el filtro ?categoria= llega en req.query
export async function getPlaces(req, res) {
    try {
        const lugares = await placeService.getPlaces(req.query)
        res.status(200).json(lugares)
    } catch (error) {
        handleError(res, error)
    }
}

// muestra un lugar
export async function getPlaceById(req, res) {
    try {
        const lugar = await placeService.getPlaceById(req.params.id)
        res.status(200).json(lugar)
    } catch (error) {
        handleError(res, error)
    }
}

// crea un lugar, 201 porque se creó un recurso nuevo
export async function savePlace(req, res) {
    try {
        const lugar = await placeService.savePlace(req.body)
        res.status(201).json(lugar)
    } catch (error) {
        handleError(res, error)
    }
}

// edita el formulario completo
export async function updatePlace(req, res) {
    try {
        const lugar = await placeService.updatePlace(req.params.id, req.body)
        res.status(200).json(lugar)
    } catch (error) {
        handleError(res, error)
    }
}

// baja lógica
export async function deletePlace(req, res) {
    try {
        await placeService.deletePlace(req.params.id)
        res.status(200).json({ message: "Lugar eliminado" })
    } catch (error) {
        handleError(res, error)
    }
}