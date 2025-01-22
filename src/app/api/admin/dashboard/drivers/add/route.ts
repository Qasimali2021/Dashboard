import driverModel from "@/app/Models/user";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import Connection from "@/app/DbConnection/page";
import bcrypt from "bcrypt";
export const POST =async(req:any, res:any)=>{
    await Connection();
    const{fullName,email,branch ,role ,password,phone} = await req.json();
    try {   
        if(!fullName || !email || !password || !branch ||!phone){
            return NextResponse.json({message:"Empty Fields are Not Allowed:" })
        }
        const validemail = await driverModel.findOne({email});
        if(validemail){
            return NextResponse.json({message:"Driver is Already Present"})  
        }
const hashedPassword =await bcrypt.hash(password,10)
        const data = new driverModel({
            fullName,
            email,
            password:hashedPassword,
            branch:branch,
            role:role,
            phone
        })
        const result = await data.save();

return NextResponse.json({message:"Driver Record saved Successfully" , result})
    } catch (error) {
        return NextResponse.json({message:"Error in Catch Block" , error})
    }
}