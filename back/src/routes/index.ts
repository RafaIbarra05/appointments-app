import { Router } from "express";
import { getUsers,createUsers,deleteUsers } from "../controllers/usersControllers";

const router: Router = Router();

router.post("/users",createUsers);

router.get("/users",getUsers);


router.delete("/users",deleteUsers);

export default router;