import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY as string);
export async function sendMail({
  senderEmail,
  recieverEmail,
  subject,
  body,
}: {
  senderEmail?: string;
  recieverEmail: string;
  subject: string;
  body: React.ReactNode;
}) {
  try {
    const res=await resend.emails.send({
      from: senderEmail || "onboarding@resend.dev",
      to: recieverEmail,
      // to:'delivered@resend.dev',
      subject: subject,
      react: body,
    });
    console.log(res)
  } catch (error:any) {
    return new Error(error?.message||"Failed to send email");
  }
}
