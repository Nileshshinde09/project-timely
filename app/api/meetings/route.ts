import { NextResponse } from "next/server"
import prisma from "@/lib/db"
import { nylas } from "@/lib/nylas"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const userData = await prisma.user.findUnique({
      where: {
        id: session.user.id,
      },
      select: {
        grantId: true,
        grantEmail: true,
      },
    })

    if (!userData) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Get all events without date filtering
    const data = await nylas.events.list({
      identifier: userData.grantId as string,
      queryParams: {
        calendarId: userData.grantEmail as string,
        limit:200,
      },
    })
    return NextResponse.json(data.data)
  } catch (error) {
    console.error("Error fetching meetings:", error)
    return NextResponse.json({ error: "Failed to fetch meetings" }, { status: 500 })
  }
}

