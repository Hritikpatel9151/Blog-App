
import { connectDB } from "../../../../dbConfig/dbConfig";
import {User} from "../../../../model/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export const GET = async () => {
    try{
        await connectDB();
        const users = await User.find();
        return NextResponse.json({users}, {status:200})
    }catch(error:unknown){
        return NextResponse.json({message:"Internal Server Error",error}, {status:500})
    }
}

export const POST = async (req:NextRequest) => {
    try{
        await connectDB();
        const body = await req.json();
        const {name,email,password} = body;

        if(!name || !email || !password){
            return NextResponse.json({message:"Please fill all the fields"}, {status:400})
        }

        const userExists = await User.findOne({email});
        if(userExists){
            return NextResponse.json({message:"User Already Exists"}, {status:409})
        }
        const hashedPassword = await bcrypt.hash(password,10);

        const user = await User.create({name,email,password:hashedPassword});
        return NextResponse.json({user}, {status:201})

    }catch(error:unknown){
        return NextResponse.json({message:"Error While creating User",error}, {status:500})
    }
}

