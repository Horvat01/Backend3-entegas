import bcrypt from "bcryptjs";
import userRepository from "../repositories/user.repository.js";
import { USER_ROLES } from "../constants/index.js";

class UserService {

    async getAllUsers() {
        return await userRepository.getAll();
    }

    async getUserById(id) {
        const user = await userRepository.getById(id);

        if (!user) {
            throw new Error("Usuario no encontrado");
        }

        return user;
    }

    async createUser(userData) {
        const { firstName, lastName, email, password } = userData;

        if (!firstName || !lastName || !email || !password) {
            throw new Error("Todos los campos son obligatorios");
        }

        if (password.length < 6) {
            throw new Error("La contraseña debe tener al menos 6 caracteres");
        }

        const existingUser = await userRepository.getByEmail(email);

        if (existingUser) {
            throw new Error("El correo electrónico ya está registrado");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            firstName,
            lastName,
            email,
            password: hashedPassword,
            role: USER_ROLES.USER
        };

        return await userRepository.create(newUser);
    }

    async updateUser(id, userData) {
        const user = await userRepository.getById(id);

        if (!user) {
            throw new Error("Usuario no encontrado");
        }

        const { password, role, email, ...updateData } = userData;

        if (password) {
            if (password.length < 6) {
                throw new Error("La contraseña debe tener al menos 6 caracteres");
            }

            updateData.password = await bcrypt.hash(password, 10);
        }

        return await userRepository.update(id, updateData);
    }

    async deleteUser(id) {
        const user = await userRepository.getById(id);

        if (!user) {
            throw new Error("Usuario no encontrado");
        }

        return await userRepository.delete(id);
    }
}

export default new UserService();