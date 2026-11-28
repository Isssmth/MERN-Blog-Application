import { viewAllUserService } from "../services/admin.services.js"
import users from "../models/users.models.js"

export const viewAllUser = async(req,res) => {
    try {
        const result = await viewAllUserService()
        return res.status(200).json({
            status: "success",
            message: "users data retrieved",
            data: result
        })
    } catch (error) {
        return res.status(error.statusCode || 400).json({
            status: "failed",
            message: error.message || "failed to fetch data"
        })
        
    }
    
}

export const viewUserById = async (req, res) => {
    try {
        const user = await users.findById(req.params.id);

        res.status(200).json({
            status: "Success",
            data: user
        });

    } catch (err) {
        res.status(400).json({
            status: "error",
            message: err.message
        });
    }
}

