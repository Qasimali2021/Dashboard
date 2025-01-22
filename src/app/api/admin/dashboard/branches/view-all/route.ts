import driverModel from "@/app/Models/user";
import Connection from "@/app/DbConnection/page";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import BranchesModel from "@/app/Models/branches";

//
export const GET = async(req:any,res:any)=>{
    await Connection();
    try {
        const res=await BranchesModel.find();
        if(!res){
            return NextResponse.json({message:"No Record Available"})
        }

        return NextResponse.json({message:"Record Available" , res})

    } catch (error) {
        console.log(error);
        return NextResponse.json({message:"Error in TrcyCatch Block"})

    }
}