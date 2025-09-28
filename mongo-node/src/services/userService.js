import userRepository from "../repositories/userRepository.js";

class UserService {
    async createUser(userData) {
        const newUser = {
            name: userData.name,
            lastName: userData.lastName,
            email: userData.email,
            age: userData.age,
            phoneNumber: userData.phoneNumber,
            password: userData.password
        };

        return await userRepository.create(newUser);
    }

    async updateUser(userId, userData) {
        const updateData = {
            ...(userData.name && { name: userData.name }),
            ...(userData.lastName && { lastName: userData.lastName }),
            ...(userData.email && { email: userData.email }),
            ...(userData.age && { age: userData.age }),
            ...(userData.phoneNumber && { phoneNumber: userData.phoneNumber }),
            ...(userData.password && { password: userData.password })
        };

        return await userRepository.update(userId, updateData);
    }

    async getUsers() {
        return await userRepository.findAll();
    }

    async getUserById(userId) {
        return await userRepository.findById(userId);
    }

    async deleteUser(userId) {
        return await userRepository.delete(userId);
    }
}

export default new UserService();