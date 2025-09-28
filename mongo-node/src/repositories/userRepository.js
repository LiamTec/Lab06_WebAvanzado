import User from "../models/User.js";

class UserRepository {
    async create(userData) {
        const requiredFields = ['age', 'password'];
        for (const field of requiredFields) {
            if (!userData[field]) {
                throw new Error(`El campo ${field} es requerido`);
            }
        }
        
        if (userData.age < 18) {
            throw new Error('La edad mínima debe ser 18 años');
        }
        a
        if (userData.password.length < 8) {
            throw new Error('La contraseña debe tener al menos 8 caracteres');
        }
        
        return await User.create(userData);
    }

    async findAll() {
        return await User.find();
    }

    async findById(id) {
        return await User.findById(id);
    }

    async update(userId, userData) {
        if (userData.age && userData.age < 18) {
            throw new Error('La edad mínima debe ser 18 años');
        }
        if (userData.password && userData.password.length < 8) {
            throw new Error('La contraseña debe tener al menos 8 caracteres');
        }
        
        return await User.findByIdAndUpdate(userId, userData, { 
            new: true, 
            runValidators: true 
        });
    }

    async delete(userId) {
        return await User.findByIdAndDelete(userId);
    }
}

export default new UserRepository();
