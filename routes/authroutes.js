import { Router } from "express"
import { login, register, loginAdmin, getCurrentUser } from "../controllers/auth.controller.js";

const router = Router();

router.post("/register", register)
router.post("/login", login)
router.post("/login-admin", loginAdmin)
router.post("/get-current-user", getCurrentUser)

export default router;