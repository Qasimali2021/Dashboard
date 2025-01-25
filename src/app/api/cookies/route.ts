import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
// import { cookies } from "next/headers";
export async function GET(request:any) {
  try {
    const token = request.cookies.get("TokenValue")?.value;
    if (!token) {
      return NextResponse.json({ message: "No token found", user: null }, { status: 401 });
    }
    const decoded = jwt.verify(token, "jsonwebtokensecretkey");
    return NextResponse.json({ message: "User details retrieved", user: decoded });
  } catch (error) {
    return NextResponse.json({ message: "Invalid or expired token", user: null }, { status: 401 });
  }
}
