import mongoose  from "mongoose";
import { NextResponse } from "next/server";

export const connectDB = async ()=> {
    try{
        await mongoose.connect(process.env.MONGO_URL!);
       return  NextResponse.json({message:"Database Connected"},{status:200})

    }catch(error){
        console.error(error);
       return NextResponse.json({message:"Internal Server Error"},{status:500})
    }
}

