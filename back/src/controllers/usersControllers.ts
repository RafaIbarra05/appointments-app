import { Request, Response } from "express";
import { UserLoginDto, UserLoginSccDto, UserRegisterDto } from "../dto/userDTO";
import {
  getUsersByIdService,
  getUsersService,
  loginUserService,
  registerUserService,
} from "../services/usersService";
import { IPostgresError } from "../interfaces/IErrorinterfaces";

export const getUsersController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const users = await getUsersService();
    res.status(200).json({
      message: "Obtener el listado de todos los usuarios",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      message: error instanceof Error ? error.message : `Error desconocido`,
    });
  }
};

export const getUserByIdController = async (
  req: Request<{ id: string }>,
  res: Response
): Promise<void> => {
  try {
    const userFound = await getUsersByIdService(parseInt(req.params.id, 10));
    res.status(200).json({
      message: "Obtener el detalle de un usuario especifico",
      data: userFound,
    });
  } catch (error) {
    res.status(404).json({
      message: error instanceof Error ? error.message : `Error desconocido`,
    });
  }
};

export const registerUserController = async (
  req: Request<unknown, unknown, UserRegisterDto>,
  res: Response
): Promise<void> => {
  try {
    const userRegisterResponse = await registerUserService(req.body);
    res.status(201).json({
      message: "Obtener el registro de un nuevo usuario",
      data: userRegisterResponse,
    });
  } catch (error) {
    const err = error as IPostgresError;
    res.status(400).json({
      message:
        err instanceof Error
          ? err.detail
            ? err.detail
            : err.message
          : `Error desconocido`,
    });
  }
};

export const loginUserController = async (
  req: Request<unknown, unknown, UserLoginDto>,
  res: Response
): Promise<void> => {
  try {
    const user: UserLoginSccDto = await loginUserService(req.body);
    res.status(200).json({
      login: true,
      user,
    });
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : `Error desconocido`,
    });
  }
};
