import driverModel from "@/app/Models/user";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import Connection from "@/app/DbConnection/page";
import bcrypt from "bcrypt";
import BranchesModel from "@/app/Models/branches";

export const POST =async(req:any, res:any)=>{
    await Connection();
    const{name,address} = await req.json();
    try {
        if(!address || !name){
            return NextResponse.json({message:"Empty Fields are Not Allowed:" })
        }
        const data = new BranchesModel({
            name,
            address
        })
        const result = await data.save();

return NextResponse.json({message:"Branch Record Saved Successfully" , result})
    } catch (error) {
        return NextResponse.json({message:"Error in Catch Block" , error})
    }
}