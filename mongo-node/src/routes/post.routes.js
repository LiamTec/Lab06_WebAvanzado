import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

router.get("/", postController.getAll);  
router.get("/new", postController.showCreateForm);   
router.get("/:postId/edit", postController.showEditForm);
router.post("/create", postController.createWeb);    
router.post("/:postId/update", postController.updateWeb); 
router.post("/:postId/delete", postController.deleteWeb);

router.post("/api/:userId", postController.create);  
router.put("/api/:postId", postController.update);      
router.delete("/api/:postId", postController.delete); 

export default router;
