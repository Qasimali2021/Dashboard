import BranchesModel from "@/app/Models/branches";
import driverModel from "@/app/Models/user";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import Connection from "@/app/DbConnection/page";

///////////////view All Reocrd That present in DB ////////////////////////


export const GET=async(req:any)=>{
    await Connection();
    try {
       

        const record = await driverModel.find();
        if(!record){
         
        }

        return NextResponse.json({message:"Record Found",record})


    } catch (error) {
        console.log(error); 
        return NextResponse.json({message:"Error In TryCatch Block",error}) 
      
    }

}
