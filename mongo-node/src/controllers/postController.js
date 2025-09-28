import postService from "../services/postService.js";
import userService from "../services/userService.js";

class PostController {
    
    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            res.render("posts/index", { posts });
        } catch (error) {
            res.status(500).render("error", { 
                error: "Error al cargar los posts: " + error.message 
            });
        }
    }

    async showCreateForm(req, res) {
        try {
            const users = await userService.getUsers();
            res.render("posts/create", { users });
        } catch (error) {
            res.status(500).render("error", { 
                error: "Error al cargar el formulario: " + error.message 
            });
        }
    }

    async showEditForm(req, res) {
        try {
            const { postId } = req.params;
            const post = await postService.getPostById(postId);
            const users = await userService.getUsers();
            
            if (!post) {
                return res.status(404).render("error", { 
                    error: "Post no encontrado" 
                });
            }
            
            res.render("posts/edit", { post, users });
        } catch (error) {
            res.status(500).render("error", { 
                error: "Error al cargar el formulario de edición: " + error.message 
            });
        }
    }

    async createWeb(req, res) {
        try {
            const { userId, title, content, hashtags, imageUrl } = req.body;
            
            let hashtagsArray = [];
            if (hashtags) {
                hashtagsArray = hashtags.split(',').map(tag => tag.trim()).filter(tag => tag);
            }
            
            const postData = {
                title,
                content,
                hashtags: hashtagsArray,
                imageUrl
            };
            
            await postService.createPost(userId, postData);
            res.redirect("/posts");
        } catch (error) {
            res.status(400).render("error", { 
                error: "Error al crear el post: " + error.message 
            });
        }
    }

    async updateWeb(req, res) {
        try {
            const { postId } = req.params;
            const { title, content, hashtags, imageUrl } = req.body;
            
            let hashtagsArray = [];
            if (hashtags) {
                hashtagsArray = hashtags.split(',').map(tag => tag.trim()).filter(tag => tag);
            }
            
            const postData = {
                title,
                content,
                hashtags: hashtagsArray,
                imageUrl
            };
            
            await postService.updatePost(postId, postData);
            res.redirect("/posts");
        } catch (error) {
            res.status(400).render("error", { 
                error: "Error al actualizar el post: " + error.message 
            });
        }
    }

    async deleteWeb(req, res) {
        try {
            const { postId } = req.params;
            await postService.deletePost(postId);
            res.redirect("/posts");
        } catch (error) {
            res.status(400).render("error", { 
                error: "Error al eliminar el post: " + error.message 
            });
        }
    }
    
    async create(req, res) {
        try {
            const { userId } = req.params;
            const post = await postService.createPost(userId, req.body);
            res.status(201).json(post);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async update(req, res) {
        try {
            const { postId } = req.params;
            const updatedPost = await postService.updatePost(postId, req.body);
            if (!updatedPost) {
                return res.status(404).json({ error: "Post no encontrado" });
            }
            res.json(updatedPost);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async delete(req, res) {
        try {
            const { postId } = req.params;
            const deletedPost = await postService.deletePost(postId);
            if (!deletedPost) {
                return res.status(404).json({ error: "Post no encontrado" });
            }
            res.json({ message: "Post eliminado correctamente" });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

export default new PostController();