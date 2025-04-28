import { type NextRequest, NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const id = searchParams.get("id")

  if (!id) {
    return NextResponse.json({ error: "Id parameter is required" }, { status: 400 })
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true },
    })

    return NextResponse.json({ exists: !!user })
  } catch (error) {
    console.error("Error checking id:", error)
    return NextResponse.json({ error: "An error occurred while checking id" }, { status: 500 })
  }
}

