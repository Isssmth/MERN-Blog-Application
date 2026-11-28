import express from "express"
import { authenticate } from "../middlewares/auth.middleware.js"
import { isUser } from "../middlewares/user.middleware.js"
import { addBlog, getUserProfile, updateUser, viewAllBlogs } from "../controllers/user.controller.js"
import upload from "../config/multer.config.js"

const router = express.Router()

router.use(authenticate)
//anyone can view
router.get("/viewAllBlogs", viewAllBlogs)

//only user can
router.use(isUser)

router.post("/blog",upload.single("image"),addBlog)

router.put("/updateUser/:id", updateUser)
router.get("/profile", getUserProfile);

export default router;