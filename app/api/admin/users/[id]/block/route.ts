// app/api/admin/users/[id]/block/route.ts
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(request: Request, { params }: { params: { id: string } }) {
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
  
      const user = await prisma.user.update({
        where: { id: params.id },
        data: {
          isBlocked: true,
          sessions: {
            deleteMany: {}, // Remove all active sessions
          },
        },
      });
  
      return NextResponse.json({ message: 'User blocked successfully', user });
    } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  }