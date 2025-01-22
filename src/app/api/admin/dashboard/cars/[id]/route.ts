import { NextResponse, NextRequest } from "next/server";
import PickedCarModel from "@/app/Models/picked_car";
import Connection from "@/app/DbConnection/page";
import DroppedCarModel from "@/app/Models/dropCar";


// View The Record  

export const GET = async (req: any, { params }: any) => {
    await Connection();

    const id = params.id
    try {
        console.log("Id is :", id);
        if (!id) {
            return NextResponse.json({ message: "Id Not Found" })
        }
        const result = await PickedCarModel.findById(id);
        if (!result) {
            return NextResponse.json({ message: "No Record Found" })
        }
        return NextResponse.json({ message: "Record Found", result }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Error Tyrcatch Block" })

    }

}



///Putting/Updating Data 

export const PUT = async (req: any, { params }: any) => {
    const id = params.id;
    await Connection();
    try {
        console.log("id is :", id);
        const { carBrand, LicencPlate, serialNumber, customerPhone } = await req.json();
        if (!id) {
            return NextResponse.json({ message: "Id Not Found" })
        }
        const data = {
            carBrand,
            LicencPlate,
            serialNumber,
            customerPhone
        }
        const updateData = await PickedCarModel.findByIdAndUpdate(id, data)
        if (!updateData) {
            return NextResponse.json({ message: "Data Not Updated" })
        }
        return NextResponse.json({ message: "Record Updated", updateData })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "error in TryCatch Block" })
    }
}





////FOR dROping Car

export const POST = async (req: any, { params }: any) => {
    const id = params.id;
    console.log("ID Is : ", id);
    try {
        await Connection();
        const dropCar = await PickedCarModel.findById(id);
        if (!dropCar) {
            return NextResponse.json({ message: "Car could'nt droped " });
        }
        const droppedCar = new DroppedCarModel(dropCar.toObject());
        await droppedCar.save();
        await PickedCarModel.findByIdAndDelete(id);
        return NextResponse.json({ message: 'Car dropped successfully', droppedCar });
    } catch (error) {
        return NextResponse.json({ message: "Error In TryCatch Block" });
    }
}
