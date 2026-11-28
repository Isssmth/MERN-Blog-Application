import users from "../models/users.models.js"

export const viewAllUserService = async() => {
    const userData = await users.find({
        isActive: true
    })

    return userData;
}