import { Request, Response, Router } from "express";
import {
  getUserByIdController,
  getUsersController,
  loginUserController,
  registerUserController,
} from "../controllers/usersControllers";
import { UserLoginDto, UserRegisterDto } from "../dto/userDTO";

const userRouter: Router = Router();

userRouter.get(
  "/",
  (req: Request, res: Response): Promise<void> => getUsersController(req, res)
);
userRouter.get(
  "/:id",
  (req: Request<{ id: string }>, res: Response): Promise<void> =>
    getUserByIdController(req, res)
);
userRouter.post(
  "/register",
  (
    req: Request<unknown, unknown, UserRegisterDto>,
    res: Response
  ): Promise<void> => registerUserController(req, res)
);
userRouter.post(
  "/login",
  (
    req: Request<unknown, unknown, UserLoginDto>,
    res: Response
  ): Promise<void> => loginUserController(req, res)
);

export default userRouter;
