// app/api/admin/users/bulk-delete/route.ts
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
      const session = await getServerSession(authOptions);
      if (!session?.user) {
        return NextResponse.json({ error: 'Unauthorized,Your are not logged in' }, { status: 401 });
      }
      const isAdmin = await prisma.user.findUnique({
        where: {
          id: session.user.id,
        },
        select: {
          isAdmin: true,
        },
      })
      if (!isAdmin) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
  
      const { userIds } = await request.json();
  
      if (!Array.isArray(userIds) || userIds.length === 0) {
        return NextResponse.json({ error: 'Invalid user IDs' }, { status: 400 });
      }
  
      await prisma.user.deleteMany({
        where: {
          id: { in: userIds },
        },
      });
  
      return NextResponse.json({ message: 'Users deleted successfully' });
    } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  }