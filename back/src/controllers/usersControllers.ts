import { Request, Response } from "express";


export const getUsers = async (req: Request,res: Response) => {
     res.send("Obtener listado de todos los usuarios.");
};

export const getUserById = async (req: Request,res: Response) => {
    const {id} =req.params;
    res.send(`Obtener el detalle del Usuario ID:${id}`)
};

export const registerUser = async (req: Request,res: Response) => {
  res.send("Registrar un nuevo usuario")
};

export const loginUser = async (req:Request, res:Response ) => {
    res.send("Login del usuario")
};