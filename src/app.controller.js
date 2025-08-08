import { cheakDB, connectionDB } from "./DB/connectionDB.js";
import { Sequelize } from "sequelize";
import userRouter from "./modules/users/user.contreoler.js";
import postRouter from "./modules/Posts/post.contreoler.js";
import commentRouter from "./modules/comment/comment.contreoler.js";


export const boostrap = (app, express) => {

    app.use(express.json());
    connectionDB();
    cheakDB();

    app.use("/users",userRouter);
    app.use("/posts",postRouter);
    app.use("/comments",commentRouter);



}