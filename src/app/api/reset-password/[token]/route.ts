import jwt from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';
import Connection from '@/app/DbConnection/page';
import bcrypt from 'bcrypt';
import driverModel from '@/app/Models/user';
export const POST = async (req: NextRequest, {params}:any) => {
    await Connection();
    try {
        const { newPassword } = await req.json();
        const token = params.token;
        if (!token) {
            return NextResponse.json({ error: 'Token is required' }, { status: 400 });
        }
        const decoded: any = jwt.verify(token, 'secretkey');
        if (!decoded || !decoded.id) {
            return NextResponse.json({ error: 'Invalid token' }, { status: 400 });
        }
        const userId = decoded.id;
        console.log("Decoded user ID:", userId);
        const user = await driverModel.findById(userId);
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);
      const update =  await driverModel.findByIdAndUpdate(userId, { password: hashedPassword }, { new: true });
        return NextResponse.json({ message: 'Password updated successfully' ,update }, { status: 200 });
    } catch (err) {
        console.error('Error in password reset:', err);
        return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 });
    }
};
