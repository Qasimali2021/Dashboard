import { NextResponse } from "next/server";
import jwt from 'jsonwebtoken'
export async function POST() {
    const data = {
    }
    const token = jwt.sign(data, "jsonwebtokensecretkey", { expiresIn: '0s' })
    const response = NextResponse.json({ message: "Success" });
    response.cookies.set("TokenValue","",{
        httpOnly: true,
        expires: new Date(0),
        path: "/",
    });
    return response;
}







