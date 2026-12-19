import { call } from "./api.service.js"

export function saveUser(datos) {
    return call("/usuarios", "POST", datos)
}

export function login(datos) {
    return call("/usuarios/login", "POST", datos)
}

// las de abajo son del backoffice: el back las rechaza con 403 si no sos admin
export function getUsers() {
    return call("/usuarios")
}

export function updateUser(id, datos) {
    return call(`/usuarios/${id}`, "PATCH", datos)
}

export function deleteUser(id) {
    return call(`/usuarios/${id}`, "DELETE")
}