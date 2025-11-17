import mongoose from "mongoose";
import { userType } from "../types/types";

const UserSchema = new mongoose.Schema<userType>({
    name:{
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true  
    },
    password: {
        type: String,
        required: true
    },
})

export const User = mongoose.models.User || mongoose.model('User', UserSchema)
