import { addBlogService } from "../services/blog.services.js";
import  { updateUserService, viewAllBlogsService } from "../services/user.service.js"
import users from "../models/users.models.js";
export const updateUser = async (req,res) => {
    try {
        const {id} = req.params;
        const inputData = req.body;

        const result = await updateUserService(id, inputData)
        return res.status(201).json({
            status: "success",
            message: "user updated successfully",
            data: result
        })
    } catch (error) {
         return res.status(error.statusCode || 400).json({
            status: "Failed",
            message:error.message || "updation failed",
           
         })
        
    }
    
}

export const addBlog = async(req,res) => {

    try{
    const id = req.user.userId;
    let imagePath = null;
    if(req.file){
        imagePath =`/uploads/${ req.file.filename}`;
    }
    const blogData = req.body;
    //blogData.imagePath


    const result = await addBlogService(id,blogData,imagePath)
    return res.status(201).json({
        status: "success",
        message:"blog added successfully",
        data: result
    })}

    catch(err){
        console.log(err);
        return res.status(err.statusCode || 400).json({
            status: "failed",
            message:err.message || "error in adding blog"

,
        })
    }

}
export const getUserProfile = async (req, res) => {
    try {

        const user = await users.findById(req.user.userId);

        return res.status(200).json({
            status: "success",
            data: user
        });

    } catch (error) {

        return res.status(400).json({
            status: "failed",
            message: error.message
        });

    }
}


export const viewAllBlogs = async(req,res) => {
    try {
        const blog = await viewAllBlogsService()
        return res.status(200).json({
            status: "success",
            message: "blog data retrieved",
            data: blog
        })
    } catch (error) {
        return res.status(error.statusCode || 400).json({
            status:"error",
            message: error.message || "error in retrieving blogs"
        })
        
    }

    
}