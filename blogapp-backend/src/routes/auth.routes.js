import express from "express"
import { login, register } from "../controllers/auth.controllers.js"



const router = express.Router()

//no need to gibe middlewares here

//authRoutes
router.post("/register",register)
router.post("/login",login)

export default router