import { Router } from "express";
import AuthRoutes from "./authroutes.js"
import AdminRoutes from "./admin.routes.js"
import UserRoutes from "./user.routes.js"


const router = Router();

router.use('/auth', AuthRoutes)
router.use('/admin', AdminRoutes)
router.use('/user', UserRoutes)

export default router
