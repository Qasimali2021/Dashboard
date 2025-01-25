import Connection from "@/app/DbConnection/page";
import { NextRequest, NextResponse } from "next/server";
import driverModel from "@/app/Models/user";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";

export const POST = async (req: NextRequest) => {
    await Connection();
    try {
        const { email } = await req.json(); 
        const findUser = await driverModel.findOne({ email });
        if (!findUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }
        const token = jwt.sign({ id: findUser.id }, 'secretkey', {
            expiresIn: '1d', 
        });
        const resetUrl = `http://localhost:3000/reset-password/${token}`;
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
            text: `Click the link to reset your password: ${resetUrl}`,
            html: `<p>Click the link to reset your password:</p><a href="${resetUrl}">${resetUrl}</a>`,
        };
        await transporter.sendMail(mailOptions);
        console.log("Reset password email sent to:", email);
        return NextResponse.json({ message: "Reset email sent successfully" });
    } catch (error) {
        console.error("Error in forgot password:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
};


