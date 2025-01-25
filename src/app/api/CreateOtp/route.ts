import { NextResponse, NextRequest } from "next/server";
import adminModel from "@/app/Models/admin";
import Connection from "@/app/DbConnection/page";
import nodemailer from "nodemailer";

export const POST = async (req: NextRequest) => {
    await Connection();
    const { email } = await req.json();

    try {
       
        const findUser = await adminModel.findOne({ email });

        if (!findUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const id = findUser.id;
        console.log("User ID is:", id);

        
        const otp = Math.floor(1000 + Math.random() * 9000).toString();

       
        const update = await adminModel.findByIdAndUpdate(id, { otp });

        if (!update) {
            return NextResponse.json(
                { message: "Error updating OTP in database" },
                { status: 500 }
            );
        }

     
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "shabbir19953@gmail.com",
                pass: "gnlt tpoc hzyn sghm", 
            },
        });

      
        const mailOptions = {
            from: "shabbir19953@gmail.com",
            to: email,
            subject: "Reset Password",
            text: `Enter your OTP to reset your password: ${otp}`,
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json({
            message: "OTP created, updated, and email sent successfully",
        });
    } catch (error) {
        console.error("Error:", error);
        return NextResponse.json(
            { message: "Error TryCatch BLock"},
            { status: 500 }
        );
    }
};
