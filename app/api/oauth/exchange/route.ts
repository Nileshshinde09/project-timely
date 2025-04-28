
import { authOptions } from "@/lib/auth";
import { nylas, nylasConfig } from "@/lib/nylas";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";
import prisma from "@/lib/db";
export async function GET(req: NextRequest) {
    const session = await getServerSession(authOptions)
    const url = new URL(req.url);
    const code = url.searchParams.get('code');
    if (!code ||!prisma ||!session) {
        return Response.json('Hey we did not get a code', {
            status: 400
        });
    }
    try {
        const response = await nylas.auth.exchangeCodeForToken({
            clientSecret: nylasConfig.apiKey,
            clientId: nylasConfig.clientId,
            redirectUri: nylasConfig.redirectUri,
            code: code
        });
        const { grantId, email } = response;
        await prisma.user.update({
            where: {
                id: session.user?.id
            },
            data: {
                grantId: grantId,
                grantEmail: email,
            }
        })
    } catch (error) {
        console.log('Error', error)
    }

    redirect('/dashboard')
}