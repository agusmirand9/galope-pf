import * as userService from "../services/users.service.js"
import { handleError } from "../utils/handleError.js"

export async function saveUser(req, res) {
    try {
        const usuario = await userService.saveUser(req.body)
        res.status(201).json(usuario)
    } catch (error) {
        handleError(res, error)
    }
}

export async function login(req, res) {
    try {
        const usuario = await userService.login(req.body)
        res.status(200).json(usuario)
    } catch (error) {
        handleError(res, error)
    }
}

export async function getUsers(req, res) {
    try {
        const usuarios = await userService.getUsers()
        res.status(200).json(usuarios)
    } catch (error) {
        handleError(res, error)
    }
}

export async function getUserById(req, res) {
    try {
        const usuario = await userService.getUserById(req.params.id)
        res.status(200).json(usuario)
    } catch (error) {
        handleError(res, error)
    }
}

export async function updateUser(req, res) {
    try {
        const usuario = await userService.updateUser(req.params.id, req.body, req.user.id)
        res.status(200).json(usuario)
    } catch (error) {
        handleError(res, error)
    }
}

export async function deleteUser(req, res) {
    try {
        await userService.deleteUser(req.params.id, req.user.id)
        res.status(200).json({ message: "Usuario dado de baja" })
    } catch (error) {
        handleError(res, error)
    }
}