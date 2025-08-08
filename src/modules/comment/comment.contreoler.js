import { Router } from "express";
import { createComment , updateComment , findOrCreateComment ,searchComments ,getCommentsForPost ,getCommentById } from "./comment.service.js";

const commentRouter = Router();

commentRouter.post("/create", createComment) 

commentRouter.patch("/:id", updateComment)

commentRouter.post("/findOrCreate",findOrCreateComment)

commentRouter.get("/search",searchComments)

commentRouter.get("/newest/:postId",getCommentsForPost)

commentRouter.get("/details/:id",getCommentById)










export default commentRouter;