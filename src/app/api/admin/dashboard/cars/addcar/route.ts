import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import PickedCarModel from "@/app/Models/picked_car";
import Connection from "@/app/DbConnection/page";

export const POST = async(req:any,res:any)=>{
await Connection();
try {
    const {carBrand,LicencPlate,serialNumber,customerPhone ,branch}=
    await req.json();

    if(!carBrand || !LicencPlate || !branch || !serialNumber || !customerPhone){
        return NextResponse.json({message:"Empty Fields are Not allowed "})
    }
    const record = new PickedCarModel({
        carBrand,
        LicencPlate,
        serialNumber,
        customerPhone, 
        branch,
    })
    const result = await record.save();
    if(!record){
        return NextResponse.json({message:"Record Not SAved"})

    }
    return NextResponse.json({message:"Record  SAved",result})
} catch (error) {
    console.log(error);
    return NextResponse.json({message:"TryCatch Block Record Not SAved",error})
}
}