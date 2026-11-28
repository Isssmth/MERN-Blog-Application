import users from "../models/users.models.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";


export const registerService = async (data) => {
//these fields must be called from the data inputed
    const {name,email,phone,password} = data;

//email validation
    const emailExists = await users.findOne({email})
    if(emailExists){
        //creating an instance of already existing class Error in js
        const error = new Error("email already exists!")
        error.statusCode = 401
        throw error
    }
    
    const phoneExists = await users.findOne({phone})
    if(phoneExists){
        //creating an instance of already existing class Error in js
        const error = new Error("phone number already exists!")
        error.statusCode = 401
        throw error
    }

    //hashing password
    const hashedPassword = await bcrypt.hash(password,10) //10 = salt value
    const user = await users.create({
        name,
        role:"user",
        email,
        phone,
        password:hashedPassword
    })
    

    return user
}

export const loginService =  async(email, password) => {
    let userData = await users.findOne({
        email,
     //pass stored in database encrypted, taken as string in input
        isActive:true
    })

    if(!userData){
        const error = new Error("invalid username");
        error.statusCode= 401;
        throw error;
    }

    let passwordValid = await bcrypt.compare(password, userData.password)

    if(!passwordValid){
        const error = new Error("Invalid Password");
            error.statusCode = 402;
            throw error;
        
    }

    const tokenData = {
        userId: userData._id,
        role:userData.role,
        name:userData.name
    }

    const token =  await jwt.sign(
        tokenData,
        process.env.JWT_SECRET,
        {expiresIn: process.env.JWT_EXPIRES_IN}
    )
    return {
        token:token,
        role: userData.role,
        userId: userData._id
    }
}
