import express from "express";
import cors from "cors";
import authRoutes from "../src/routes/auth.routes.js"
import adminRoutes from "../src/routes/admin.routes.js"
import userRoutes from "../src/routes/user.routes.js"


const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads",express.static("uploads"));

//routes
app.use("/api/auth/", authRoutes)
app.use("/api/admin/", adminRoutes)
app.use("/api/user/", userRoutes)


export default app;