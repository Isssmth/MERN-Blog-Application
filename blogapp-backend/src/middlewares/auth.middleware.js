import jwt from "jsonwebtoken"

export const authenticate = (req,res,next) => {
    try {
        const token = req.headers.token;

        if(!token){
            return res.status(401).json({
                status: "Failed",
                message: "Token Missing"
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded;
        next();
        
    } catch (error) {
        return res.status(402).json({
            status: "Failed",
            message: "Invalid or expired token"
        })
        
    }

}