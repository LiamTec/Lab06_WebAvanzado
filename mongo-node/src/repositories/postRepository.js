import Post from "../models/Post.js";

class PostRepository {
    async create(postData) {
        if (!postData.title || postData.title.length < 5 || postData.title.length > 30) {
            throw new Error('El título debe tener entre 5 y 30 caracteres');
        }
        
        if (!postData.content || postData.content.length < 10) {
            throw new Error('El contenido debe tener al menos 10 caracteres');
        }
        
        return await Post.create(postData);
    }

    async findAll() {
        return await Post.find().populate("user");
    }

    async findByUser(userId) {
        return await Post.find({ user: userId }).populate("user");
    }

    async findById(postId) {
        return await Post.findById(postId).populate("user");
    }

    async update(postId, postData) {
        if (postData.title && (postData.title.length < 5 || postData.title.length > 30)) {
            throw new Error('El título debe tener entre 5 y 30 caracteres');
        }
        
        if (postData.content && postData.content.length < 10) {
            throw new Error('El contenido debe tener al menos 10 caracteres');
        }

        postData.updatedAt = new Date();
        
        return await Post.findByIdAndUpdate(postId, postData, { 
            new: true, 
            runValidators: true 
        });
    }

    async delete(postId) {
        return await Post.findByIdAndDelete(postId);
    }
}

export default new PostRepository();
