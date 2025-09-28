import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/userRepository.js";

class PostService {
    async createPost(userId, postData) {
        const user = await userRepository.findById(userId);
        if (!user) throw new Error("Usuario no encontrado");

        // Estructura del post con las nuevas propiedades
        const newPost = {
            title: postData.title,
            content: postData.content,
            hashtags: postData.hashtags || [],
            imageUrl: postData.imageUrl,
            user: user._id
        };

        return await postRepository.create(newPost);
    }

    async updatePost(postId, postData) {
        // Estructura del post actualizado
        const updateData = {
            ...(postData.title && { title: postData.title }),
            ...(postData.content && { content: postData.content }),
            ...(postData.hashtags && { hashtags: postData.hashtags }),
            ...(postData.imageUrl && { imageUrl: postData.imageUrl })
        };

        return await postRepository.update(postId, updateData);
    }

    async getPosts() {
        return await postRepository.findAll();
    }

    async getPostsByUser(userId) {
        return await postRepository.findByUser(userId);
    }

    async getPostById(postId) {
        return await postRepository.findById(postId);
    }

    async deletePost(postId) {
        return await postRepository.delete(postId);
    }
}

export default new PostService();
