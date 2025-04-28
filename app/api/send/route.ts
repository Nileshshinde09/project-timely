import { EmailTemplate } from "@/lib/email-templates/hello";
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {
  try {
    const { data, error } = await resend.emails.send({
      from: 'Timely <onboarding@resend.dev>',
      to: ['nileshshindeofficial@gmail.com'],
      subject: 'Hello world',
      react: EmailTemplate({ firstName: 'Nilesh' }),
    });

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}