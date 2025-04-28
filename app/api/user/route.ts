import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";
import { getUserData } from "@/services/user.service";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const user = await getUserData(session.user.id);
  if (!user) {
    return NextResponse.json(
      { success: false, error: "User not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, user });
}


export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json(); 
    const { image } = body;

    if (!image || typeof image !== "string") {
      return NextResponse.json({ error: "Invalid image URL" }, { status: 400 });
    }

    await prisma.user.update({
      where: { id: session.user.id },
      data: { image },
    });
    revalidatePath("/profile")
    return NextResponse.json({ success: true, message: "Profile image updated successfully" });
  } catch (error) {
    console.error("Error updating profile image:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await prisma.user.update({
      where: { id: session.user.id },
      data: { image: null }, 
    });

    return NextResponse.json({ success: true, message: "Profile image removed successfully" });
  } catch (error) {
    console.error("Error deleting profile image:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}