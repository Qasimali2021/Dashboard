import { NextResponse } from "next/server";
import adminModel from "@/app/Models/admin";
import Connection from "@/app/DbConnection/page";
export const POST =async(req:any,res:any)=>{
    await Connection();
    try {
        const{otp, newPassword}=await req.json();
        
        const verifyOtp = await adminModel.findOne({otp:otp})
        const id = verifyOtp._id
       
        const update = await adminModel.findByIdAndUpdate(id,{
            password:newPassword
        })
        return NextResponse.json({message:"updated Successfully" , update})
    } catch (error) {
        return NextResponse.json({ message: "Cant't Updated"})
   
    }
}