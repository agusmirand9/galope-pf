import { call } from "./api.service.js"

export function getPlaces(categoria) {
    const query = categoria ? `?categoria=${categoria}` : ""
    return call("/lugares" + query)
}

export function getPlaceById(id) {
    return call(`/lugares/${id}`)
}

export function savePlace(lugar) {
    return call("/lugares", "POST", lugar)
}

export function updatePlace(id, lugar) {
    return call(`/lugares/${id}`, "PUT", lugar)
}

export function deletePlace(id) {
    return call(`/lugares/${id}`, "DELETE")
}