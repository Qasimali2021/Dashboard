import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from 'jsonwebtoken'
import { cookies } from "next/headers";
export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const publicRoutes = ['/login', '/signup', '/'];
     const protectedRoutes = ['/dashboard']
    if (publicRoutes.includes(pathname)) {
        return NextResponse.next();
    }
    const user = request.cookies.get("TokenValue")?.value || null;

    // {
        // this also works in many cases 

        // const user = cookies();
    // const email = user.get("data")?.value;
    // console.log("email is here",email)
    // }

    
    if (!user) {
        return NextResponse.redirect(new URL('/login', request.url)); 
    }
    return NextResponse.next();
}



// export const config = {
//     matcher: [
//         "/((?!api|_next/static|_next/image|favicon.ico).*)", // Exclude API, static files, etc.
//     ],
// };


export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico).*)", // Exclude API, static files, etc.
    ],
};
