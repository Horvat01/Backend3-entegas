import userService from "../services/user.service.js";

class UserController {

    async getAll(req, res) {
        try {
            const users = await userService.getAllUsers();

            return res.status(200).json({
                status: "success",
                payload: users
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: error.message
            });
        }
    }

    async getById(req, res) {
        try {
            const { id } = req.params;
            const user = await userService.getUserById(id);

            return res.status(200).json({
                status: "success",
                payload: user
            });
        } catch (error) {
            const statusCode = error.message === "Usuario no encontrado" ? 404 : 500;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }

    async create(req, res) {
        try {
            const user = await userService.createUser(req.body);

            return res.status(201).json({
                status: "success",
                message: "Usuario creado correctamente",
                payload: user
            });
        } catch (error) {
            const statusCode = error.message === "El correo electrónico ya está registrado" ? 409 : 400;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;
            const user = await userService.updateUser(id, req.body);

            return res.status(200).json({
                status: "success",
                message: "Usuario actualizado correctamente",
                payload: user
            });
        } catch (error) {
            const statusCode = error.message === "Usuario no encontrado" ? 404 : 400;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params;
            await userService.deleteUser(id);

            return res.status(200).json({
                status: "success",
                message: "Usuario eliminado correctamente"
            });
        } catch (error) {
            const statusCode = error.message === "Usuario no encontrado" ? 404 : 400;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }
}

export default new UserController();