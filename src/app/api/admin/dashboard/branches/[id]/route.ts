import driverModel from "@/app/Models/user";
import Connection from "@/app/DbConnection/page";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import BranchesModel from "@/app/Models/branches";

////////////////View Record //////////////////////


export const GET =async(req:any,{params}:any)=>{
    await Connection();
    try {
        const id = await params.id;
        if(!id){
            return NextResponse.json({message:"Id Is Missing"})
        }

        const record = await BranchesModel.findById({_id:id});
        if(!record){
         
        }

        return NextResponse.json({message:"Record Found",record})


    } catch (error) {
        return NextResponse.json({message:"Error In TryCatch Block",error}) 
        console.log(error); 
    }

}



///////////////////// Update Record //////////////////////////////


export const PUT =async(req:any,{params}:any)=>{

    await Connection();
    try {
        const {name ,address} = await req.json();
        const id = await params.id;
        if(!id){
            return NextResponse.json({message:"Id Is Missing"})
        }
const data = {
    name,
    address
}
        const record = await BranchesModel.findByIdAndUpdate({_id:id}
            ,data,
            {new:true}
        );
        if(!record){
            return NextResponse.json({message:"Can't Record Updated"})
        }

        return NextResponse.json({message:"Record Updated Successfully",record})


    } catch (error) {
        console.log(error); 
        return NextResponse.json({message:"Error In TryCatch Block",error}) 

    }  

}

////////////////////////// DELETE Record  ///////////////////////////////

export const DELETE = async(req:any,{params}:any)=>{

    await Connection();
    try {
        const id = await params.id;
        if(!id){
            return NextResponse.json({message:"Id Is Missing"})
        }

      const dele = await BranchesModel.findByIdAndDelete(id);
if(!dele){
    return NextResponse.json({message:"Record Can't  Deleted"})
}
       
return NextResponse.json({message:"Record Deleted Successfully"})

    } catch (error) {
        console.log(error); 
        return NextResponse.json({message:"Error In TryCatch Block",error}) 
       
    }

}