import { SetUsernameForm } from "@/components/auth/set-username-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Set username",
  description: "Set username in to your account",
}

export default function SignInPage() {
  return (
    <>
    <SetUsernameForm />
    </>
  )
}

