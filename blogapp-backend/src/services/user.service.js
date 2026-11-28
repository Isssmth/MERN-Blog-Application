import users from "../models/users.models.js"
import bcrypt from "bcrypt"
import blogs from "../models/blogs.models.js"

export const updateUserService = async (id,data) => {
    
    const hashedPassword = await bcrypt.hash(data.password,10);
    data.password = hashedPassword
    const user = await users.findByIdAndUpdate(
        id,
        data,
        {new: true}

    );
    return user
    
}



export const viewAllBlogsService = async () => {
    const blogData = await blogs.find({
        isActive: true
    }).populate("userID");

    
    return blogData
    
}
