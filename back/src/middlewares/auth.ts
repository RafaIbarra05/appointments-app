import { Request, Response, NextFunction } from "express";

const auth = (req: Request, res: Response, next: NextFunction): void => {
  const userId = Number(req.headers["userid"]);

  if (!userId) {
    res.status(401).json({ message: "Usuario no autenticado" });
    return;
  }

  req.user = { id: userId };
  next();
};

export default auth;
