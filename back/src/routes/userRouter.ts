import { Router } from "express";
import { getUserById, getUsers, loginUser, registerUser } from "../controllers/usersControllers";




const userRouter: Router = Router();


userRouter.get("/users", getUsers);
userRouter.get("/users/:id",getUserById);
userRouter.post("/users/register",registerUser);
userRouter.post("/users/login",loginUser);


export default userRouter; 