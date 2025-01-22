import { NextResponse , NextRequest } from "next/server";
import Connection from "@/app/DbConnection/page";
import PickedCarModel from "@/app/Models/picked_car";

export const GET=async(req:any ,res:any)=>{
await Connection();
try {
    const findCar = await PickedCarModel.find({droped:false});
    if(!findCar){
        return NextResponse.json({message:"Cars are Not available"})
    }
    return NextResponse.json({message:"Availabel CArs " , findCar})
} catch (error) {
    console.log("Error in Try Catch Block");
    return NextResponse.json({message:"Error in Trycatch Block" , error})
}
}