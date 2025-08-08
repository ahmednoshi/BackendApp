import  { Router } from "express";
import { Signup , updateUser , findByEmail ,findById } from "./user.service.js";

const userRouter = Router();

// userRouter.post("/users/signIp", SignIn);

userRouter.post("/signup", Signup);

userRouter.put("/:id",updateUser);

userRouter.get("/email/:email", findByEmail);

userRouter.get("/:id",findById)



export default userRouter


