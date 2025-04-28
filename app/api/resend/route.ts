import { NextRequest } from "next/server";
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY as string);
export async function POST(request: NextRequest) {
resend.emails.send({
  from: 'onboarding@resend.dev',
  to: process.env.RESEND_API_EMAIL as string,
  subject: 'Hello World',
  html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
});
}