import type { Metadata } from "next"
import SendForgotPasswordMailForm from "@/components/auth/send-forgot-password-cred"
export const metadata: Metadata = {
  title: "Send forgot password",
  description: "Send forgot password to your account",
}

export default function SendForgotPasswordMail() {
  return (
    <>
    <SendForgotPasswordMailForm/>
    </>
  )
}

