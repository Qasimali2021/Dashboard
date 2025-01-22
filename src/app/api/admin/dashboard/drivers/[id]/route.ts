import BranchesModel from "@/app/Models/branches";
import driverModel from "@/app/Models/user";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import Connection from "@/app/DbConnection/page";


//////////Deleteing Record  /////////////////


export const  DELETE =async(req:any, {params}:any)=>{
    await Connection();
   try {
  
    const id = await params.id;
    if(!id){
        return NextResponse.json({message: "Id is Missing"});
    }


const delet = await  driverModel.findByIdAndDelete({_id:id})
    if(!delet){
        return NextResponse.json({message: "Record Did not  Deleted "});
    }
return NextResponse.json({message: "Record Deleted Successfully"});

   } catch (error) {
    console.log(error);
    return NextResponse.json({message: "Error in TryCatch Block" , error});
    
   }
}


/////////////////// Record For View Of The Driver ///////// ////

export const GET =async(req:any,{params}:any)=>{
    await Connection();
    try {
        const id = await params.id;
        if(!id){
            return NextResponse.json({message:"Id Is Missing"})
        }

        const record = await driverModel.findById({_id:id});
        if(!record){
         
        }

        return NextResponse.json({message:"Record Found",record})


    } catch (error) {
        return NextResponse.json({message:"Error In TryCatch Block",error}) 
        console.log(error); 
    }

}



///////////////////////// Updating  Record //////////////////////////


export const PUT =async(req:any,{params}:any)=>{

    await Connection();
    try {
        const {full_name , email,branch} = await req.json();
        const id = await params.id;
        if(!id){
            return NextResponse.json({message:"Id Is Missing"})
        }
const data = {
    full_name,
    email,
    branch
}
        const record = await driverModel.findByIdAndUpdate({_id:id}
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