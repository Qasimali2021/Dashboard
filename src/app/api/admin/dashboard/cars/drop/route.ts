import PickedCarModel from "@/app/Models/picked_car";
import DroppedCarModel from "@/app/Models/dropCar";
import { NextResponse , NextRequest } from "next/server";
import Connection from "@/app/DbConnection/page";



export const GET=async(req:any, res:any)=>{
    await Connection();
    try {
        const droppedCarData = await DroppedCarModel.find();
       if(!droppedCarData){
        
    return  NextResponse.json({ message: 'Droped Cars are Not Available',});
       }
    return  NextResponse.json({ message: 'Data Of Droped Car', droppedCarData},{status:200});
    } catch (error) {
      return  NextResponse.json({ message:"Error In TryCatch Block"});
    }

}
