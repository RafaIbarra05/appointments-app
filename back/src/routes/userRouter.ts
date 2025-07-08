import { Request, Response, Router } from "express";
import {
  getUserByIdController,
  getUsersController,
  loginUserController,
  registerUserController,
} from "../controllers/usersControllers";
import { UserLoginDto, UserRegisterDto } from "../dto/userDto";

const userRouter: Router = Router();

userRouter.get("/", (req: Request, res: Response): void =>
  getUsersController(req, res)
);
userRouter.get("/:id", (req: Request<{ id: string }>, res: Response): void =>
  getUserByIdController(req, res)
);
userRouter.post(
  "/register",
  (req: Request<unknown, unknown, UserRegisterDto>, res: Response): void =>
    registerUserController(req, res)
);
userRouter.post(
  "/login",
  (req: Request<unknown, unknown, UserLoginDto>, res: Response): void =>
    loginUserController(req, res)
);

export default userRouter;
