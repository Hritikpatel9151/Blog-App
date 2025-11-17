
import { connectDB } from "../../../../dbConfig/dbConfig";
import {User} from "../../../../model/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { generateToken } from "../../../../utils/token";

export const POST = async (req:NextRequest) => {
    try{
        await connectDB();
        const body = await req.json();
        const {email,password} = body;

        if(!email || !password){
            return NextResponse.json({message:"Please fill all the fields"}, {status:400})

        }

        const user = await User.findOne({email});
        if(!user){
            return NextResponse.json({message:"User Not Found"}, {status:404})
        }
        const isPasswordCorrect = await bcrypt.compare(password,user.password);
        if(!isPasswordCorrect){
            return NextResponse.json({message:"Incorrect Password"}, {status:401})
        }
        const token = generateToken(user._id);
        return NextResponse.json({user,token}, {status:200})
    }catch(error:unknown){
        return NextResponse.json({message:" Error While Logging user ",error}, {status:500})
    }
} 