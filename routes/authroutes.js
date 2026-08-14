import { Router } from "express"
import { login, register, loginAdmin } from "../controllers/auth.controller.js";

const router = Router();

router.post("/register", register)
router.post("/login", login)
router.post("/login-admin", loginAdmin)

export default router;