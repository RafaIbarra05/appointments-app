// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { RequestHandler } from "express";

declare module "express-serve-static-core" {
  interface Request {
    user?: {
      id: number;
    };
  }
}
