import { Request, Response } from "express";
import { UserLoginDto, UserRegisterDto } from "../dto/userDto";

export const getUsersController = (req: Request, res: Response): void => {
  res.status(200).json({
    message: "Obtener el listado de todos los usuarios",
    data: [],
  });
};

export const getUserByIdController = (
  req: Request<{ id: string }>,
  res: Response
): void => {
  res.status(200).json({
    message: "Obtener el detalle de un usuario especifico",
    data: {},
  });
};

export const registerUserController = (
  req: Request<unknown, unknown, UserRegisterDto>,
  res: Response
): void => {
  res.status(201).json({
    message: "Obtener el regustro de un nuevo usuario",
    data: {},
  });
};

export const loginUserController = (
  req: Request<unknown, unknown, UserLoginDto>,
  res: Response
): void => {
  res.status(201).json({
    message: "Login de usuario en la aplicacion",
    data: {},
  });
};
