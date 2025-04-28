import type { Metadata } from "next"
import ResetForgotPasswordForm from "@/components/auth/verify-forgot-password"
export const metadata: Metadata = {
  title: "Reset forgot password",
  description: "Reset forgot password to your account",
}

export default function ResetForgotPassword({params: {id}}:{params:{id:string}}) {
  return (
    <>
    <ResetForgotPasswordForm id={id}/>
    </>
  )
}

