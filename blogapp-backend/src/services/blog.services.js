import blogs from "../models/blogs.models.js"

export const addBlogService = async (id,blogData,imagePath = null) => {
    const blogExists = await blogs.findOne({title: blogData.title})

    if(blogExists){
        const error = new Error("blog title already exists")
        error.statusCode = 402
        throw error
    }

    const blog = await blogs.create({
        title: blogData.title,
        description: blogData.description,
        imageURL: imagePath,
        userID: id
    })

   return blog 
} 