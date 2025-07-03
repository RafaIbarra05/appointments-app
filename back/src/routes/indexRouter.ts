import { Router } from "express";
import userRouter from "./userRouter";
import appointmentsRouter from "./appointmentsRouter";

const router: Router = Router();

router.use("/", userRouter);
router.use("/",appointmentsRouter);

export default router;