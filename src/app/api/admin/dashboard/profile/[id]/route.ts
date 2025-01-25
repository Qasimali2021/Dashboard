import { NextResponse  } from "next/server";
import driverModel from "@/app/Models/user";
import Connection from "@/app/DbConnection/page";

export const PUT=async(req:any,{params}:any)=>{
    await Connection();
    const id = params.id;
    try {
        const {fullName, email ,password } = await req.json();
        const data = {
            fullName,
<<<<<<< HEAD
            email, 
            
=======
            email,
>>>>>>> shabbir
            password,
            // image
        }
        console.log("fullName is :",fullName)
const updateRecord = await driverModel.findByIdAndUpdate(id,data)
        if (!updateRecord){
            return NextResponse.json({ message: "Profile Can't Updated Successfully"})
        }
        return NextResponse.json({ message: "Profile Updated Successfully", updateRecord })
    } catch (error) {
        return NextResponse.json({ message: "Error In Tryc Catch Block" });
    }
}