import  { Router } from "express";
import {createPost ,deletedPost , postsDetiles , postsCommentCount} from "./post.service.js";


 const postRouter = Router();


 postRouter.post("/create", createPost)

 postRouter.delete("/:postId",deletedPost)

 postRouter.get("/detiles",postsDetiles)


 postRouter.get("/comment-count",postsCommentCount)









 export default postRouter;










