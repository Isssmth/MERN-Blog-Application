import express from "express";
import { viewAllUser, viewUserById } from "../controllers/admin.controllers.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { isAdmin } from "../middlewares/admin.middleware.js";



const router = express.Router()

router.use(authenticate);
router.use(isAdmin)

//admin routes

router.get("/viewAllUser",viewAllUser);
router.get("/viewUser/:id",viewUserById);



export default router;