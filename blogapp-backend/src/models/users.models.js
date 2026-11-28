import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
       
    },

     role: {
        type: String,
        enum: ["user", "admin"],
        required: true

    },

    email: {
        type: String,
        lowercase: true,
        unique: true,
        required: true
    },

    phone: {
        type: String,
       
    },

    password: {
        type: String,
        required: true
    },
    isActive: {
      type: Boolean,
      default: true,
    },
},

{timestamps: true}
)

export default mongoose.model("users",userSchema)