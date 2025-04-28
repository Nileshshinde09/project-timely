import { type NextRequest, NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const username = searchParams.get("username")
  if (!username) {
    return NextResponse.json({ error: "Username parameter is required" }, { status: 400 })
  }

  try {
    const user = await prisma.user.findUnique({
      where: { username },
      select: { id: true },
    })

    return NextResponse.json({ exists: !!user })
  } catch (error) {
    console.error("Error checking username:", error)
    return NextResponse.json({ error: "An error occurred while checking username" }, { status: 500 })
  }
}

