import { NextRequest , NextResponse } from "next/server";
import Connection from "@/app/DbConnection/page";
import PickedCarModel from "@/app/Models/picked_car";

export const GET = async(req:any , res:any)=>{
await Connection();
try {   
    const dropCar = await PickedCarModel.find({droped:true})
    if(!dropCar){
        NextResponse.json({message:"Cars are Not  Droped"})
    }
    return NextResponse.json({ message: "Droped Cars are avialable", dropCar })
} catch (error) {
    console.log("Error in Trycatch Bloack",error);
    return NextResponse.json({ message:"Error in Try catch Bloack" , error})
}
}