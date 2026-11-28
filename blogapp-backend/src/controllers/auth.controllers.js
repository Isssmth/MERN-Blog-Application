import { loginService, registerService } from "../services/auth.services.js";

export const register = async (req,res) => {
    try {
        const inputData = req.body;
        const result = await registerService(inputData)

        return res.status(201).json({
            status: "Success",
            message: "user registered successfully",
            data: result
        })


    } catch (error) {
        console.log(error);
        
        return res.status(error.statusCode || 400).json({
            status: "error",
            message: error.message,
            data: null
        })
        
    }
    
}

export const login = async(req,res) => {
    try {
        const{email,password} = req.body;

        const result = await loginService(email,password)
        return res.status(200).json({
            status: "success",
            message: "login successful",
            token: result.token,
            role: result.role,
            userId: result.userId
        });
        
    } catch (error) {
        console.log("error");
        return res.status(error.statusCode || 400).json({
            status: "error",
            message: error.message || "login failed"
        })
        
    }

}