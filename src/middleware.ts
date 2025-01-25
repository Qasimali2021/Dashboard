import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
export function middleware(request: NextRequest) {
    // const { pathname } = request.nextUrl;
    // const publicRoutes = ['/login', '/'];
    //  const protectedRoutes = ['/dashboard']
    // if (publicRoutes.includes(pathname)) {
    //     return NextResponse.next();
    // }
    // const user = request.cookies.get("TokenValue")?.value || null;   
    // if (!user) {
    //     return NextResponse.redirect(new URL('/login', request.url)); 
    // }
    // if(!user==="admin"){
    //     return NextResponse.redirect(new URL('/login', request.url)); 
    // }
    return NextResponse.next();
}
export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
};
