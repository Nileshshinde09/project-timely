// app/api/admin/users/[id]/route.ts
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: { id: string } }) {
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
  
      const user = await prisma.user.findUnique({
        where: { id: params.id },
        include: {
          accounts: true,
          availability: true,
          eventType: true,
          sessions: {
            select: {
              id: true,
              expires: true,
              sessionToken: true,
            },
          },
        },
      });
  
      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }
  
      return NextResponse.json(user);
    } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  }

  export async function PUT(request: Request, { params }: { params: { id: string } }) {
    try {
      const session = await getServerSession(authOptions);
      if (!session?.user) {
        return NextResponse.json({ error: 'Unauthorized,Your are not logged in' }, { status: 401 });
      }
      const isAdminCheck = await prisma.user.findUnique({
        where: {
          id: session.user.id,
        },
        select: {
          isAdmin: true,
        },
      })
      if (!isAdminCheck) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
  
      const body = await request.json();
      const { name, username, email, isAdmin, isBlocked } = body;
  
      const user = await prisma.user.update({
        where: { id: params.id },
        data: {
          name,
          username,
          email,
          isAdmin,
          isBlocked,
        },
      });
  
      return NextResponse.json(user);
    } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  }
  
  export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
      const session = await getServerSession();
      if (!session?.user?.isAdmin) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
  
      await prisma.user.delete({
        where: { id: params.id },
      });
  
      return NextResponse.json({ message: 'User deleted successfully' });
    } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  }