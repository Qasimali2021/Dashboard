
import Connection from "@/app/DbConnection/page";

import { NextResponse } from "next/server";
import BranchesModel from "@/app/Models/branches";

export const GET = async(req:any)=>{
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