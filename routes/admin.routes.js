import { Router } from "express"
import { addBike, editBike, getOrders, deleteBike } from "../controllers/admin.controller.js";

const router = Router();

router.post("/add-bike", addBike)
router.post("/edit-bike", editBike)
router.post("/delete-bike", deleteBike)
router.post("/get-orders", getOrders)

export default router;