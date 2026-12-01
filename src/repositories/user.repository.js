import User from "../models/user.model.js";

class UserRepository {

    async getAll() {
        return await User.find(
            {},
            { password: 0 }
        ).sort({ createdAt: -1 });
    }

    async getById(id) {
        return await User.findById(id).select("-password");
    }

    async getByEmail(email) {
        return await User.findOne({ email });
    }

    async create(userData) {
        const user = new User(userData);
        await user.save();

        return await User.findById(user._id).select("-password");
    }

    async update(id, userData) {
        return await User.findByIdAndUpdate(
            id,
            userData,
            { new: true, runValidators: true }
        ).select("-password");
    }

    async delete(id) {
        return await User.findByIdAndDelete(id).select("-password");
    }
}

export default new UserRepository();