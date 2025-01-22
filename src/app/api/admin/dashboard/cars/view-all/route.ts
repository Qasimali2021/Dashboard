import { NextResponse , NextRequest } from "next/server";
import PickedCarModel from "@/app/Models/picked_car";
import Connection from "@/app/DbConnection/page";


/////////////////// GET ALL REcord ///////////////////////

export const GET =async(req:any)=>{
    await Connection();
    
    
        try {
          
            const result = await PickedCarModel.find();
            if(!result){
                return NextResponse.json({message:"No Record Found"})
            }
            return NextResponse.json({message:"Record Found" , result} ,{status:200})
        } catch (error) {
            console.log(error)
            return NextResponse.json({message:"Error Tyrcatch Block"})
      
        }
    
    }
