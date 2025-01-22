import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import driverModel from "@/app/Models/user";
import Connection from "@/app/DbConnection/page";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const POST =async(req:any ,res:any)=>{

    const {email, password} = await req.json();
    await Connection();
    try {
  
           
           if(!email || !password){
            return NextResponse.json({message:"Empty  Fields are Not Allowed"});
        }
        const validEmail = await driverModel.findOne({email});
   
        if(!validEmail){
            return NextResponse.json({message:"Driver Not Register"})
        }

        const hashedPassword = await bcrypt.compare(password,validEmail.password)
        if(!hashedPassword){
            return NextResponse.json({message:"Password Can't Match"})
        }
        

        const data ={
            id:validEmail._id,
             email:validEmail.email,
             branch:validEmail.branch,
             fullName:validEmail.fullName,
             role:validEmail.role
        }
        const token = jwt.sign(data,"jsonwebtokensecretkey" ,{expiresIn:'1d'})
          console.log("tokens",token);
          const response= NextResponse.json({message:"Driver Loged in Successfully" ,token} ,{status:200})

          response.cookies.set("TokenValue", token, {
            httpOnly: true, 
            // secure: process.env.NODE_ENV === "production", 
            maxAge: 60 * 60 * 24,
            // sameSite: "strict",
            // path: "/",
        });


return response;


    } catch (error) {
        console.log("Error in TryCatch Block",error);
        return NextResponse.json({message:"Error In Try Catch Block" ,error})
    }

}