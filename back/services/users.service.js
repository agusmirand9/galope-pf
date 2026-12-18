import bcrypt from "bcrypt"
import { db } from "../db.js"
import { HttpError } from "../utils/httpError.js"
import { createToken } from "./token.service.js"
import { toObjectId } from "../utils/toObjectId.js"

const usuarios = db.collection("usuarios")

export async function saveUser(datos) {
    const email = datos.email.toLowerCase()

    const existente = await usuarios.findOne({
        $or: [{ email }, { username: datos.username }]
    })
    if (existente) {
        const campo = existente.email === email ? "El email" : "El nombre de usuario"
        throw new HttpError(409,`${campo} ya está en uso`) 
    }

    const usuario = {
        nombre: datos.nombre,
        username: datos.username,
        email,
        password: await bcrypt.hash(datos.password, 10),
        // el rol lo pongo yo acá y no viene del formulario, así nadie puede registrarse como admin
        rol: "user",
        creadoEn: new Date()
    }

    try {
        const { insertedId  } = await usuarios.insertOne(usuario)
        return { _id: insertedId, nombre: usuario.nombre, username: usuario.username, email }
    } catch (error) {
        //codigo de mongodb, clave duplicada
        if (error.code === 11000) {
            throw new HttpError(409, "El email o el nombre de usuario ya esta en uso")
        }
        throw error 
    }

}

export async function login(datos) {
    const email = datos.email.toLowerCase()
    const usuario = await usuarios.findOne({ email, eliminado: { $ne: true } })

    const passwordOk = usuario && await bcrypt.compare(datos.password, usuario.password)

    if (!passwordOk) throw new HttpError(401, "Email o contraseña incorrectos")
       
    return{
        _id: usuario._id,
        nombre: usuario.nombre,
        username: usuario.username,
        email: usuario.email,
        rol: usuario.rol ?? "user",
        token: createToken(usuario)
    }


}

// nunca devuelvo la contraseña, ni encriptada
const sinPassword = { projection: { password: 0 } }

export async function getUsers() {
    return await usuarios.find({ eliminado: { $ne: true } }, sinPassword).sort({ creadoEn: -1 }).toArray()
}

export async function getUserById(id) {
    const usuario = await usuarios.findOne({ _id: toObjectId(id), eliminado: { $ne: true } }, sinPassword)
    if (!usuario) throw new HttpError(404, "Usuario no encontrado")
    return usuario
}

export async function updateUser(id, datos, adminId) {
    // si el admin se saca su propio rol, podría quedar el sistema sin ningún admin
    if (id === adminId && datos.rol && datos.rol !== "admin") {
        throw new HttpError(400, "No podés quitarte el rol de admin a vos mismo")
    }
    const usuario = await usuarios.findOneAndUpdate(
        { _id: toObjectId(id), eliminado: { $ne: true } },
        { $set: { ...datos, actualizadoEn: new Date() } },
        { returnDocument: "after", ...sinPassword }
    )
    if (!usuario) throw new HttpError(404, "Usuario no encontrado")
    return usuario
}

// baja lógica, igual que en viajes y avisos, para no dejar datos apuntando a un usuario que no existe
export async function deleteUser(id, adminId) {
    if (id === adminId) throw new HttpError(400, "No podés darte de baja a vos mismo")
    const resultado = await usuarios.updateOne(
        { _id: toObjectId(id), eliminado: { $ne: true } },
        { $set: { eliminado: true, eliminadoEn: new Date() } }
    )
    if (resultado.matchedCount === 0) throw new HttpError(404, "Usuario no encontrado")
}