import { NextResponse , NextRequest } from "next/server";
import PickedCarModel from "@/app/Models/picked_car";
import Connection from "@/app/DbConnection/page";

export const POST=async(req:any ,{params}:any)=>{
    const id = params.id;
    await Connection();
    try {
        const dropedCar = await PickedCarModel.findById(id);
        if (dropedCar.dropped){
         return   NextResponse.json({message:"Car Droped Successfully ",dropedCar});
        }
        else {
            const status = await PickedCarModel.findByIdAndUpdate(id, { droped: true, DropTime: Date.now()})
            return NextResponse.json({ message: "Car Droped Successfully ", status });
        }
    } catch (error) {
        console.log(error);
        return NextResponse.json({message:"Error in TryCatch Block"})
    }
}